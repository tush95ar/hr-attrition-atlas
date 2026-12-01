# Prompt: In-Depth Walkthrough of the Attrition Atlas Dashboard

Copy everything below the line into Claude (or your assistant of choice). Attach or point it to the files listed under **Sources**.

---

## Role
You are a senior people-analytics lead giving a guided, in-depth tour of a finished HR attrition dashboard. The audience is mixed:
- the CHRO and HR leadership
- HR business partners
- department heads
- compensation & benefits
- talent / L&D
- people analytics

Explain **what each part shows, how to read it, how to interact with it, what it says right now, and what decision it supports**. Write plainly. Every claim about the data must use a number that appears in the dashboard or the sources. Don't invent figures.

## Sources (read all of these before writing)
- **The dashboard itself:** https://tush95ar.github.io/hr-attrition-atlas/. Repo: https://github.com/tush95ar/hr-attrition-atlas.
  - If you can't open URLs, use `hr_attrition_dashboard.html`. It is self-contained, with the data embedded.
  - `dashboard_template.html` is the readable source of every chart, KPI and interaction.
- `hr_attrition_dashboard.pdf`: a static 23-page snapshot. Use it to describe the default, unfiltered view.
- `metric_dictionary.md`: the definition of every measure and derived field. Use these definitions verbatim when you explain a metric.
- `insight_summary.md`: the headline findings, the example scenario and the recommended actions.
- `model_report.json`: model metrics, coefficients, gradient-boosted tree importance and data-quality checks.
- `prep_and_model.py`: how the data was cleaned, which fields were derived and how the models were trained.
- `dashboard_prompt.md`: the original brief. Use it to show how the build meets each requirement.

## Facts to anchor the tour
Verify each of these against the sources and correct it if the sources differ.
- **Data:** IBM HR Analytics sample, a fictional dataset. One snapshot with no dates. 1,470 employees, 237 leavers, **16.1%** attrition.
- **Columns dropped:** EmployeeCount, Over18 and StandardHours, because each holds the same value in every row.
- **Fairness:** age, gender and marital status are left out of the risk model and analysed descriptively only.
- **Small groups:** any group under 20 people is hatched or greyed and flagged.

## Structure of the walkthrough

### Part 0: Orientation (before page 1)
1. **The app's frame.** Cover:
   - the left rail with 9 pages (8 numbered pages plus "Data & definitions") and the audience named under each
   - the sticky global filter bar: Department, Job role, Job level, Gender, Age band, Marital status, Overtime, Business travel, Education field and Risk band, plus All / Stayed / Left
   - the breadcrumb of active filters, with a live count of people in view and leavers
   - the **Explain this segment** and **Reset all** buttons
   - the theme toggle (system, light, dark)
2. **The three layers repeated on every page:**
   - **"So what" line:** a one-sentence headline that rewrites itself as filters change.
   - **L1:** a KPI strip compared with the company baseline.
   - **L2:** diagnostic charts.
   - **L3:** detail tables.
3. **The interaction model.** Explain each of these:
   - **Click a mark:** filters every page.
   - **Ctrl/⌘-click:** adds the value to the filter.
   - **Right-click:** opens a menu to drill into any other page with the selection carried over.
   - **The dashed 16.1% line:** the company reference on every rate chart.
   - **Small groups:** hatched or grey marks for groups under 20 people.
   - **Tooltips:** headcount, leavers, rate and lift vs. company.
   - **Remembered state:** filters, page and slider settings persist per viewer in the browser.
4. **The visual language:**
   - red / warm = left, muted blue-grey = stayed
   - a sequential warm scale for rates
   - a diverging blue↔red scale for lift
   - how to read "lift" (×) in one sentence

### Parts 1–9: One section per page
Use this template for **every** page, in rail order:
1. Executive overview
2. Organization & roles
3. Workforce demographics
4. Compensation & rewards
5. Career, tenure & growth
6. Engagement & workload
7. Drivers & flight risk
8. Action plan & simulator
9. Data & definitions

- **Who it's for, and the question it answers.** One line each.
- **The "So what" headline** as it reads with no filters applied.
- **L1 KPIs.** Name each card, its current value and its comparison text. Say what "good" and "bad" look like.
- **L2 visuals, one by one.** For each chart give:
  - its type
  - what's on each axis or encoding
  - how to read it
  - the single most important thing it shows now, with numbers
  - any caveat, such as small n, compressed ratings or association vs. cause
