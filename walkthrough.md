# Attrition Atlas: Complete Walkthrough

A guided tour of the Attrition Atlas dashboard: what each part shows, how to read it, how to use it, what it says today, and which decision it supports.

**Live dashboard:** https://tush95ar.github.io/hr-attrition-atlas/
**Repository:** https://github.com/tush95ar/hr-attrition-atlas
**Static snapshot:** `hr_attrition_dashboard.pdf`

Every figure below comes from the dashboard with no filters applied, or from the source files. The filtered examples in Part 10 say which filter they use.

## Contents

- [Part 0: Orientation](#part-0-orientation)
- [Part 1: Executive overview](#part-1-executive-overview)
- [Part 2: Organization & roles](#part-2-organization--roles)
- [Part 3: Workforce demographics](#part-3-workforce-demographics)
- [Part 4: Compensation & rewards](#part-4-compensation--rewards)
- [Part 5: Career, tenure & growth](#part-5-career-tenure--growth)
- [Part 6: Engagement & workload](#part-6-engagement--workload)
- [Part 7: Drivers & flight risk](#part-7-drivers--flight-risk)
- [Part 8: Action plan & simulator](#part-8-action-plan--simulator)
- [Part 9: Data & definitions](#part-9-data--definitions)
- [Part 10: Three end-to-end stories](#part-10-three-end-to-end-stories)
- [Part 11: Limits and responsible use](#part-11-limits-and-responsible-use)
- [Part 12: Quick reference](#part-12-quick-reference)

---

## Part 0: Orientation

### The data in one paragraph

- **Source:** the IBM HR Analytics Employee Attrition sample, a fictional dataset.
- **Shape:** 1,470 employees, one row each, captured as a single snapshot with no dates.
- **Outcome:** 237 people left, an attrition rate of **16.1%**. That number is the company baseline, and it reconciles on every page when no filters are set.
- **Dropped columns:** EmployeeCount (always 1), Over18 (always Y) and StandardHours (always 80). Each holds the same value in every row, so they carry no information.

### The frame of the app

**Left rail.** It lists nine pages: eight numbered pages plus *Data & definitions*. Under each page name is the audience it was built for:

| # | Page | Built for |
|---|---|---|
| 1 | Executive overview | CHRO & leadership |
| 2 | Organization & roles | Department heads & HRBPs |
| 3 | Workforce demographics | DEI & HRBPs |
| 4 | Compensation & rewards | Comp & Benefits |
| 5 | Career, tenure & growth | Talent & L&D |
| 6 | Engagement & workload | HRBPs & People Ops |
| 7 | Drivers & flight risk | People Analytics & HR leadership |
| 8 | Action plan & simulator | Leadership, cross-functional |
| · | Data & definitions | Method, checks & metric dictionary |

At the bottom of the rail is the **theme button**. It cycles through *system*, *light* and *dark*.

**Global filter bar.** It sticks to the top of the screen on every page and holds:

- **Ten dropdown filters:** Department, Job role, Job level, Gender, Age band, Marital status, Overtime, Business travel, Education field and Risk band. Each option shows how many people it would leave in view, given the other filters.
- **A status toggle:** *All / Stayed / Left*.
- **Explain this segment:** opens a summary of whatever is selected. More on this below.
- **Reset all:** clears every filter.

**Breadcrumb.** It sits under the filter bar and reads like a path, for example *All employees › Department Sales › Overtime Yes*. Every chip has an × to remove it. On the right is a live count, such as "1,470 of 1,470 in view · 237 leavers".

### Three layers on every page

Each page reads top to bottom in the same order:

1. **The "So what" line.** A one-sentence headline under the page title, marked with a red rule. It rewrites itself as filters change.
2. **L1, the KPI strip.** Six cards. With no filters each reads "Company baseline". With filters, each compares the current view with the company, such as "+13.7 pp vs company" or "+18% vs company". Red means worse than the company and green means better.
3. **L2 and L3.** First the diagnostic charts, then the detail tables.

### How to interact

| Action | What happens |
|---|---|
| **Click** a bar, cell, slice, bubble or point | Filters on that value. The filter applies to every page. Clicking the same mark again removes it. |
| **Ctrl/⌘-click** | Adds the value to the existing filter for that field, so you can select several. |
| **Right-click** | Opens a menu: *Filter this page*, or *Drill to* any other page with the selection carried over. |
| **Hover** | Shows a tooltip with headcount, leavers, attrition rate and lift vs. company. Small groups get a warning line. |
| **Explain this segment** | With filters set, shows the segment's size, rate, lift, the three attributes most over-represented compared with everyone else, and the model drivers pushing its risk up. |

**Remembered state.** The dashboard remembers your filters, page, slider positions and watch-list length in your own browser. If something looks filtered when you open it, check the breadcrumb or press **Reset all**.

### Visual language

- **Red / warm** marks people who left, and **muted blue-grey** marks people who stayed.
- **Attrition rate** uses a sequential warm scale, from pale (near 0%) to dark rust (45% and above).
- **Lift** uses a diverging scale: blue below the company rate, grey at the company rate, red above it.
  - Lift is the segment's attrition rate divided by 16.1%.
  - A lift of 2.0× means the group loses people twice as fast as the company.
- **The dashed line** on every rate chart marks the company rate of 16.1%.
- **Hatched or grey marks** are groups of fewer than 20 people. Their rates swing on one or two people, so the dashboard flags them in labels ("n<20") and tooltips, and leaves them out of driver rankings. Don't compare them.

---

## Part 1: Executive overview

**For:** the CHRO and leadership.
**Question:** how big is the problem, and where is it concentrated?

### The "So what" headline (no filters)

> 16.1% of 1,470 employees in view left. Sales Representative is the highest-attrition role at 39.8% (2.5× company). Outside job role, the strongest single signal is Tenure: <1 yrs at 2.3× the company rate.

### L1 KPIs

| Card | Value | How to read it |
|---|---|---|
| Headcount | 1,470 | With filters, shows the share of the 1,470 in view |
| Leavers | 237 | "237 = reconciled" with no filters. With filters, shows the share of all leavers |
| Attrition rate | 16.1% | With filters, shows percentage points vs. the company. Red is above the company rate, green below |
| Avg tenure | 7.0 yrs | Lower than the company often means an early-tenure population |
| Avg monthly income | $6,503 | With filters, shows % vs. the company average |
| Avg engagement index | 58 / 100 | The 0–100 index defined in Part 9 |

### Attrition by department

- **Type:** a vertical bar chart of attrition rate by department, with the dashed 16.1% line.
- **What it shows:**

| Department | Attrition | Leavers / headcount |
|---|---|---|
| Sales | **20.6%** | 92 of 446 |
| Human Resources | 19.0% | 12 of 63 |
| Research & Development | 13.8% | 133 of 961 |

- **Caveat:** HR has only 63 people. Its department-level rate is fine, but most HR sub-cells elsewhere fall under the 20-person line.

### Attrition by job role

- **Type:** a horizontal bar chart, sorted from highest to lowest rate.
- **What it shows:**
  - **Sales Representative leads at 39.8%** (33 of 83).
  - Next come Laboratory Technician (23.9%), Human Resources (23.1%), Sales Executive (17.5%) and Research Scientist (16.1%).
  - At the bottom are Healthcare Representative and Manufacturing Director (6.9% each), Manager (4.9%) and Research Director (2.5%).
- **The pattern:** junior, lower-paid roles sit at the top and senior roles at the bottom.

### Top 5 risk signals

- **What it is:** a ranked list of single attributes, sorted by lift vs. the company. Only groups of 20 or more people qualify.
- **The list today:**

| Signal | Attrition | Group size | Lift |
|---|---|---|---|
| Job role: Sales Representative | 39.8% | n=83 | 2.5× |
| Tenure: <1 yrs | 36.4% | n=44 | 2.3× |
| Age band: 18–25 | 35.8% | n=123 | 2.2× |
| Job involvement: Low | 33.7% | n=83 | 2.1× |
| Work-life balance: Bad | 31.3% | n=80 | 1.9× |

- **Why a role can top the list:** a role is just another attribute here. That is also why the headline names the strongest signal *outside* job role separately.
- **Interaction:** click any signal to filter on it.
- **Caveat:** these are single-attribute views. They overlap (many 18–25s are also in their first year), so don't add the lifts together.

### Share of leavers by department

- **Type:** a donut chart.
- **What it shows:** R&D accounts for **56%** of leavers (133), Sales 39% (92) and HR 5% (12).
- **Share is not rate.** R&D has the lowest attrition *rate* but the most leavers, because it is by far the largest department. Use the rate to find where the problem is acute, and the share to see where the volume is.

### Department × job level heatmap (L3)

- **Type:** attrition rate per cell, darker for higher rates. Cells with fewer than 20 people show "n=…" instead of a rate.
- **What it shows:**
  - **Sales level 1: 42.1%**, the hottest cell on the page.
  - HR level 1: 30.3%.
  - R&D level 1: 23.3%.
  - Above level 1, rates fall sharply. For example, R&D level 2 is 5.3% and R&D level 4 is 1.5%.
  - Sales level 5 and HR levels 2–5 are small groups.
- **Interaction:** clicking a cell sets both filters and **opens Organization & roles** for that department and level.

### Try this

- Click the **Sales Representative** bar. The headline, every KPI, and every chart on every other page narrow to those 83 people.
- Then press **Explain this segment**. It shows that this group is over-represented in:
  - age 18–25: 32.5% of them vs. 6.9% elsewhere
  - the lowest income quartile: 77.1% vs. 22.0%
  - a Marketing education: 27.7% vs. 9.8%

### Decision it supports

**Where leadership should focus attention and budget.** The answer: junior roles, mainly in Sales and the labs.

---

## Part 2: Organization & roles

**For:** department heads and HR business partners.
**Question:** which roles and levels are losing people, and how do they compare on pay, workload and progression?

### The "So what" headline

> In this view, Sales Representative loses 39.8% of staff, versus 2.5% for Research Director. Roles with lower average pay tend to sit higher on the attrition axis.

### L1 KPIs

| Card | Value |
|---|---|
| Headcount | 1,470 |
| Leavers | 237 |
| Attrition rate | 16.1% |
| Avg monthly income | $6,503 |
| Overtime share | 28% |
| Avg yrs since promotion | 2.2 yrs |

### Department → role → level sunburst

- **How to read it:**
  - The inner ring is department, the middle ring is role, and the outer ring is job level (L1–L5).
  - Segment size is headcount, and colour is attrition rate on the warm scale.
  - Small groups are greyed.
- **Interaction:** clicking a segment applies its whole path as filters. For example, clicking Sales › Sales Representative › L1 sets three filters. Remove chips from the breadcrumb to step back up.
- **What to look for:** the dark outer-ring slices under Sales and Laboratory Technician. Those are the level-1 pockets.

### Pay vs. attrition by role

- **Type:** a bubble chart. One bubble per role.
  - x = average monthly income.
  - y = attrition rate.
  - Size = headcount.
  - Colour = department: blue for R&D, green for Sales, violet for HR.
- **What it shows:** a clear downward slope.
  - Sales Representatives average **$2,626 a month at 39.8%** attrition.
  - Laboratory Technicians average $3,237 at 23.9%.
  - Managers average $17,182 at 4.9%, and Research Directors $16,034 at 2.5%.
- **Caveat:** pay, level and role move together here. Page 4 shows that *within* a level the pay gap between leavers and stayers is small.

### Role scorecard (L3)

**Columns:**
- Role, Headcount, Leavers
- **Attrition**: shaded on the sequential scale
- **Lift**: shaded on the diverging scale, blue below the company and red above
- Avg income, Avg engagement, % overtime and Avg yrs since promotion

**How to use it:**
- Click a column header to sort. Click a row to filter on that role.
- Small roles get an "n<20" pill and are dimmed.

**What it shows today:**

| Role | Attrition | Lift | Avg income | Overtime | Yrs since promotion |
|---|---|---|---|---|---|
| Sales Representative | 39.8% | 2.47× | $2,626 | 28.9% | 1.1 |
| Laboratory Technician | 23.9% | 1.48× | $3,237 | 23.9% | 1.4 |
| Human Resources | 23.1% | 1.43× | $4,236 | 25.0% | 1.3 |
| Sales Executive | 17.5% | 1.08× | $6,924 | 28.8% | 2.5 |
| Research Scientist | 16.1% | 1.00× | $3,240 | 33.2% | 1.5 |
| Manufacturing Director | 6.9% | 0.43× | $7,295 | 26.9% | 2.1 |
| Healthcare Representative | 6.9% | 0.43× | $7,529 | 28.2% | 3.0 |
| Manager | 4.9% | 0.30× | $17,182 | 26.5% | 4.8 |
| Research Director | 2.5% | 0.16× | $16,034 | 28.7% | 3.2 |

**Points to notice:**
- **Engagement barely moves across roles** (57–59), so engagement does not explain the role differences.
- **Research Scientists** have the highest overtime share (33.2%) yet sit exactly at the company rate. Their pay ($3,240) is similar to Lab Technicians', so overtime alone does not explain role-level attrition.

### Employees in view (L3)

- **What it is:** an employee-level grid.
- **Columns:**
  - Emp #, Department, Role, Level
  - Tenure, Monthly income, Compa-ratio
  - Overtime, Travel, Years since promotion
  - Engagement, Risk score, Status (Left / Stayed pill)
- **Order:** sorted by risk score, highest first.
- **Navigation:** shows 50 rows, with a *Show 100 more* button. Click any header to re-sort.

### Try this

Click the darkest outer slice of the sunburst. Then open page 7: the watch list now covers only that role and level.

### Decision it supports

**Which roles get targeted retention work first, and what kind.** For example, the pay-and-level issue for Sales Representatives is different from the workload issue for Research Scientists.

---

## Part 3: Workforce demographics

**For:** DEI and HR business partners.
**Question:** how do attrition rates differ across demographic groups, and do retention programmes reach everyone fairly?

### The "So what" headline

> Employees aged 18–25 leave at 35.8% and single employees at 25.5%, compared with 11.0% for everyone who is neither. These groups overlap with junior, lower-paid roles, so treat them as context and not as a cause.

### L1 KPIs

| Card | Value |
|---|---|
| Headcount | 1,470 |
| Attrition rate | 16.1% |
| Share aged 18–25 | 8% |
| Share single | 32% |
| Female share | 40% |
| Avg age | 36.9 |

With filters, the share cards compare the view with the company share.

### Age pyramid by gender

- **Type:** headcount per age bin from 18–24 up to 55–60. Women are to the left of the axis and men to the right. Each bar is split into stayed (blue-grey) and left (red).
- **What it shows:**
  - The bulk of the workforce sits between 30 and 39: 622 people.
  - The red share is visibly larger in the youngest bins for both genders.
  - Overall attrition is 14.8% for women (n=588) and 17.0% for men (n=882).
- **Tooltip:** shows each gender's count, leavers and rate for that age bin.

### Youngest & single employees vs. everyone else

| Group | Attrition | Group size | Lift |
|---|---|---|---|
| Aged 18–25 | 35.8% | n=123 | 2.2× |
| Single | 25.5% | n=470 | 1.6× |
| Both | **47.6%** | n=63 | |
| Neither | 11.0% | n=940 | |

The note under the tiles explains why these are context, not causes:
- **81%** of 18–25s are at job level 1.
- **32%** of them work overtime.

**Act on level, pay and workload**, not on age or marital status. Use these cuts to check that programmes reach everyone fairly. The dashboard deliberately leaves age, gender and marital status out of the risk model.

### Rate small multiples

Five bar charts, each with the dashed 16.1% line:

**Age band**

| Age band | Attrition |
|---|---|
| 18–25 | 35.8% |
| 26–35 | 19.1% |
| 36–45 | 9.2% |
| 46–55 | 11.5% |
| 56+ | 17.0% (n=47) |

**Marital status**

| Status | Attrition |
|---|---|
| Single | 25.5% |
| Married | 12.5% |
| Divorced | 10.1% |

**Gender**

| Gender | Attrition |
|---|---|
| Male | 17.0% |
| Female | 14.8% |

**Education level**

| Education | Attrition |
|---|---|
| Below College | 18.2% |
| College | 15.6% |
| Bachelor | 17.3% |
| Master | 14.6% |
| Doctor | 10.4% (n=48) |

**Education field** (horizontal)

| Field | Attrition | Note |
|---|---|---|
| Human Resources | 25.9% | Only 27 people |
| Technical Degree | 24.2% | |
| Marketing | 22.0% | |
| Life Sciences | 14.7% | |
| Medical | 13.6% | |
| Other | 13.4% | |

### Commute × business travel heatmap

- **Type:** rows are travel frequency and columns are commute distance in km.
- **What it shows:** risk rises along both axes.

| Travel | ≤5 km | 6–15 km | 16+ km |
|---|---|---|---|
| No travel | 3.2% | 8.3% | 15.4% |
| Travels rarely | 12.8% | 15.2% | 18.8% |
| Travels frequently | 22.4% | 24.4% | **30.3%** |

- **Combined effect:** frequent travel combined with a long commute is the worst pairing.

### Try this

Filter Gender = Female, then Gender = Male, and compare page 7's high-risk counts. Use that to check that retention outreach is balanced, not targeted by demographics.

### Decision it supports

**Whether programmes reach every group, and context for reading the rates.** It does not show *whom* to target.

---

## Part 4: Compensation & rewards

**For:** Comp & Benefits.
**Question:** how strongly is pay linked to leaving once level is accounted for, and what would a targeted raise buy?

### The "So what" headline

> The lowest-paid quarter of employees leaves at 29.3%, against 10.3% for the highest-paid quarter. Employees paid below 85% of their role-and-level median leave at 19.2% (n=291).

### L1 KPIs

| Card | Value |
|---|---|
| Attrition rate | 16.1% |
| Avg monthly income | $6,503 |
| Median compa-ratio | 1.00 |
| Underpaid for level (<0.85) | 291 people, 19.2% attrition |
| Avg salary hike | 15.2% |
| No stock options | 43% |

### Monthly income by job level

- **Type:** box plots. Each level has a stayed box and a left box. The box is the middle 50%, and the whiskers reach 1.5× the inter-quartile range.
- **What it shows:** within each level, the leaver and stayer boxes nearly overlap.

| Level | Median, stayed | Median, left | Leavers |
|---|---|---|---|
| 1 | $2,720 | $2,437 | 143 |
| 2 | $5,337 | $5,346 | 52 |
| 3 | $9,985 | $9,950 | 32 |
| 4 | $16,307 | $13,194 | 5 |
| 5 | $19,202 | $19,545 | 5 |

- **Caveat:** levels 4 and 5 have only 5 leavers each.
- **The lesson:** the big pay–attrition link on the overview is mostly a *level* effect. Within a level, leavers are paid only slightly less.

### What-if: raise pay for underpaid employees

**Controls:**
- **Compa-ratio threshold:** from 0.60 to 1.10. Default 0.85.
- **Raise:** from 0% to 30%. Default 10%.

**Outputs:**

| Output | Value at the defaults |
|---|---|
| Employees eligible | 291 (19.2% current attrition) |
| Estimated leavers avoided | **3.2** of 237 |
| Annual cost of raises | **$1.33M** ($4,569 per person) |
| Replacement cost avoided | **$63K**, or 0.05 saved per $1 spent |

**How it works:**
- The logistic model re-scores every eligible person with their higher pay and higher compa-ratio.
- It adds up the drop in each person's probability of leaving.
- Replacement cost uses the assumption from page 8, by default 50% of annual salary.

**How to read it:** a raise aimed at people underpaid for their level buys very little retention on its own. Run it for fairness and market reasons. Don't expect it to pay back in avoided turnover.

### Income quartile, stock options, salary hike

**Income quartile**

| Quartile | Attrition |
|---|---|
| Q1 (lowest) | **29.3%** |
| Q2 | 14.2% |
| Q3 | 10.6% |
| Q4 (highest) | 10.3% |

**Stock option level**

| Level | Attrition | Note |
|---|---|---|
| 0 | **24.4%** | 631 people, 43% of the company |
| 1 | 9.4% | |
| 2 | 7.6% | |
| 3 | 17.6% | Only 85 people, so read it loosely |

**Salary hike %**

- **Type:** a line chart of attrition at each hike from 11% to 25%. Hollow points are small groups.
- **What it shows:** no clear trend. 11% sits at 19.5%, the 14–21% hikes mostly sit at or below the company rate, and the top end (22–25%) jumps around on groups of 18–56 people.
- **The lesson:** the size of the last raise is not a useful lever here.

### Compa-ratio vs. monthly income scatter

- **Type:** one dot per employee.
  - x = compa-ratio: pay divided by the median for the same role and level.
  - y = monthly income on a log scale.
  - The shaded band on the left marks people "underpaid for level" (below 0.85). Dashed lines mark 0.85 and 1.0.
- **Interaction:** clicking a dot filters to its compa-ratio band: <0.85, 0.85–1.15 or >1.15.
- **What it shows:** the three bands differ only modestly.

| Compa-ratio band | Attrition |
|---|---|
| <0.85 | 19.2% |
| 0.85–1.15 | 15.3% |
| >1.15 | 15.4% |

### Try this

Drag the raise slider from 10% to 30%. Leavers avoided rises only slowly, while the cost rises in proportion. Then set the threshold to 1.00 to see how the cost balloons.

### Decision it supports

**Where reward spend goes.** The data favours extending equity to level-0 holders and fixing level-1 pay over across-the-board compa-ratio corrections.

---

## Part 5: Career, tenure & growth

**For:** Talent and L&D.
**Question:** when in the employee lifecycle do people leave, and does career movement matter?

### The "So what" headline

> 29.8% of employees in their first two years have left, versus 12.0% after that. That early-tenure cliff accounts for 43% of leavers in view. A recent manager change shows a similar pattern.

### L1 KPIs

| Card | Value |
|---|---|
| Avg tenure | 7.0 yrs |
| In first 2 years | 23% of staff |
| First-2-year attrition | 29.8% (+13.7 pp vs. company) |
| Avg yrs since promotion | 2.2 yrs |
| Avg trainings / yr | 2.8 |
| Attrition rate | 16.1% |

### Career flag tiles

Three clickable tiles. Each shows lift, rate and group size, and clicking one filters on the flag.

| Flag | Lift | Attrition | Group |
|---|---|---|---|
| Job hoppers (5+ prior employers) | 1.35× | 21.8% | n=308 |
| Promotion stagnation (no promotion in 5+ years) | **0.88×** | 14.2% | n=260 |
| Recent manager change (≤1 year with current manager) | **1.76×** | 28.3% | n=339 |

**Promotion stagnation is *below* the company rate in the raw data.** People waiting 5+ years tend to be long-tenured, and long tenure is protective. Page 8 returns to this.

### Attrition by tenure band

| Tenure | Attrition | Leavers / headcount |
|---|---|---|
| <1 yr | **36.4%** | 16 of 44 |
| 1–2 yrs | **28.9%** | 86 of 298 |
| 3–5 yrs | 13.8% | |
| 6–10 yrs | 12.3% | |
| 10+ yrs | 8.1% | |

This is the "early-tenure cliff".

### Years since promotion & years with current manager

- **Type:** two lines on the same percentage scale. Blue is years since last promotion and violet is years with the current manager. Hollow points are small groups.
- **Years with manager:**
  - Year 0 stands out at **32.3%**.
  - From year 1 onward the line sits between 9% and 15%.
  - Beyond year 11 the points are small groups.
- **Years since promotion:**
  - The line wanders between 4% and 21% with no steady trend: 18.9% at 0 years, 4.4% at 5, 21.1% at 7.
  - Most points beyond 8 years are small groups.
- **The lesson:** the first year with a new manager is risky. Time since promotion shows no clean pattern in the raw data.

### Retention curve by department

- **What it is:** a Kaplan–Meier estimate.
  - Each line shows the share of a department still employed after N years.
  - People who are still employed count up to their current tenure, then drop out of the calculation without counting as leavers.
  - Lines stop when fewer than 10 people remain.
- **How to read it:** a steeper early drop means people leave sooner.
- **Retention by year:**

| Department | 2 years | 5 years | 10 years |
|---|---|---|---|
| R&D | 95.0% | 90.9% | 84.0% |
| Sales | 94.5% | 86.9% | **77.6%** |
| HR | 93.7% | 84.7% | 79.1% |

- **Long run:** Sales falls to 51.9% by year 26.
- **Caveat:** the data is a snapshot with no hire or exit dates, so the curve treats current tenure as time-to-exit. Read it as a shape, not a forecast.
- **Interaction:** click a line to filter to that department.

### Trainings last year

| Trainings | Attrition | Note |
|---|---|---|
| 0 | 27.8% | n=54 |
| 1 | 12.7% | |
| 2 | 17.9% | |
| 3 | 14.1% | |
| 4 | 21.1% | |
| 5 | 11.8% | |
| 6 | 9.2% | |

The pattern is noisy. Zero trainings is the only clear outlier.

### Try this

Click the **<1 yrs** tenure bar, then open page 2. You'll see which roles new joiners leave from. Then press Explain this segment.

### Decision it supports

**Invest in onboarding and the first-year manager relationship.** Structured 90-day and 12-month check-ins, plus manager-handover plans, ahead of promotion-cycle changes.

---

## Part 6: Engagement & workload

**For:** HR business partners and People Ops.
**Question:** how do workload and well-being relate to leaving, and are we losing our best people?

### The "So what" headline

> People working overtime leave at 30.5%, 2.9× the rate of those who don't (10.4%). Leavers' engagement averages 51 versus 59 for stayers. Top performers are not leaving disproportionately: 16% of leavers were rated Outstanding, compared with 15% of stayers.

### L1 KPIs

| Card | Value |
|---|---|
| Overtime share | 28% |
| Overtime attrition | 30.5% (vs. 10.4% without) |
| Avg engagement index | 58 / 100 |
| Poor work-life balance | 5% rated "Bad" |
| Leavers rated Outstanding | 16% (stayers 15%) |
| Attrition rate | 16.1% |

### Overtime × work-life balance heatmap

| | Bad | Good | Better | Best |
|---|---|---|---|---|
| Overtime | **45.5%** | 30.8% | 28.7% | 33.3% |
| No overtime | 25.9% | 10.8% | 8.5% | 12.8% |

- **Overtime dominates:** every overtime cell (28.7% or more) is above every no-overtime cell, including "Bad" without overtime (25.9%).
- **Caveat:** "Best" work-life balance does not protect people who work overtime. Self-rated balance and actual hours measure different things.

### Business travel × overtime

- **Type:** grouped bars. Blue is no overtime and violet is overtime.

| Travel | No overtime | Overtime |
|---|---|---|
| No travel | 4.3% | 20.0% (n=35) |
| Travels rarely | 9.6% | 28.5% |
| Travels frequently | 17.3% | **41.9%** (n=86) |

- **The two factors stack:** a frequent traveller working overtime is about ten times as likely to have left as a non-traveller without overtime.

### Satisfaction profile: stayed vs. left

- **Type:** a diverging stacked bar for each survey item (Environment, Job, Relationships, Involvement, Work-life balance).
  - Each item has a Stayed row and a Left row.
  - Low and Medium extend left of zero; High and Very High extend right.
  - Leaver rows are labelled in red.
- **What it shows:**
  - Leavers answer "Low" far more often:

    | Item | Low, leavers | Low, stayers |
    |---|---|---|
    | Environment satisfaction | 30.4% | 17.2% |
    | Job satisfaction | 27.8% | 18.1% |
    | Job involvement | 11.8% | 4.5% |

  - They answer "Very High" less often. For example, 21.9% vs. 33.0% for job satisfaction.

### Engagement index distribution

- **Type:** the share of each group in 10-point bands.
- **What it shows:**
  - 15.6% of leavers score under 40, against 5.1% of stayers.
  - 11.8% of leavers score 70 or more, against 21.0% of stayers.
  - The leaver distribution is shifted left, but the two overlap heavily. Engagement alone won't pick out who leaves.

### Are we losing top performers?

- **What it shows:** Outstanding-rated employees leave at **16.4%** and Excellent-rated at **16.1%**. That is no meaningful difference.
- **Why this evidence is weak:** only two ratings exist in the data (3 = Excellent, 4 = Outstanding), so "no top-performer drain" is a weak conclusion. A richer performance signal would be needed to confirm it.

### Try this

Click the "Bad" + overtime cell. The breadcrumb shows both filters. Press Explain this segment to see the model drivers for that group.

### Decision it supports

**Workload controls ahead of perks.** Cap recurring overtime, rebalance travel, and follow up on teams that rate their environment or job satisfaction low.

---

## Part 7: Drivers & flight risk

**For:** People Analytics and HR leadership.
**Question:** which factors move the odds of leaving, and which current employees most warrant a conversation?

### The "So what" headline

> 67 current employees in view (5%) score as high flight risk. The model ranks leavers above stayers 80% of the time on held-out data. That makes it useful for deciding whom to talk to first, not for predicting who will leave. Overtime, low stock options and low satisfaction carry the most weight.

### The warning banner

The page opens with this note:

> **Decision support, not an automated decision.** Use a score to start a stay conversation, never to make pay, promotion or exit decisions about a person.

It also confirms that:
- gender, age and marital status are excluded from the model
- people are identified by employee number only

### L1 KPIs in plain language

| Card | Value | Meaning |
|---|---|---|
| ROC-AUC · logistic | **0.804** | Pick one leaver and one stayer at random from the held-out 20% (294 people). The model gives the leaver the higher score about 80% of the time. 50% would be guessing. |
| ROC-AUC · gradient boosting | 0.800 | A more flexible comparison model does no better. That supports keeping the simpler, explainable one. |
| Precision @ 0.26 | 51% | Of the people the model flags, about half actually left. |
| Recall @ 0.26 | 62% | Of the people who left, the model flagged about six in ten. |
| High-risk current staff | 67 | Out of 1,233 current employees |
| Avg risk · current staff | 11.4% | |

The 0.26 threshold maximised F1 on the test set. With only 16% leavers, a 0.5 cut-off flags too few people.

### What moves the risk score (logistic regression)

- **Type:** standardised coefficients, top 14, excluding department, role and education field.
  - Red bars raise risk and blue bars lower it.
  - For numeric features, the bar is the change in log-odds for a one-standard-deviation increase. For yes/no features, it is the change vs. the reference group.
- **Raises risk:**
  - Works overtime: **+1.75**, the largest
  - Travels frequently: +1.31
  - Travels rarely: +0.53
  - Years since promotion: +0.49
  - Job level: +0.47, once pay is held fixed
  - Years at company: +0.43
  - Prior employers: +0.42
- **Lowers risk:**
  - Monthly income (log): −0.93
  - Total working years: −0.56
  - Stock option level: −0.49
  - Environment satisfaction: −0.44
  - Job satisfaction: −0.41
  - Years in current role: −0.41
  - Job involvement: −0.39
- **Caveat:** these are associations while holding the other features fixed. Correlated features (tenure, total experience, level) can split credit in ways that look odd on their own.

### Gradient boosting: permutation importance

- **What it measures:** how much the held-out AUC drops when each feature is shuffled.
- **The ranking:**
  1. Overtime: 0.099, by far the top
  2. Stock option level: 0.041
  3. Job satisfaction: 0.026
  4. Years since promotion: 0.020
  5. Relationship satisfaction: 0.018
  6. Then total working years, frequent travel, environment satisfaction, involvement, income, level and training
- **Agreement between the models:** a different kind of model reaches the same top drivers. That makes them more credible.

### Confusion matrix (logistic @ 0.26)

| | Predicted leave | Predicted stay |
|---|---|---|
| **Left** | 29 (true positive) | 18 (missed) |
| **Stayed** | 28 (false alarm) | 219 (true negative) |

The F1 score is 0.558 for the logistic model, against 0.49 for gradient boosting at 0.5.

### Flight-risk distribution: current employees

- **Type:** a histogram of risk scores in 5-point bins. Low is blue, Medium is a blend, and High is red.
- **Out-of-fold scores:** every score comes from a model that never saw that person's outcome.
- **The bands:**
  - **Low:** under 15%
  - **Medium:** 15–40%
  - **High:** 40% and above
- **Shape:** most current staff sit in the first few bins, with a thin tail to the right.

### Risk segments

- **Current employees by band:** High **67** (5%), Medium 253 (21%), Low 913 (74%).
- **Interaction:** click a band to filter.
- **Validation from history:** across all 1,470 employees, **64%** of the High band actually left, against 19.9% of Medium and 5.7% of Low. That is strong separation.

### Watch list (L3)

**Columns:**
- Rank, Emp #, Department, Role, Level
- Risk score and Band
- **Top 3 drivers:** the features pushing this person's score above the company average
- **Suggested lever:** the first driver HR can act on (pay, promotion, overtime, travel or manager). If none applies, the lever is a stay interview.

**Size:** choose 25, 50 or 100 rows.

**Top of the list today:**

| Emp # | Role | Level | Risk | Top drivers | Lever |
|---|---|---|---|---|---|
| 913 | Research Scientist | 1 | 75% | Works overtime · Lower pay · Long since promotion | Overtime |
| 72 | Sales Executive | 2 | 75% | Works overtime · Many prior employers · Long commute | Overtime |
| 846 | Sales Executive | 2 | 71% | Works overtime · Long since promotion · No / low stock options | Overtime |
| 1961 | Sales Representative | 1 | 71% | Lower pay · Low environment satisfaction · Low job satisfaction | Pay |
| 436 | Sales Executive | 2 | 71% | Long since promotion · Works overtime · No / low stock options | Promotion |

**Levers across the 67 high-risk current employees:**

| Lever | People |
|---|---|
| Overtime | 38 |
| Pay | 15 |
| Manager | 6 |
| Travel | 5 |
| Promotion | 3 |

### Try this

Filter Department = Sales, then set the watch list to 50. Each HRBP can take their own slice into one-to-ones.

### Decision it supports

**Whom to talk to first, and what to offer.** For most high-risk people, the first conversation is about overtime.

---

## Part 8: Action plan & simulator

**For:** leadership, cross-functional.
**Question:** if we pulled these levers, roughly how much attrition would we avoid, and at what cost?

### The "So what" headline

The page opens with every lever at 0, so the headline reads:

> Move a lever to see projected attrition. Overtime is the largest single lever: 28% of people in view work overtime, and they leave at 30.5%.

Once you move a lever, it changes to the scenario result.

### Scenario levers

- **Sliders:**
  1. **Cut overtime prevalence** by 0–100%.
  2. **Raise pay for the bottom income quartile** by 0–30%. That affects 369 people paid up to $2,911 a month.
  3. **Promote people waiting 5+ years**: the share of them promoted, 0–100%.
  4. **Move frequent travellers to rare travel**: the share moved, 0–100%.
- **Input:** replacement cost per leaver, as a % of annual salary. Default 50%.
- **Reset levers** returns everything to 0.

### How the estimate works

- **Per person:** each lever applies with the chosen probability to the people it covers. For each person, the simulator works out the expected probability of leaving across every on/off combination of the levers that apply to them.
- **Leavers avoided:** the sum of each person's baseline probability minus their scenario probability.
- **Replacement cost saved:** each person's probability reduction × annual pay × the replacement-cost %.
- **Source of the effects:** the logistic model fitted on all rows.

### The example scenario

Set these levers:
- overtime cut 30%
- bottom-quartile pay +10%
- 25% of people waiting 5+ years promoted
- 25% of frequent travel cut

| Output | Result |
|---|---|
| Current attrition | 16.1% (237 leavers) |
| **Projected attrition** | **13.5%** (−2.7 pp) |
| **Leavers avoided** | **39.1** (16% fewer) |
| Replacement cost saved | **$1.20M** at 50% of salary |
| Annual cost of pay lever | $1.04M, so net ≈ +$161K |

### Leavers avoided, each lever on its own

| Lever | Leavers avoided | Replacement cost saved |
|---|---|---|
| Overtime (30%) | **24.6** | $751K |
| Travel (25%) | 5.9 | $180K |
| Promotion (25%) | 5.1 | $260K |
| Pay (+10% to Q1) | 4.8 | $66K |

The combined total is a little below the sum, because the levers overlap on the same people.

### Caveats printed on the page

1. **The pay lever doesn't pay back on replacement cost alone:** $66K saved for $1.04M spent. Once level, role and overtime are held fixed, pay level has only a modest link to leaving. Do the bottom-quartile adjustment for fairness and market reasons.
2. **Read the promotion figure with care:** in the raw data, people waiting 5+ years leave *less* often (14.2% vs. 16.5%) because they tend to be long-tenured. The model holds tenure fixed, so it credits promotion with more effect than the raw numbers show.

The general note under the levers applies to every estimate:
- Read the numbers as an order-of-magnitude guide.
- Pilot each lever, measure the KPI, and re-fit the model on new data.

### Cross-functional ownership

Each driver has one owning function, a recommended action and a KPI. The KPIs are live and follow your filters. Values with no filters:

| Driver | Owner | Recommended action | KPI (no filters) |
|---|---|---|---|
| Overtime & workload | Ops + department heads | Cap recurring overtime, rebalance staffing in Sales and lab roles | Overtime share **28%** · overtime attrition 30.5% |
| Below-market pay at entry levels | Comp & Benefits | Pay review for level 1 and compa-ratio <0.85; extend stock options to level-0 holders | Underpaid: **291** · no stock options 43% |
| Early-tenure exits (0–2 yrs) | L&D + HRBPs | 90-day and 12-month onboarding, buddy programme, stay interviews | First-2-yr attrition **29.8%** |
| Manager transitions | Department heads + HRBPs | Handover check-ins; first-year 1:1 training for managers | New-manager attrition **28.3%** |
| Frequent travel | Ops + department heads | Rotate travel load, stipends, limit consecutive trips | Frequent travellers **19%** |
| Low satisfaction & engagement | HRBPs + People Ops | Pulse-survey follow-up for low-scoring teams | Avg engagement **58** / 100 |
| Career growth | L&D + Comp | Transparent level criteria; promotion paths for Sales Reps and Lab Technicians | Avg yrs since promotion **2.2** |

### Decision it supports

**Which levers to fund and pilot, and who owns each KPI.**

---

## Part 9: Data & definitions

**For:** everyone, especially anyone checking the numbers.

### The headline

> All checks pass: 1,470 rows, no nulls, no duplicate employees, and 237 leavers (16.1%), which reconciles on every page when no filters are set.

### Data-quality cards

| Check | Result |
|---|---|
| Rows × source columns | 1,470 × 35, one row per employee |
| Nulls | 0 across all columns |
| Duplicate rows / IDs | 0 / 0. EmployeeNumber is unique |
| Constant columns dropped | 3: EmployeeCount=1, Over18=Y, StandardHours=80 |
| Header BOM | Stripped, so the first column reads "Age" |
| Reconciliation | 237 / 1,470 = 16.12% attrition |

### Metric dictionary

Every measure is defined once and reused by every chart and KPI.

**Measures:**
- **Headcount:** count of employees in the current filter.
- **Leavers:** sum of AttritionFlag.
- **Attrition rate:** leavers ÷ headcount.
- **Retention rate:** 1 − attrition rate.
- **Lift:** segment rate ÷ 16.1%.
- **Leaver share:** segment leavers ÷ all 237 leavers.

**Derived fields:**

| Field | Definition |
|---|---|
| AgeBand | 18–25, 26–35, 36–45, 46–55, 56+ |
| TenureBand | Years at company: <1, 1–2, 3–5, 6–10, 10+ |
| IncomeBand | Monthly income quartiles across all employees |
| DistanceBand | Distance from home: ≤5, 6–15, 16+ km |
| EngagementIndex | Mean of environment, job and relationship satisfaction, work-life balance and job involvement (each 1–4), rescaled as (mean − 1) ÷ 3 × 100 |
| PromotionStagnation | Years since last promotion ≥ 5 |
| RoleStagnation | Years in current role ÷ years at company |
| CompaRatio | Pay ÷ median pay for the same role and level. Below 0.85 = underpaid for level |
| JobHopperFlag | Prior employers ≥ 5 |
| ManagerChangeRecent | Years with current manager ≤ 1 |
| FlightRiskScore | Out-of-fold model probability |
| RiskBand | Low <15%, Medium 15–40%, High ≥40% |

**Simulator formulas:** see Part 8.

### Method notes

**Model.** Logistic regression with C = 0.5:
- trained on standardised numeric features plus one-hot travel, overtime, department, role and education field
- evaluated on a stratified 80/20 split
- compared against a class-weighted gradient-boosted tree
- threshold chosen by F1
- risk scores are 5-fold out-of-fold predictions

**Fairness.**
- Gender, age and marital status are excluded from the model and shown only descriptively.
- Groups under 20 people are flagged.
- HR has only 63 people, so most HR sub-cells fall below that line.

**Limits.**
- A single snapshot of fictional data with no dates, so the retention curves treat current tenure as time-to-event.
- Drivers are associations.
- Currency follows the source data.

---

## Part 10: Three end-to-end stories

### Story 1: The CHRO prepares a board update

**Filters:** none.

1. **Overview.** The headline gives the size: **16.1%, 237 leavers**.
   - The department bars and leaver-share donut show the split. Sales has the highest rate (20.6%) and R&D the most leavers (56% of them).
   - The heatmap puts the hottest pocket at **Sales level 1: 42.1%**.
2. **Drivers & flight risk.**
   - The model is reasonably good at ranking people (AUC 0.80).
   - Both models put **overtime** first.
   - **67 current employees** are high risk, and the most common lever for them is overtime (38 of 67).
   - The High band's historic exit rate of **64%** gives the board a reason to trust the bands.
3. **Action plan.**
   - Load the example scenario: projected attrition **13.5%**, about **39 leavers avoided**, **$1.20M** in replacement cost saved against $1.04M for the pay lever.
   - The "on its own" chart shows overtime does most of the work (24.6).
   - Close on the ownership table, so every driver has a named owner and KPI.

**Board message:** attrition is concentrated in junior Sales and lab roles and is most closely linked to overtime and travel. A workload-first plan could cut attrition by about a sixth.

### Story 2: The Sales department head

**Filter:** Department = Sales (446 people, 92 leavers, **20.6%**).

1. **Organization & roles.**
   - **Sales Representative: 39.8%** (n=83). 76 of the 83 are level 1.
   - Sales Executive: 17.5%. Sales Manager: 5.4% (n=37).
   - The bubble chart places Sales Reps far top-left: lowest pay, highest attrition.
2. **Engagement & workload.**
   - In Sales the travel × overtime bars sharpen: frequent travellers who work overtime left at **66.7%** (n=21), against 22.2% for frequent travellers without overtime.
   - Non-travellers without overtime left at 5.6%.
3. **Drivers & flight risk.**
   - **29 high-risk** current Sales employees (90 medium, 235 low).
   - Most common lever: overtime (16), then pay (6) and manager (5).
   - Top three: #72 and #846 (both Sales Executive, 75% and 71%), and #1961 (Sales Representative, 71%).
4. **Optional: Action plan.** With the Sales filter on, cutting overtime 30% and travel 25% avoids about **10.5** Sales leavers and saves about $379K.

**Department head's takeaway:** fix workload and travel for Sales Executives, and fix the level-1 Sales Rep proposition (pay, progression, a manager who stays).

### Story 3: Comp & Benefits review

**Filters:** none.

1. **Compensation & rewards.**
   - The level box plots show leavers paid almost the same as stayers *within* each level (L2 medians: $5,346 vs. $5,337).
   - The what-if at compa-ratio < 0.85, +10%, covers **291** people and costs **$1.33M**, but avoids only **3.2** leavers and $63K of replacement cost.
2. **Action plan, pay lever only.**
   - +10% for the bottom income quartile covers **369** people and costs **$1.04M**.
   - It avoids **4.8** leavers and $66K.
3. **Why the two differ:**
   - **The pay lever targets low absolute pay.** The model's income term (log income, −0.93) is its main pay effect, so raising the lowest earners moves risk most.
   - **The what-if targets people paid low relative to their role-and-level peers.** Only 135 of the 291 are in the bottom quartile, and the rest already earn more.
   - **Compa-ratio barely matters in the model.** Its own coefficient is small and slightly positive (+0.10), so lifting it adds nothing once absolute pay is counted.

**Takeaway:** aim money at the lowest earners and at equity for level-0 holders, and justify it on fairness and market grounds. Neither pay option pays back on replacement cost. The overtime lever is the one that does.

---

## Part 11: Limits and responsible use

- **The data:**
  - **Fictional and static.** One synthetic snapshot with no dates. Patterns illustrate a method; they aren't facts about a real company.
  - **Associations, not causes.** Every driver, coefficient and simulator result describes association in this dataset. Changing a lever in real life may behave differently.
- **Small groups:** rates on groups under 20 people are flagged for a reason. Don't rank or compare them, and be careful with any HR sub-group.
- **The risk score:**
  - **Decision support only.** Use it to decide whom to talk to first. Never use it to make pay, promotion or exit decisions about a person.
  - **Protected traits stay out.** Gender, age and marital status are excluded from scoring. Demographic pages are context for checking that programmes reach everyone fairly, never a basis for targeting.
- **Before acting on any number:**
  - confirm it against current HRIS data
  - check the group size
  - pilot the lever with a control group
  - re-fit the model on fresh data

---

## Part 12: Quick reference

### Glossary

| Term | Plain definition | Where it appears |
|---|---|---|
| Attrition rate | Share of people in view who left | Every page |
| Company rate / baseline | 237 ÷ 1,470 = 16.1% | Dashed line on rate charts |
| Lift | Group rate ÷ 16.1%. 2.0× = twice the company rate | Tooltips, Top 5 signals, scorecard, flag tiles |
| Leaver share | A group's share of all leavers | Overview donut, Leavers KPI |
| Engagement index | Five survey items rescaled to 0–100 | Overview KPI, page 6 |
| Compa-ratio | Pay ÷ median pay for the same role and level | Page 4 |
| Underpaid for level | Compa-ratio below 0.85 | Page 4, ownership table |
| Kaplan–Meier curve | Share still employed after N years, with current staff counted up to their tenure | Page 5 |
| ROC-AUC | How often the model ranks a leaver above a stayer (0.5 = chance) | Page 7 |
| Precision / recall | Share of flagged people who left / share of leavers who were flagged | Page 7 |
| Flight-risk score | Out-of-fold model probability of leaving | Page 7, employee grid |
| Risk band | Low <15%, Medium 15–40%, High ≥40% | Filter bar, page 7 |
| Small group | Fewer than 20 people, so hatched or greyed and flagged | Every chart |

### Where do I find…?

| Question | Page | Chart |
|---|---|---|
| Which role loses the most people? | 1 | Attrition by job role |
| Where do most leavers come from? | 1 | Share of leavers by department |
| Which department/level combinations are hottest? | 1 | Department × job level |
| How do roles compare on pay, overtime and promotion? | 2 | Role scorecard |
| Who exactly is in this segment? | 2 | Employees in view |
| Are younger or single staff leaving more, and why? | 3 | Youngest & single vs. everyone else |
| Does commute matter? | 3 | Commute × business travel |
| Are leavers underpaid for their level? | 4 | Monthly income by job level, compa-ratio scatter |
| What would a targeted raise buy? | 4 | What-if: raise pay |
| When in tenure do people leave? | 5 | Attrition by tenure band, retention curve |
| Does a new manager matter? | 5 | Career flags, years-with-manager line |
| How does overtime interact with work-life balance or travel? | 6 | Overtime × WLB, travel × overtime |
| Are we losing top performers? | 6 | Are we losing top performers? |
| Which factors drive risk? | 7 | Logistic coefficients, GBM importance |
| Who should we talk to first? | 7 | Watch list |
| What would a plan achieve? | 8 | Scenario levers, projected outcome |
| Who owns each driver? | 8 | Cross-functional ownership |
| How is a metric defined? | Data & definitions | Metric dictionary |

### Executive summary

Attrition stands at **16.1%** (237 of 1,470). It is concentrated in junior roles:
- Sales Representatives lose **39.8%**, and Sales level 1 **42.1%**.
- People in their first two years lose **29.8%**.

**Overtime** is the strongest and most consistent driver: 30.5% vs. 10.4%. It ranks first in both models, and it is the biggest lever in the simulator (about 25 leavers avoided from a 30% cut). It compounds with **frequent travel** (41.9% when both apply).

Pay matters mostly through **level and equity**:
- The bottom income quartile loses 29.3%.
- Employees with no stock options lose 24.4%.
- Within a level, leavers earn about the same as stayers, and pay raises alone don't pay back in avoided turnover.

A **new manager** (28.3%) and the **first year** (36.4%) are the other key moments.

The flight-risk model (AUC 0.80) flags **67** current employees as high risk, most of them with overtime as the first lever. A workload-first plan with targeted pay and travel changes could bring attrition to about **13.5%**.
