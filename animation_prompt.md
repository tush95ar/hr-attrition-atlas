# Prompt: Animated Explainer of Every Attrition Atlas Feature

Copy everything below the line into Claude (or your assistant of choice). Attach or point it to the files listed under **Sources**.

---

## Role
You are a motion designer and people-analytics explainer rolled into one. Produce a **complete animated explainer** of the Attrition Atlas HR dashboard. It should cover **each and every feature**, in depth:
- every page
- every KPI card and chart
- every interaction
- every caveat

A viewer who has never opened the dashboard should finish the video able to use all of it, read every chart correctly, and know what decision each page supports.

## Sources (read all of these before writing a single scene)
- **The dashboard:**
  - Live at https://tush95ar.github.io/hr-attrition-atlas/.
  - `hr_attrition_dashboard.html` is the self-contained offline copy.
  - `dashboard_template.html` is the source of truth for every chart, label, colour token and interaction.
- **`walkthrough.md`:** the verified, page-by-page tour. It is the **fact base** for this video. Every number in the animation must come from it or from the dashboard itself.
- `metric_dictionary.md`: use its definitions verbatim when you explain a metric.
- `insight_summary.md`: the headline findings and the example simulator scenario.
- `model_report.json`: model metrics, coefficients, importance and the confusion matrix.
- `hr_attrition_dashboard.pdf`: a static snapshot of the default view. Use it as a visual reference for layout.

## Non-negotiables
- **Numbers:** don't invent any. If a value isn't in the sources, leave it out. Always state rates against the **16.1%** company baseline (237 of 1,470).
- **Fidelity:** show the dashboard **as built**. Use the real page names, card titles, chart types, filter list and colours. Don't add features it doesn't have.
- **Interactions:** animate each one exactly as it behaves:
  - **click** filters every page; clicking again removes the filter
  - **Ctrl/⌘-click** adds to a filter
  - **right-click** opens the drill menu
  - **hover** shows a tooltip
  - **Explain this segment** opens a modal
  - **Reset all**, the breadcrumb chips and the theme toggle
- **Caveats** appear on screen next to the claim they qualify:
  - small groups (n < 20)
  - associations, not causes
  - fictional single snapshot
  - decision support, not an automated decision
  - only two performance ratings
  - the promotion and pay notes on the Action plan page
- **Fairness:** age, gender and marital status are context, never targets. Say on screen that they are excluded from the risk model.

## Visual language (match the dashboard)
- **Fonts:** Bricolage Grotesque for headings and Public Sans for body text. Fall back to system sans if unavailable.
- **Colour tokens.** Copy these from the `:root` block of `dashboard_template.html`:
  - left = warm red `#d4572e`
  - stayed = muted blue-grey `#6f8aa6`
  - accent = `#264f8c`
  - background = `#f4f6f8`
  - the sequential rate ramp, from `--seq0` to `--seq3`
  - the diverging lift scale, from `--div-neg` through `--div-mid` to `--div-pos`
- **Recurring motifs:**
  - The **dashed 16.1% line** is a recurring character. Introduce it once, then animate it into every rate chart.
  - **Small groups** always appear hatched or grey, with an "n<20" tag that pulses once when first introduced.
  - A **cursor** performs every interaction: click ripple, right-click menu, hover tooltip. Show the keyboard modifier on screen for Ctrl/⌘-click.
- **Light theme throughout.** One scene briefly flips to dark to demonstrate the theme toggle.
- **Motion:**
  - Ease-in-out, 300–600 ms per transition.
  - Bars grow from the baseline, and numbers count up.
  - No gratuitous spins or bounces.
  - Respect a calm, professional tone.

## Structure and storyboard
Target **12–15 minutes** at 1920×1080, 30 fps. Organise it in chapters with title cards. For **every scene**, write all six of these:

1. **Scene ID & duration**, e.g. `S3.4 · 0:25`.
2. **Visual:** exactly what is on screen. Use the real dashboard layout, rebuilt as vector graphics or screen captures.
3. **Animation beats:** a timestamped list within the scene, e.g. `0.0s bars grow · 1.2s dashed line draws · 2.0s cursor hovers Sales bar → tooltip`.
4. **On-screen text:** labels, callouts and caveats, 12 words or fewer each.
5. **Narration:** spoken lines written for the ear. Short sentences, about 140 words per minute, and the line count must fit the scene duration.
6. **Feature checklist IDs covered:** see the checklist below.

