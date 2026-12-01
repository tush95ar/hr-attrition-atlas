# Attrition Atlas Explainer: Storyboard & Script

An animated explainer covering every feature of the Attrition Atlas dashboard.

- **Runtime:** 20:15 (71 scenes, 1920×1080)
- **Player:** `attrition_atlas_explainer.html` (GSAP timeline, chapter menu, scrubber, captions on by default)
- **Fact base:** every number comes from `walkthrough.md`, the live dashboard, or `data.json` (aggregated from `hr_enriched.csv` and `model_report.json`)
- **Narration fit:** every scene passes words ÷ 140 × 60 ≤ duration − 0.6s (numbers counted as three spoken words)

## Chapters

| Chapter | Starts | Runtime |
|---|---|---|
| 0 · Orientation | 0:00 | 2:49 |
| 1 · Executive overview | 2:49 | 1:46 |
| 2 · Organization & roles | 4:35 | 1:32 |
| 3 · Workforce demographics | 6:07 | 1:28 |
| 4 · Compensation & rewards | 7:35 | 1:45 |
| 5 · Career, tenure & growth | 9:20 | 1:52 |
| 6 · Engagement & workload | 11:12 | 1:40 |
| 7 · Drivers & flight risk | 12:52 | 2:18 |
| 8 · Action plan & simulator | 15:10 | 1:50 |
| 9 · Data & definitions | 17:00 | 0:41 |
| 10 · Cross-page stories | 17:41 | 1:37 |
| 11 · Responsible use & wrap-up | 19:18 | 0:57 |

## 0 · Orientation

### S0.1 · 0:00–0:16 (16s)

**Visual:** Black-on-light cold open: a field of 1,470 dots; 237 turn red; the dashed 16.1% line draws across.

**Animation beats:**
- 0.3s 1,470 counter + dot field fades in
- 3.0s 237 dots turn red, leaver counter counts up
- 6.5s dashed 16.1% line draws, label appears
- 9.0s title 'Attrition Atlas' rises

**On-screen text:** “1,470 employees” · “237 left” · “16.1% company rate” · “Attrition Atlas”

**Narration** (34 spoken words, needs 14.6s):
> 1,470 employees. 237 of them left. That is 16.1 percent, and this dashed line marks it on every chart you are about to see. Welcome to Attrition Atlas.

**Features:** F22

### S0.2 · 0:16–0:31 (15s)

**Visual:** Source card: IBM HR Analytics sample, fictional, single snapshot; three constant columns crossed out.

**Animation beats:**
- 0.3s source card slides in
- 3.0s 'fictional' and 'single snapshot' tags pop
- 6.0s three column chips appear and are struck through

**On-screen text:** “IBM HR Analytics sample” · “Fictional · one snapshot · no dates” · “Dropped: EmployeeCount, Over18, StandardHours”

**Narration** (33 spoken words, needs 14.1s):
> The data is the IBM HR Analytics sample. It is fictional and captured as a single snapshot with no dates. Three columns held the same value in every row, so they were dropped.

**Features:** F74

### S0.3 · 0:31–0:46 (15s)

**Visual:** The dashboard frame: left rail with 9 pages and their audiences highlights one by one; 'Back to Overview' link shown.

**Animation beats:**
- 0.2s rail slides in from left
- 1.5s each page item highlights in turn
- 11s 'Back to Overview' link pulses on a page header

**On-screen text:** “9 pages” · “Each names its audience” · “← Back to Overview on every page”

**Narration** (33 spoken words, needs 14.1s):
> The left rail lists nine pages: eight numbered pages plus Data and definitions. Under each name is the audience it was built for. Every page also has a link back to the overview.

**Features:** F75

### S0.4 · 0:46–1:05 (19s)

**Visual:** Sticky filter bar with ten dropdowns and the All/Stayed/Left toggle; the Department dropdown opens showing option counts; the status toggle flips.

**Animation beats:**
- 0.3s filter bar assembles chip by chip
- 6.0s cursor opens Department dropdown → counts 961 / 446 / 63
- 11s cursor toggles Stayed then back to All

**On-screen text:** “10 global filters” · “Counts show who remains in view” · “All · Stayed · Left”

**Narration** (40 spoken words, needs 17.1s):
> A filter bar sticks to the top of every page. It holds ten filters, from department to risk band. Each option shows how many people it would leave in view. The status toggle switches between all employees, stayers and leavers.

**Features:** F1, F2, F3, F4, F5, F6, F7, F8, F9, F10, F11

### S0.5 · 1:05–1:22 (17s)

**Visual:** Breadcrumb builds as filters are added; live count updates; one chip is removed with ×; Reset all clears everything.

**Animation beats:**
- 0.5s breadcrumb 'All employees' with 1,470 of 1,470
- 2.5s chip Department Sales → count 446
- 5.0s chip Overtime Yes → count 128
- 8.0s × removes Overtime → 446
- 10.5s Reset all → 1,470

**On-screen text:** “All employees › Department Sales › Overtime Yes” · “Live count of people in view” · “× removes one filter · Reset all clears”

**Narration** (36 spoken words, needs 15.4s):
> Below the bar, a breadcrumb lists every active filter, with a live count of people and leavers in view. Click the cross on a chip to remove one filter, or press Reset all to start fresh.

**Features:** F12, F13

### S0.6 · 1:22–1:37 (15s)

**Visual:** Exploded page: the 'So what' line, L1 KPI strip, L2 chart grid and L3 table stack into a page.

**Animation beats:**
- 0.3s So-what line types itself
- 3.5s L1 KPI strip slides in
- 6.5s L2 chart blocks slide in
- 9.5s L3 table slides in
- 11.5s layer labels highlight

**On-screen text:** “So what: the headline that rewrites itself” · “L1 · KPIs vs company” · “L2 · diagnostic charts” · “L3 · detail tables”

**Narration** (30 spoken words, needs 12.9s):
> Every page reads the same way. A So what line gives the headline and rewrites itself when you filter. Then the KPI strip, then diagnostic charts, then a detail table.

**Features:** F23

### S0.7 · 1:37–2:03 (26s)

**Visual:** A role bar chart used as a playground: hover shows a tooltip; click filters (chip appears); Ctrl/⌘-click adds a second value; right-click opens the drill menu.

**Animation beats:**
- 1.0s hover Sales Representative → tooltip with headcount, leavers, rate, lift
- 6.0s click → chip 'Job role: Sales Representative', other bars dim
- 11s ⌘/Ctrl badge + click Laboratory Technician → chip shows 2 selected
- 17s right-click → menu: Filter this page / Drill to 1–8
- 21s menu item 'Drill to 7. Drivers & flight risk' highlights

**On-screen text:** “Hover = tooltip” · “Click = filter every page” · “Ctrl/⌘-click = add to filter” · “Right-click = drill menu”

**Narration** (48 spoken words, needs 20.6s):
> Four interactions run the whole dashboard. Hover a mark for a tooltip with headcount, leavers, rate and lift. Click it to filter every page, and click again to remove it. Hold Control or Command to add more values. Right-click to drill into any other page with your selection.

**Features:** F17, F18, F19, F20

### S0.8 · 2:03–2:25 (22s)

**Visual:** Explain this segment modal for Job role = Sales Representative; then the theme button cycles system → light → dark (stage mini-panel flips dark) and back; a browser icon shows remembered state.

**Animation beats:**
- 0.5s cursor presses Explain this segment
- 1.5s modal: headcount 83, rate 39.8%, lift 2.47×; over-represented list; model drivers
- 11s theme button cycles; mini dashboard panel flips to dark and back
- 17s 'Remembered in your browser' badge; Reset all hint

