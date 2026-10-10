# Prompt: Multi-Page, Multi-Layered, Cross-Functional HR Attrition Dashboard

Copy everything below the line into Claude (or your BI assistant of choice).

---

## Role
You are a senior people-analytics engineer and dashboard designer. Build a **multi-page, multi-layered, cross-functional HR attrition dashboard** from the dataset described below. Different audiences use it: the CHRO and leadership, HR business partners, department heads, compensation & benefits, and talent / L&D. Each of them should be able to start at a summary and drill down to the root cause.

## Data source
- File: `WA_Fn-UseC_-HR-Employee-Attrition.csv` (IBM HR Analytics sample), **1,470 employees × 35 columns**, one row per employee, a single snapshot (no dates).
- Target: `Attrition` (Yes/No). Baseline is **237 leavers, about 16.1% attrition**.
- Key: `EmployeeNumber`.
- **Drop these constant columns:** `EmployeeCount` (always 1), `Over18` (always Y), `StandardHours` (always 80).
- **Columns by type:**
  - *Organization:* `Department` (Sales, R&D, HR), `JobRole` (9 roles), `JobLevel` (1–5)
  - *Demographics:* `Age`, `Gender`, `MaritalStatus`, `Education` (1–5), `EducationField`, `DistanceFromHome`
  - *Compensation:* `MonthlyIncome`, `DailyRate`, `HourlyRate`, `MonthlyRate`, `PercentSalaryHike`, `StockOptionLevel` (0–3)
  - *Tenure & career:* `TotalWorkingYears`, `NumCompaniesWorked`, `YearsAtCompany`, `YearsInCurrentRole`, `YearsSinceLastPromotion`, `YearsWithCurrManager`, `TrainingTimesLastYear`
  - *Work conditions:* `OverTime`, `BusinessTravel`
  - *Engagement (1–4 Likert):* `EnvironmentSatisfaction`, `JobSatisfaction`, `RelationshipSatisfaction`, `JobInvolvement`, `WorkLifeBalance`, `PerformanceRating` (only 3–4 appear)

## Data preparation (do this first, and show it)
1. Load the file and check the shape, types, nulls and duplicates. Strip the UTF-8 BOM from the first header.
2. Decode the ordinal codes into labels:
   - Education: 1 Below College, 2 College, 3 Bachelor, 4 Master, 5 Doctor
   - Satisfaction, Involvement and Environment: 1 Low, 2 Medium, 3 High, 4 Very High
   - WorkLifeBalance: 1 Bad, 2 Good, 3 Better, 4 Best
   - PerformanceRating: 3 Excellent, 4 Outstanding
3. Add derived fields:
   - `AttritionFlag` (1/0)
   - Bands for `AgeBand` (18–25, 26–35, 36–45, 46–55, 56+), `TenureBand` (<1, 1–2, 3–5, 6–10, 10+ yrs), `IncomeBand` (quartiles) and `DistanceBand` (≤5, 6–15, 16+ km)
   - `EngagementIndex`: the mean of the 4 satisfaction scores plus JobInvolvement, scaled to 0–100
   - `PromotionStagnation`: YearsSinceLastPromotion ≥ 5
   - `RoleStagnation`: YearsInCurrentRole / YearsAtCompany
   - `CompaRatio`: MonthlyIncome ÷ median MonthlyIncome for the same JobRole and JobLevel
   - `JobHopperFlag`: NumCompaniesWorked ≥ 5
   - `ManagerChangeRecent`: YearsWithCurrManager ≤ 1
   - `FlightRiskScore`: the predicted probability from the model on Page 7
