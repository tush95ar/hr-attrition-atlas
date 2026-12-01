"""Aggregate hr_enriched.csv into the compact data the explainer animation draws from."""
import json
from pathlib import Path

import numpy as np
import pandas as pd

HERE = Path(__file__).resolve().parent
df = pd.read_csv(HERE.parent / "hr_enriched.csv")
assert len(df) == 1470 and df.AttritionFlag.sum() == 237


def grp(col, order=None):
    g = df.groupby(col)["AttritionFlag"].agg(["count", "sum"])
    keys = order if order is not None else list(g.index)
    return [{"k": str(k), "n": int(g.loc[k, "count"]), "l": int(g.loc[k, "sum"]),
             "r": round(g.loc[k, "sum"] / g.loc[k, "count"] * 100, 1)} for k in keys if k in g.index]


def cell(mask):
    s = df[mask]
    return {"n": int(len(s)), "l": int(s.AttritionFlag.sum()),
            "r": round(s.AttritionFlag.mean() * 100, 1) if len(s) else 0}


DEPTS = ["Research & Development", "Sales", "Human Resources"]
TRAVEL = ["Non-Travel", "Travel_Rarely", "Travel_Frequently"]
D = {"base": round(df.AttritionFlag.mean() * 100, 1)}
D["dept"] = grp("Department", DEPTS)
D["role"] = sorted(grp("JobRole"), key=lambda x: -x["r"])
D["heatDL"] = {d: [cell((df.Department == d) & (df.JobLevel == l)) for l in range(1, 6)] for d in DEPTS}

sun = []
for d in DEPTS:
    roles = []
    for r, rr in df[df.Department == d].groupby("JobRole"):
        roles.append({"k": r, **cell((df.Department == d) & (df.JobRole == r)),
                      "lv": [{"k": int(l), **cell((df.Department == d) & (df.JobRole == r) & (df.JobLevel == l))}
                             for l in sorted(rr.JobLevel.unique())]})
    sun.append({"k": d, **cell(df.Department == d), "roles": sorted(roles, key=lambda x: -x["n"])})
D["sun"] = sun
D["bubble"] = [{"k": r, "inc": int(g.MonthlyIncome.mean()), "r": round(g.AttritionFlag.mean() * 100, 1),
                "n": int(len(g)), "d": g.Department.mode()[0]} for r, g in df.groupby("JobRole")]

bins = [(18, 24), (25, 29), (30, 34), (35, 39), (40, 44), (45, 49), (50, 54), (55, 60)]
D["pyr"] = [{"b": f"{a}–{b}", **{f"{g}{s}": int(((df.Gender == g) & (df.AttritionFlag == s) & df.Age.between(a, b)).sum())
                                  for g in ["Female", "Male"] for s in [0, 1]}} for a, b in bins]

for c, o in [("AgeBand", ["18–25", "26–35", "36–45", "46–55", "56+"]), ("MaritalStatus", ["Single", "Married", "Divorced"]),
             ("Gender", ["Female", "Male"]), ("Education", [1, 2, 3, 4, 5]), ("EducationField", None),
             ("IncomeBand", ["Q1 (lowest)", "Q2", "Q3", "Q4 (highest)"]), ("StockOptionLevel", [0, 1, 2, 3]),
             ("TenureBand", ["<1", "1–2", "3–5", "6–10", "10+"]), ("TrainingTimesLastYear", list(range(7))),
             ("PerformanceRating", [3, 4]), ("PercentSalaryHike", list(range(11, 26))), ("OverTime", ["Yes", "No"]),
             ("BusinessTravel", TRAVEL), ("JobLevel", [1, 2, 3, 4, 5])]:
    D[c] = grp(c, o)
D["EducationField"] = sorted(D["EducationField"], key=lambda x: -x["r"])
D["commute"] = {t: [cell((df.BusinessTravel == t) & (df.DistanceBand == b)) for b in ["≤5", "6–15", "16+"]] for t in TRAVEL}
D["otwlb"] = {o: [cell((df.OverTime == o) & (df.WorkLifeBalance == w)) for w in [1, 2, 3, 4]] for o in ["Yes", "No"]}
D["travot"] = {t: [cell((df.BusinessTravel == t) & (df.OverTime == o)) for o in ["No", "Yes"]] for t in TRAVEL}


def five(a):
    a = np.sort(a)
    q1, q3 = np.percentile(a, [25, 75])
    i = q3 - q1
    return [float(max(a[0], q1 - 1.5 * i)), float(q1), float(np.median(a)), float(q3), float(min(a[-1], q3 + 1.5 * i))]


D["box"] = [{"lv": l, "s": five(df[(df.JobLevel == l) & (df.AttritionFlag == 0)].MonthlyIncome.values),
             "l": five(df[(df.JobLevel == l) & (df.AttritionFlag == 1)].MonthlyIncome.values),
             "nl": int(((df.JobLevel == l) & (df.AttritionFlag == 1)).sum())} for l in range(1, 6)]
D["scatter"] = [[round(float(c), 3), int(i), int(a)] for c, i, a in df[["CompaRatio", "MonthlyIncome", "AttritionFlag"]].values]
D["compaBand"] = [cell(df.CompaRatio < 0.85), cell(df.CompaRatio.between(0.85, 1.15)), cell(df.CompaRatio > 1.15)]
D["yslp"] = [{"x": x, **cell(df.YearsSinceLastPromotion == x)} for x in range(16)]
D["ywcm"] = [{"x": x, **cell(df.YearsWithCurrManager == x)} for x in range(18)]


def km(d):
    rs = df[df.Department == d]
    s, pts = 1.0, [[0, 100.0]]
    for t in range(41):
        at = int((rs.YearsAtCompany >= t).sum())
        if at < 10:
            break
        dd = int(((rs.YearsAtCompany == t) & (rs.AttritionFlag == 1)).sum())
        s *= 1 - dd / at
        pts.append([t + 1, round(s * 100, 1)])
    return pts


D["km"] = {d: km(d) for d in DEPTS}
D["flags"] = [{"k": k, **cell(df[k] == 1)} for k in ["JobHopperFlag", "PromotionStagnation", "ManagerChangeRecent"]]
D["sat"] = {c: {s: [round(((df.AttritionFlag == a) & (df[c] == v)).sum() / (df.AttritionFlag == a).sum() * 100, 1) for v in [1, 2, 3, 4]]
                for s, a in [("Stayed", 0), ("Left", 1)]}
            for c in ["EnvironmentSatisfaction", "JobSatisfaction", "RelationshipSatisfaction", "JobInvolvement", "WorkLifeBalance"]}
eb = np.minimum(df.EngagementIndex // 10 * 10, 90)
D["eng"] = {s: [round(((df.AttritionFlag == a) & (eb == b)).sum() / (df.AttritionFlag == a).sum() * 100, 1) for b in range(0, 100, 10)]
            for s, a in [("Stayed", 0), ("Left", 1)]}
cur = df[df.AttritionFlag == 0]
D["riskHist"] = [int(((cur.FlightRiskScore * 100 >= b) & ((cur.FlightRiskScore * 100 < b + 5) | (b == 95))).sum()) for b in range(0, 100, 5)]
D["bandsCur"] = {b: int((cur.RiskBand == b).sum()) for b in ["High", "Medium", "Low"]}
D["bandsAll"] = grp("RiskBand", ["High", "Medium", "Low"])
D["report"] = json.loads((HERE.parent / "model_report.json").read_text())

(HERE / "data.json").write_text(json.dumps(D, separators=(",", ":"), ensure_ascii=False))
print("data.json", len(json.dumps(D)) // 1024, "KB")
