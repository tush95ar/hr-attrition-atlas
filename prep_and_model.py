"""HR attrition: data prep, feature engineering, flight-risk model, dashboard build.

Usage:
    python prep_and_model.py

Inputs : WA_Fn-UseC_-HR-Employee-Attrition.csv, dashboard_template.html
Outputs: hr_enriched.csv, model_report.json, hr_attrition_dashboard.html
Needs  : pandas, numpy, scikit-learn
"""
import json
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.inspection import permutation_importance
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, f1_score, precision_score, recall_score, roc_auc_score
from sklearn.model_selection import StratifiedKFold, cross_val_predict, train_test_split

HERE = Path(__file__).resolve().parent
SRC = HERE / "WA_Fn-UseC_-HR-Employee-Attrition.csv"
SEED = 42

# ---------------------------------------------------------------- 1. load + validate
raw_header = SRC.read_bytes()[:3]
df = pd.read_csv(SRC, encoding="utf-8-sig")              # utf-8-sig strips the BOM from "Age"
assert df.shape == (1470, 35), df.shape
dq = {"rows": int(df.shape[0]), "cols": int(df.shape[1]), "bom_stripped": raw_header == b"\xef\xbb\xbf",
      "nulls": int(df.isna().sum().sum()), "duplicate_rows": int(df.duplicated().sum()),
      "duplicate_employee_numbers": int(df["EmployeeNumber"].duplicated().sum()),
      "dtypes": {k: int(v) for k, v in df.dtypes.astype(str).value_counts().items()},
      "dropped_constant": {c: str(df[c].iloc[0]) for c in ["EmployeeCount", "Over18", "StandardHours"]},
      "leavers": int((df["Attrition"] == "Yes").sum())}
print("data quality:", dq)
assert df.isna().sum().sum() == 0, "unexpected nulls"
assert df["EmployeeNumber"].is_unique, "duplicate EmployeeNumber"
for c in ["EmployeeCount", "Over18", "StandardHours"]:
    assert df[c].nunique() == 1, f"{c} is not constant"
df = df.drop(columns=["EmployeeCount", "Over18", "StandardHours"])

# ---------------------------------------------------------------- 2. decode + derived fields
SAT = {1: "Low", 2: "Medium", 3: "High", 4: "Very High"}
DECODE = {"Education": {1: "Below College", 2: "College", 3: "Bachelor", 4: "Master", 5: "Doctor"},
          "EnvironmentSatisfaction": SAT, "JobSatisfaction": SAT, "RelationshipSatisfaction": SAT,
          "JobInvolvement": SAT, "WorkLifeBalance": {1: "Bad", 2: "Good", 3: "Better", 4: "Best"},
          "PerformanceRating": {3: "Excellent", 4: "Outstanding"}}
for c, m in DECODE.items():
    df[c + "Label"] = df[c].map(m)
    assert df[c + "Label"].notna().all(), c

df["AttritionFlag"] = (df["Attrition"] == "Yes").astype(int)
df["AgeBand"] = pd.cut(df["Age"], [0, 25, 35, 45, 55, 200], labels=["18–25", "26–35", "36–45", "46–55", "56+"]).astype(str)
df["TenureBand"] = pd.cut(df["YearsAtCompany"], [-1, 0, 2, 5, 10, 100], labels=["<1", "1–2", "3–5", "6–10", "10+"]).astype(str)
q = df["MonthlyIncome"].quantile([0.25, 0.5, 0.75]).tolist()
df["IncomeBand"] = pd.cut(df["MonthlyIncome"], [0] + q + [1e9], labels=["Q1 (lowest)", "Q2", "Q3", "Q4 (highest)"]).astype(str)
df["DistanceBand"] = pd.cut(df["DistanceFromHome"], [0, 5, 15, 100], labels=["≤5", "6–15", "16+"]).astype(str)
eng_cols = ["EnvironmentSatisfaction", "JobSatisfaction", "RelationshipSatisfaction", "WorkLifeBalance", "JobInvolvement"]
df["EngagementIndex"] = ((df[eng_cols].mean(axis=1) - 1) / 3 * 100).round(1)
df["PromotionStagnation"] = (df["YearsSinceLastPromotion"] >= 5).astype(int)
df["RoleStagnation"] = np.where(df["YearsAtCompany"] > 0, df["YearsInCurrentRole"] / df["YearsAtCompany"].replace(0, 1), 0).round(3)
med = df.groupby(["JobRole", "JobLevel"])["MonthlyIncome"].transform("median")
df["CompaRatio"] = (df["MonthlyIncome"] / med).round(3)
df["JobHopperFlag"] = (df["NumCompaniesWorked"] >= 5).astype(int)
df["ManagerChangeRecent"] = (df["YearsWithCurrManager"] <= 1).astype(int)

