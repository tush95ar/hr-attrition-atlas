# Attrition: top findings and actions

**Baseline:** 237 of 1,470 employees left (**16.1%**). Single snapshot; every driver below is an association, not a proven cause.

## Top 5 findings

1. **Overtime is the strongest single driver.**
   - People working overtime leave at 30.5% vs. 10.4% without it (2.9×).
   - It is the #1 feature in both models (logistic and gradient-boosted trees).
2. **Junior, low-paid roles bleed.**
   - Sales Representatives lose 39.8% (2.5× the company rate). Laboratory Technicians lose 23.9%.
   - Job level 1 loses 26.3% vs. 9.7% at level 2.
   - The lowest income quartile loses 29.3% vs. 10.3% for the highest.
   - Employees with no stock options lose 24.4% vs. 9.4% at level 1.
3. **The first two years are the cliff.**
   - Attrition is 36.4% in year one and 28.9% in years 1–2, then about 12–14%.
   - A recent manager change (≤1 year with the current manager) goes with 28.3% attrition.
4. **Workload and well-being.**
   - "Bad" work-life balance: 31.2%.
   - Frequent travel: 24.9% vs. 8.0% for non-travellers.
   - Leavers average an engagement index of 51.4 vs. 58.9 for stayers.
5. **Performance doesn't protect retention.**
   - "Outstanding" performers leave at 16.4%, the same as "Excellent" (16.1%).
   - Promotion stagnation (5+ years since promotion) is *not* linked to higher attrition here (14.2%). Early-career exits dominate.

**Demographic context:** employees aged 18–25 (35.8%) and single employees (25.5%) leave most. They overlap heavily with level-1 and low-pay roles, so act on pay and level, not on demographics. These traits are excluded from the risk model.

## Model

- **Logistic regression** (used for the scores):
  - ROC-AUC 0.80 on the 20% held-out set
  - At threshold 0.26: precision 51%, recall 62% (29 of 47 test leavers caught)
- **Gradient-boosted trees** (comparison): AUC 0.80
- **Current employees by flight risk:** 67 High, 253 Medium, 913 Low
- **Validation:** the High band's historic exit rate is 64%, against 5.7% for Low.

## Recommended actions by function

| Function | Action | KPI |
|---|---|---|
| Operations + department heads | Cap sustained overtime and fund backfill in Sales and the labs | % on overtime; attrition among overtime workers |
| Compensation & benefits | Market adjustment for the bottom quartile; stock grants for level-0 holders in level-1/2 roles | Q1 attrition; % with compa-ratio < 0.85 |
| Talent acquisition + L&D | Structured onboarding with 90-day and 1-year stay interviews | Attrition in the first 2 years |
| HR business partners | Manager-transition handover; stay interviews for High-risk employees | Attrition with ≤1 yr under the current manager; High-risk count |
| Sales leadership | Rotate travel; cover accounts virtually first | Attrition among frequent travellers |

**Example scenario (set these sliders on page 8, which opens with every lever at 0):**

- **Levers:** overtime cut 30%, bottom-quartile pay +10%, 25% of stagnant people promoted, 25% of frequent travel cut
- **Result:** attrition falls from 16.1% to about 13.5% (≈39 fewer leavers)
- **Money:** ≈$1.2M in avoided replacement cost (at 50% of annual pay), against ≈$1.0M per year for the raise
- **By lever, each on its own:** overtime ≈25 leavers, travel ≈6, promotion ≈5, pay ≈5. Overtime carries most of the effect.
- **Pay on its own doesn't pay back on replacement cost:** about $66K saved for $1.04M spent. Once level, role and overtime are held fixed, pay level has only a modest link to leaving. Do the bottom-quartile adjustment for fairness and market reasons, and target it at compa-ratio < 0.85 rather than across the board.
- **Read the promotion figure with care:** in the raw data stagnant employees leave *less* (14.2% vs 16.5%) because they are long-tenured. Holding tenure fixed, the model links longer waits to higher risk, so the lever's estimate depends on that adjustment.