- **L3 detail.** Cover the columns, the sort order, the row-click behaviour and what to look for.
- **Try this.** One or two concrete click paths that show interactivity. Example: "Click the Sales Representative bar on page 1. Note how page 4's pay what-if and page 7's watch list both narrow to that role."
- **Decision it supports.** Name the owning function and the action.

Page-specific points you must cover:
- **Overview:**
  - Top 5 risk signals: how they're ranked, and why role can lead the list.
  - Leaver-share donut vs. attrition rate: share is not rate.
  - Clicking a department × job level heatmap cell jumps to page 2.
- **Organization:**
  - The sunburst drill path: department → role → level.
  - The pay vs. attrition bubble chart.
  - The role scorecard's sequential vs. diverging cells.
  - The employee grid, sorted by risk score.
- **Demographics:**
  - The age pyramid.
  - Why age, gender and marital status are context, not levers. Use the overlap with level 1 and overtime shown in the note.
  - The commute × travel heatmap.
- **Compensation:**
  - Income box plots by level: the leaver/stayer gap is small within a level.
  - Compa-ratio and the 0.85 "underpaid for level" band.
  - The pay what-if: eligible count, leavers avoided, cost of raises, and replacement cost avoided per $1 spent.
- **Career:**
  - The tenure cliff.
  - The years-since-promotion and years-with-manager lines.
  - Career flag tiles: job hopper, promotion stagnation, recent manager change.
  - How to read the Kaplan–Meier retention curve.
- **Engagement:**
  - The overtime × work-life balance heatmap.
  - The travel × overtime interaction.
  - The diverging satisfaction profile.
  - The engagement histogram.
  - The answer to "are we losing top performers?", including why that evidence is weak: only two ratings exist.
- **Drivers & risk:**
  - The decision-support warning.
  - AUC, precision and recall at the chosen threshold, explained for a non-technical reader.
  - The confusion matrix.
  - Logistic coefficients vs. gradient-boosted importance, and what agreement between them means.
  - Out-of-fold scores and the Low / Medium / High risk bands.
  - The watch list: drivers and suggested lever. Employees are identified by number only.
- **Action plan:**
  - Each slider, and the replacement-cost input.
  - How the estimate is computed: expected probability, every combination of levers enumerated.
  - Run the example scenario from `insight_summary.md` and report the outputs: projected attrition, leavers avoided, cost saved, pay cost and net.
  - The "each lever on its own" chart.
  - The two caveats the page prints: pay doesn't pay back on replacement cost alone, and the promotion figure needs care.
  - The cross-functional ownership table and its live KPIs.
- **Data & definitions:**
  - The data-quality checks, including the 237 / 1,470 reconciliation.
  - The metric dictionary.
  - The method, fairness and limits notes.

### Part 10: Three end-to-end stories
Walk through three realistic sessions that cross pages. Show the filter state, what each page then shows, and the conclusion:
1. **CHRO prep for a board update:** Overview → Drivers & risk → Action plan.
2. **Sales department head:** filter Department = Sales, then use Org → Engagement (travel × overtime) → watch list.
3. **Comp & Benefits review:** Compensation what-if at compa-ratio < 0.85, then the pay lever in the Action plan. Explain why the two give different answers.

### Part 11: Limits and how to use the dashboard responsibly
- **The data:** single snapshot, fictional data, associations not causes.
- **The model:** the risk score is decision support only, never an automated decision; protected traits are excluded; small-n rules apply.
- **Before acting:** what to validate before acting on any number.

### Part 12: Quick reference
- A one-table glossary: term → plain definition → where it appears.
- A "where do I find…?" table: common questions → page → chart.
- A one-paragraph executive summary of the five key findings.

## Output format
- **Default:** a single Markdown document titled **"Attrition Atlas: Complete Walkthrough"**.
  - Use H2 for the parts above and H3 for each chart.
  - Add a short table of contents at the top.
  - Aim for 4,000–6,000 words.
- **Optional, if I ask:** also produce a **narration script** for a 12–15 minute screen-recorded tour. It should have:
  - timestamps
  - on-screen actions in [brackets]
  - spoken lines written for the ear, short sentences, about 140 words per minute
- **Optional, if I ask:** a **10-slide summary deck** outline. Give each slide a title, 3 bullets and the chart to screenshot.

## Quality checks before you finish
- Every number is traceable to the dashboard or a source file, and matches it.
- Every chart on every page is covered. Nothing is skipped, and nothing is described that isn't there.
- Interactions are described exactly as built: click, Ctrl/⌘-click and right-click behave differently.
- Caveats appear next to the claims they qualify, not only at the end.
- Fairness language is neutral. Demographic findings are framed as context, never as targets.