# ---------------------------------------------------------------- 3. model design matrix
# Gender, Age and MaritalStatus are left OUT of the risk model on purpose: the score
# guides retention conversations, so it should not rank people on protected traits.
# They are still analysed descriptively on the Demographics page.
NUM = ["LogIncome", "CompaRatio", "JobLevel", "DistanceFromHome", "NumCompaniesWorked", "TotalWorkingYears",
       "YearsAtCompany", "YearsInCurrentRole", "YearsSinceLastPromotion", "YearsWithCurrManager",
       "TrainingTimesLastYear", "PercentSalaryHike", "EnvironmentSatisfaction", "JobSatisfaction",
       "RelationshipSatisfaction", "JobInvolvement", "WorkLifeBalance", "Education", "StockOptionLevel"]
CAT = {"OverTime": ["Yes"], "BusinessTravel": ["Travel_Frequently", "Travel_Rarely"],
       "Department": ["Sales", "Human Resources"],
       "JobRole": ["Sales Representative", "Laboratory Technician", "Human Resources", "Sales Executive",
                   "Research Scientist", "Healthcare Representative", "Manufacturing Director", "Research Director"],
       "EducationField": ["Marketing", "Technical Degree", "Medical", "Human Resources", "Other"]}
df["LogIncome"] = np.log(df["MonthlyIncome"])

def design(frame, stats):
    cols = {}
    for c in NUM:
        cols[c] = (frame[c] - stats[c][0]) / stats[c][1]
    for c, levels in CAT.items():
        for lv in levels:
            cols[f"{c}={lv}"] = (frame[c] == lv).astype(float)
    return pd.DataFrame(cols)

stats = {c: (float(df[c].mean()), float(df[c].std())) for c in NUM}
X = design(df, stats)
y = df["AttritionFlag"].values
FEATS = list(X.columns)

Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, stratify=y, random_state=SEED)

lr = LogisticRegression(C=0.5, max_iter=2000)          # unweighted -> calibrated probabilities
lr.fit(Xtr, ytr)
p_lr = lr.predict_proba(Xte)[:, 1]
gb = GradientBoostingClassifier(n_estimators=300, learning_rate=0.05, max_depth=3, subsample=0.8, random_state=SEED)
gb.fit(Xtr, ytr, sample_weight=np.where(ytr == 1, (ytr == 0).sum() / ytr.sum(), 1.0))   # imbalance handling
p_gb = gb.predict_proba(Xte)[:, 1]

# Threshold for the LR: maximise F1 on the held-out set (class imbalance makes 0.5 too strict).
grid = np.round(np.arange(0.10, 0.61, 0.01), 2)
thr = float(grid[np.argmax([f1_score(yte, p_lr >= t) for t in grid])])

def scores(p, t):
    pred = (p >= t).astype(int)
    tn, fp, fn, tp = confusion_matrix(yte, pred).ravel()
    return {"auc": round(roc_auc_score(yte, p), 3), "threshold": t,
            "precision": round(precision_score(yte, pred), 3), "recall": round(recall_score(yte, pred), 3),
            "f1": round(f1_score(yte, pred), 3), "confusion": {"tn": int(tn), "fp": int(fp), "fn": int(fn), "tp": int(tp)}}

report = {"data_quality": dq, "n_train": int(len(ytr)), "n_test": int(len(yte)),
          "logistic": scores(p_lr, thr), "gbm": scores(p_gb, 0.5)}
perm = permutation_importance(gb, Xte, yte, scoring="roc_auc", n_repeats=20, random_state=SEED)
report["gbm_importance"] = sorted(([f, round(float(m), 4)] for f, m in zip(FEATS, perm.importances_mean)),
                                  key=lambda r: -r[1])[:12]

# Final LR on all rows (drives the simulator); risk scores are out-of-fold so nobody is scored by a
# model that saw their own outcome.
lr_full = LogisticRegression(C=0.5, max_iter=2000).fit(X, y)
oof = cross_val_predict(LogisticRegression(C=0.5, max_iter=2000), X, y,
                        cv=StratifiedKFold(5, shuffle=True, random_state=SEED), method="predict_proba")[:, 1]