**On-screen text:** “Explain this segment” · “Theme: system · light · dark” · “Your view is remembered in this browser”

**Narration** (47 spoken words, needs 20.1s):
> With a selection set, Explain this segment shows its size, rate and lift, the three traits most over-represented compared with everyone else, and the model drivers pushing its risk up. The theme button cycles system, light and dark. And the dashboard remembers your view in your browser.

**Features:** F14, F15, F16

### S0.9 · 2:25–2:49 (24s)

**Visual:** Visual language board: red = left, blue-grey = stayed; sequential rate ramp 0→45%; diverging lift scale with formula card; hatched small-group bar with pulsing 'n<20'.

**Animation beats:**
- 0.3s Left / Stayed swatches
- 4s rate ramp sweeps 0% → 45%+
- 8s lift formula card: group rate ÷ 16.1%; diverging scale blue ← grey → red
- 15s hatched bar + 'n<20' tag pulses
- 19s dashed 16.1% line reprise

**On-screen text:** “Red = left · blue-grey = stayed” · “Warm ramp = attrition rate” · “Lift = group rate ÷ 16.1%” · “Hatched = fewer than 20 people”

**Narration** (53 spoken words, needs 22.7s):
> Red means people who left, blue grey means people who stayed. A warm ramp shows attrition rate. Lift is a group's rate divided by 16.1 percent, so two times means twice the company rate, on a scale from blue to red. Hatched grey marks groups under twenty people. Never compare them.

**Features:** F21, F22

## 1 · Executive overview

### S1.1 · 2:49–2:57 (8s)

**Visual:** Title card with rail, page 1 highlighted.

**Animation beats:**
- 0.2s kicker, title, audience and question rise

**On-screen text:** “Executive overview” · “For CHRO & leadership” · “How big is the problem, and where is it concentrated?”

**Narration** (15 spoken words, needs 6.4s):
> Page one, the executive overview, answers one question. How big is the problem, and where?

**Features:** F75

### S1.2 · 2:57–3:13 (16s)

**Visual:** So-what line types out; six KPI cards fly in; the Attrition card demonstrates the filtered comparison (Sales → 20.6%, +4.5 pp).

**Animation beats:**
- 0.3s So-what types
- 3.6s six KPI cards fly in
- 8.0s filter chip Department Sales; Attrition card counts to 20.6% with '+4.5 pp vs company' in red

**On-screen text:** “So what: 16.1% left; Sales Representative 39.8%; Tenure <1 yr 2.3×” · “Headcount · Leavers · Attrition · Tenure · Income · Engagement”

**Narration** (34 spoken words, needs 14.6s):
> The headline names the hot spots: Sales Representatives and first-year staff. With a filter set, each card compares the view with the company. Sales reads 20.6 percent, 4.5 points above.

**Features:** F23, F24

### S1.3 · 3:13–3:28 (15s)

**Visual:** Attrition by department bars grow; dashed line draws; Sales bar highlighted; HR small-headcount caveat.

**Animation beats:**
- 0.3s bars grow
- 1.8s 16.1% line draws
- 4.0s Sales 20.6% highlights
- 8.0s HR caveat chip

**On-screen text:** “Sales 20.6% · HR 19.0% · R&D 13.8%” · “HR has only 63 people”

**Narration** (32 spoken words, needs 13.7s):
> By department, Sales runs highest at 20.6 percent, and R and D lowest. HR has only 63 people, so most of its sub-groups fall under the small-group line.

**Features:** F25, F22

### S1.4 · 3:28–3:42 (14s)

**Visual:** Role bars grow unsorted, then re-sort high to low; top three labelled.

**Animation beats:**
- 0.3s bars grow in alphabetical order
- 4.0s bars slide into descending order
- 7.0s Sales Representative 39.8% and Research Director 2.5% labelled

**On-screen text:** “Sales Representative 39.8%” · “Research Director 2.5%” · “Junior, lower-paid roles at the top”

**Narration** (30 spoken words, needs 12.9s):
> By role, the bars sort themselves from high to low. Sales Representatives lose 39.8 percent. Research Directors lose 2.5. Junior, lower-paid roles sit at the top.

**Features:** F26

### S1.5 · 3:42–3:59 (17s)

**Visual:** Top 5 risk signals list ranks itself by lift; overlap caveat links Age 18–25 and Tenure <1.

**Animation beats:**
- 0.3s five rows slide in ranked by lift
- 5s lift bars fill
- 9s cursor clicks a signal → filter chip
- 12s overlap caveat

**On-screen text:** “Ranked by lift, n ≥ 20” · “Click a signal to filter” · “Signals overlap: don't add lifts”

**Narration** (37 spoken words, needs 15.9s):
> Top five risk signals ranks single traits by lift, using only groups of twenty or more. Sales Representatives lead, then first-year tenure and the youngest staff. Click one to filter. They overlap, so never add the lifts.

**Features:** F27, F17

### S1.6 · 3:59–4:16 (17s)

**Visual:** Leaver-share donut sweeps in (R&D 56%, Sales 39%, HR 5%) beside the rate bars; a 'share ≠ rate' comparison links R&D's big slice to its short bar.

**Animation beats:**
- 0.3s donut sweeps
- 4s rate bars appear beside it
- 7s R&D slice and R&D bar both highlight
- 10s 'Share is not rate' card

**On-screen text:** “R&D: 56% of leavers” · “…but the lowest rate, 13.8%” · “Share = volume · Rate = intensity”

**Narration** (37 spoken words, needs 15.9s):
> The donut shows each department's share of leavers. R and D has most of them, yet the lowest rate, because it is the largest department. Rate shows where it is acute. Share shows where the volume is.

**Features:** F28

### S1.7 · 4:16–4:35 (19s)

**Visual:** Department × job level heatmap fills cell by cell; small cells show n=…; cursor clicks Sales L1 (42.1%) → transition to page 2 with two chips; decision card.

**Animation beats:**
- 0.3s cells fill row by row
- 4s Sales L1 42.1% pulses
- 7s cursor clicks Sales L1
- 8s rail switches to page 2, chips Department Sales + Job level 1
- 12.5s decision card

**On-screen text:** “Sales level 1: 42.1%” · “n=… = fewer than 20 people” · “Click a cell → opens Organization & roles”

**Narration** (42 spoken words, needs 18.0s):
> The heatmap crosses department with job level. Sales level one is the hottest cell at 42.1 percent. Small cells show their headcount instead of a rate. Click a cell and the dashboard jumps to page two, with both filters set.

**Features:** F29, F21, F19

## 2 · Organization & roles

### S2.1 · 4:35–4:43 (8s)

**Visual:** Title card, page 2 highlighted.

**Animation beats:**
- 0.2s title rises

**On-screen text:** “Organization & roles” · “Which roles and levels lose people?”

**Narration** (16 spoken words, needs 6.9s):
> Page two, organization and roles, is for department heads. Which roles and levels are losing people?

**Features:** F75

### S2.2 · 4:43–4:56 (13s)

**Visual:** So-what types; six KPI cards fly in.

**Animation beats:**
- 0.3s So-what
- 3.6s KPI strip

**On-screen text:** “Sales Representative 39.8% vs Research Director 2.5%” · “Overtime share 28% · Yrs since promotion 2.2”

**Narration** (28 spoken words, needs 12.0s):
> The headline contrasts Sales Representatives at 39.8 percent with Research Directors at 2.5. The KPI strip adds pay, overtime share and years since promotion.

**Features:** F23, F30

### S2.3 · 4:56–5:13 (17s)

**Visual:** Sunburst builds ring by ring (department → role → level), coloured by attrition rate; a path is clicked and becomes three filter chips.