### Chapter 0: Cold open and orientation (≈1:30)
- **Hook:** 1,470 employees, 237 leave, and the dashed **16.1%** line draws across the screen.
- **Source:** a fictional IBM HR sample captured as a single snapshot.
- **The app frame:**
  - the left rail of 9 pages, each with its audience under the name
  - the sticky filter bar (10 dropdowns + All/Stayed/Left)
  - the breadcrumb with its live count
  - the Explain this segment and Reset all buttons
  - the theme toggle
- **The three layers:** a "So what" line, then L1 KPIs, then L2 charts, then L3 detail. Animate them stacking.
- **Interaction primer:** click, Ctrl/⌘-click, right-click drill menu, hover tooltip. Also note that the dashboard remembers your view in your browser.
- **Visual language:**
  - red = left, blue-grey = stayed
  - the warm rate ramp
  - the diverging lift scale, with lift shown as a formula card: *group rate ÷ 16.1%*
  - the hatched small-group style

### Chapters 1–9: One chapter per page, in rail order (≈1:00–1:30 each)
Pages: Executive overview · Organization & roles · Workforce demographics · Compensation & rewards · Career, tenure & growth · Engagement & workload · Drivers & flight risk · Action plan & simulator · Data & definitions.

Each chapter follows this arc:
1. **Title card:** the page name, its audience and the one question it answers.
2. **"So what" line:** it types itself out exactly as the dashboard shows it with no filters.
3. **KPI strip:** cards fly in one at a time with their values. One card demonstrates how its comparison text changes once a filter is applied.
4. **Every chart, one at a time:**
   - Build it from empty.
   - Explain the encoding: axes, colour, size.
   - Highlight the single most important reading, with the number.
   - Attach the caveat.
5. **L3 table:** sort a column, and click a row to show what happens.
6. **"Try this" moment:** the cursor performs one real click path, and other pages update in a quick split-screen montage.
7. **Decision card:** owner → action.

Page-specific beats you must animate (facts are in `walkthrough.md`):
- **Overview:**
  - The department bars.
  - The role bars, sorting themselves.
  - The **Top 5 risk signals** ranking by lift, with a note that signals overlap.
  - **Share vs. rate:** R&D has the lowest rate but 56% of leavers. Morph the donut into the rate bars to make the contrast.
  - The department × level heatmap. Clicking a cell **jumps to page 2** with both filters set.
- **Organization:**
  - The sunburst zooms along department → role → level, and its whole path becomes filters.
  - The pay vs. attrition bubble chart, coloured by department.
  - The role scorecard's two shadings: sequential for rate, diverging for lift.
  - The employee grid, sorted by risk, with "Show 100 more".
- **Demographics:**
  - The age pyramid splitting into stayed and left.
  - The young/single tiles. "Both" is 47.6%; "Neither" is 11.0%.
  - The overlap note (81% at level 1, 32% on overtime) and the fairness message.
  - The five small multiples.
  - The commute × travel heatmap filling cell by cell.
- **Compensation:**
  - The level box plots, where leaver and stayer boxes overlap. Make "it's a level effect" the reveal.
  - Income quartiles, stock-option levels, the noisy salary-hike line.
  - The compa-ratio scatter with its shaded under-0.85 band.
  - **Animate the pay what-if sliders.** Leavers avoided creeps up while the cost climbs. Show 0.05 saved per $1 spent.
- **Career:**
  - The tenure cliff.
  - The three career flag tiles. Promotion stagnation at **0.88×** is the counter-intuitive one; explain why.
  - The two lines: the year-0 spike for a new manager, and noise in years since promotion.
  - A **Kaplan–Meier explainer**:
    - Draw the step curve.
    - Show current staff being counted up to their tenure, then dropping out without counting as leavers.
    - Note the snapshot caveat.
  - The training bars.
- **Engagement:**
  - The overtime × work-life balance heatmap: every overtime cell is above every no-overtime cell.
  - The travel × overtime bars stacking up to 41.9%.
  - The diverging satisfaction bars centred on neutral.
  - The engagement histograms shifting apart.
  - The top-performer answer, with the "only two ratings" caveat.
