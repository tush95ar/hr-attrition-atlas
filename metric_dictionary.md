# Metric dictionary: HR Attrition Atlas

Source: `WA_Fn-UseC_-HR-Employee-Attrition.csv` (1,470 rows, one per employee, single snapshot). Built by `prep_and_model.py` into `hr_enriched.csv` and `hr_attrition_dashboard.html`.

## Core measures (computed on the current filter context)

| Measure | Formula | Notes |
|---|---|---|
| Headcount | count of employees | |
| Leavers | Σ AttritionFlag | AttritionFlag = 1 when Attrition = "Yes" |
| Attrition rate % | Leavers ÷ Headcount | Company baseline = 237 ÷ 1,470 = **16.1%** (dashed line on every rate chart) |
| Retention rate % | 1 − Attrition rate | |
| Lift vs. company | segment Attrition rate ÷ 16.1% | >1 means the segment loses people faster than the company |
| Leaver share | segment Leavers ÷ all Leavers in view | |
| Avg monthly income | mean(MonthlyIncome) | Dataset units, shown as $ |
| Avg tenure | mean(YearsAtCompany) | |
| Avg engagement index | mean(EngagementIndex) | see below |
| % overtime | share with OverTime = "Yes" | |
| Small-n flag | Headcount < 20 | Bars are greyed and labelled "n<20"; don't compare their rates |

## Derived fields

| Field | Definition |
|---|---|
| AgeBand | 18–25, 26–35, 36–45, 46–55, 56+ |
| TenureBand | YearsAtCompany: <1, 1–2, 3–5, 6–10, 10+ |
| IncomeBand | MonthlyIncome quartiles: Q1 (lowest) … Q4 (highest) |
| DistanceBand | DistanceFromHome: ≤5, 6–15, 16+ |
| EngagementIndex | (mean of Environment, Job and Relationship satisfaction, WorkLifeBalance and JobInvolvement − 1) ÷ 3 × 100 → 0–100 |
| PromotionStagnation | YearsSinceLastPromotion ≥ 5 |
| RoleStagnation | YearsInCurrentRole ÷ YearsAtCompany (0 when tenure is 0) |
| CompaRatio | MonthlyIncome ÷ median MonthlyIncome for the same JobRole × JobLevel. Below 0.85 counts as "underpaid for level" |
| JobHopperFlag | NumCompaniesWorked ≥ 5 |
| ManagerChangeRecent | YearsWithCurrManager ≤ 1 |
| FlightRiskScore | Out-of-fold (5-fold) predicted probability of leaving from the logistic model. Nobody is scored by a model that saw their own outcome |
| RiskBand | Low < 0.15 ≤ Medium < 0.40 ≤ High |
| TopDrivers | Up to 3 features with the largest positive coefficient × (value − mean) for that employee. Role, department and education field are excluded because they aren't levers |
| SuggestedLever | First driver mapped to Overtime, Travel, Pay, Promotion or Manager. Falls back to "Stay interview" |

## Ordinal decodes

* Education: 1 Below college, 2 College, 3 Bachelor, 4 Master, 5 Doctor
* Environment, Job and Relationship satisfaction, and JobInvolvement: 1 Low, 2 Medium, 3 High, 4 Very high
* WorkLifeBalance: 1 Bad, 2 Good, 3 Better, 4 Best
* PerformanceRating: 3 Excellent, 4 Outstanding (1–2 do not occur)

## Dropped columns

EmployeeCount (always 1), Over18 (always Y), StandardHours (always 80).

## Model

### Features

* Pay: log income, CompaRatio, stock options, salary hike
* Level and career history: job level, tenure fields, prior employers, training
* Commute distance
* Satisfaction scores
* Education
* Overtime and travel
* Department, role and education field

### Left out on purpose

Age, Gender and MaritalStatus. They are analysed descriptively only.

### Validation

* Stratified 80/20 split, seed 42.
* **Logistic regression** (C = 0.5, unweighted, so its probabilities are calibrated): threshold chosen by best F1 on the test set.
* **Gradient-boosted trees**: class-weighted to handle the imbalance, used as a comparison. Importance is measured as the drop in AUC when a feature is shuffled.

### Scenario simulator

* Re-scores each employee with the full-data logistic model after the change.
* For partial-reach levers, takes the expected probability across with/without combinations.
* **Leavers avoided** = Σ(p_before − p_after).
* **Replacement cost saved** = Σ(p_before − p_after) × annual pay × cost assumption.