**Animation beats:**
- 0.3s inner ring (departments)
- 2.0s middle ring (roles)
- 3.8s outer ring (levels)
- 8s cursor clicks Sales › Sales Representative › L1
- 9s three chips appear

**On-screen text:** “Size = headcount · colour = attrition rate” · “Click a segment → its whole path becomes filters”

**Narration** (37 spoken words, needs 15.9s):
> The sunburst nests department, role and level. Size is headcount and colour is attrition rate. Dark outer slices under Sales and the labs are the level one pockets. Clicking a segment applies its whole path as filters.

**Features:** F31, F17

### S2.4 · 5:13–5:28 (15s)

**Visual:** Bubble chart: x = avg income, y = attrition, size = headcount, colour = department; a trend arrow sweeps top-left to bottom-right.

**Animation beats:**
- 0.3s axes draw
- 1.2s bubbles pop
- 5s Sales Representative bubble labelled $2,626 · 39.8%
- 8s Manager $17,182 · 4.9%
- 10.5s caveat: within a level the gap is small (page 4)

**On-screen text:** “Lowest pay, highest attrition” · “Pay, level and role move together”

**Narration** (33 spoken words, needs 14.1s):
> Pay against attrition, one bubble per role. The lowest-paid roles sit top left with the highest attrition, and managers sit bottom right. But pay, level and role move together. Page four untangles them.

**Features:** F32

### S2.5 · 5:28–5:49 (21s)

**Visual:** Role scorecard table: rate cells shaded on the sequential ramp, lift cells on the diverging scale; header click re-sorts; row click filters.

**Animation beats:**
- 0.3s header + rows slide in
- 3s rate cells shade (sequential)
- 5s lift cells shade (diverging)
- 9s cursor clicks 'Yrs since promo' header → sort arrow
- 12s cursor clicks Research Scientist row → chip; note on overtime 33.2%

**On-screen text:** “Attrition = sequential · Lift = diverging” · “Click a header to sort · click a row to filter” · “Research Scientists: most overtime (33.2%), company-average attrition”

**Narration** (46 spoken words, needs 19.7s):
> The role scorecard puts every measure side by side. Attrition is shaded on the warm ramp, lift on the blue to red scale. Click a header to sort and a row to filter. Research Scientists work the most overtime yet sit exactly at the company rate.

**Features:** F33, F17

### S2.6 · 5:49–6:07 (18s)

**Visual:** Employee grid sorted by risk score with status pills; 'Show 100 more' button; Try-this montage: page 7 watch list narrows; decision card.

**Animation beats:**
- 0.3s grid rows slide in, risk column highlighted
- 4s cursor clicks 'Show 100 more'
- 7s split-screen: watch list filtered to the same role
- 10.5s decision card

**On-screen text:** “Employees in view · sorted by risk” · “Show 100 more” · “Filters carry to every page”

**Narration** (40 spoken words, needs 17.1s):
> The employee grid lists everyone in view, highest risk first, fifty rows at a time. Filter a role here and page seven's watch list narrows to the same people. Decision: target retention by role, not with one programme for all.

**Features:** F34, F17

## 3 · Workforce demographics

### S3.1 · 6:07–6:15 (8s)

**Visual:** Title card, page 3 highlighted.

**Animation beats:**
- 0.2s title rises

**On-screen text:** “Workforce demographics” · “Do programmes reach everyone fairly?”

**Narration** (16 spoken words, needs 6.9s):
> Page three, workforce demographics, is for DEI and HR partners. Do our programmes reach everyone fairly?

**Features:** F75

### S3.2 · 6:15–6:26 (11s)

**Visual:** So-what types; KPI strip (share cards compare with company).

**Animation beats:**
- 0.3s So-what
- 3.6s KPI strip

**On-screen text:** “18–25: 35.8% · Single: 25.5% · Neither: 11.0%” · “Context, not cause”

**Narration** (23 spoken words, needs 9.9s):
> The youngest and the single employees leave far more often than everyone else. The headline itself says: treat these as context, not cause.

**Features:** F23, F35

### S3.3 · 6:26–6:43 (17s)

**Visual:** Age pyramid: women left, men right; each bar splits into stayed (blue-grey) and left (red).

**Animation beats:**
- 0.3s stayed bars grow outward from the axis
- 3.5s red 'left' segments extend
- 7s callout: 622 people aged 30–39; red share largest in the youngest bins

**On-screen text:** “← Female · Male →” · “Women 14.8% · Men 17.0%” · “Youngest bins: biggest red share”

**Narration** (36 spoken words, needs 15.4s):
> The age pyramid puts women on the left and men on the right, split into stayed and left. Most people are in their thirties. The red share is largest in the youngest bins, for both genders.

**Features:** F36

### S3.4 · 6:43–7:03 (20s)

**Visual:** Four tiles: Aged 18–25 35.8%, Single 25.5%, Both 47.6%, Neither 11.0%; overlap note (81% at level 1, 32% overtime); fairness banner.

**Animation beats:**
- 0.3s four tiles count up
- 6s overlap note: 81% level 1 · 32% overtime
- 11s fairness banner: excluded from the risk model

**On-screen text:** “Both young and single: 47.6%” · “81% of 18–25s are level 1” · “Act on level, pay and workload, not on age or marital status”

**Narration** (44 spoken words, needs 18.9s):
> Young and single together leave at 47.6 percent. But most young staff are at job level one, and a third work overtime. So act on level, pay and workload, never on age or marital status. Both stay out of the risk model.

**Features:** F37

### S3.5 · 7:03–7:18 (15s)

**Visual:** Five small multiples on a shared 0–50% scale: Age band, Marital status, Gender, Education, Education field.

**Animation beats:**
- 0.3s five mini charts grow in sequence
- 8s Education field: HR 25.9% flagged as only 27 people

**On-screen text:** “Same 0–50% scale for every chart” · “Education field HR: only 27 people”

**Narration** (33 spoken words, needs 14.1s):
> Five small multiples share one scale, so they compare directly. Age, marital status, gender, education level and education field. Watch the small groups: the HR education field has only 27 people.

**Features:** F38, F21

### S3.6 · 7:18–7:35 (17s)

**Visual:** Commute × travel heatmap fills cell by cell; diagonal arrow to 30.3%; decision card.

**Animation beats:**
- 0.3s cells fill
- 5s 30.3% (frequent travel, 16+ km) pulses
- 8.5s decision card

**On-screen text:** “Risk rises with travel and with distance” · “Frequent travel + 16+ km: 30.3%”

**Narration** (38 spoken words, needs 16.3s):
> Commute crossed with travel shows risk rising along both axes, from 3.2 percent for non-travellers who live close, to 30.3 percent for frequent travellers with long commutes. Decision: check that programmes reach every group.

**Features:** F39

## 4 · Compensation & rewards

### S4.1 · 7:35–7:43 (8s)

**Visual:** Title card, page 4 highlighted.

**Animation beats:**
- 0.2s title rises

**On-screen text:** “Compensation & rewards” · “Does pay matter once level is accounted for?”

**Narration** (15 spoken words, needs 6.4s):
> Page four, compensation and rewards. How much does pay matter once level is accounted for?

**Features:** F75

### S4.2 · 7:43–7:57 (14s)

**Visual:** So-what types; KPI strip incl. Underpaid for level 291 · 19.2%.

**Animation beats:**
- 0.3s So-what
- 3.6s KPI strip

**On-screen text:** “Lowest quartile 29.3% vs highest 10.3%” · “Underpaid for level: 291 people, 19.2%”