df["FlightRiskScore"] = oof.round(4)
df["RiskBand"] = pd.cut(df["FlightRiskScore"], [-1, 0.15, 0.40, 2], labels=["Low", "Medium", "High"]).astype(str)
coefs = dict(zip(FEATS, lr_full.coef_[0]))
report["logistic_coefficients"] = sorted(([f, round(float(v), 3)] for f, v in coefs.items()), key=lambda r: -abs(r[1]))

# Per-employee top drivers = largest positive coef * (x - mean) contributions. Dummies only count when the
# employee actually has the trait; Department / JobRole / EducationField are context, not levers.
LEVER = {"OverTime": "Overtime", "BusinessTravel": "Travel",
         "LogIncome": "Pay", "CompaRatio": "Pay", "StockOptionLevel": "Pay", "PercentSalaryHike": "Pay",
         "YearsSinceLastPromotion": "Promotion", "JobLevel": "Promotion", "YearsInCurrentRole": "Promotion",
         "YearsWithCurrManager": "Manager", "RelationshipSatisfaction": "Manager", "EnvironmentSatisfaction": "Manager",
         "JobSatisfaction": "Manager", "JobInvolvement": "Manager"}
contrib = (X - X.mean()) * pd.Series(coefs)
def drivers(i):
    s = contrib.iloc[i]
    s = s[s > 0].sort_values(ascending=False)
    out = []
    for f in s.index:
        base = f.split("=")[0]
        if base in ("Department", "JobRole", "EducationField") or ("=" in f and X.iloc[i][f] == 0):
            continue
        out.append(f)
        if len(out) == 3:
            break
    return out
df["TopDrivers"] = ["|".join(drivers(i)) for i in range(len(df))]
def lever(ds):
    for d in ds.split("|") if ds else []:
        if d.split("=")[0] in LEVER:
            return LEVER[d.split("=")[0]]
    return "Stay interview"
df["SuggestedLever"] = df["TopDrivers"].map(lever)

df.drop(columns=["LogIncome"]).to_csv(HERE / "hr_enriched.csv", index=False)
(HERE / "model_report.json").write_text(json.dumps(report, indent=2))

# ---------------------------------------------------------------- 4. build dashboard
KEEP = ["EmployeeNumber", "AttritionFlag", "Age", "AgeBand", "Gender", "MaritalStatus", "Education", "EducationField",
        "Department", "JobRole", "JobLevel", "DistanceFromHome", "DistanceBand", "BusinessTravel", "OverTime",
        "MonthlyIncome", "IncomeBand", "CompaRatio", "PercentSalaryHike", "StockOptionLevel", "TotalWorkingYears",
        "NumCompaniesWorked", "YearsAtCompany", "TenureBand", "YearsInCurrentRole", "YearsSinceLastPromotion",
        "YearsWithCurrManager", "TrainingTimesLastYear", "EnvironmentSatisfaction", "JobSatisfaction",
        "RelationshipSatisfaction", "JobInvolvement", "WorkLifeBalance", "PerformanceRating", "EngagementIndex",
        "PromotionStagnation", "RoleStagnation", "JobHopperFlag", "ManagerChangeRecent", "FlightRiskScore",
        "RiskBand", "TopDrivers", "SuggestedLever"]
payload = {
    "cols": KEEP,
    "rows": df[KEEP].values.tolist(),
    "model": {"intercept": float(lr_full.intercept_[0]), "coef": {k: float(v) for k, v in coefs.items()},
              "num": NUM, "cat": CAT, "stats": stats, "incomeMedians":
              {f"{r}|{l}": float(m) for (r, l), m in df.groupby(["JobRole", "JobLevel"])["MonthlyIncome"].median().items()}},
    "report": report,
}
tpl = (HERE / "dashboard_template.html").read_text()
data_js = json.dumps(payload, separators=(",", ":"), default=lambda o: o.item() if hasattr(o, "item") else str(o))
body = tpl.replace("/*__DATA__*/null", data_js)
(HERE / "hr_attrition_dashboard.html").write_text(
    '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    "<style>body{margin:0}[hidden]{display:none!important}</style>\n</head>\n<body>\n" + body + "\n</body>\n</html>\n")

print(json.dumps({k: report[k] for k in ("logistic", "gbm")}, indent=1))
print("top GBM importance:", report["gbm_importance"][:6])
print("risk bands (current staff):", df[df.AttritionFlag == 0]["RiskBand"].value_counts().to_dict())