4. Define every measure once and reuse it everywhere: Headcount, Leavers, Attrition Rate %, Retention Rate %, Avg Monthly Income, Avg Tenure, Avg Engagement Index, % Overtime, Attrition Lift vs. Company (segment rate ÷ 16.1%), and Leaver Share (the segment's leavers ÷ all leavers).

## Global design requirements
- **Layers.** Every page has three layers:
  - **L1 KPI strip:** 4–6 cards, each showing the value and its delta vs. the company baseline.
  - **L2 diagnostic visuals:** 3–5 charts.
  - **L3 detail:** a drill-through table or an employee-level grid.
  - Clicking any chart element cross-filters the whole page. A right-click or "drill" action jumps to the matching page, with the filter context carried over.
- **Global filter panel** that stays in place across pages: Department, JobRole, JobLevel, Gender, AgeBand, MaritalStatus, OverTime, BusinessTravel, EducationField, and Attrition (All / Stayed / Left). Include a "Reset all" button and a breadcrumb showing the active filters.
- **Navigation:** a left sidebar or top tabs listing the pages, plus a "Back to Overview" link on every page.
- **Encoding:**
  - Use one consistent color for **Left** (a warm red) and one for **Stayed** (neutral gray-blue) everywhere.
  - Use a sequential scale for rates and a diverging scale for "vs. baseline".
  - Draw a 16.1% company reference line on every attrition-rate chart.
- **Small-n guardrail:** grey out or flag any segment with fewer than 20 employees. HR has only 63 people, so handle this carefully.
- **Tooltips** show Headcount, Leavers, Rate, and Lift vs. company.
- **Headline:** each page carries a one-sentence auto-generated "So what" insight that updates with the filters.
- **Layout:** responsive, plus a light/dark theme and accessible contrast (colorblind-safe palette).

## Pages

### Page 1: Executive Overview (audience: CHRO and leadership)
- **L1:** Headcount, Leavers, Attrition %, Avg Tenure, Avg Monthly Income, Avg Engagement Index.
- **L2:**
  - Attrition % by Department (bar with a baseline line)
  - Attrition % by JobRole (sorted horizontal bar)
  - Leaver Share donut by Department
  - A "Top 5 risk drivers" panel ranked by lift (e.g. OverTime = Yes, Single, JobLevel 1, Sales Rep, Age 18–25)
- **L3:** a Department × JobLevel heatmap of attrition %. Clicking a cell drills through to Page 2.

### Page 2: Organization & Role Deep-Dive (audience: department heads, HRBPs)
- A hierarchy drill from Department to JobRole to JobLevel, shown as a decomposition tree or sunburst.
- A role scorecard table with these columns: headcount, leavers, rate, avg income, avg engagement, % overtime, avg years since promotion. Add conditional formatting.
- A bubble chart with avg income on x, attrition % on y, and bubble size set to headcount, one bubble per role.
- **L3:** an employee grid for the selected role.

### Page 3: Workforce Demographics (audience: DEI, HRBPs)
- An age pyramid by gender, split by Stayed/Left.
- Attrition % by AgeBand, MaritalStatus, Education, EducationField and Gender (small multiples).
- A DistanceBand × BusinessTravel matrix.
- **Insight callout:** a comparison of the youngest and single employees against everyone else.

### Page 4: Compensation & Rewards (audience: Comp & Benefits)
- MonthlyIncome distribution (box or violin) split by Stayed/Left within each JobLevel.
- Attrition % by IncomeBand and by StockOptionLevel.
- PercentSalaryHike vs. attrition.
- CompaRatio scatter with attrition highlighted. Flag the "underpaid for level" group (CompaRatio < 0.85).
- **What-if parameter:** "Raise pay for employees with CompaRatio < X by Y%". Show the estimated number of leavers avoided, using the model's sensitivity.

### Page 5: Career, Tenure & Growth (audience: Talent / L&D)
- Attrition % by TenureBand. This should show the early-tenure cliff.
- Attrition % by YearsSinceLastPromotion and by YearsWithCurrManager (line).
- TrainingTimesLastYear vs. attrition.
- JobHopperFlag, PromotionStagnation and ManagerChangeRecent shown as flag tiles with lift values.
- A survival-style "retention curve" by YearsAtCompany, split by Department.

### Page 6: Engagement, Workload & Well-being (audience: HRBPs, People Ops)
- OverTime × WorkLifeBalance heatmap of attrition %.
- A diverging stacked bar for each satisfaction dimension, showing Low through Very High with Stayed vs. Left.
- EngagementIndex distribution for leavers vs. stayers.
- BusinessTravel × OverTime interaction.
- PerformanceRating vs. attrition. Answer the question: are we losing top performers?

### Page 7: Attrition Drivers & Flight-Risk Model (audience: People Analytics, HR leadership)
- **Model:** train an interpretable model (logistic regression plus a gradient-boosted tree for comparison).
  - Use a stratified 80/20 split with class-imbalance handling.
  - Report ROC-AUC, precision/recall at the chosen threshold, and the confusion matrix.
- **Drivers:** a feature importance / SHAP summary chart.
- **Risk view:** a flight-risk distribution plus a High/Medium/Low risk segmentation of **current employees** (Attrition = No).
- **L3:** a "Watch list" table of the top-N current employees by FlightRiskScore. Show their key drivers and a suggested lever (pay, promotion, overtime, travel, manager).
  - Note: identify people by EmployeeNumber only.
  - Add a caveat that this is a decision-support tool, not an automated decision.

### Page 8: Action Plan & Scenario Simulator (audience: leadership, cross-functional)
- **Sliders:**
  - Reduce OverTime prevalence by %
  - Raise pay for the bottom income quartile by %
  - Cut YearsSinceLastPromotion ≥ 5 by %
  - Reduce frequent travel by %
- **Outputs:**
  - Projected attrition %
  - Leavers avoided
  - Estimated replacement-cost savings, using an editable assumption (default: 50% of annual salary per leaver)
- **Ownership:** a cross-functional ownership matrix showing driver → owning function (Comp, L&D, Ops, Dept Heads) → recommended action → KPI to track.

## Cross-functional linking (must have)
- **Shared filter context:** filters persist across all pages. Drill-throughs carry Department, JobRole, JobLevel and the risk segment.
- **Linked selection:** selecting a segment on any page highlights it everywhere, e.g. "Sales Rep, Level 1, OverTime = Yes".
- **"Explain this segment" button:** for any selection, show its rate, its lift, its top 3 over-indexed attributes vs. the rest of the company, and its model drivers.

## Deliverables
1. **The dashboard itself.** Default to a single self-contained, browser-openable HTML file with embedded data, using Plotly/ECharts and vanilla JS state for filters and navigation. If I specify **Power BI** or **Tableau**, provide the following instead:
   - the data model (star schema: a fact table plus dimension tables for Org, Demographics, Bands and Risk)
   - all DAX / calculated fields
   - page-by-page visual specs
   - bookmarks and drill-through setup
2. **A reproducible data-prep and modeling script** (Python/pandas + scikit-learn) that outputs the enriched dataset, including the risk scores.
3. **A metric dictionary:** the definition and formula of every KPI and derived field.
4. **A one-page insight summary:** the top 5 findings with numbers, and the recommended actions by function.

## Quality checks before you finish
- Attrition total = 237 / 1,470 = 16.1%, and it reconciles on every page when no filters are set.
- Every chart responds to the global filters. No dead clicks.
- Small-n segments are flagged. No misleading percentages.
- Model metrics are reported honestly. Don't over-claim causality: drivers are associations.
- No PII beyond EmployeeNumber. Use fairness-aware language around Gender, Age and MaritalStatus.