**Narration** (29 spoken words, needs 12.4s):
> The lowest-paid quarter leaves at nearly three times the rate of the highest. People paid well below their role and level median leave only a little more than average.

**Features:** F23, F40

### S4.3 · 7:57–8:18 (21s)

**Visual:** Box plots by level, stayed vs left side by side; boxes overlap within each level; the reveal 'It's a level effect'; caveat on levels 4–5 (5 leavers each).

**Animation beats:**
- 0.3s stayed boxes rise per level
- 3s left boxes rise beside them
- 7s level 2 medians labelled $5,337 vs $5,346
- 10s reveal card: 'It's a level effect'
- 13s caveat: levels 4 and 5 have 5 leavers each

**On-screen text:** “Box = middle 50% · whiskers = 1.5 × IQR” · “Level 2 median: stayed $5,337 · left $5,346” · “It's a level effect”

**Narration** (47 spoken words, needs 20.1s):
> Here is the reveal. Within each level, the box for leavers sits almost on top of the box for stayers. At level two the medians are within ten dollars. The big pay gap is mostly a level effect. Levels four and five have only five leavers each.

**Features:** F41, F21

### S4.4 · 8:18–8:36 (18s)

**Visual:** Three charts: income quartile bars, stock option bars, salary-hike line with hollow small-group points.

**Animation beats:**
- 0.3s income quartile bars
- 3.5s stock option bars, level 0 24.4% labelled
- 7.5s salary hike line draws; hollow points for small groups
- 11.5s note: no clear trend

**On-screen text:** “Q1 29.3% → Q4 10.3%” · “No stock options: 24.4%” · “Last raise size: no clear trend”

**Narration** (39 spoken words, needs 16.7s):
> Attrition falls with each income quartile. People with no stock options, nearly half of staff, leave at 24.4 percent. And the size of the last raise shows no clear trend, so it is not a useful lever.

**Features:** F43, F44, F45

### S4.5 · 8:36–8:54 (18s)

**Visual:** Compa-ratio scatter (log income) with shaded under-0.85 band and dashed 0.85 / 1.0 lines; band rates 19.2% / 15.3% / 15.4%.

**Animation beats:**
- 0.3s 1,470 dots fade in (stayed grey-blue, left red)
- 4s shaded band + 0.85 line
- 7s band rate chips
- 10s cursor clicks a dot → chip Compa-ratio <0.85

**On-screen text:** “Compa-ratio = pay ÷ median for same role & level” · “<0.85: 19.2% · 0.85–1.15: 15.3% · >1.15: 15.4%”

**Narration** (39 spoken words, needs 16.7s):
> Compa-ratio is pay divided by the median for the same role and level. Below 0.85 counts as underpaid for level, and that group leaves only a few points more often. Click a dot to filter its band.

**Features:** F46, F17

### S4.6 · 8:54–9:20 (26s)

**Visual:** Pay what-if: two sliders animate; outputs update at real checkpoints (raise 5% → 10% → 20% → 30%); final at defaults 0.85 / +10%: 291 eligible, 3.2 leavers avoided, $1.33M cost, $63K saved, 0.05 per $1; decision card.

**Animation beats:**
- 0.3s sliders + four output tiles
- 3s raise slider steps 0% → 5% → 10% → 20% → 30%, outputs update at each stop
- 12s slider returns to 10% (defaults)
- 15.5s takeaway: run it for fairness, not payback
- 18s decision card

**On-screen text:** “Raise underpaid (<0.85) by 10%” · “3.2 leavers avoided · $1.33M cost · $63K saved” · “0.05 saved per $1 spent”

**Narration** (57 spoken words, needs 24.4s):
> The pay what-if raises everyone below a compa-ratio threshold. Slide the raise up, and leavers avoided creeps from 1.7 to 8.4 while the cost climbs past 3.9 million. At the defaults, 3.2 leavers for 1.33 million: five cents back per dollar. Do it for fairness, not payback.

**Features:** F42

## 5 · Career, tenure & growth

### S5.1 · 9:20–9:27 (7s)

**Visual:** Title card, page 5 highlighted.

**Animation beats:**
- 0.2s title rises

**On-screen text:** “Career, tenure & growth” · “When do people leave?”

**Narration** (14 spoken words, needs 6.0s):
> Page five, career, tenure and growth. When in the employee lifecycle do people leave?

**Features:** F75

### S5.2 · 9:27–9:42 (15s)

**Visual:** So-what types; KPI strip incl. first-2-year attrition 29.8% (+13.7 pp).

**Animation beats:**
- 0.3s So-what
- 3.6s KPI strip

**On-screen text:** “First two years: 29.8% vs 12.0% after” · “43% of all leavers”

**Narration** (32 spoken words, needs 13.7s):
> 29.8 percent of people in their first two years have left, against 12 percent after that. That early cliff accounts for 43 percent of all leavers.

**Features:** F23, F47

### S5.3 · 9:42–9:58 (16s)

**Visual:** Tenure bars fall off a cliff: <1 yr 36.4%, 1–2 yrs 28.9%, then 13.8% → 8.1%.

**Animation beats:**
- 0.3s bars grow
- 3.5s cliff arrow between 1–2 and 3–5

**On-screen text:** “<1 yr 36.4% · 1–2 yrs 28.9%” · “the early-tenure cliff”

**Narration** (34 spoken words, needs 14.6s):
> By tenure band, more than a third of first-year staff have left, and 28.9 percent of those in years one to two. After that the rate drops by half, then keeps falling.

**Features:** F49

### S5.4 · 9:58–10:15 (17s)

**Visual:** Three career flag tiles count up: Job hoppers 1.35×, Promotion stagnation 0.88× (highlighted, counter-intuitive), Recent manager change 1.76×; explanation card.

**Animation beats:**
- 0.3s three tiles count up
- 5s Promotion stagnation tile highlights
- 6.5s explanation: long-tenured, and tenure is protective
- 11s cursor clicks Recent manager change tile → chip

**On-screen text:** “Promotion stagnation 0.88×: below company” · “Why: people waiting 5+ years tend to be long-tenured” · “Click a tile to filter”

**Narration** (38 spoken words, needs 16.3s):
> Three career flags show lift. Job hoppers and a recent manager change sit above the company. Promotion stagnation is the surprise, below it, because people waiting five years are long-tenured, and tenure protects. Click a tile to filter.

**Features:** F48, F17

### S5.5 · 10:15–10:34 (19s)

**Visual:** Two lines on one % scale: years with manager (violet) spikes to 32.3% at year 0; years since promotion (blue) wanders; hollow points for small groups.

**Animation beats:**
- 0.3s axes + dashed line
- 1.2s years-with-manager line draws; year-0 point pulses
- 5.5s years-since-promotion line draws
- 9.5s hollow-point legend

**On-screen text:** “New manager, year 0: 32.3%” · “Years since promotion: no clean pattern” · “Hollow = fewer than 20”

**Narration** (41 spoken words, needs 17.6s):
> Two lines share one scale. Years with the current manager spikes at year zero, 32.3 percent, then settles between 9 and 15. Years since promotion wanders with no clean pattern. Hollow points are small groups.

**Features:** F50, F21

### S5.6 · 10:34–11:00 (26s)

**Visual:** Kaplan–Meier explainer: a small cohort strip shows a leaver ending in a step down and a stayer being counted to their tenure then leaving the at-risk pool without a step; then the three department step curves draw.

**Animation beats:**
- 0.3s explainer: 10 people bars of tenure; red ends = exits, grey ends = still employed
- 4s step drops only at red ends
- 8s department curves draw: R&D, Sales, HR
- 13s 10-year labels: R&D 84.0% · Sales 77.6% · HR 79.1%
- 17s snapshot caveat

