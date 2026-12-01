# Attrition Atlas

An eight-page, cross-functional HR attrition dashboard built on the IBM HR Analytics Employee Attrition sample (1,470 employees, 237 leavers, 16.1% attrition).

**Live dashboard:** https://tush95ar.github.io/hr-attrition-atlas/
**PDF snapshot:** [hr_attrition_dashboard.pdf](hr_attrition_dashboard.pdf) has linked contents, a link strip on every section and bookmarks.
**Guided tour:** [walkthrough.md](walkthrough.md) goes through every page and chart in depth. It was generated from [walkthrough_prompt.md](walkthrough_prompt.md).
**Animated explainer:** https://tush95ar.github.io/hr-attrition-atlas/animation/explainer.html is a 20-minute captioned animation of every feature, in 12 chapters. The storyboard, narration script and captions are in [animation/](animation/). It was generated from [animation_prompt.md](animation_prompt.md).

## Pages

| # | Page | Audience |
|---|---|---|
| 1 | Executive overview | CHRO & leadership |
| 2 | Organization & roles | Department heads & HRBPs |
| 3 | Workforce demographics | DEI & HRBPs |
| 4 | Compensation & rewards (with a pay-raise what-if) | Comp & Benefits |
| 5 | Career, tenure & growth (with a retention curve) | Talent & L&D |
| 6 | Engagement & workload | HRBPs & People Ops |
| 7 | Drivers & flight risk (model, watch list) | People Analytics |
| 8 | Action plan & scenario simulator | Leadership, cross-functional |
| · | Data & definitions | Everyone |

Every page has three layers:

- **L1:** KPIs compared with the company baseline.
- **L2:** diagnostic charts.
- **L3:** a detail table.

**Filters and linking:**

- Global filters persist across pages.
- Clicking a chart mark cross-filters every page.
- Right-click drills through to another page.
- "Explain this segment" summarises any selection.
- Groups under 20 people are flagged.

## Key findings

- **Overtime is the strongest driver:** people working overtime leave at 30.5% vs. 10.4% without it.
- **Junior, low-paid roles lose the most:** Sales Representatives 39.8%, the lowest income quartile 29.3%, no stock options 24.4%.
- **The first two years are the cliff:** 36.4% leave in year one.
- **Flight-risk model:** logistic regression, ROC-AUC 0.80 on held-out data. Age, gender and marital status are excluded from the model.

See [insight_summary.md](insight_summary.md) for the full write-up and [metric_dictionary.md](metric_dictionary.md) for every definition.

## Files

| File | What it is |
|---|---|
| `hr_attrition_dashboard.html` | The dashboard: one self-contained file with the data embedded |
| `dashboard_template.html` | Dashboard source; `prep_and_model.py` injects the data into it |
| `prep_and_model.py` | Data checks, feature engineering, models, dashboard build |
| `hr_enriched.csv` | Source data plus derived fields and risk scores |
| `model_report.json` | Model metrics, coefficients and feature importance |
| `export_pdf.cjs` | Exports the PDF snapshot with headless Chrome |
| `dashboard_prompt.md` | The prompt the dashboard was built from |
| `WA_Fn-UseC_-HR-Employee-Attrition.csv` | Source data |

## Rebuild

Rebuild the dashboard:

```bash
pip install pandas scikit-learn
python prep_and_model.py          # writes hr_enriched.csv, model_report.json, hr_attrition_dashboard.html
```

Re-export the PDF:

1. Serve the folder:

   ```bash
   python -m http.server 8791
   ```

2. In a second terminal, run the exporter. It needs Google Chrome installed.

   ```bash
   npm i puppeteer-core@24
   node export_pdf.cjs http://127.0.0.1:8791/hr_attrition_dashboard.html
   ```

## Data and caveats

- **Source:** IBM HR Analytics Employee Attrition & Performance sample, a fictional dataset created by IBM data scientists and widely shared on Kaggle.
- **Snapshot:** it is a single snapshot with no dates.
- **Associations, not causes:** every driver is an association.
- **Decision support only:** the risk scores and simulators are decision support, not automated decisions.