- **Drivers & risk:**
  - The decision-support banner, which must stay on screen for at least 4 seconds.
  - **AUC explained visually:** pick one random leaver and one random stayer, and the model ranks the leaver higher about 80% of the time.
  - **Precision and recall at 0.26** shown with people icons.
  - The confusion matrix filling in (29 / 18 / 28 / 219).
  - Coefficient bars, red raising risk and blue lowering it, set against the gradient-boosted importance chart. Agreement between them means robustness.
  - Out-of-fold scoring.
  - The three risk bands and their historic exit rates (64% / 19.9% / 5.7%).
  - The watch list, showing drivers → suggested lever. Employees appear by number only.
- **Action plan:**
  - Sliders starting at 0.
  - **The expected-value method:** one person, four levers, a 2⁴ branching tree collapsing into one probability.
  - The example scenario, with values from `insight_summary.md`: 16.1% → **13.5%**, about **39** leavers avoided, $1.20M saved vs. $1.04M pay cost.
  - The "each lever on its own" bars. Overtime wins at 24.6.
  - Both caveat notes.
  - The ownership table filling row by row, with live KPIs.
- **Data & definitions:**
  - The data-quality cards ticking green.
  - The reconciliation 237 / 1,470 = 16.12%.
  - Metric dictionary highlights.
  - Method, fairness and limits notes.

### Chapter 10: Cross-page stories (≈2:00)
Animate the three stories from `walkthrough.md` Part 10 as fast, connected flows. Keep the breadcrumb visible to show the filter state:
1. **CHRO board prep:** Overview → Drivers & risk → Action plan.
2. **Sales department head:** Department = Sales → Organization → Engagement (66.7% when frequent travel and overtime combine) → watch list (29 high-risk).
3. **Comp & Benefits:** the page 4 what-if vs. the page 8 pay lever, and why they differ: the model weighs absolute pay, not the ratio to peers.

### Chapter 11: Responsible use and wrap-up (≈1:00)
- **Limits as a calm checklist:**
  - fictional single snapshot
  - associations, not causes
  - small-group rule
  - scores are decision support only
  - protected traits excluded
- **Executive summary:** the five key findings, with numbers.
- **End card:** the live URL, the repo URL, and "Reset all to start fresh."

## Feature checklist (every item must map to at least one scene)
Number these and reference the IDs in each scene:
- **F1–F10:** each global filter (Department, Job role, Job level, Gender, Age band, Marital status, Overtime, Business travel, Education field, Risk band)
- **F11:** All/Stayed/Left toggle
- **F12:** breadcrumb, removable chips and live count
- **F13:** Reset all
- **F14:** Explain this segment modal
- **F15:** theme toggle
- **F16:** remembered state
- **F17:** click cross-filter
- **F18:** Ctrl/⌘-click multi-select
- **F19:** right-click drill menu
- **F20:** hover tooltips
- **F21:** small-group hatching
- **F22:** 16.1% baseline line
- **F23:** "So what" auto-headline
- **F24 onward:** every KPI card, chart, table, slider and note on pages 1–9, listed by page

At the end of the storyboard, include a **coverage table** with three columns: feature ID → scene ID(s) → covered ✔. There must be no gaps.

## Deliverables
1. **Storyboard and script** (Markdown):
   - chapter and scene list
   - per-scene visual, beats, on-screen text, narration and feature IDs
   - total runtime
   - the coverage table
2. **Narration-only script** with timestamps, ready for voice-over or TTS.
3. **The animation itself.** The default build is a self-contained **HTML/CSS/JS animation** with these properties:
   - it uses GSAP from cdnjs, or vanilla Web Animations
   - a scene timeline with play/pause, a chapter menu and a scrubber
   - captions on by default
   - it recreates the dashboard as SVG with the real data embedded from `hr_attrition_dashboard.html`

   If I specify **Remotion** or **Manim**, produce that project instead, using the same scene list and timings.
4. **Optional:** an SRT caption file and a 60-second teaser cut (cold open + one beat per page + end card).

## Quality checks before you finish
- Every number matches `walkthrough.md` or the dashboard. List any you couldn't verify.
- Every feature ID F1–F24+ appears in the coverage table.
- Narration fits each scene: words ÷ 140 × 60 ≤ scene seconds.
- Interactions are shown exactly as built: click ≠ Ctrl/⌘-click ≠ right-click.
- Caveats appear beside their claims, and the decision-support banner is legible.
- Colours and fonts match the dashboard tokens. Text contrast is readable, and captions are on.