**On-screen text:** “Step down = an exit” · “Still employed: counted up to current tenure, no step” · “After 10 years: R&D 84.0% · Sales 77.6% · HR 79.1%”

**Narration** (59 spoken words, needs 25.3s):
> The retention curve is a Kaplan Meier estimate. Each exit steps the curve down. People still employed count up to their current tenure, then drop out without a step. After ten years, R and D keeps 84 percent, HR 79, Sales 77.6. With no dates, read it as a shape, not a forecast.

**Features:** F51

### S5.7 · 11:00–11:12 (12s)

**Visual:** Training bars (0× 27.8% is the only clear outlier); decision card.

**Animation beats:**
- 0.3s bars grow
- 3s 0× outlier labelled
- 7.5s decision card

**On-screen text:** “Zero trainings: 27.8% (n=54)” · “Otherwise noisy”

**Narration** (26 spoken words, needs 11.1s):
> Training last year is noisy. Only zero trainings stands out, at 27.8 percent. Decision: invest in onboarding and the first year with a manager.

**Features:** F52

## 6 · Engagement & workload

### S6.1 · 11:12–11:19 (7s)

**Visual:** Title card, page 6 highlighted.

**Animation beats:**
- 0.2s title rises

**On-screen text:** “Engagement & workload” · “How do workload and well-being relate to leaving?”

**Narration** (13 spoken words, needs 5.6s):
> Page six, engagement and workload. How do workload and well-being relate to leaving?

**Features:** F75

### S6.2 · 11:19–11:34 (15s)

**Visual:** So-what types; KPI strip incl. Overtime attrition 30.5% vs 10.4%.

**Animation beats:**
- 0.3s So-what
- 3.6s KPI strip

**On-screen text:** “Overtime: 30.5% vs 10.4% (2.9×)” · “Engagement: leavers 51 · stayers 59”

**Narration** (33 spoken words, needs 14.1s):
> People working overtime leave at 30.5 percent, nearly three times the 10.4 percent of those who don't. Leavers' engagement averages 51, against 59 for stayers.

**Features:** F23, F53

### S6.3 · 11:34–11:51 (17s)

**Visual:** Overtime × work-life balance heatmap; every overtime cell outranks every no-overtime cell.

**Animation beats:**
- 0.3s cells fill
- 4s overtime row outlined
- 7.5s caveat: 'Best' balance doesn't protect overtime workers

**On-screen text:** “Overtime + Bad balance: 45.5%” · “Every overtime cell > every no-overtime cell” · “Self-rated balance ≠ actual hours”

**Narration** (37 spoken words, needs 15.9s):
> Crossing overtime with work-life balance, every overtime cell is higher than every no-overtime cell, peaking at 45.5 percent. Even those rating their balance best still leave at 33 percent when they work overtime.

**Features:** F54

### S6.4 · 11:51–12:04 (13s)

**Visual:** Travel × overtime grouped bars stack to 41.9%.

**Animation beats:**
- 0.3s no-overtime bars
- 2.5s overtime bars
- 6s callout: about ten times

**On-screen text:** “Frequent travel + overtime: 41.9%” · “No travel, no overtime: 4.3%”

**Narration** (28 spoken words, needs 12.0s):
> Travel and overtime stack. Non-travellers without overtime leave at 4.3 percent. Frequent travellers who work overtime leave at 41.9, about ten times as often.

**Features:** F55

### S6.5 · 12:04–12:21 (17s)

**Visual:** Diverging stacked satisfaction bars centred on neutral, Stayed vs Left rows per item; Left rows labelled red.

**Animation beats:**
- 0.3s neutral axis draws
- 1s bars grow outward from centre
- 7s 'Low' share for leavers vs stayers highlighted: environment 30.4% vs 17.2%

**On-screen text:** “Left of centre = Low/Medium · right = High/Very high” · “Environment 'Low': leavers 30.4% vs stayers 17.2%”

**Narration** (37 spoken words, needs 15.9s):
> The satisfaction profile centres each survey item on neutral. Leavers lean left. 30.4 percent of leavers rate their environment low, against 17.2 percent of stayers. Job satisfaction and involvement show the same tilt.

**Features:** F56

### S6.6 · 12:21–12:34 (13s)

**Visual:** Engagement histogram: stayed and left distributions slide apart.

**Animation beats:**
- 0.3s stayed bars
- 2.5s left bars
- 6s callout: under 40 — 15.6% vs 5.1%

**On-screen text:** “Under 40: leavers 15.6% · stayers 5.1%” · “Shifted, but overlapping”

**Narration** (28 spoken words, needs 12.0s):
> The engagement histogram shows leavers shifted lower, three times as likely to score under forty. But the two overlap heavily, so engagement alone won't pick out who leaves.

**Features:** F57

### S6.7 · 12:34–12:52 (18s)

**Visual:** Two performance bars (Excellent 16.1%, Outstanding 16.4%); 'only two ratings' caveat; decision card.

**Animation beats:**
- 0.3s two bars grow
- 3s answer card: No
- 6s caveat: only two ratings exist
- 9.5s decision card

**On-screen text:** “Outstanding 16.4% · Excellent 16.1%” · “Answer: no, not disproportionately” · “Only two ratings: weak evidence”

**Narration** (39 spoken words, needs 16.7s):
> Are we losing top performers? Outstanding staff leave at 16.4 percent, Excellent at 16.1. So no. But only two ratings exist in the data, which makes this weak evidence. Decision: control workload before adding perks.

**Features:** F58

## 7 · Drivers & flight risk

### S7.1 · 12:52–13:00 (8s)

**Visual:** Title card, page 7 highlighted.

**Animation beats:**
- 0.2s title rises

**On-screen text:** “Drivers & flight risk” · “Who most warrants a conversation?”

**Narration** (17 spoken words, needs 7.3s):
> Page seven, drivers and flight risk. Which factors move the odds, and who warrants a conversation first?

**Features:** F75

### S7.2 · 13:00–13:15 (15s)

**Visual:** Full-width decision-support banner held on screen; three exclusion icons (gender, age, marital status) struck from a model box.

**Animation beats:**
- 0.3s banner slides in and holds ≥ 4 s
- 5s model box; three traits slide out and are struck

**On-screen text:** “Decision support, not an automated decision” · “Never for pay, promotion or exit decisions” · “Gender, age, marital status: excluded”

**Narration** (33 spoken words, needs 14.1s):
> First, the banner. This is decision support, not an automated decision. Use a score to start a stay conversation, never to decide pay, promotion or exit. Gender, age and marital status are excluded.

**Features:** F59

### S7.3 · 13:15–13:37 (22s)

**Visual:** AUC explained: a random leaver and a random stayer are drawn; the model scores both; the leaver ranks higher in ~80 of 100 repeated pairings; KPI cards AUC 0.804 / 0.800.

**Animation beats:**
- 0.3s one red and one blue-grey figure drop in with score gauges
- 4s 100 pairing dots fill: ~80 green ticks, ~20 grey
- 10s KPI cards: logistic 0.804 · gradient boosting 0.800 (held-out 294)

**On-screen text:** “Pick one leaver + one stayer at random” · “Leaver ranked higher ≈ 80 times in 100” · “0.5 = guessing”

**Narration** (48 spoken words, needs 20.6s):
> How good is the model? Pick one leaver and one stayer at random. The model gives the leaver the higher score about 80 percent of the time. That is the AUC, measured on held-out people. Half would be guessing. A more flexible model does no better.

**Features:** F60

### S7.4 · 13:37–13:57 (20s)

**Visual:** Precision and recall with people icons: 47 test leavers; 29 flagged correctly, 18 missed; 57 flagged in total of whom 28 stayed. Threshold dial at 0.26.

**Animation beats:**
- 0.3s threshold dial set to 0.26
- 2s 57 flagged icons (29 red, 28 grey-blue) → precision 51%
- 8.5s 47 leaver icons (29 caught, 18 missed outlined) → recall 62%
- 14s why 0.26: best F1 with only 16% leavers

**On-screen text:** “Threshold 0.26 (best F1)” · “Precision 51%: of those flagged, half left” · “Recall 62%: of those who left, six in ten flagged”

**Narration** (44 spoken words, needs 18.9s):
> At its chosen threshold, the model flags 57 test employees. About half of them left: that is precision. Of everyone who left, it caught six in ten: that is recall. A higher cut-off would flag too few, because so few people leave.

**Features:** F60

### S7.5 · 13:57–14:09 (12s)

**Visual:** Confusion matrix fills cell by cell: 29 true positive, 18 missed, 28 false alarm, 219 true negative.

**Animation beats:**
- 0.3s grid
- 1.5s cells count up one by one
- 7s F1 0.558 vs 0.49

**On-screen text:** “29 · 18 · 28 · 219” · “F1: logistic 0.558 · boosting 0.49”

**Narration** (26 spoken words, needs 11.1s):
> The confusion matrix puts it together: leavers caught and missed, false alarms, and correct all-clears. The logistic model's F1 score beats the boosted tree's.

**Features:** F63

### S7.6 · 14:09–14:30 (21s)

**Visual:** Left: logistic coefficients (red raises, blue lowers) top 14. Right: gradient-boosting permutation importance. Overtime tops both; agreement badge.

**Animation beats:**
- 0.3s coefficient bars grow from zero both ways
- 6s importance bars grow
- 11s overtime bars in both charts highlight; 'Two models agree' badge
- 14s caveat: associations, correlated features split credit

**On-screen text:** “Overtime: +1.75 (largest)” · “Two different models, same top drivers” · “Associations, holding others fixed”

**Narration** (47 spoken words, needs 20.1s):
> Left, the logistic coefficients. Red raises risk, blue lowers it. Overtime is largest at plus 1.75, then frequent travel. Higher pay and more stock options lower it. Right, a boosted tree's importance. Overtime tops both, so the drivers hold up. They are associations, not causes.

**Features:** F61, F62

### S7.7 · 14:30–14:51 (21s)

**Visual:** Out-of-fold idea (5 folds, each person scored by a model that never saw them); risk histogram for current staff with band colours; three band tiles with historic exit rates 64% / 19.9% / 5.7%.

**Animation beats:**
- 0.3s five fold blocks; one highlighted as 'held out'
- 4s histogram bars grow; band thresholds 15% and 40% marked
- 9s band tiles: High 67 · Medium 253 · Low 913
- 12.5s historic exit rates fill: 64% / 19.9% / 5.7%

**On-screen text:** “Out-of-fold: nobody scored by a model that saw them” · “Low < 15% · Medium 15–40% · High ≥ 40%” · “High band: 64% actually left”

**Narration** (46 spoken words, needs 19.7s):
> Scores are out of fold: each person is scored by a model that never saw their outcome. Most current staff sit low, with a thin tail of 67 high-risk people. History validates the bands: 64 percent of the high band actually left.

**Features:** F64, F65

### S7.8 · 14:51–15:10 (19s)

**Visual:** Watch list table (employee numbers only) with risk bars, band pills, top 3 drivers and suggested lever; size selector 25/50/100; lever tally for the 67 high-risk staff; decision card.

**Animation beats:**
- 0.3s five rows slide in
- 4s 'drivers → lever' arrow animates on row 1
- 8s cursor opens size selector → 50
- 11s lever tally bars: Overtime 38 · Pay 15 · Manager 6 · Travel 5 · Promotion 3
- 15s decision card

**On-screen text:** “Employee numbers only” · “Drivers → suggested lever” · “Overtime is the first lever for 38 of 67”

**Narration** (39 spoken words, needs 16.7s):
> The watch list ranks current employees by risk, identified by number only. Each row lists the drivers pushing the score up and the first lever HR can act on. For most high-risk people, the first conversation is about overtime.

**Features:** F66

## 8 · Action plan & simulator

### S8.1 · 15:10–15:20 (10s)

**Visual:** Title card, page 8 highlighted.

**Animation beats:**
- 0.2s title rises

**On-screen text:** “Action plan & simulator” · “What would these levers buy?”

**Narration** (20 spoken words, needs 8.6s):
> Page eight, the action plan and simulator. If we pulled these levers, what would we avoid, and at what cost?

**Features:** F75

### S8.2 · 15:20–15:38 (18s)

**Visual:** Lever panel: four sliders at 0, replacement-cost input 50%, Reset levers button; outputs at 16.1% / 0.0.

**Animation beats:**
- 0.3s sliders appear at 0
- 4s each slider label highlights in turn
- 9s cost input and Reset levers highlight

**On-screen text:** “Overtime · Bottom-quartile pay · Promotion · Travel” · “Replacement cost: 50% of annual pay” · “Reset levers”

**Narration** (39 spoken words, needs 16.7s):
> The page opens with every lever at zero. Cut overtime, raise pay for the bottom income quartile, promote people waiting five years or more, or move frequent travellers to rare travel. Set the replacement cost, or reset the levers.

**Features:** F67

### S8.3 · 15:38–16:05 (27s)

**Visual:** Expected-value method for one real employee (#881, Research Scientist): pay raise applies with certainty; three probabilistic levers branch into 2³ = 8 paths, each with its weight and probability, collapsing to an expected 47.3% from a 71.5% baseline.

**Animation beats:**
- 0.3s person card: baseline 71.5%
- 3s pay +10% applies to everyone eligible → 69.4%
- 6s tree branches: overtime 30% · promotion 25% · travel 25% → 8 leaves
- 13s each leaf shows weight × probability
- 17s leaves collapse into expected 47.3%
- 20s formula: leavers avoided = Σ(baseline − scenario)

**On-screen text:** “One person, four levers” · “Pay applies with certainty; 3 levers branch → 8 paths” · “Expected risk: 71.5% → 47.3%” · “Leavers avoided = Σ (baseline − scenario)”

**Narration** (61 spoken words, needs 26.1s):
> How does the simulator estimate this? Take one real employee, risk 71.5 percent. The pay raise applies for certain. The other three levers apply with a probability, so they branch into eight paths, each with a weight and a new risk. Weight them together: 47.3 percent. Add that drop up across everyone, and you get leavers avoided.

**Features:** F67, F68

### S8.4 · 16:05–16:25 (20s)

**Visual:** Example scenario: sliders move one at a time to 30% / +10% / 25% / 25%; outputs update at each real checkpoint; final 13.5%, 39.1 avoided, $1.20M saved, $1.04M pay cost, net +$161K.

**Animation beats:**
- 0.3s KPI tiles at baseline
- 2s overtime → 30%: 24.6 avoided, 14.4%
- 5.5s pay → +10%: 29.2, 14.1%
- 9s promotion → 25%: 33.8, 13.8%
- 12.5s travel → 25%: 39.1, 13.5%
- 16s net +$161K card

**On-screen text:** “16.1% → 13.5%” · “39.1 leavers avoided (16% fewer)” · “$1.20M saved vs $1.04M pay cost”

**Narration** (37 spoken words, needs 15.9s):
> Now the example scenario, one lever at a time: overtime, then pay, promotion and travel. Attrition falls to 13.5 percent, about 39 fewer leavers, saving more in replacement cost than the raise costs.

**Features:** F67, F68

### S8.5 · 16:25–16:43 (18s)

**Visual:** Each lever on its own: overtime 24.6 dominates, travel 5.9, promotion 5.1, pay 4.8; both caveat notes slide in beside the pay and promotion bars.

**Animation beats:**
- 0.3s four bars grow
- 4s overtime bar highlighted: 'does most of the work'
- 7s pay caveat: $66K saved for $1.04M
- 12s promotion caveat: raw data shows the opposite

**On-screen text:** “Overtime alone: 24.6 leavers” · “Pay alone: $66K saved for $1.04M” · “Promotion figure: read with care”

**Narration** (39 spoken words, needs 16.7s):
> Each lever on its own. Overtime does most of the work. Pay alone saves a fraction of what it costs. And read promotion with care: in the raw data, people waiting five years leave less, because they are long-tenured.

**Features:** F69, F70

### S8.6 · 16:43–17:00 (17s)

**Visual:** Cross-functional ownership table fills row by row with live KPIs; general caveat note; decision card.

**Animation beats:**
- 0.3s header
- 1s seven rows fill one by one
- 11s note: order-of-magnitude guide, pilot and re-fit
- 13.5s decision card

**On-screen text:** “Every driver: one owner, one action, one live KPI” · “Pilot each lever, measure, re-fit”

**Narration** (38 spoken words, needs 16.3s):
> Finally, ownership. Every driver gets one owning function, one action and one live KPI that follows your filters. Read the simulator as an order of magnitude: pilot each lever, measure it, and re-fit the model on new data.

**Features:** F71, F70

## 9 · Data & definitions

### S9.1 · 17:00–17:07 (7s)

**Visual:** Title card, Data & definitions highlighted.

**Animation beats:**
- 0.2s title rises

**On-screen text:** “Data & definitions” · “How do I check the numbers?”

**Narration** (13 spoken words, needs 5.6s):
> The last page, data and definitions, is where anyone can check the numbers.

**Features:** F75

### S9.2 · 17:07–17:24 (17s)

**Visual:** Six data-quality cards tick green one by one; reconciliation 237 / 1,470 = 16.12%.

**Animation beats:**
- 0.3s cards appear
- 1s green ticks stamp in sequence
- 8s reconciliation card enlarges

**On-screen text:** “0 nulls · 0 duplicates · 3 constant columns dropped” · “237 / 1,470 = 16.12%”

**Narration** (38 spoken words, needs 16.3s):
> Six checks, all passing. 1,470 rows, no nulls, no duplicate employees, three constant columns dropped, and the header cleaned. 237 out of 1,470 reconciles to 16.12 percent on every page.

**Features:** F72

### S9.3 · 17:24–17:41 (17s)

**Visual:** Metric dictionary highlights scroll by (lift, engagement index, compa-ratio, flight-risk score, risk band); method / fairness / limits notes stack.

**Animation beats:**
- 0.3s dictionary rows scroll
- 8s method note
- 11s fairness note
- 14s limits note

**On-screen text:** “Every measure defined once, reused everywhere” · “Method · Fairness · Limits”

**Narration** (34 spoken words, needs 14.6s):
> The metric dictionary defines every measure once, and every chart reuses it. Below it, the method, how the models were trained, the fairness rules, and the limits: one synthetic snapshot, where drivers are associations.

**Features:** F73, F74

## 10 · Cross-page stories

### S10.1 · 17:41–18:16 (35s)

**Visual:** Story 1, CHRO board prep: three panels slide in sequence (Overview → Drivers & risk → Action plan) with the breadcrumb showing 'no filters'; key numbers highlighted; board message card.

**Animation beats:**
- 0.3s breadcrumb: All employees · no filters
- 1.5s Overview panel: 16.1% · Sales 20.6% · R&D 56% of leavers · Sales L1 42.1%
- 9s Drivers panel: AUC 0.80 · overtime first · 67 high risk · High band 64%
- 17s Action panel: 13.5% · ~39 avoided · $1.20M vs $1.04M
- 24s board message

**On-screen text:** “Overview → Drivers & risk → Action plan” · “Board message: junior Sales & lab roles, overtime and travel, workload-first plan”

**Narration** (78 spoken words, needs 33.4s):
> Story one: a CHRO preparing a board update, no filters. The overview sizes it: 16.1 percent, Sales highest, R and D with most leavers, Sales level one at 42.1. The risk page adds the model, AUC 0.80, overtime first, 67 people at high risk. The action plan closes it: 13.5 percent, about 39 fewer leavers. The message: a workload-first plan could cut attrition by a sixth.

**Features:** F17, F12

### S10.2 · 18:16–18:48 (32s)

**Visual:** Story 2, Sales head: filter Department = Sales (446 · 92 · 20.6%) → Organization (Sales Rep 39.8%, 76 of 83 at level 1) → Engagement (frequent travel + overtime 66.7%, n=21) → Watch list (29 high risk; overtime 16, pay 6, manager 5) → optional scenario 10.5 avoided.

**Animation beats:**
- 0.3s chip Department Sales; count 446 · 92 leavers · 20.6%
- 3s Organization panel
- 10s Engagement panel; small-ish n=21 noted
- 17s Watch list panel
- 24s scenario chip: overtime −30%, travel −25% → 10.5 avoided, ~$379K
- 28s takeaway

**On-screen text:** “Department = Sales: 446 people · 20.6%” · “Frequent travel + overtime: 66.7% (n=21)” · “29 high-risk · overtime first”

**Narration** (64 spoken words, needs 27.4s):
> Story two: the Sales department head filters to Sales, 446 people at 20.6 percent. Organization shows Sales Representatives at 39.8, almost all at level one. Engagement shows frequent travellers on overtime leaving at 66.7 percent. The watch list holds 29 high-risk people, overtime first. Cutting overtime and travel would avoid about ten Sales leavers.

**Features:** F1, F12, F19

### S10.3 · 18:48–19:18 (30s)

**Visual:** Story 3, Comp & Benefits: side-by-side comparison of the page-4 what-if (compa-ratio < 0.85, +10%) and the page-8 pay lever (bottom quartile, +10%), then the 'why they differ' explanation with the two coefficients.

**Animation beats:**
- 0.3s left card: 291 people · $1.33M · 3.2 avoided · $63K
- 6s right card: 369 people · $1.04M · 4.8 avoided · $66K
- 12s 'Why they differ' panel: log income −0.93 vs compa-ratio +0.10; 135 of 291 in Q1
- 23s takeaway

**On-screen text:** “Underpaid for level: 291 · $1.33M · 3.2 avoided” · “Bottom quartile: 369 · $1.04M · 4.8 avoided” · “Model weighs absolute pay (−0.93), not ratio to peers (+0.10)”

**Narration** (68 spoken words, needs 29.1s):
> Story three: Comp and Benefits compares two raises. Ten percent for people underpaid for their level reaches 291 people, costs 1.33 million, and avoids 3.2 leavers. Ten percent for the bottom quartile reaches 369, costs 1.04 million, and avoids 4.8. Why? The model weighs absolute pay, not pay relative to peers. Neither pays back. Overtime does.

**Features:** F42, F67

## 11 · Responsible use & wrap-up

### S11.1 · 19:18–19:37 (19s)

**Visual:** Calm checklist of limits ticking in one by one.

**Animation beats:**
- 0.3s five checklist items tick in, 2.5 s apart

**On-screen text:** “Fictional single snapshot” · “Associations, not causes” · “Small groups: don't compare” · “Scores = decision support only” · “Protected traits excluded”

**Narration** (42 spoken words, needs 18.0s):
> Before acting, remember the limits. This is fictional, single-snapshot data. Drivers are associations, not causes. Small groups are flagged for a reason. Scores are decision support only. And protected traits stay out of scoring. Confirm against current data and pilot every lever.

**Features:** F21, F59, F74

### S11.2 · 19:37–20:03 (26s)

**Visual:** Executive summary: five finding cards with their numbers.

**Animation beats:**
- 0.3s five cards appear 4 s apart

**On-screen text:** “16.1% · Sales Rep 39.8%” · “Overtime 30.5% vs 10.4%” · “Pay works through level & equity” · “Year one 36.4% · new manager 28.3%” · “67 high risk · plan → 13.5%”

**Narration** (56 spoken words, needs 24.0s):
> In summary. Attrition is 16.1 percent, concentrated in junior roles. Overtime is the strongest driver, 30.5 against 10.4 percent. Pay matters mostly through level and equity. The first year and a new manager are the risky moments. And a workload-first plan could bring attrition to about 13.5 percent.

**Features:** F24

### S11.3 · 20:03–20:15 (12s)

**Visual:** End card: Attrition Atlas, live URL, repository URL, 'Reset all to start fresh'.

**Animation beats:**
- 0.3s title
- 1.5s URLs
- 4s Reset all chip pulses

**On-screen text:** “tush95ar.github.io/hr-attrition-atlas” · “github.com/tush95ar/hr-attrition-atlas” · “Reset all to start fresh”

**Narration** (17 spoken words, needs 7.3s):
> Open the live dashboard to explore it yourself. Press Reset all to start fresh. Thanks for watching.

**Features:** F13

## Feature coverage

| ID | Feature | Scene(s) | Covered |
|---|---|---|---|
| F1 | Filter: Department | S0.4, S10.2 | ✔ |
| F2 | Filter: Job role | S0.4 | ✔ |
| F3 | Filter: Job level | S0.4 | ✔ |
| F4 | Filter: Gender | S0.4 | ✔ |
| F5 | Filter: Age band | S0.4 | ✔ |
| F6 | Filter: Marital status | S0.4 | ✔ |
| F7 | Filter: Overtime | S0.4 | ✔ |
| F8 | Filter: Business travel | S0.4 | ✔ |
| F9 | Filter: Education field | S0.4 | ✔ |
| F10 | Filter: Risk band | S0.4 | ✔ |
| F11 | All / Stayed / Left toggle | S0.4 | ✔ |
| F12 | Breadcrumb, removable chips and live count | S0.5, S10.1, S10.2 | ✔ |
| F13 | Reset all | S0.5, S11.3 | ✔ |
| F14 | Explain this segment modal | S0.8 | ✔ |
| F15 | Theme toggle | S0.8 | ✔ |
| F16 | Remembered state | S0.8 | ✔ |
| F17 | Click cross-filter | S0.7, S1.5, S2.3, S2.5, S2.6, S4.5, S5.4, S10.1 | ✔ |
| F18 | Ctrl/⌘-click multi-select | S0.7 | ✔ |
| F19 | Right-click drill menu | S0.7, S1.7, S10.2 | ✔ |
| F20 | Hover tooltips | S0.7 | ✔ |
| F21 | Small-group hatching (n < 20) | S0.9, S1.7, S3.5, S4.3, S5.5, S11.1 | ✔ |
| F22 | 16.1% baseline line | S0.1, S0.9, S1.3 | ✔ |
| F23 | 'So what' auto-headline | S0.6, S1.2, S2.2, S3.2, S4.2, S5.2, S6.2 | ✔ |
| F24 | P1 KPI strip | S1.2, S11.2 | ✔ |
| F25 | P1 Attrition by department | S1.3 | ✔ |
| F26 | P1 Attrition by job role | S1.4 | ✔ |
| F27 | P1 Top 5 risk signals | S1.5 | ✔ |
| F28 | P1 Share of leavers donut | S1.6 | ✔ |
| F29 | P1 Department × job level heatmap (drill to P2) | S1.7 | ✔ |
| F30 | P2 KPI strip | S2.2 | ✔ |
| F31 | P2 Sunburst | S2.3 | ✔ |
| F32 | P2 Pay vs attrition bubbles | S2.4 | ✔ |
| F33 | P2 Role scorecard | S2.5 | ✔ |
| F34 | P2 Employee grid + Show 100 more | S2.6 | ✔ |
| F35 | P3 KPI strip | S3.2 | ✔ |
| F36 | P3 Age pyramid | S3.3 | ✔ |
| F37 | P3 Young & single tiles + overlap note | S3.4 | ✔ |
| F38 | P3 Five small multiples | S3.5 | ✔ |
| F39 | P3 Commute × travel heatmap | S3.6 | ✔ |
| F40 | P4 KPI strip | S4.2 | ✔ |
| F41 | P4 Income box plots by level | S4.3 | ✔ |
| F42 | P4 Pay-raise what-if sliders | S4.6, S10.3 | ✔ |
| F43 | P4 Income quartile | S4.4 | ✔ |
| F44 | P4 Stock option level | S4.4 | ✔ |
| F45 | P4 Salary hike line | S4.4 | ✔ |
| F46 | P4 Compa-ratio scatter | S4.5 | ✔ |
| F47 | P5 KPI strip | S5.2 | ✔ |
| F48 | P5 Career flag tiles | S5.4 | ✔ |
| F49 | P5 Tenure band bars | S5.3 | ✔ |
| F50 | P5 Promotion / manager lines | S5.5 | ✔ |
| F51 | P5 Kaplan–Meier retention curve | S5.6 | ✔ |
| F52 | P5 Trainings bars | S5.7 | ✔ |
| F53 | P6 KPI strip | S6.2 | ✔ |
| F54 | P6 Overtime × work-life balance heatmap | S6.3 | ✔ |
| F55 | P6 Travel × overtime bars | S6.4 | ✔ |
| F56 | P6 Diverging satisfaction profile | S6.5 | ✔ |
| F57 | P6 Engagement histogram | S6.6 | ✔ |
| F58 | P6 Top performers + note | S6.7 | ✔ |
| F59 | P7 Decision-support banner | S7.2, S11.1 | ✔ |
| F60 | P7 KPI strip: AUC, precision, recall | S7.3, S7.4 | ✔ |
| F61 | P7 Logistic coefficients | S7.6 | ✔ |
| F62 | P7 Gradient-boosting importance | S7.6 | ✔ |
| F63 | P7 Confusion matrix | S7.5 | ✔ |
| F64 | P7 Risk-score histogram | S7.7 | ✔ |
| F65 | P7 Risk segment tiles | S7.7 | ✔ |
| F66 | P7 Watch list + size selector | S7.8 | ✔ |
| F67 | P8 Scenario sliders, cost input, Reset levers | S8.2, S8.3, S8.4, S10.3 | ✔ |
| F68 | P8 Projected outcome KPIs | S8.3, S8.4 | ✔ |
| F69 | P8 Each lever on its own | S8.5 | ✔ |
| F70 | P8 Caveat notes | S8.5, S8.6 | ✔ |
| F71 | P8 Ownership table | S8.6 | ✔ |
| F72 | P9 Data-quality cards | S9.2 | ✔ |
| F73 | P9 Metric dictionary | S9.3 | ✔ |
| F74 | P9 Method, fairness & limits notes | S0.2, S9.3, S11.1 | ✔ |
| F75 | Left rail navigation & Back to Overview | S0.3, S1.1, S2.1, S3.1, S4.1, S5.1, S6.1, S7.1, S8.1, S9.1 | ✔ |
