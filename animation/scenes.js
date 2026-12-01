/* Attrition Atlas explainer: scene definitions.
 * Each scene carries its storyboard metadata (used by build.cjs to write the storyboard, narration script,
 * captions and coverage table) and a build(L, tl, H, D) function that draws the scene into layer L and adds
 * its animation to timeline tl (time 0 = scene start). All numbers come from data.json (aggregated from
 * hr_enriched.csv / model_report.json) or from walkthrough.md.
 */
const CH = {
  c0: "0 · Orientation", c1: "1 · Executive overview", c2: "2 · Organization & roles", c3: "3 · Workforce demographics",
  c4: "4 · Compensation & rewards", c5: "5 · Career, tenure & growth", c6: "6 · Engagement & workload", c7: "7 · Drivers & flight risk",
  c8: "8 · Action plan & simulator", c9: "9 · Data & definitions", c10: "10 · Cross-page stories", c11: "11 · Responsible use & wrap-up",
};
const DEPT_SHORT = { "Research & Development": "R&D", Sales: "Sales", "Human Resources": "HR" };
const TRAVEL = { "Non-Travel": "No travel", Travel_Rarely: "Travels rarely", Travel_Frequently: "Travels frequently" };

function kpiScene(o){
  // shared builder: crumb + so-what typing + KPI strip + optional comparison demo
  return function(L, tl, H){
    H.crumb(L, o.page, o.title);
    const sw = H.sowhat(L, { x: 64, y: 150, w: 1700, html: o.sowhat });
    H.words(tl, sw, 0.3, o.typeDur || 3);
    const ks = H.kpis(L, { x: 64, y: 400, w: 1792, h: 150, cards: o.kpis });
    H.fadeIn(tl, ks, (o.typeDur || 3) + 0.6, { stagger: 0.18 });
    if (o.demo){
      const k = ks[o.demo.i], d = k.querySelector(".d"), orig = d.innerHTML;
      const alt = H.mk("span", { cls: "d " + (o.demo.cls || ""), style: { position: "absolute", left: "22px", bottom: "18px", opacity: 0 } }, k, o.demo.text);
      const chip = H.mk("div", { cls: "abs", style: { ...H.px(64, 600), opacity: 0 } }, L, `<span class="chip"><b>Filter</b> ${o.demo.filter}<i>×</i></span>`);
      const t = o.demo.t || 8;
      tl.to(chip, { opacity: 1, duration: .3 }, t); tl.to(d, { opacity: 0, duration: .25 }, t + .4); tl.to(alt, { opacity: 1, duration: .3 }, t + .5);
      H.count(tl, k._v, o.demo.from, o.demo.to, o.demo.fmt, t + .4, .8);
      const n = H.note(L, { x: 64, y: 690, w: 1100, html: o.demo.note }); H.fadeIn(tl, [n], t + 1.2);
      d.dataset.orig = orig;
    }
    if (o.extra) o.extra(L, tl, H);
  };
}
function title(page, titleText, aud, q){ return (L, tl, H) => { const c = H.titleCard(L, { page: page, kicker: page === 8 ? "Data & definitions" : "Page " + (page + 1), title: titleText, aud, q }); H.fadeIn(tl, c.all, 0.2, { stagger: 0.25, y: 30 }); }; }

const SCENES = [
/* ======================================================= CHAPTER 0 */
{ id: "S0.1", chapter: "c0", chapterTitle: CH.c0, dur: 15,
  visual: "Black-on-light cold open: a field of 1,470 dots; 237 turn red; the dashed 16.1% line draws across.",
  beats: ["0.3s 1,470 counter + dot field fades in", "3.0s 237 dots turn red, leaver counter counts up", "6.5s dashed 16.1% line draws, label appears", "9.0s title 'Attrition Atlas' rises"],
  onscreen: ["1,470 employees", "237 left", "16.1% company rate", "Attrition Atlas"],
  narration: "1,470 employees. 237 of them left. That is 16.1 percent, and this dashed line marks it on every chart you are about to see. Welcome to Attrition Atlas.",
  features: ["F22"],
  build(L, tl, H, D){
    const s = H.svgAt(L, 160, 140, 1020, 440), dots = [], cols = 60;
    // 577 is coprime with 1470, so i → (i·577) mod 1470 is a bijection and exactly 237 scattered dots are picked
    const leaverIdx = new Set(); for (let i = 0; i < 1470; i++) if ((i * 577) % 1470 < 237) leaverIdx.add(i);
    for (let i = 0; i < 1470; i++){ dots.push(H.sv("circle", { cx: (i % cols) * 17 + 8, cy: Math.floor(i / cols) * 17 + 8, r: 6, fill: H.C.stay, opacity: .55 }, s)); }
    const red = dots.filter((_, i) => leaverIdx.has(i));
    tl.from(dots, { opacity: 0, duration: .6, stagger: { amount: 1.6, from: "random" } }, 0.2);
    tl.to(red, { fill: H.C.left, opacity: 1, duration: .3, stagger: { amount: 2.2, from: "random" } }, 3);
    const big = H.text(L, { x: 1240, y: 220, w: 640, size: 120, weight: 700, cls: "t-display", html: "" });
    const a = H.text(L, { x: 1240, y: 360, w: 640, size: 34, color: H.C.fg2, html: "employees" });
    const big2 = H.text(L, { x: 1240, y: 430, w: 640, size: 120, weight: 700, cls: "t-display", color: H.C.left, html: "" });
    const b = H.text(L, { x: 1240, y: 570, w: 640, size: 34, color: H.C.fg2, html: "left" });
    H.count(tl, big, 0, 1470, v => Math.round(v).toLocaleString("en-US"), .3, 1.6); H.fadeIn(tl, [a], .6);
    H.count(tl, big2, 0, 237, v => Math.round(v), 3, 2.2); H.fadeIn(tl, [b], 3.2);
    const ln = H.sv("line", { x1: 160, x2: 1800, y1: 0, y2: 0, stroke: H.C.fg2, "stroke-width": 4, "stroke-dasharray": "14 10" }, H.svgAt(L, 0, 640, 1920, 10));
    tl.from(ln, { scaleX: 0, transformOrigin: "0% 50%", duration: 1.2, ease: "power1.inOut" }, 6.5);
    const lab = H.text(L, { x: 1240, y: 660, w: 640, size: 40, weight: 700, html: "= 16.1% company rate" }); H.fadeIn(tl, [lab], 7.3);
    const t = H.text(L, { x: 160, y: 690, w: 1000, size: 96, weight: 700, cls: "t-display", html: "Attrition Atlas" });
    const st = H.text(L, { x: 164, y: 800, w: 1000, size: 30, color: H.C.muted, html: "A complete tour of every feature" });
    H.fadeIn(tl, [t, st], 9.2, { y: 40, stagger: .3 });
  } },
{ id: "S0.2", chapter: "c0", chapterTitle: CH.c0, dur: 13,
  visual: "Source card: IBM HR Analytics sample, fictional, single snapshot; three constant columns crossed out.",
  beats: ["0.3s source card slides in", "3.0s 'fictional' and 'single snapshot' tags pop", "6.0s three column chips appear and are struck through"],
  onscreen: ["IBM HR Analytics sample", "Fictional · one snapshot · no dates", "Dropped: EmployeeCount, Over18, StandardHours"],
  narration: "The data is the IBM HR Analytics sample. It is fictional and captured as a single snapshot with no dates. Three columns held the same value in every row, so they were dropped.",
  features: ["F74"],
  build(L, tl, H){
    const c = H.card(L, { x: 200, y: 200, w: 1520, h: 560, title: "Source data" });
    const t = H.text(L, { x: 250, y: 290, w: 1400, size: 56, weight: 700, cls: "t-display", html: "IBM HR Analytics Employee Attrition sample" });
    const tags = ["Fictional", "Single snapshot", "No dates", "1,470 rows × 35 columns"].map((x, i) => H.text(L, { x: 250 + i * 340, y: 420, w: 320, size: 26, weight: 700, color: H.C.accent, html: `<span class="tag" style="background:#e3ebf6;color:#264f8c">${x}</span>` }));
    const cols = ["EmployeeCount = 1", "Over18 = Y", "StandardHours = 80"].map((x, i) => H.text(L, { x: 250 + i * 470, y: 560, w: 440, size: 30, color: H.C.fg2, html: `<span style="position:relative">${x}<span class="strike" style="position:absolute;left:-6px;right:-6px;top:52%;height:4px;background:#b8361f;transform-origin:0 50%"></span></span>` }));
    const lab = H.text(L, { x: 250, y: 640, w: 1400, size: 24, color: H.C.muted, html: "Dropped: the same value in every row carries no information" });
    H.fadeIn(tl, [c, t], .3); H.pop(tl, tags, 3, { stagger: .2 }); H.fadeIn(tl, cols, 6, { stagger: .2 });
    tl.from(L.querySelectorAll(".strike"), { scaleX: 0, duration: .4, stagger: .25 }, 7.4); H.fadeIn(tl, [lab], 8.6);
  } },
{ id: "S0.3", chapter: "c0", chapterTitle: CH.c0, dur: 15,
  visual: "The dashboard frame: left rail with 9 pages and their audiences highlights one by one; 'Back to Overview' link shown.",
  beats: ["0.2s rail slides in from left", "1.5s each page item highlights in turn", "11s 'Back to Overview' link pulses on a page header"],
  onscreen: ["9 pages", "Each names its audience", "← Back to Overview on every page"],
  narration: "The left rail lists nine pages: eight numbered pages plus Data and definitions. Under each name is the audience it was built for. Every page also has a link back to the overview.",
  features: ["F75"],
  build(L, tl, H){
    const r = H.rail(L, -1); tl.from(r.el, { x: -340, duration: .6, ease: "power2.out" }, .2);
    r.items.forEach((it, i) => { tl.to(it, { backgroundColor: "#e3ebf6", color: "#264f8c", duration: .2 }, 1.5 + i * 1.0); tl.to(it, { backgroundColor: "rgba(0,0,0,0)", color: "#3d4a59", duration: .2 }, 2.4 + i * 1.0); });
    const hd = H.text(L, { x: 430, y: 330, w: 1300, size: 26, color: H.C.muted, html: "PAGE 2 · DEPARTMENT HEADS &amp; HRBPS &nbsp; <span id='bk' style='color:#264f8c;text-transform:none'>← Back to Overview</span>" });
    const tt = H.text(L, { x: 430, y: 380, w: 1300, size: 72, weight: 700, cls: "t-display", html: "Organization &amp; roles" });
    H.fadeIn(tl, [hd, tt], 10.6); tl.fromTo(hd.querySelector("#bk"), { scale: 1 }, { scale: 1.12, yoyo: true, repeat: 3, duration: .3, transformOrigin: "0% 50%" }, 11.4);
  } },
{ id: "S0.4", chapter: "c0", chapterTitle: CH.c0, dur: 19,
  visual: "Sticky filter bar with ten dropdowns and the All/Stayed/Left toggle; the Department dropdown opens showing option counts; the status toggle flips.",
  beats: ["0.3s filter bar assembles chip by chip", "6.0s cursor opens Department dropdown → counts 961 / 446 / 63", "11s cursor toggles Stayed then back to All"],
  onscreen: ["10 global filters", "Counts show who remains in view", "All · Stayed · Left"],
  narration: "A filter bar sticks to the top of every page. It holds ten filters, from department to risk band. Each option shows how many people it would leave in view. The status toggle switches between all employees, stayers and leavers.",
  features: ["F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11"],
  build(L, tl, H){
    const names = ["Department", "Job role", "Job level", "Gender", "Age band", "Marital status", "Overtime", "Business travel", "Education field", "Risk band"];
    const bar = H.mk("div", { cls: "abs", style: { ...H.px(64, 200, 1792), display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" } }, L);
    const chips = names.map(n => H.mk("span", { cls: "chip", style: { padding: "8px 18px" } }, bar, n + " ▾"));
    const seg = H.mk("span", { cls: "chip", style: { padding: "0", overflow: "hidden", gap: 0 } }, bar, ["All", "Stayed", "Left"].map((x, i) => `<span data-s="${i}" style="padding:8px 18px;${i === 0 ? "background:#15202c;color:#fff" : ""}">${x}</span>`).join(""));
    const menu = H.mk("div", { cls: "abs", style: { ...H.px(64, 270, 420), background: "#fff", border: "1.5px solid #dbe1e8", borderRadius: "14px", padding: "10px", boxShadow: "0 10px 28px rgba(0,0,0,.14)", fontSize: "22px", opacity: 0 } }, L,
      [["Research & Development", 961], ["Sales", 446], ["Human Resources", 63]].map(([a, b]) => `<div style="display:flex;gap:14px;padding:8px 10px"><span>☐</span><span>${a}</span><span style="margin-left:auto;color:#677486">${b}</span></div>`).join(""));
    const pDept = H.center(chips[0]), stayed = seg.querySelector('[data-s="1"]'), all = seg.querySelector('[data-s="0"]'), pSt = H.center(stayed), pAll = H.center(all);
    H.pop(tl, [...chips, seg], .3, { stagger: .12 });
    const cu = H.cursor(L);
    H.move(tl, cu, pDept, 5); H.click(tl, cu, 5.9); tl.to(menu, { opacity: 1, duration: .3 }, 6.1);
    const n1 = H.callout(L, { x: 540, y: 300, w: 600, html: "Counts update with every other filter, so you see <b>how many people</b> each option leaves in view." }); H.fadeIn(tl, [n1], 7);
    tl.to([menu, n1], { opacity: 0, duration: .3 }, 10.2);
    H.move(tl, cu, pSt, 10.6); H.click(tl, cu, 11.5);
    tl.to(stayed, { backgroundColor: "#15202c", color: "#fff", duration: .2 }, 11.6); tl.to(all, { backgroundColor: "#fff", color: "#15202c", duration: .2 }, 11.6);
    const n2 = H.caveat(L, { x: 640, y: 420, w: 900, html: "With Left or Stayed selected, attrition reads 100% or 0% by construction. Use it to profile a group." }); H.fadeIn(tl, [n2], 12.3);
    H.move(tl, cu, pAll, 15.4); H.click(tl, cu, 16.3); tl.to(all, { backgroundColor: "#15202c", color: "#fff", duration: .2 }, 16.4); tl.to(stayed, { backgroundColor: "#fff", color: "#15202c", duration: .2 }, 16.4);
  } },
{ id: "S0.5", chapter: "c0", chapterTitle: CH.c0, dur: 14,
  visual: "Breadcrumb builds as filters are added; live count updates; one chip is removed with ×; Reset all clears everything.",
  beats: ["0.5s breadcrumb 'All employees' with 1,470 of 1,470", "2.5s chip Department Sales → count 446", "5.0s chip Overtime Yes → count 128", "8.0s × removes Overtime → 446", "10.5s Reset all → 1,470"],
  onscreen: ["All employees › Department Sales › Overtime Yes", "Live count of people in view", "× removes one filter · Reset all clears"],
  narration: "Below the bar, a breadcrumb lists every active filter, with a live count of people and leavers in view. Click the cross on a chip to remove one filter, or press Reset all to start fresh.",
  features: ["F12", "F13"],
  build(L, tl, H){
    const row = H.mk("div", { cls: "abs", style: { ...H.px(64, 300, 1792), display: "flex", gap: "12px", alignItems: "center", fontSize: "24px", color: "#677486" } }, L, "<span>All employees</span>");
    const c1 = H.mk("span", { cls: "chip" }, row, "<b>Department</b> Sales<i>×</i>"), c2 = H.mk("span", { cls: "chip" }, row, "<b>Overtime</b> Yes<i>×</i>");
    const cnt = H.mk("span", { style: { marginLeft: "auto", color: "#15202c", fontWeight: 700 } }, row, "");
    const reset = H.mk("div", { cls: "abs chip", style: { ...H.px(1640, 200), fontWeight: 700 } }, L, "Reset all");
    const p2 = H.center(c2.querySelector("i")), pr = H.center(reset);
    const set = (t, txt) => H.setText(tl, cnt, txt, t);
    cnt.textContent = "1,470 of 1,470 in view · 237 leavers";
    tl.from(row, { opacity: 0, duration: .4 }, .3); set(.3, "1,470 of 1,470 in view · 237 leavers");
    tl.from(c1, { opacity: 0, x: -20, duration: .3 }, 2.5); set(2.6, "446 of 1,470 in view · 92 leavers");
    tl.from(c2, { opacity: 0, x: -20, duration: .3 }, 5); set(5.1, "128 of 1,470 in view · 55 leavers");
    const cu = H.cursor(L); H.move(tl, cu, p2, 7); H.click(tl, cu, 7.9); tl.to(c2, { opacity: 0, width: 0, padding: 0, duration: .3 }, 8); set(8.1, "446 of 1,470 in view · 92 leavers");
    H.move(tl, cu, pr, 9.6); H.click(tl, cu, 10.5); tl.to(c1, { opacity: 0, duration: .3 }, 10.6); set(10.7, "1,470 of 1,470 in view · 237 leavers");
    const n = H.note(L, { x: 64, y: 420, w: 1200, html: "The count on the right always tells you <b>how many people</b> the page is describing." }); H.fadeIn(tl, [n], 11.2);
  } },
{ id: "S0.6", chapter: "c0", chapterTitle: CH.c0, dur: 15,
  visual: "Exploded page: the 'So what' line, L1 KPI strip, L2 chart grid and L3 table stack into a page.",
  beats: ["0.3s So-what line types itself", "3.5s L1 KPI strip slides in", "6.5s L2 chart blocks slide in", "9.5s L3 table slides in", "11.5s layer labels highlight"],
  onscreen: ["So what: the headline that rewrites itself", "L1 · KPIs vs company", "L2 · diagnostic charts", "L3 · detail tables"],
  narration: "Every page reads the same way. A So what line gives the headline and rewrites itself when you filter. Then the KPI strip, then diagnostic charts, then a detail table.",
  features: ["F23"],
  build(L, tl, H){
    const lay = [["So what", "A one-sentence headline that rewrites itself as filters change", 170, 90], ["L1 · KPIs", "Six cards compared with the company baseline", 290, 120], ["L2 · Charts", "Diagnostic charts", 440, 240], ["L3 · Detail", "Tables down to the employee", 710, 150]];
    const blocks = lay.map(([a, b, y, h], i) => { const e = H.mk("div", { cls: "abs", style: { ...H.px(560, y, 1200, h), background: i === 0 ? "#fff" : "#fff", border: "1.5px solid #dbe1e8", borderLeft: i === 0 ? "6px solid #d4572e" : "1.5px solid #dbe1e8", borderRadius: "14px", display: "flex", alignItems: "center", padding: "0 26px", fontSize: "26px", color: "#3d4a59" } }, L, b);
      const lab = H.text(L, { x: 64, y: y + h / 2 - 22, w: 460, size: 36, weight: 700, color: i === 0 ? H.C.left : H.C.accent, html: a, align: "right" }); return [e, lab]; });
    blocks.forEach(([e, l], i) => { tl.from(e, { x: 400, opacity: 0, duration: .6, ease: "power2.out" }, .3 + i * 3); tl.from(l, { opacity: 0, duration: .4 }, .6 + i * 3); });
  } },
{ id: "S0.7", chapter: "c0", chapterTitle: CH.c0, dur: 26,
  visual: "A role bar chart used as a playground: hover shows a tooltip; click filters (chip appears); Ctrl/⌘-click adds a second value; right-click opens the drill menu.",
  beats: ["1.0s hover Sales Representative → tooltip with headcount, leavers, rate, lift", "6.0s click → chip 'Job role: Sales Representative', other bars dim", "11s ⌘/Ctrl badge + click Laboratory Technician → chip shows 2 selected", "17s right-click → menu: Filter this page / Drill to 1–8", "21s menu item 'Drill to 7. Drivers & flight risk' highlights"],
  onscreen: ["Hover = tooltip", "Click = filter every page", "Ctrl/⌘-click = add to filter", "Right-click = drill menu"],
  narration: "Four interactions run the whole dashboard. Hover a mark for a tooltip with headcount, leavers, rate and lift. Click it to filter every page, and click again to remove it. Hold Control or Command to add more values. Right-click to drill into any other page with your selection.",
  features: ["F17", "F18", "F19", "F20"],
  build(L, tl, H, D){
    H.card(L, { x: 64, y: 140, w: 1100, h: 700, title: "Attrition by job role", sub: "Sorted high to low" });
    const data = D.role.map(d => ({ ...d, label: d.k }));
    const ch = H.bars(L, { x: 90, y: 240, w: 1050, h: 580, data, horiz: true, max: 45, labelW: 290 });
    const p0 = H.center(ch.bars[0]), p1 = H.center(ch.bars[1]);
    p0[0] = 400; p1[0] = 400;
    ch.bars.forEach(b => b.style.transition = "none");
    const cu = H.cursor(L);
    H.move(tl, cu, p0, .8);
    const tip = H.tip(L, { x: 460, y: p0[1] - 30, title: "Sales Representative", rows: [["Headcount", "83"], ["Leavers", "33"], ["Attrition rate", "39.8%"], ["Lift vs company", "2.47×"]] });
    H.show(tl, tip, 1.6, 3.6);
    const lab1 = H.callout(L, { x: 1220, y: 200, w: 620, html: "<b>Hover</b> shows headcount, leavers, rate and lift." }); H.fadeIn(tl, [lab1], 1.8);
    H.click(tl, cu, 6); tl.to(ch.bars.slice(1), { opacity: .28, duration: .3 }, 6.1);
    const chip = H.mk("div", { cls: "abs", style: { ...H.px(1220, 360), opacity: 0 } }, L, `<span class="chip"><b>Job role</b> Sales Representative<i>×</i></span>`);
    tl.to(chip, { opacity: 1, duration: .3 }, 6.2);
    const lab2 = H.callout(L, { x: 1220, y: 430, w: 620, html: "<b>Click</b> filters every page. Click again to remove." }); H.fadeIn(tl, [lab2], 6.6);
    H.move(tl, cu, p1, 10.4); H.badge(tl, cu, "⌘ / Ctrl", 11, 2.2); H.click(tl, cu, 11.6); tl.to(ch.bars[1], { opacity: 1, duration: .3 }, 11.7);
    const chip2 = H.mk("div", { cls: "abs", style: { ...H.px(1220, 360), opacity: 0 } }, L, `<span class="chip"><b>Job role</b> 2 selected<i>×</i></span>`);
    tl.to(chip, { opacity: 0, duration: .2 }, 11.8); tl.to(chip2, { opacity: 1, duration: .3 }, 11.9);
    const lab3 = H.callout(L, { x: 1220, y: 560, w: 620, html: "<b>Ctrl/⌘-click</b> adds a value instead of replacing it." }); H.fadeIn(tl, [lab3], 12.2);
    H.move(tl, cu, [p0[0] + 60, p0[1]], 16.2, .5); H.click(tl, cu, 17, true); H.badge(tl, cu, "Right-click", 17, 1.6);
    const menu = H.menu(L, { x: p0[0] + 80, y: p0[1] + 10, head: "Job role = Sales Representative", items: ["Filter this page", "Drill to 2. Organization & roles", "Drill to 4. Compensation & rewards", "Drill to 7. Drivers & flight risk", "Drill to 8. Action plan & simulator"], hl: -1 });
    H.show(tl, menu, 17.3);
    const hl = menu.children[4]; tl.to(hl, { backgroundColor: "#e3ebf6", color: "#264f8c", duration: .2 }, 21);
    const lab4 = H.callout(L, { x: 1220, y: 690, w: 620, html: "<b>Right-click</b> opens the drill menu and carries the selection to another page." }); H.fadeIn(tl, [lab4], 18);
  } },
{ id: "S0.8", chapter: "c0", chapterTitle: CH.c0, dur: 22,
  visual: "Explain this segment modal for Job role = Sales Representative; then the theme button cycles system → light → dark (stage mini-panel flips dark) and back; a browser icon shows remembered state.",
  beats: ["0.5s cursor presses Explain this segment", "1.5s modal: headcount 83, rate 39.8%, lift 2.47×; over-represented list; model drivers", "11s theme button cycles; mini dashboard panel flips to dark and back", "17s 'Remembered in your browser' badge; Reset all hint"],
  onscreen: ["Explain this segment", "Theme: system · light · dark", "Your view is remembered in this browser"],
  narration: "With a selection set, Explain this segment shows its size, rate and lift, the three traits most over-represented compared with everyone else, and the model drivers pushing its risk up. The theme button cycles system, light and dark. And the dashboard remembers your view in your browser.",
  features: ["F14", "F15", "F16"],
  build(L, tl, H){
    const btn = H.mk("div", { cls: "abs chip", style: { ...H.px(1480, 140), background: "#264f8c", color: "#fff", fontWeight: 700, border: "none" } }, L, "Explain this segment");
    const pb = H.center(btn);
    const m = H.mk("div", { cls: "abs", style: { ...H.px(260, 220, 1100, 600), background: "#fff", borderRadius: "22px", boxShadow: "0 30px 80px rgba(0,0,0,.25)", padding: "34px 40px", fontSize: "24px", color: "#15202c", opacity: 0 } }, L,
      `<div style="color:#677486;font-size:18px;letter-spacing:.08em;text-transform:uppercase;font-weight:700">Explain this segment</div>
       <div class="t-display" style="font-size:44px;margin:6px 0 18px">Job role: Sales Representative</div>
       <div style="display:flex;gap:16px;margin-bottom:20px">${[["Headcount", "83"], ["Attrition rate", "39.8%"], ["Lift vs company", "2.47×"]].map(([a, b]) => `<div style="flex:1;background:#eef1f5;border-radius:14px;padding:14px 18px"><div style="color:#677486;font-size:18px">${a}</div><div class="t-display" style="font-size:40px">${b}</div></div>`).join("")}</div>
       <div style="font-size:18px;color:#677486;font-weight:700;letter-spacing:.06em;text-transform:uppercase">Over-represented here vs the rest of the company</div>
       <ol style="margin:8px 0 16px;padding-left:28px;line-height:1.5"><li><b>Age band: 18–25</b>: 32.5% vs 6.9% elsewhere</li><li><b>Income quartile: Q1 (lowest)</b>: 77.1% vs 22.0%</li><li><b>Education field: Marketing</b>: 27.7% vs 9.8%</li></ol>`);
    const cu = H.cursor(L); H.move(tl, cu, pb, .3); H.click(tl, cu, 1.1); tl.to(m, { opacity: 1, duration: .4 }, 1.4);
    tl.from(m.querySelectorAll("li"), { opacity: 0, x: -20, stagger: .7, duration: .3 }, 4);
    tl.to(m, { opacity: 0, duration: .3 }, 10.3);
    const theme = H.mk("div", { cls: "abs chip", style: H.px(64, 860) }, L, "Theme: <span id='tm'>system</span>");
    const panel = H.mk("div", { cls: "abs", style: { ...H.px(560, 360, 800, 330), background: "#fff", border: "1.5px solid #dbe1e8", borderRadius: "18px", padding: "26px 30px", opacity: 0 } }, L,
      `<div class="t-display" style="font-size:38px">Executive overview</div><div style="display:flex;gap:14px;margin-top:20px">${["1,470", "237", "16.1%"].map(v => `<div class="kp" style="flex:1;border:1.5px solid #dbe1e8;border-radius:12px;padding:14px;font-family:var(--f-display);font-size:38px;font-weight:700">${v}</div>`).join("")}</div>`);
    const pt = H.center(theme), tm = theme.querySelector("#tm"), kps = panel.querySelectorAll(".kp");
    tl.to(panel, { opacity: 1, duration: .3 }, 10.6);
    H.move(tl, cu, pt, 11); H.click(tl, cu, 11.9); H.setText(tl, tm, "light", 12);
    H.click(tl, cu, 13.2); H.setText(tl, tm, "dark", 13.3);
    tl.to(panel, { backgroundColor: H.DK.surface, color: H.DK.fg, borderColor: H.DK.line, duration: .4 }, 13.3); tl.to(kps, { backgroundColor: H.DK.surface2, borderColor: H.DK.line, duration: .4 }, 13.3);
    H.click(tl, cu, 15.2); H.setText(tl, tm, "system", 15.3);
    tl.to(panel, { backgroundColor: "#ffffff", color: "#15202c", borderColor: "#dbe1e8", duration: .4 }, 15.3); tl.to(kps, { backgroundColor: "#ffffff", borderColor: "#dbe1e8", duration: .4 }, 15.3);
    const mem = H.callout(L, { x: 560, y: 740, w: 800, html: "Filters, page and slider settings are <b>remembered in this browser</b>. If a page looks filtered, check the breadcrumb or press Reset all." }); H.fadeIn(tl, [mem], 16.8);
  } },
{ id: "S0.9", chapter: "c0", chapterTitle: CH.c0, dur: 24,
  visual: "Visual language board: red = left, blue-grey = stayed; sequential rate ramp 0→45%; diverging lift scale with formula card; hatched small-group bar with pulsing 'n<20'.",
  beats: ["0.3s Left / Stayed swatches", "4s rate ramp sweeps 0% → 45%+", "8s lift formula card: group rate ÷ 16.1%; diverging scale blue ← grey → red", "15s hatched bar + 'n<20' tag pulses", "19s dashed 16.1% line reprise"],
  onscreen: ["Red = left · blue-grey = stayed", "Warm ramp = attrition rate", "Lift = group rate ÷ 16.1%", "Hatched = fewer than 20 people"],
  narration: "Red means people who left, blue grey means people who stayed. A warm ramp shows attrition rate. Lift is a group's rate divided by 16.1 percent, so two times means twice the company rate, on a scale from blue to red. Hatched grey marks groups under twenty people. Never compare them.",
  features: ["F21", "F22"],
  build(L, tl, H){
    const sw = [["Left", H.C.left], ["Stayed", H.C.stay]].map(([a, c], i) => H.text(L, { x: 100 + i * 330, y: 180, w: 320, size: 34, weight: 700, html: `<span style="display:inline-block;width:46px;height:46px;border-radius:8px;background:${c};vertical-align:-10px;margin-right:14px"></span>${a}` }));
    H.pop(tl, sw, .3, { stagger: .3 });
    const ramp = H.mk("div", { cls: "abs", style: { ...H.px(100, 330, 760, 40), borderRadius: "8px", background: `linear-gradient(90deg,${H.C.seq.join(",")})` } }, L);
    const rl = H.text(L, { x: 100, y: 380, w: 760, size: 24, color: H.C.muted, html: "0% &nbsp;&nbsp;&nbsp; Attrition rate &nbsp;&nbsp;&nbsp; <span style='float:right'>45%+</span>" });
    tl.from(ramp, { scaleX: 0, transformOrigin: "0% 50%", duration: 1, ease: "power2.out" }, 4); H.fadeIn(tl, [rl], 4.6);
    const f = H.mk("div", { cls: "abs", style: { ...H.px(1000, 170, 820, 240), background: "#fff", border: "1.5px solid #dbe1e8", borderRadius: "18px", padding: "26px 32px" } }, L,
      `<div style="font-size:24px;color:#677486;font-weight:700;letter-spacing:.06em;text-transform:uppercase">Lift</div><div class="t-display" style="font-size:52px;margin:8px 0">group rate ÷ 16.1%</div><div style="font-size:24px;color:#3d4a59">2.0× = the group loses people twice as fast as the company</div>`);
    const dv = H.mk("div", { cls: "abs", style: { ...H.px(1000, 440, 820, 40), borderRadius: "8px", background: `linear-gradient(90deg,${H.C.divNeg},${H.C.divMid},${H.C.divPos})` } }, L);
    const dl = H.text(L, { x: 1000, y: 490, w: 820, size: 24, color: H.C.muted, html: "below company &nbsp; <span style='margin-left:250px'>1.0×</span> <span style='float:right'>above company</span>" });
    H.fadeIn(tl, [f], 8); tl.from(dv, { scaleX: 0, transformOrigin: "50% 50%", duration: .9 }, 10); H.fadeIn(tl, [dl], 10.6);
    const s = H.svgAt(L, 100, 600, 760, 220), hp = (function(){ const id = "hz"; const d = H.sv("defs", {}, s), p = H.sv("pattern", { id, width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, d); H.sv("rect", { width: 10, height: 10, fill: H.C.smalln }, p); H.sv("line", { x1: 0, y1: 0, x2: 0, y2: 10, stroke: "#fff", "stroke-width": 4 }, p); return "url(#hz)"; })();
    const b1 = H.sv("rect", { x: 40, y: 40, width: 150, height: 170, rx: 6, fill: H.C.left }, s), b2 = H.sv("rect", { x: 260, y: 90, width: 150, height: 120, rx: 6, fill: hp }, s), b3 = H.sv("rect", { x: 480, y: 130, width: 150, height: 80, rx: 6, fill: H.C.stay }, s);
    const tg = H.sv("text", { x: 335, y: 76, "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: H.C.muted }, s, "n<20");
    tl.from([b1, b2, b3], { scaleY: 0, transformOrigin: "50% 100%", duration: .6, stagger: .15 }, 15); tl.from(tg, { opacity: 0, duration: .3 }, 15.8);
    tl.to(tg, { scale: 1.3, transformOrigin: "50% 50%", yoyo: true, repeat: 1, duration: .35 }, 16.3);
    const sm = H.caveat(L, { x: 1000, y: 620, w: 820, html: "Hatched or grey = <b>fewer than 20 people</b>. The rate swings on one or two people, so it is flagged and left out of driver rankings." }); H.fadeIn(tl, [sm], 16.5);
    const ln = H.sv("line", { x1: 0, x2: 760, y1: 0, y2: 0, stroke: H.C.fg2, "stroke-width": 4, "stroke-dasharray": "14 10" }, H.svgAt(L, 100, 690, 760, 6));
    tl.from(ln, { scaleX: 0, transformOrigin: "0% 50%", duration: .8 }, 19);
  } },

/* ======================================================= CHAPTER 1: OVERVIEW */
{ id: "S1.1", chapter: "c1", chapterTitle: CH.c1, dur: 6,
  visual: "Title card with rail, page 1 highlighted.", beats: ["0.2s kicker, title, audience and question rise"], onscreen: ["Executive overview", "For CHRO & leadership", "How big is the problem, and where is it concentrated?"],
  narration: "Page one, the executive overview, answers one question. How big is the problem, and where?", features: ["F75"],
  build: title(0, "Executive overview", "CHRO & leadership", "How big is the problem, and where is it concentrated?") },
{ id: "S1.2", chapter: "c1", chapterTitle: CH.c1, dur: 15,
  visual: "So-what line types out; six KPI cards fly in; the Attrition card demonstrates the filtered comparison (Sales → 20.6%, +4.5 pp).",
  beats: ["0.3s So-what types", "3.6s six KPI cards fly in", "8.0s filter chip Department Sales; Attrition card counts to 20.6% with '+4.5 pp vs company' in red"],
  onscreen: ["So what: 16.1% left; Sales Representative 39.8%; Tenure <1 yr 2.3×", "Headcount · Leavers · Attrition · Tenure · Income · Engagement"],
  narration: "The headline names the hot spots: Sales Representatives and first-year staff. With a filter set, each card compares the view with the company. Sales reads 20.6 percent, 4.5 points above.",
  features: ["F23", "F24"],
  build: kpiScene({ page: 1, title: "Executive overview", sowhat: "16.1% of 1,470 employees in view left. **Sales Representative** is the highest-attrition role at 39.8% (2.5× company). Outside job role, the strongest single signal is **Tenure: <1 yrs** at 2.3× the company rate.",
    kpis: [["Headcount", "1,470", "All employees"], ["Leavers", "237", "237 = reconciled"], ["Attrition rate", "16.1%", "Company baseline"], ["Avg tenure", "7.0 yrs", "Company baseline"], ["Avg monthly income", "$6,503", "Company baseline"], ["Avg engagement index", "58 / 100", "Company baseline"]],
    demo: { i: 2, filter: "Department Sales", from: 16.1, to: 20.6, fmt: v => v.toFixed(1) + "%", text: "+4.5 pp vs company 16.1%", cls: "bad", note: "With a filter set, every card compares the view with the company. <b style='color:#b8361f'>Red</b> is worse, <b style='color:#1d7a48'>green</b> is better." } }) },
{ id: "S1.3", chapter: "c1", chapterTitle: CH.c1, dur: 13,
  visual: "Attrition by department bars grow; dashed line draws; Sales bar highlighted; HR small-headcount caveat.",
  beats: ["0.3s bars grow", "1.8s 16.1% line draws", "4.0s Sales 20.6% highlights", "8.0s HR caveat chip"],
  onscreen: ["Sales 20.6% · HR 19.0% · R&D 13.8%", "HR has only 63 people"],
  narration: "By department, Sales runs highest at 20.6 percent, and R and D lowest. HR has only 63 people, so most of its sub-groups fall under the small-group line.",
  features: ["F25", "F22"],
  build(L, tl, H, D){
    H.crumb(L, 1, "Executive overview"); H.card(L, { x: 64, y: 140, w: 1100, h: 720, title: "Attrition by department", sub: "Dashed line = company 16.1%" });
    const ch = H.bars(L, { x: 100, y: 250, w: 1030, h: 580, data: D.dept.map(d => ({ ...d, label: d.k })), max: 25, step: 5, barMax: 180 });
    H.grow(tl, ch, .3, { stagger: .15 });
    tl.to(ch.bars[1], { stroke: H.C.fg, "stroke-width": 4, duration: .3 }, 4);
    const c = H.callout(L, { x: 1220, y: 240, w: 620, html: "<b>Sales 20.6%</b>: 92 of 446 left. Highest rate of the three departments." }); H.fadeIn(tl, [c], 4.2);
    const cv = H.caveat(L, { x: 1220, y: 470, w: 620, html: "HR has only <b>63 people</b>. Its department rate is fine; most HR sub-cells fall under 20." }); H.fadeIn(tl, [cv], 8);
  } },
{ id: "S1.4", chapter: "c1", chapterTitle: CH.c1, dur: 13,
  visual: "Role bars grow unsorted, then re-sort high to low; top three labelled.",
  beats: ["0.3s bars grow in alphabetical order", "4.0s bars slide into descending order", "7.0s Sales Representative 39.8% and Research Director 2.5% labelled"],
  onscreen: ["Sales Representative 39.8%", "Research Director 2.5%", "Junior, lower-paid roles at the top"],
  narration: "By role, the bars sort themselves from high to low. Sales Representatives lose 39.8 percent. Research Directors lose 2.5. Junior, lower-paid roles sit at the top.",
  features: ["F26"],
  build(L, tl, H, D){
    H.crumb(L, 1, "Executive overview"); H.card(L, { x: 64, y: 140, w: 1280, h: 730, title: "Attrition by job role", sub: "Sorted high to low" });
    const sorted = D.role.map(d => ({ ...d, label: d.k })), alpha = [...sorted].sort((a, b) => a.k.localeCompare(b.k));
    const ch = H.bars(L, { x: 90, y: 240, w: 1230, h: 610, data: alpha, horiz: true, max: 45, labelW: 300 });
    H.grow(tl, ch, .3, { stagger: .06 });
    const band = (610 - 44) / alpha.length;
    alpha.forEach((d, i) => { const j = sorted.findIndex(x => x.k === d.k), dy = (j - i) * band; tl.to([ch.bars[i], ch.vals[i], ch.cats[i]], { y: dy, duration: .9, ease: "power2.inOut" }, 4); });
    const c1 = H.callout(L, { x: 1390, y: 250, w: 470, html: "<b>Sales Representative 39.8%</b>: 33 of 83 left, 2.5× the company." }), c2 = H.callout(L, { x: 1390, y: 640, w: 470, html: "<b>Research Director 2.5%</b>: 2 of 80." });
    H.fadeIn(tl, [c1, c2], 7, { stagger: .8 });
  } },
{ id: "S1.5", chapter: "c1", chapterTitle: CH.c1, dur: 16,
  visual: "Top 5 risk signals list ranks itself by lift; overlap caveat links Age 18–25 and Tenure <1.",
  beats: ["0.3s five rows slide in ranked by lift", "5s lift bars fill", "9s cursor clicks a signal → filter chip", "12s overlap caveat"],
  onscreen: ["Ranked by lift, n ≥ 20", "Click a signal to filter", "Signals overlap: don't add lifts"],
  narration: "Top five risk signals ranks single traits by lift, using only groups of twenty or more. Sales Representatives lead, then first-year tenure and the youngest staff. Click one to filter. They overlap, so never add the lifts.",
  features: ["F27", "F17"],
  build(L, tl, H){
    H.crumb(L, 1, "Executive overview"); H.card(L, { x: 64, y: 140, w: 1120, h: 720, title: "Top 5 risk signals", sub: "Single attributes ranked by lift vs company (n ≥ 20). Click to filter." });
    const sig = [["Job role: Sales Representative", "39.8% attrition · n=83", 2.5], ["Tenure: <1 yrs", "36.4% attrition · n=44", 2.3], ["Age band: 18–25", "35.8% attrition · n=123", 2.2], ["Job involvement: Low", "33.7% attrition · n=83", 2.1], ["Work-life balance: Bad", "31.3% attrition · n=80", 1.9]];
    const rows = sig.map(([a, b, l], i) => { const e = H.mk("div", { cls: "abs", style: { ...H.px(100, 260 + i * 118, 1050, 104), display: "grid", gridTemplateColumns: "1fr 120px", alignItems: "center" } }, L,
      `<div><div style="font-size:28px;font-weight:700">${a}</div><div style="font-size:20px;color:#677486">${b}</div><div style="height:12px;background:#e8ecf1;border-radius:6px;margin-top:10px;overflow:hidden"><i class="lb" style="display:block;height:100%;width:${l / 2.5 * 100}%;background:#c9372c;border-radius:6px"></i></div></div><div class="t-display" style="font-size:44px;text-align:right">${l.toFixed(1)}×</div>`); return e; });
    const pc = H.center(rows[0]);
    H.fadeIn(tl, rows, .3, { stagger: .4 }); tl.from(L.querySelectorAll(".lb"), { scaleX: 0, transformOrigin: "0% 50%", duration: .8, stagger: .2 }, 5);
    const cu = H.cursor(L); H.move(tl, cu, [pc[0] - 200, pc[1]], 8.5); H.click(tl, cu, 9.4);
    const chip = H.mk("div", { cls: "abs", style: { ...H.px(1230, 260), opacity: 0 } }, L, `<span class="chip"><b>Job role</b> Sales Representative<i>×</i></span>`); tl.to(chip, { opacity: 1, duration: .3 }, 9.6);
    const cv = H.caveat(L, { x: 1230, y: 360, w: 620, html: "Signals <b>overlap</b>: many 18–25s are also in their first year. Don't add the lifts." }); H.fadeIn(tl, [cv], 12);
  } },
{ id: "S1.6", chapter: "c1", chapterTitle: CH.c1, dur: 16,
  visual: "Leaver-share donut sweeps in (R&D 56%, Sales 39%, HR 5%) beside the rate bars; a 'share ≠ rate' comparison links R&D's big slice to its short bar.",
  beats: ["0.3s donut sweeps", "4s rate bars appear beside it", "7s R&D slice and R&D bar both highlight", "10s 'Share is not rate' card"],
  onscreen: ["R&D: 56% of leavers", "…but the lowest rate, 13.8%", "Share = volume · Rate = intensity"],
  narration: "The donut shows each department's share of leavers. R and D has most of them, yet the lowest rate, because it is the largest department. Rate shows where it is acute. Share shows where the volume is.",
  features: ["F28"],
  build(L, tl, H, D){
    H.crumb(L, 1, "Executive overview"); H.card(L, { x: 64, y: 140, w: 860, h: 700, title: "Share of leavers by department" }); H.card(L, { x: 960, y: 140, w: 896, h: 700, title: "Attrition rate by department" });
    const s = H.svgAt(L, 120, 230, 760, 580), cx = 300, cy = 290, r = 200, circ = 2 * Math.PI * r;
    const sl = [[133, H.C.c1, "R&D 56%"], [92, H.C.c2, "Sales 39%"], [12, H.C.c3, "HR 5%"]]; let acc = 0; const arcs = [];
    sl.forEach(([v, c, lab], i) => { const len = v / 237 * circ; const a = H.sv("circle", { cx, cy, r, fill: "none", stroke: c, "stroke-width": 110, "stroke-dasharray": `${len - 4} ${circ}`, "stroke-dashoffset": -acc, transform: `rotate(-90 ${cx} ${cy})` }, s); arcs.push(a);
      H.sv("text", { x: 560, y: 200 + i * 60, "font-size": 28, "font-weight": 700, fill: c }, s, lab); acc += len; });
    H.sv("text", { x: cx, y: cy - 4, "text-anchor": "middle", "font-size": 54, "font-weight": 700, fill: H.C.fg, "font-family": "Bricolage Grotesque" }, s, "237"); H.sv("text", { x: cx, y: cy + 34, "text-anchor": "middle", "font-size": 24, fill: H.C.muted }, s, "leavers");
    tl.from(arcs, { strokeDasharray: `0 ${circ}`, duration: .8, stagger: .4 }, .3);
    const ch = H.bars(L, { x: 990, y: 240, w: 840, h: 570, data: D.dept.map(d => ({ ...d, label: d.k })), max: 25, step: 5, barMax: 150 });
    H.grow(tl, ch, 4, { stagger: .15 });
    tl.to(arcs.slice(1), { opacity: .25, duration: .3 }, 7); tl.to(ch.bars.slice(1), { opacity: .25, duration: .3 }, 7);
    const c = H.callout(L, { x: 600, y: 760, w: 720, html: "<b>Share is not rate.</b> R&D has the most leavers (133) but the lowest rate (13.8%) because it is the biggest department." }); H.fadeIn(tl, [c], 10);
  } },
{ id: "S1.7", chapter: "c1", chapterTitle: CH.c1, dur: 17,
  visual: "Department × job level heatmap fills cell by cell; small cells show n=…; cursor clicks Sales L1 (42.1%) → transition to page 2 with two chips; decision card.",
  beats: ["0.3s cells fill row by row", "4s Sales L1 42.1% pulses", "7s cursor clicks Sales L1", "8s rail switches to page 2, chips Department Sales + Job level 1", "12.5s decision card"],
  onscreen: ["Sales level 1: 42.1%", "n=… = fewer than 20 people", "Click a cell → opens Organization & roles"],
  narration: "The heatmap crosses department with job level. Sales level one is the hottest cell at 42.1 percent. Small cells show their headcount instead of a rate. Click a cell and the dashboard jumps to page two, with both filters set.",
  features: ["F29", "F21", "F19"],
  build(L, tl, H, D){
    H.crumb(L, 1, "Executive overview"); H.card(L, { x: 64, y: 140, w: 1300, h: 560, title: "Department × job level", sub: "Attrition rate per cell" });
    const rows = ["Research & Development", "Sales", "Human Resources"], hm = H.heat(L, { x: 100, y: 240, w: 1230, h: 430, rows: rows.map(r => DEPT_SHORT[r]), cols: ["Level 1", "Level 2", "Level 3", "Level 4", "Level 5"], cells: rows.map(r => D.heatDL[r]), labelW: 150 });
    const ps = H.center(hm.cells[1][0]);
    tl.from(hm.flat, { opacity: 0, scale: .6, transformOrigin: "50% 50%", duration: .35, stagger: .12 }, .3);
    tl.to(hm.cells[1][0], { scale: 1.08, transformOrigin: "50% 50%", yoyo: true, repeat: 3, duration: .3 }, 4);
    const cu = H.cursor(L); H.move(tl, cu, ps, 6.2); H.click(tl, cu, 7.1);
    const r = H.rail(L, 1); tl.from(r.el, { x: -340, duration: .5 }, 7.8);
    const chips = H.mk("div", { cls: "abs", style: { ...H.px(420, 740), display: "flex", gap: "12px", opacity: 0 } }, L, `<span class="chip"><b>Department</b> Sales<i>×</i></span><span class="chip"><b>Job level</b> Level 1<i>×</i></span><span style="font-size:24px;color:#264f8c;font-weight:700;align-self:center">→ Opened in Organization &amp; roles</span>`);
    tl.to(chips, { opacity: 1, duration: .3 }, 8.3);
    const dc = H.decision(L, "CHRO & leadership", "focus budget on junior Sales and lab roles"); tl.from(dc, { opacity: 0, y: 30, duration: .5 }, 12.5);
  } },

/* ======================================================= CHAPTER 2: ORG */
{ id: "S2.1", chapter: "c2", chapterTitle: CH.c2, dur: 6, visual: "Title card, page 2 highlighted.", beats: ["0.2s title rises"], onscreen: ["Organization & roles", "Which roles and levels lose people?"],
  narration: "Page two, organization and roles, is for department heads. Which roles and levels are losing people?", features: ["F75"],
  build: title(1, "Organization & roles", "department heads & HRBPs", "Which roles and levels are losing people, and how do they compare?") },
{ id: "S2.2", chapter: "c2", chapterTitle: CH.c2, dur: 11, visual: "So-what types; six KPI cards fly in.", beats: ["0.3s So-what", "3.6s KPI strip"], onscreen: ["Sales Representative 39.8% vs Research Director 2.5%", "Overtime share 28% · Yrs since promotion 2.2"],
  narration: "The headline contrasts Sales Representatives at 39.8 percent with Research Directors at 2.5. The KPI strip adds pay, overtime share and years since promotion.", features: ["F23", "F30"],
  build: kpiScene({ page: 2, title: "Organization & roles", sowhat: "In this view, **Sales Representative** loses 39.8% of staff, versus 2.5% for **Research Director**. Roles with lower average pay tend to sit higher on the attrition axis.",
    kpis: [["Headcount", "1,470", "All employees"], ["Leavers", "237", "237 = reconciled"], ["Attrition rate", "16.1%", "Company baseline"], ["Avg monthly income", "$6,503", "Company baseline"], ["Overtime share", "28%", "Company baseline"], ["Avg yrs since promotion", "2.2 yrs", "Company baseline"]] }) },
{ id: "S2.3", chapter: "c2", chapterTitle: CH.c2, dur: 16,
  visual: "Sunburst builds ring by ring (department → role → level), coloured by attrition rate; a path is clicked and becomes three filter chips.",
  beats: ["0.3s inner ring (departments)", "2.0s middle ring (roles)", "3.8s outer ring (levels)", "8s cursor clicks Sales › Sales Representative › L1", "9s three chips appear"],
  onscreen: ["Size = headcount · colour = attrition rate", "Click a segment → its whole path becomes filters"],
  narration: "The sunburst nests department, role and level. Size is headcount and colour is attrition rate. Dark outer slices under Sales and the labs are the level one pockets. Clicking a segment applies its whole path as filters.",
  features: ["F31", "F17"],
  build(L, tl, H, D){
    H.crumb(L, 2, "Organization & roles"); H.card(L, { x: 64, y: 140, w: 940, h: 740, title: "Department → role → level" });
    const s = H.svgAt(L, 84, 200, 900, 680), cx = 450, cy = 340, rings = [[60, 150], [154, 250], [254, 320]], tot = 1470, A = 2 * Math.PI;
    const g0 = [], g1 = [], g2 = []; let a = 0, target = null;
    D.sun.forEach(d => { const a0 = a, a1 = a + d.n / tot * A;
      g0.push(H.sv("path", { d: H.arc(cx, cy, rings[0][0], rings[0][1], a0, a1), fill: H.seq(d.r), stroke: "#fff", "stroke-width": 2 }, s));
      const mid = (a0 + a1) / 2, lx = cx + 105 * Math.cos(mid - Math.PI / 2), ly = cy + 105 * Math.sin(mid - Math.PI / 2);
      g0.push(H.sv("text", { x: lx, y: ly + 7, "text-anchor": "middle", "font-size": 20, "font-weight": 700, fill: H.ink(H.seq(d.r)) }, s, DEPT_SHORT[d.k]));
      let b = a0; d.roles.forEach(r => { const b1 = b + r.n / tot * A; g1.push(H.sv("path", { d: H.arc(cx, cy, rings[1][0], rings[1][1], b, b1), fill: r.n < 20 ? H.C.surface2 : H.seq(r.r), stroke: "#fff", "stroke-width": 2 }, s));
        let c = b; r.lv.forEach(l => { const c1 = c + l.n / tot * A; const p = H.sv("path", { d: H.arc(cx, cy, rings[2][0], rings[2][1], c, c1), fill: l.n < 20 ? H.C.surface2 : H.seq(l.r), stroke: "#fff", "stroke-width": 1.5 }, s); g2.push(p);
          if (d.k === "Sales" && r.k === "Sales Representative" && l.k === 1) target = p; c = c1; }); b = b1; });
      a = a1; });
    tl.from(g0, { opacity: 0, duration: .5, stagger: .1 }, .3); tl.from(g1, { opacity: 0, duration: .4, stagger: .05 }, 2); tl.from(g2, { opacity: 0, duration: .3, stagger: .015 }, 3.8);
    const leg = H.mk("div", { cls: "abs", style: { ...H.px(1050, 200, 800), fontSize: "24px", color: "#3d4a59" } }, L, `<div style="margin-bottom:10px"><b>Inner</b> department · <b>middle</b> role · <b>outer</b> level</div><div>Colour = attrition rate <span class="abs" style="position:relative;display:inline-block;width:200px;height:16px;border-radius:4px;background:linear-gradient(90deg,${H.C.seq.join(",")});vertical-align:middle;margin-left:10px"></span></div>`);
    H.fadeIn(tl, [leg], 1);
    const pt = H.center(target), cu = H.cursor(L); H.move(tl, cu, pt, 7.2); H.click(tl, cu, 8.1); tl.to(target, { stroke: H.C.fg, "stroke-width": 5, duration: .2 }, 8.1);
    const chips = H.mk("div", { cls: "abs", style: { ...H.px(1050, 380), display: "flex", flexDirection: "column", gap: "12px", opacity: 0 } }, L, `<span class="chip"><b>Department</b> Sales<i>×</i></span><span class="chip"><b>Job role</b> Sales Representative<i>×</i></span><span class="chip"><b>Job level</b> Level 1<i>×</i></span>`);
    tl.to(chips, { opacity: 1, duration: .3 }, 8.8);
    const n = H.note(L, { x: 1050, y: 640, w: 780, html: "Remove chips from the breadcrumb to step back up the hierarchy." }); H.fadeIn(tl, [n], 11);
  } },
{ id: "S2.4", chapter: "c2", chapterTitle: CH.c2, dur: 14,
  visual: "Bubble chart: x = avg income, y = attrition, size = headcount, colour = department; a trend arrow sweeps top-left to bottom-right.",
  beats: ["0.3s axes draw", "1.2s bubbles pop", "5s Sales Representative bubble labelled $2,626 · 39.8%", "8s Manager $17,182 · 4.9%", "10.5s caveat: within a level the gap is small (page 4)"],
  onscreen: ["Lowest pay, highest attrition", "Pay, level and role move together"],
  narration: "Pay against attrition, one bubble per role. The lowest-paid roles sit top left with the highest attrition, and managers sit bottom right. But pay, level and role move together. Page four untangles them.",
  features: ["F32"],
  build(L, tl, H, D){
    H.crumb(L, 2, "Organization & roles"); H.card(L, { x: 64, y: 140, w: 1500, h: 740, title: "Pay vs attrition by role", sub: "Size = headcount · colour = department" });
    const s = H.svgAt(L, 100, 240, 1430, 600), lw = 80, pw = 1300, ph = 520, X = v => lw + (v - 1000) / 18000 * pw, Y = v => 20 + ph - v / 45 * ph;
    const axes = [];
    for (let v = 0; v <= 40; v += 10){ axes.push(H.sv("line", { x1: lw, x2: lw + pw, y1: Y(v), y2: Y(v), stroke: H.C.grid, "stroke-width": 1.5 }, s)); axes.push(H.sv("text", { x: lw - 10, y: Y(v) + 6, "text-anchor": "end", "font-size": 17, fill: H.C.muted }, s, v + "%")); }
    for (let v = 2000; v <= 18000; v += 4000) axes.push(H.sv("text", { x: X(v), y: ph + 50, "text-anchor": "middle", "font-size": 17, fill: H.C.muted }, s, "$" + v / 1000 + "K"));
    const bl = H.sv("line", { x1: lw, x2: lw + pw, y1: Y(16.1), y2: Y(16.1), stroke: H.C.fg2, "stroke-width": 2.5, "stroke-dasharray": "9 7" }, s);
    const dc = { "Research & Development": H.C.c1, Sales: H.C.c2, "Human Resources": H.C.c3 }, mx = Math.max(...D.bubble.map(b => b.n));
    const bubs = D.bubble.map(b => { const g = H.sv("g", {}, s); H.sv("circle", { cx: X(b.inc), cy: Y(b.r), r: 14 + 46 * Math.sqrt(b.n / mx), fill: dc[b.d], opacity: .82, stroke: "#fff", "stroke-width": 3 }, g);
      H.sv("text", { x: X(b.inc) + 20 + 46 * Math.sqrt(b.n / mx), y: Y(b.r) + 6, "font-size": 18, fill: H.C.fg2 }, g, b.k); return g; });
    tl.from(axes, { opacity: 0, duration: .4, stagger: .02 }, .3); tl.from(bl, { scaleX: 0, transformOrigin: "0% 50%", duration: .6 }, .8);
    tl.from(bubs, { scale: 0, transformOrigin: "50% 50%", opacity: 0, duration: .5, stagger: .12, ease: "back.out(1.6)" }, 1.2);
    const lg = H.mk("div", { cls: "abs", style: { ...H.px(1600, 260, 260), fontSize: "21px", lineHeight: 1.9 } }, L, `<div><i style="display:inline-block;width:16px;height:16px;background:${H.C.c1};border-radius:3px;margin-right:8px"></i>R&amp;D</div><div><i style="display:inline-block;width:16px;height:16px;background:${H.C.c2};border-radius:3px;margin-right:8px"></i>Sales</div><div><i style="display:inline-block;width:16px;height:16px;background:${H.C.c3};border-radius:3px;margin-right:8px"></i>HR</div>`);
    H.fadeIn(tl, [lg], 1.5);
    const c1 = H.callout(L, { x: 420, y: 270, w: 520, html: "<b>Sales Representative</b> $2,626 · 39.8%" }), c2 = H.callout(L, { x: 1000, y: 640, w: 520, html: "<b>Manager</b> $17,182 · 4.9%" });
    H.fadeIn(tl, [c1], 5); H.fadeIn(tl, [c2], 8);
    const cv = H.caveat(L, { x: 1590, y: 470, w: 300, html: "Pay, level and role move together. Page 4 holds level fixed." }); H.fadeIn(tl, [cv], 10.5);
  } },
{ id: "S2.5", chapter: "c2", chapterTitle: CH.c2, dur: 16,
  visual: "Role scorecard table: rate cells shaded on the sequential ramp, lift cells on the diverging scale; header click re-sorts; row click filters.",
  beats: ["0.3s header + rows slide in", "3s rate cells shade (sequential)", "5s lift cells shade (diverging)", "9s cursor clicks 'Yrs since promo' header → sort arrow", "12s cursor clicks Research Scientist row → chip; note on overtime 33.2%"],
  onscreen: ["Attrition = sequential · Lift = diverging", "Click a header to sort · click a row to filter", "Research Scientists: most overtime (33.2%), company-average attrition"],
  narration: "The role scorecard puts every measure side by side. Attrition is shaded on the warm ramp, lift on the blue to red scale. Click a header to sort and a row to filter. Research Scientists work the most overtime yet sit exactly at the company rate.",
  features: ["F33", "F17"],
  build(L, tl, H){
    H.crumb(L, 2, "Organization & roles");
    const rows = [["Sales Representative", 83, 39.8, 2.47, 2626, 28.9, 1.1], ["Laboratory Technician", 259, 23.9, 1.48, 3237, 23.9, 1.4], ["Human Resources", 52, 23.1, 1.43, 4236, 25.0, 1.3], ["Sales Executive", 326, 17.5, 1.08, 6924, 28.8, 2.5], ["Research Scientist", 292, 16.1, 1.00, 3240, 33.2, 1.5], ["Manufacturing Director", 145, 6.9, 0.43, 7295, 26.9, 2.1], ["Healthcare Representative", 131, 6.9, 0.43, 7529, 28.2, 3.0], ["Manager", 102, 4.9, 0.30, 17182, 26.5, 4.8], ["Research Director", 80, 2.5, 0.16, 16034, 28.7, 3.2]];
    const t = H.table(L, { x: 64, y: 140, w: 1560, cols: [{ t: "Role" }, { t: "Headcount", n: 1 }, { t: "Attrition", n: 1 }, { t: "Lift", n: 1 }, { t: "Avg income", n: 1 }, { t: "% overtime", n: 1 }, { t: "Yrs since promo", n: 1 }],
      rows: rows.map(r => [r[0], r[1], `<span class="rc" style="padding:3px 10px;border-radius:6px">${r[2].toFixed(1)}%</span>`, `<span class="lc" style="padding:3px 10px;border-radius:6px">${r[3].toFixed(2)}×</span>`, H.money(r[4]), r[5].toFixed(1) + "%", r[6].toFixed(1)]) });
    const rc = [...t.querySelectorAll(".rc")], lc = [...t.querySelectorAll(".lc")];
    const th = t._head.children[6], rs = t._rows[4], pth = H.center(th), prs = H.center(rs);
    H.fadeIn(tl, [t], .3); tl.from(t._rows, { opacity: 0, x: -20, duration: .3, stagger: .1 }, .5);
    rc.forEach((e, i) => { const bg = H.seq(rows[i][2]); tl.to(e, { backgroundColor: bg, color: H.ink(bg), duration: .3 }, 3 + i * .08); });
    lc.forEach((e, i) => { const bg = H.divc(rows[i][3]); tl.to(e, { backgroundColor: bg, color: H.ink(bg), duration: .3 }, 5 + i * .08); });
    const cu = H.cursor(L); H.move(tl, cu, pth, 8.4); H.click(tl, cu, 9.2); H.setText(tl, th, "Yrs since promo ↓", 9.3);
    H.move(tl, cu, [prs[0] - 500, prs[1]], 11); H.click(tl, cu, 11.9); tl.to(rs, { backgroundColor: "#e3ebf6", duration: .3 }, 12);
    const c = H.callout(L, { x: 1650, y: 520, w: 250, html: "<b>33.2%</b> overtime, yet <b>16.1%</b> attrition" }); H.fadeIn(tl, [c], 12.4);
  } },
{ id: "S2.6", chapter: "c2", chapterTitle: CH.c2, dur: 14,
  visual: "Employee grid sorted by risk score with status pills; 'Show 100 more' button; Try-this montage: page 7 watch list narrows; decision card.",
  beats: ["0.3s grid rows slide in, risk column highlighted", "4s cursor clicks 'Show 100 more'", "7s split-screen: watch list filtered to the same role", "10.5s decision card"],
  onscreen: ["Employees in view · sorted by risk", "Show 100 more", "Filters carry to every page"],
  narration: "The employee grid lists everyone in view, highest risk first, fifty rows at a time. Filter a role here and page seven's watch list narrows to the same people. Decision: target retention by role, not with one programme for all.",
  features: ["F34", "F17"],
  build(L, tl, H){
    H.crumb(L, 2, "Organization & roles");
    const rows = [[913, "R&D", "Research Scientist", 1, "75%", "Stayed"], [72, "Sales", "Sales Executive", 2, "75%", "Stayed"], [846, "Sales", "Sales Executive", 2, "71%", "Stayed"], [1961, "Sales", "Sales Representative", 1, "71%", "Stayed"], [436, "Sales", "Sales Executive", 2, "71%", "Stayed"]];
    const t = H.table(L, { x: 64, y: 140, w: 1180, cols: [{ t: "Emp #", n: 1 }, { t: "Department" }, { t: "Role" }, { t: "Level", n: 1 }, { t: "Risk score ↓", n: 1 }, { t: "Status" }], rows: rows.map(r => [r[0], r[1], r[2], r[3], `<b>${r[4]}</b>`, `<span class="pill Low">${r[5]}</span>`]) });
    const more = H.mk("div", { cls: "abs chip", style: { ...H.px(64, 560), fontWeight: 700 } }, L, "Show 100 more"); const hint = H.text(L, { x: 300, y: 568, w: 900, size: 22, color: H.C.muted, html: "Showing 50 of 1,470 employees · click a column to sort" });
    const pm = H.center(more);
    H.fadeIn(tl, [t], .3); tl.from(t._rows, { opacity: 0, x: -20, duration: .3, stagger: .12 }, .5); H.fadeIn(tl, [more, hint], 1.5);
    const cu = H.cursor(L); H.move(tl, cu, pm, 3.2); H.click(tl, cu, 4); H.setText(tl, hint, "Showing 150 of 1,470 employees · click a column to sort", 4.1);
    const wl = H.card(L, { x: 1290, y: 140, w: 566, h: 430, title: "Page 7 · Watch list", sub: "Same filter, same people" });
    const chip = H.mk("div", { cls: "abs", style: H.px(1320, 240) }, L, `<span class="chip"><b>Job role</b> Sales Executive<i>×</i></span>`);
    const li = H.mk("div", { cls: "abs", style: { ...H.px(1320, 310, 510), fontSize: "22px", lineHeight: 1.9 } }, L, "#72 · 75% · Overtime<br>#846 · 71% · Overtime<br>#436 · 71% · Promotion");
    H.fadeIn(tl, [wl, chip, li], 7, { stagger: .3 });
    const dc = H.decision(L, "Department heads", "target retention by role and level"); tl.from(dc, { opacity: 0, y: 30, duration: .5 }, 10.5);
  } },

/* ======================================================= CHAPTER 3: DEMOGRAPHICS */
{ id: "S3.1", chapter: "c3", chapterTitle: CH.c3, dur: 6, visual: "Title card, page 3 highlighted.", beats: ["0.2s title rises"], onscreen: ["Workforce demographics", "Do programmes reach everyone fairly?"],
  narration: "Page three, workforce demographics, is for DEI and HR partners. Do our programmes reach everyone fairly?", features: ["F75"],
  build: title(2, "Workforce demographics", "DEI & HRBPs", "How do rates differ across groups, and do programmes reach everyone fairly?") },
{ id: "S3.2", chapter: "c3", chapterTitle: CH.c3, dur: 11, visual: "So-what types; KPI strip (share cards compare with company).", beats: ["0.3s So-what", "3.6s KPI strip"], onscreen: ["18–25: 35.8% · Single: 25.5% · Neither: 11.0%", "Context, not cause"],
  narration: "The youngest and the single employees leave far more often than everyone else. The headline itself says: treat these as context, not cause.", features: ["F23", "F35"],
  build: kpiScene({ page: 3, title: "Workforce demographics", sowhat: "Employees aged 18–25 leave at **35.8%** and single employees at **25.5%**, compared with 11.0% for everyone who is neither. These groups overlap with junior, lower-paid roles, so treat them as **context and not as a cause**.",
    kpis: [["Headcount", "1,470", "All employees"], ["Attrition rate", "16.1%", "Company baseline"], ["Share aged 18–25", "8%", "company 8%"], ["Share single", "32%", "company 32%"], ["Female share", "40%", "company 40%"], ["Avg age", "36.9", "Company baseline"]] }) },
{ id: "S3.3", chapter: "c3", chapterTitle: CH.c3, dur: 13,
  visual: "Age pyramid: women left, men right; each bar splits into stayed (blue-grey) and left (red).",
  beats: ["0.3s stayed bars grow outward from the axis", "3.5s red 'left' segments extend", "7s callout: 622 people aged 30–39; red share largest in the youngest bins"],
  onscreen: ["← Female · Male →", "Women 14.8% · Men 17.0%", "Youngest bins: biggest red share"],
  narration: "The age pyramid puts women on the left and men on the right, split into stayed and left. Most people are in their thirties. The red share is largest in the youngest bins, for both genders.",
  features: ["F36"],
  build(L, tl, H, D){
    H.crumb(L, 3, "Workforce demographics"); H.card(L, { x: 64, y: 140, w: 1260, h: 740, title: "Age pyramid by gender" });
    const s = H.svgAt(L, 100, 230, 1200, 620), mid = 640, sc = 1.55, bh = 62, stay = [], left = [];
    D.pyr.forEach((b, i) => { const y = 520 - i * 70;
      H.sv("text", { x: mid, y: y + bh / 2 + 7, "text-anchor": "middle", "font-size": 19, fill: H.C.fg2, "font-weight": 600 }, s, b.b);
      const fs = b.Female0 * sc, fl = b.Female1 * sc, ms = b.Male0 * sc, ml = b.Male1 * sc;
      stay.push(H.sv("rect", { x: mid - 50 - fs, y, width: fs, height: bh, fill: H.C.stay }, s)); left.push(H.sv("rect", { x: mid - 50 - fs - fl, y, width: fl, height: bh, fill: H.C.left, rx: 4 }, s));
      stay.push(H.sv("rect", { x: mid + 50, y, width: ms, height: bh, fill: H.C.stay }, s)); left.push(H.sv("rect", { x: mid + 50 + ms, y, width: ml, height: bh, fill: H.C.left, rx: 4 }, s)); });
    H.sv("text", { x: 80, y: 20, "font-size": 22, "font-weight": 700, fill: H.C.muted }, s, "← Female"); H.sv("text", { x: 1100, y: 20, "font-size": 22, "font-weight": 700, fill: H.C.muted, "text-anchor": "end" }, s, "Male →");
    stay.forEach((r, i) => tl.from(r, { scaleX: 0, transformOrigin: i % 2 ? "0% 50%" : "100% 50%", duration: .5 }, .3 + Math.floor(i / 2) * .12));
    left.forEach((r, i) => tl.from(r, { scaleX: 0, transformOrigin: i % 2 ? "0% 50%" : "100% 50%", duration: .4 }, 3.5 + Math.floor(i / 2) * .1));
    const c = H.callout(L, { x: 1370, y: 240, w: 480, html: "<b>622</b> people are aged 30–39. The red share is biggest in the <b>youngest bins</b>." }), c2 = H.callout(L, { x: 1370, y: 450, w: 480, html: "Women <b>14.8%</b> (n=588) · Men <b>17.0%</b> (n=882)" });
    H.fadeIn(tl, [c, c2], 7, { stagger: 1 });
  } },
{ id: "S3.4", chapter: "c3", chapterTitle: CH.c3, dur: 17,
  visual: "Four tiles: Aged 18–25 35.8%, Single 25.5%, Both 47.6%, Neither 11.0%; overlap note (81% at level 1, 32% overtime); fairness banner.",
  beats: ["0.3s four tiles count up", "6s overlap note: 81% level 1 · 32% overtime", "11s fairness banner: excluded from the risk model"],
  onscreen: ["Both young and single: 47.6%", "81% of 18–25s are level 1", "Act on level, pay and workload, not on age or marital status"],
  narration: "Young and single together leave at 47.6 percent. But most young staff are at job level one, and a third work overtime. So act on level, pay and workload, never on age or marital status. Both stay out of the risk model.",
  features: ["F37"],
  build(L, tl, H){
    H.crumb(L, 3, "Workforce demographics");
    const tiles = [["Aged 18–25", 35.8, "n=123 · 2.2× company"], ["Single", 25.5, "n=470 · 1.6× company"], ["Both", 47.6, "n=63"], ["Neither", 11.0, "n=940"]].map(([l, v, d], i) => { const e = H.tile(L, { x: 64 + i * 452, y: 160, w: 430, h: 200, l, v: "", d, color: v > 16.1 ? H.C.left : H.C.fg }); H.count(tl, e.querySelector(".v"), 0, v, x => x.toFixed(1) + "%", .5 + i * .4, 1); return e; });
    H.fadeIn(tl, tiles, .3, { stagger: .4 });
    const n = H.note(L, { x: 64, y: 420, w: 1792, html: "Of employees aged 18–25, <b>81%</b> are at job level 1 and <b>32%</b> work overtime. These groups overlap with junior, lower-paid roles." }); H.fadeIn(tl, [n], 6);
    const f = H.mk("div", { cls: "abs", style: { ...H.px(64, 560, 1792), background: "#e3ebf6", border: "2px solid #264f8c", borderRadius: "16px", padding: "22px 28px", fontSize: "28px", color: "#15202c", lineHeight: 1.4 } }, L, "<b>Fairness:</b> act on levers like level, pay and workload, not on age or marital status. Age, gender and marital status are <b>excluded from the risk model</b>. Use these cuts to check that programmes reach everyone fairly.");
    H.fadeIn(tl, [f], 11);
  } },
{ id: "S3.5", chapter: "c3", chapterTitle: CH.c3, dur: 14,
  visual: "Five small multiples on a shared 0–50% scale: Age band, Marital status, Gender, Education, Education field.",
  beats: ["0.3s five mini charts grow in sequence", "8s Education field: HR 25.9% flagged as only 27 people"],
  onscreen: ["Same 0–50% scale for every chart", "Education field HR: only 27 people"],
  narration: "Five small multiples share one scale, so they compare directly. Age, marital status, gender, education level and education field. Watch the small groups: the HR education field has only 27 people.",
  features: ["F38", "F21"],
  build(L, tl, H, D){
    H.crumb(L, 3, "Workforce demographics");
    const EDU = { 1: "Below College", 2: "College", 3: "Bachelor", 4: "Master", 5: "Doctor" };
    const sets = [["Age band", D.AgeBand], ["Marital status", D.MaritalStatus], ["Gender", D.Gender], ["Education", D.Education.map(d => ({ ...d, k: EDU[d.k] }))], ["Education field", D.EducationField]];
    const charts = sets.map(([t, data], i) => { const x = 64 + (i % 3) * 610, y = 140 + Math.floor(i / 3) * 380;
      H.card(L, { x, y, w: 590, h: 360, title: t }); return H.bars(L, { x: x + 10, y: y + 70, w: 570, h: 280, data: data.map(d => ({ ...d, label: d.k })), horiz: true, max: 50, step: 25, labelW: 170 }); });
    charts.forEach((ch, i) => H.grow(tl, ch, .3 + i * 1.3, { stagger: .05, dur: .5 }));
    const cv = H.caveat(L, { x: 1290, y: 560, w: 570, html: "Education field <b>Human Resources 25.9%</b> is only <b>27 people</b>. Read it loosely." }); H.fadeIn(tl, [cv], 8);
  } },
{ id: "S3.6", chapter: "c3", chapterTitle: CH.c3, dur: 13,
  visual: "Commute × travel heatmap fills cell by cell; diagonal arrow to 30.3%; decision card.",
  beats: ["0.3s cells fill", "5s 30.3% (frequent travel, 16+ km) pulses", "8.5s decision card"],
  onscreen: ["Risk rises with travel and with distance", "Frequent travel + 16+ km: 30.3%"],
  narration: "Commute crossed with travel shows risk rising along both axes, from 3.2 percent for non-travellers who live close, to 30.3 percent for frequent travellers with long commutes. Decision: check that programmes reach every group.",
  features: ["F39"],
  build(L, tl, H, D){
    H.crumb(L, 3, "Workforce demographics"); H.card(L, { x: 64, y: 140, w: 1300, h: 560, title: "Commute × business travel", sub: "Attrition rate per cell (distance in km)" });
    const rows = ["Non-Travel", "Travel_Rarely", "Travel_Frequently"], hm = H.heat(L, { x: 100, y: 240, w: 1230, h: 430, rows: rows.map(r => TRAVEL[r]), cols: ["≤5 km", "6–15 km", "16+ km"], cells: rows.map(r => D.commute[r]), labelW: 270, fs: 30 });
    tl.from(hm.flat, { opacity: 0, scale: .6, transformOrigin: "50% 50%", duration: .35, stagger: .25 }, .3);
    tl.to(hm.cells[2][2], { scale: 1.07, transformOrigin: "50% 50%", yoyo: true, repeat: 3, duration: .3 }, 5);
    const dc = H.decision(L, "DEI & HRBPs", "check reach and fairness, never target by demographics"); tl.from(dc, { opacity: 0, y: 30, duration: .5 }, 8.5);
  } },

/* ======================================================= CHAPTER 4: COMP */
{ id: "S4.1", chapter: "c4", chapterTitle: CH.c4, dur: 6, visual: "Title card, page 4 highlighted.", beats: ["0.2s title rises"], onscreen: ["Compensation & rewards", "Does pay matter once level is accounted for?"],
  narration: "Page four, compensation and rewards. How much does pay matter once level is accounted for?", features: ["F75"],
  build: title(3, "Compensation & rewards", "Comp & Benefits", "How strongly is pay linked to leaving once level is accounted for, and what would a raise buy?") },
{ id: "S4.2", chapter: "c4", chapterTitle: CH.c4, dur: 12, visual: "So-what types; KPI strip incl. Underpaid for level 291 · 19.2%.", beats: ["0.3s So-what", "3.6s KPI strip"], onscreen: ["Lowest quartile 29.3% vs highest 10.3%", "Underpaid for level: 291 people, 19.2%"],
  narration: "The lowest-paid quarter leaves at nearly three times the rate of the highest. People paid well below their role and level median leave only a little more than average.", features: ["F23", "F40"],
  build: kpiScene({ page: 4, title: "Compensation & rewards", sowhat: "The lowest-paid quarter of employees leaves at **29.3%**, against 10.3% for the highest-paid quarter. Employees paid below 85% of their role-and-level median leave at **19.2%** (n=291).",
    kpis: [["Attrition rate", "16.1%", "Company baseline"], ["Avg monthly income", "$6,503", "Company baseline"], ["Median compa-ratio", "1.00", "Company baseline"], ["Underpaid for level (<0.85)", "291", "19.2% attrition"], ["Avg salary hike", "15.2%", "Company baseline"], ["No stock options", "43%", "company 43%"]] }) },
{ id: "S4.3", chapter: "c4", chapterTitle: CH.c4, dur: 17,
  visual: "Box plots by level, stayed vs left side by side; boxes overlap within each level; the reveal 'It's a level effect'; caveat on levels 4–5 (5 leavers each).",
  beats: ["0.3s stayed boxes rise per level", "3s left boxes rise beside them", "7s level 2 medians labelled $5,337 vs $5,346", "10s reveal card: 'It's a level effect'", "13s caveat: levels 4 and 5 have 5 leavers each"],
  onscreen: ["Box = middle 50% · whiskers = 1.5 × IQR", "Level 2 median: stayed $5,337 · left $5,346", "It's a level effect"],
  narration: "Here is the reveal. Within each level, the box for leavers sits almost on top of the box for stayers. At level two the medians are within ten dollars. The big pay gap is mostly a level effect. Levels four and five have only five leavers each.",
  features: ["F41", "F21"],
  build(L, tl, H, D){
    H.crumb(L, 4, "Compensation & rewards"); H.card(L, { x: 64, y: 140, w: 1300, h: 740, title: "Monthly income by job level", sub: "Box = middle 50% · whiskers = 1.5 × IQR" });
    const s = H.svgAt(L, 100, 240, 1230, 610), lw = 90, pw = 1120, ph = 520, Y = v => 20 + ph - v / 21000 * ph, band = pw / 5, sb = [], lb = [];
    for (let v = 0; v <= 20000; v += 5000){ H.sv("line", { x1: lw, x2: lw + pw, y1: Y(v), y2: Y(v), stroke: H.C.grid, "stroke-width": 1.5 }, s); H.sv("text", { x: lw - 10, y: Y(v) + 6, "text-anchor": "end", "font-size": 17, fill: H.C.muted }, s, "$" + v / 1000 + "K"); }
    const box = (g, f, x, color) => { H.sv("line", { x1: x, x2: x, y1: Y(f[0]), y2: Y(f[4]), stroke: color, "stroke-width": 3 }, g); H.sv("rect", { x: x - 36, y: Y(f[3]), width: 72, height: Math.max(2, Y(f[1]) - Y(f[3])), fill: color + "33", stroke: color, "stroke-width": 3, rx: 4 }, g); H.sv("line", { x1: x - 36, x2: x + 36, y1: Y(f[2]), y2: Y(f[2]), stroke: color, "stroke-width": 4 }, g); };
    D.box.forEach((b, i) => { const cx = lw + i * band + band / 2; const g1 = H.sv("g", {}, s), g2 = H.sv("g", {}, s); box(g1, b.s, cx - 46, H.C.stay); box(g2, b.l, cx + 46, H.C.left); sb.push(g1); lb.push(g2);
      H.sv("text", { x: cx, y: ph + 54, "text-anchor": "middle", "font-size": 20, fill: H.C.fg2, "font-weight": 600 }, s, "Level " + b.lv); });
    tl.from(sb, { scaleY: 0, transformOrigin: "50% 100%", duration: .6, stagger: .15 }, .3); tl.from(lb, { scaleY: 0, transformOrigin: "50% 100%", duration: .6, stagger: .15 }, 3);
    const lg = H.mk("div", { cls: "abs", style: { ...H.px(1400, 160, 450), fontSize: "24px", lineHeight: 1.8 } }, L, `<div><i style="display:inline-block;width:18px;height:18px;background:${H.C.stay};border-radius:3px;margin-right:10px"></i>Stayed</div><div><i style="display:inline-block;width:18px;height:18px;background:${H.C.left};border-radius:3px;margin-right:10px"></i>Left</div>`); H.fadeIn(tl, [lg], 1);
    const c = H.callout(L, { x: 1400, y: 290, w: 450, html: "Level 2 medians: stayed <b>$5,337</b> · left <b>$5,346</b>" }); H.fadeIn(tl, [c], 7);
    const rv = H.mk("div", { cls: "abs t-display", style: { ...H.px(1400, 430, 460), fontSize: "56px", color: H.C.accent } }, L, "It's a level effect."); tl.from(rv, { opacity: 0, scale: .8, transformOrigin: "0% 50%", duration: .5, ease: "back.out(1.6)" }, 10);
    const cv = H.caveat(L, { x: 1400, y: 600, w: 460, html: "Levels 4 and 5 have only <b>5 leavers</b> each." }); H.fadeIn(tl, [cv], 13);
  } },
{ id: "S4.4", chapter: "c4", chapterTitle: CH.c4, dur: 16,
  visual: "Three charts: income quartile bars, stock option bars, salary-hike line with hollow small-group points.",
  beats: ["0.3s income quartile bars", "3.5s stock option bars, level 0 24.4% labelled", "7.5s salary hike line draws; hollow points for small groups", "11.5s note: no clear trend"],
  onscreen: ["Q1 29.3% → Q4 10.3%", "No stock options: 24.4%", "Last raise size: no clear trend"],
  narration: "Attrition falls with each income quartile. People with no stock options, nearly half of staff, leave at 24.4 percent. And the size of the last raise shows no clear trend, so it is not a useful lever.",
  features: ["F43", "F44", "F45"],
  build(L, tl, H, D){
    H.crumb(L, 4, "Compensation & rewards");
    H.card(L, { x: 64, y: 140, w: 590, h: 560, title: "Income quartile" }); H.card(L, { x: 670, y: 140, w: 590, h: 560, title: "Stock option level" }); H.card(L, { x: 1276, y: 140, w: 580, h: 560, title: "Salary hike %", sub: "Hollow points = small groups" });
    const a = H.bars(L, { x: 80, y: 220, w: 560, h: 460, data: D.IncomeBand.map(d => ({ ...d, label: d.k.replace(" (lowest)", " low").replace(" (highest)", " high") })), max: 30, step: 10 });
    const b = H.bars(L, { x: 686, y: 220, w: 560, h: 460, data: D.StockOptionLevel.map(d => ({ ...d, label: "Level " + d.k })), max: 30, step: 10 });
    const ln = H.lines(L, { x: 1290, y: 230, w: 550, h: 450, xmin: 11, xmax: 25, xstep: 2, ymin: 0, ymax: 30, ystep: 10, baseline: true, xfmt: v => v + "%", series: [{ name: "Attrition", color: H.C.left, pts: D.PercentSalaryHike.map(d => [+d.k, d.r, d.n < 20]) }] });
    H.grow(tl, a, .3, { stagger: .12 }); H.grow(tl, b, 3.5, { stagger: .12 });
    H.drawPath(tl, ln.paths[0], 7.5, 1.6); tl.from(ln.dots[0], { scale: 0, transformOrigin: "50% 50%", duration: .25, stagger: .08 }, 7.8); tl.from([ln.line, ln.lineLab], { opacity: 0, duration: .4 }, 9.4);
    const n = H.note(L, { x: 1276, y: 730, w: 580, html: "Bumps at 22–25% sit on groups of 18–56 people. <b>No clear trend.</b>" }); H.fadeIn(tl, [n], 11.5);
    const n2 = H.note(L, { x: 670, y: 730, w: 590, html: "Level 0 = <b>631 people</b>, 43% of staff." }); H.fadeIn(tl, [n2], 5.5);
  } },
{ id: "S4.5", chapter: "c4", chapterTitle: CH.c4, dur: 13,
  visual: "Compa-ratio scatter (log income) with shaded under-0.85 band and dashed 0.85 / 1.0 lines; band rates 19.2% / 15.3% / 15.4%.",
  beats: ["0.3s 1,470 dots fade in (stayed grey-blue, left red)", "4s shaded band + 0.85 line", "7s band rate chips", "10s cursor clicks a dot → chip Compa-ratio <0.85"],
  onscreen: ["Compa-ratio = pay ÷ median for same role & level", "<0.85: 19.2% · 0.85–1.15: 15.3% · >1.15: 15.4%"],
  narration: "Compa-ratio is pay divided by the median for the same role and level. Below 0.85 counts as underpaid for level, and that group leaves only a few points more often. Click a dot to filter its band.",
  features: ["F46", "F17"],
  build(L, tl, H, D){
    H.crumb(L, 4, "Compensation & rewards"); H.card(L, { x: 64, y: 140, w: 1360, h: 740, title: "Compa-ratio vs monthly income", sub: "Each dot is an employee · shaded = underpaid for level (< 0.85)" });
    const s = H.svgAt(L, 100, 250, 1300, 600), lw = 90, pw = 1180, ph = 520, X = v => lw + (v - 0.3) / 1.9 * pw, Y = v => 20 + ph - (Math.log10(v) - 3) / (Math.log10(20000) - 3) * ph;
    [1000, 2000, 5000, 10000, 20000].forEach(v => { H.sv("line", { x1: lw, x2: lw + pw, y1: Y(v), y2: Y(v), stroke: H.C.grid }, s); H.sv("text", { x: lw - 10, y: Y(v) + 6, "text-anchor": "end", "font-size": 17, fill: H.C.muted }, s, "$" + v / 1000 + "K"); });
    [0.5, 1, 1.5, 2].forEach(v => H.sv("text", { x: X(v), y: ph + 50, "text-anchor": "middle", "font-size": 17, fill: H.C.muted }, s, v.toFixed(1)));
    const band = H.sv("rect", { x: lw, y: 20, width: X(0.85) - lw, height: ph, fill: H.C.left, opacity: .08 }, s);
    const l1 = H.sv("line", { x1: X(.85), x2: X(.85), y1: 20, y2: 20 + ph, stroke: H.C.fg2, "stroke-width": 2.5, "stroke-dasharray": "9 7" }, s), l2 = H.sv("line", { x1: X(1), x2: X(1), y1: 20, y2: 20 + ph, stroke: H.C.fg2, "stroke-width": 2, "stroke-dasharray": "4 6" }, s);
    const st = [], lf = []; let pick = null;
    D.scatter.forEach(([c, inc, a]) => { const d = H.sv("circle", { cx: X(Math.min(c, 2.2)), cy: Y(Math.max(inc, 1000)), r: a ? 6 : 4.5, fill: a ? H.C.left : H.C.stay, opacity: a ? .85 : .4 }, s); (a ? lf : st).push(d); if (!pick && a && c < .8 && c > .7) pick = d; });
    tl.from(st, { opacity: 0, duration: .4, stagger: { amount: 1.5 } }, .3); tl.from(lf, { opacity: 0, duration: .3, stagger: { amount: 1 } }, 1.8);
    tl.from(band, { scaleX: 0, transformOrigin: "0% 50%", duration: .5 }, 4); tl.from([l1, l2], { opacity: 0, duration: .4 }, 4.3);
    const chips = [["<0.85", "19.2%", "n=291"], ["0.85–1.15", "15.3%", "n=860"], [">1.15", "15.4%", "n=319"]].map(([a, b, c], i) => H.tile(L, { x: 1460, y: 160 + i * 190, w: 400, h: 170, l: "Compa-ratio " + a, v: b, d: c, color: i === 0 ? H.C.left : H.C.fg }));
    H.fadeIn(tl, chips, 7, { stagger: .3 });
    if (pick){ const pp = H.center(pick), cu = H.cursor(L); H.move(tl, cu, pp, 9.2); H.click(tl, cu, 10); const ch = H.mk("div", { cls: "abs", style: { ...H.px(1460, 760), opacity: 0 } }, L, `<span class="chip"><b>Compa-ratio</b> &lt;0.85<i>×</i></span>`); tl.to(ch, { opacity: 1, duration: .3 }, 10.2); }
  } },
{ id: "S4.6", chapter: "c4", chapterTitle: CH.c4, dur: 21,
  visual: "Pay what-if: two sliders animate; outputs update at real checkpoints (raise 5% → 10% → 20% → 30%); final at defaults 0.85 / +10%: 291 eligible, 3.2 leavers avoided, $1.33M cost, $63K saved, 0.05 per $1; decision card.",
  beats: ["0.3s sliders + four output tiles", "3s raise slider steps 0% → 5% → 10% → 20% → 30%, outputs update at each stop", "12s slider returns to 10% (defaults)", "15.5s takeaway: run it for fairness, not payback", "18s decision card"],
  onscreen: ["Raise underpaid (<0.85) by 10%", "3.2 leavers avoided · $1.33M cost · $63K saved", "0.05 saved per $1 spent"],
  narration: "The pay what-if raises everyone below a compa-ratio threshold. Slide the raise up, and leavers avoided creeps from 1.7 to 8.4 while the cost climbs past 3.9 million. At the defaults, 3.2 leavers for 1.33 million: five cents back per dollar. Do it for fairness, not payback.",
  features: ["F42"],
  build(L, tl, H){
    H.crumb(L, 4, "Compensation & rewards"); H.card(L, { x: 64, y: 140, w: 1792, h: 600, title: "What-if: raise pay for underpaid employees", sub: "Estimate from the logistic model's sensitivity to pay and compa-ratio" });
    const sl = (y, label, val, pct) => { H.text(L, { x: 110, y, w: 600, size: 26, html: label }); const o = H.text(L, { x: 620, y, w: 200, size: 28, weight: 700, color: H.C.accent, html: val, align: "right" });
      const tr = H.mk("div", { cls: "abs", style: { ...H.px(110, y + 50, 710, 10), background: "#e8ecf1", borderRadius: "5px" } }, L); const fill = H.mk("div", { style: { height: "100%", width: "100%", background: H.C.accent, borderRadius: "5px", transformOrigin: "0 50%", transform: `scaleX(${pct})` } }, tr);
      const knob = H.mk("div", { cls: "abs", style: { ...H.px(110 + pct * 710 - 14, y + 41, 28, 28), borderRadius: "50%", background: "#fff", border: "4px solid " + H.C.accent } }, L); return { o, fill, knob }; };
    const sx = sl(250, "Compa-ratio below", "0.85", (0.85 - 0.6) / 0.5), sy = sl(370, "Raise by", "0%", 0);
    const tiles = [["Employees eligible", "291", "19.2% current attrition"], ["Est. leavers avoided", "0.0", "of 237 leavers"], ["Annual cost of raises", "$0K", ""], ["Replacement cost avoided", "$0K", ""]].map(([l, v, d], i) => H.tile(L, { x: 900 + (i % 2) * 470, y: 250 + Math.floor(i / 2) * 210, w: 450, h: 190, l, v, d }));
    H.fadeIn(tl, tiles, .3, { stagger: .15 });
    const av = tiles[1].querySelector(".v"), cost = tiles[2].querySelector(".v"), sav = tiles[3].querySelector(".v"), per = tiles[3].querySelector(".d");
    const steps = [[5, 1.7, 664720, 32868], [10, 3.2, 1329440, 63050], [20, 6.0, 2658881, 116514], [30, 8.4, 3988321, 162312], [10, 3.2, 1329440, 63050]];
    let prev = [0, 0, 0, 0];
    steps.forEach(([y, a, c, s], i) => { const t = 3 + i * 2.2;
      tl.to(sy.fill, { scaleX: y / 30, duration: .7, ease: "power2.inOut" }, t); tl.to(sy.knob, { x: (y / 30) * 710 - 0, duration: .7, ease: "power2.inOut" }, t);
      H.setText(tl, sy.o, y + "%", t + .7);
      H.count(tl, av, prev[1], a, v => v.toFixed(1), t, .7); H.count(tl, cost, prev[2], c, H.moneyK, t, .7); H.count(tl, sav, prev[3], s, H.moneyK, t, .7);
      H.setText(tl, per, (s / c).toFixed(2) + " saved per $1 spent", t + .7);
      prev = [y, a, c, s]; });
    const tk = H.callout(L, { x: 110, y: 520, w: 720, html: "At the defaults: <b>3.2 leavers</b> for <b>$1.33M</b>, about <b>5 cents back per $1</b>. Run it for fairness and market reasons, not payback." }); H.fadeIn(tl, [tk], 15.5);
    const dc = H.decision(L, "Comp & Benefits", "equity for level-0 holders, fix level-1 pay"); tl.from(dc, { opacity: 0, y: 30, duration: .5 }, 18);
  } },

/* ======================================================= CHAPTER 5: CAREER */
{ id: "S5.1", chapter: "c5", chapterTitle: CH.c5, dur: 6, visual: "Title card, page 5 highlighted.", beats: ["0.2s title rises"], onscreen: ["Career, tenure & growth", "When do people leave?"],
  narration: "Page five, career, tenure and growth. When in the employee lifecycle do people leave?", features: ["F75"],
  build: title(4, "Career, tenure & growth", "Talent & L&D", "When in the lifecycle do people leave, and does career movement matter?") },
{ id: "S5.2", chapter: "c5", chapterTitle: CH.c5, dur: 12, visual: "So-what types; KPI strip incl. first-2-year attrition 29.8% (+13.7 pp).", beats: ["0.3s So-what", "3.6s KPI strip"], onscreen: ["First two years: 29.8% vs 12.0% after", "43% of all leavers"],
  narration: "29.8 percent of people in their first two years have left, against 12 percent after that. That early cliff accounts for 43 percent of all leavers.", features: ["F23", "F47"],
  build: kpiScene({ page: 5, title: "Career, tenure & growth", sowhat: "**29.8%** of employees in their first two years have left, versus 12.0% after that. That early-tenure cliff accounts for **43%** of leavers in view. A recent manager change shows a similar pattern.",
    kpis: [["Avg tenure", "7.0 yrs", "Company baseline"], ["In first 2 years", "23%", "company 23%"], ["First-2-year attrition", "29.8%", "+13.7 pp vs company", "bad"], ["Avg yrs since promotion", "2.2 yrs", "Company baseline"], ["Avg trainings / yr", "2.8", "Company baseline"], ["Attrition rate", "16.1%", "Company baseline"]] }) },
{ id: "S5.3", chapter: "c5", chapterTitle: CH.c5, dur: 11, visual: "Tenure bars fall off a cliff: <1 yr 36.4%, 1–2 yrs 28.9%, then 13.8% → 8.1%.", beats: ["0.3s bars grow", "3.5s cliff arrow between 1–2 and 3–5"], onscreen: ["<1 yr 36.4% · 1–2 yrs 28.9%", "the early-tenure cliff"],
  narration: "By tenure band, more than a third of first-year staff have left, and 28.9 percent of those in years one to two. After that the rate drops by half, then keeps falling.", features: ["F49"],
  build(L, tl, H, D){
    H.crumb(L, 5, "Career, tenure & growth"); H.card(L, { x: 64, y: 140, w: 1300, h: 740, title: "Attrition by tenure band", sub: "Years at company" });
    const ch = H.bars(L, { x: 100, y: 240, w: 1230, h: 610, data: D.TenureBand.map(d => ({ ...d, label: d.k + " yrs" })), max: 40, barMax: 170 }); H.grow(tl, ch, .3, { stagger: .18 });
    const c = H.callout(L, { x: 1400, y: 300, w: 450, html: "<b>The early-tenure cliff.</b> After year 2 the rate roughly halves." }); H.fadeIn(tl, [c], 3.5);
  } },
{ id: "S5.4", chapter: "c5", chapterTitle: CH.c5, dur: 15,
  visual: "Three career flag tiles count up: Job hoppers 1.35×, Promotion stagnation 0.88× (highlighted, counter-intuitive), Recent manager change 1.76×; explanation card.",
  beats: ["0.3s three tiles count up", "5s Promotion stagnation tile highlights", "6.5s explanation: long-tenured, and tenure is protective", "11s cursor clicks Recent manager change tile → chip"],
  onscreen: ["Promotion stagnation 0.88×: below company", "Why: people waiting 5+ years tend to be long-tenured", "Click a tile to filter"],
  narration: "Three career flags show lift. Job hoppers and a recent manager change sit above the company. Promotion stagnation is the surprise, below it, because people waiting five years are long-tenured, and tenure protects. Click a tile to filter.",
  features: ["F48", "F17"],
  build(L, tl, H){
    H.crumb(L, 5, "Career, tenure & growth");
    const fl = [["Job hoppers", 1.35, "5+ prior employers · 21.8% · n=308"], ["Promotion stagnation", 0.88, "No promotion in 5+ yrs · 14.2% · n=260"], ["Recent manager change", 1.76, "≤1 yr with manager · 28.3% · n=339"]];
    const tiles = fl.map(([l, v, d], i) => { const e = H.tile(L, { x: 64 + i * 602, y: 160, w: 580, h: 220, l, v: "", d, color: v >= 1 ? H.C.bad : H.C.good }); H.count(tl, e.querySelector(".v"), 0, v, x => x.toFixed(2) + "×", .5 + i * .3, 1); return e; });
    H.fadeIn(tl, tiles, .3, { stagger: .3 });
    tl.to(tiles[1], { borderColor: H.C.accent, backgroundColor: "#e3ebf6", duration: .3 }, 5);
    const ex = H.callout(L, { x: 666, y: 420, w: 640, html: "<b>Why below company?</b> People waiting 5+ years tend to be <b>long-tenured</b>, and long tenure is protective. Page 8 returns to this." }); H.fadeIn(tl, [ex], 6.5);
    const pt = H.center(tiles[2]), cu = H.cursor(L); H.move(tl, cu, pt, 10.2); H.click(tl, cu, 11);
    tl.to(tiles[2], { borderColor: H.C.accent, duration: .2 }, 11.1);
    const ch = H.mk("div", { cls: "abs", style: { ...H.px(1270, 420), opacity: 0 } }, L, `<span class="chip"><b>New manager (≤1 yr)</b> Yes<i>×</i></span>`); tl.to(ch, { opacity: 1, duration: .3 }, 11.3);
  } },
{ id: "S5.5", chapter: "c5", chapterTitle: CH.c5, dur: 14,
  visual: "Two lines on one % scale: years with manager (violet) spikes to 32.3% at year 0; years since promotion (blue) wanders; hollow points for small groups.",
  beats: ["0.3s axes + dashed line", "1.2s years-with-manager line draws; year-0 point pulses", "5.5s years-since-promotion line draws", "9.5s hollow-point legend"],
  onscreen: ["New manager, year 0: 32.3%", "Years since promotion: no clean pattern", "Hollow = fewer than 20"],
  narration: "Two lines share one scale. Years with the current manager spikes at year zero, 32.3 percent, then settles between 9 and 15. Years since promotion wanders with no clean pattern. Hollow points are small groups.",
  features: ["F50", "F21"],
  build(L, tl, H, D){
    H.crumb(L, 5, "Career, tenure & growth"); H.card(L, { x: 64, y: 140, w: 1500, h: 740, title: "Years since last promotion & years with current manager", sub: "Attrition rate at each year value" });
    const ln = H.lines(L, { x: 100, y: 240, w: 1440, h: 620, xmin: 0, xmax: 17, xstep: 1, ymin: 0, ymax: 40, ystep: 10, baseline: true, xlab: "Years",
      series: [{ name: "Years with current manager", color: H.C.c3, pts: D.ywcm.filter(d => d.n > 0).map(d => [d.x, d.r, d.n < 20]) }, { name: "Years since last promotion", color: H.C.c1, pts: D.yslp.filter(d => d.n > 0).map(d => [d.x, d.r, d.n < 20]) }] });
    tl.from([ln.line, ln.lineLab], { opacity: 0, duration: .4 }, .3);
    H.drawPath(tl, ln.paths[0], 1.2, 2); tl.from(ln.dots[0], { scale: 0, transformOrigin: "50% 50%", duration: .2, stagger: .08 }, 1.4);
    tl.to(ln.dots[0][0], { attr: { r: 13 }, yoyo: true, repeat: 3, duration: .3 }, 3.6);
    H.drawPath(tl, ln.paths[1], 5.5, 2); tl.from(ln.dots[1], { scale: 0, transformOrigin: "50% 50%", duration: .2, stagger: .08 }, 5.7);
    const lg = H.mk("div", { cls: "abs", style: { ...H.px(1600, 200, 260), fontSize: "21px", lineHeight: 1.6 } }, L, `<div style="color:${H.C.c3};font-weight:700">● Years with manager</div><div style="color:${H.C.c1};font-weight:700">● Years since promotion</div><div style="color:#677486;margin-top:10px">○ hollow = n &lt; 20</div>`); H.fadeIn(tl, [lg], 1);
    const c = H.callout(L, { x: 1600, y: 420, w: 270, html: "Year 0 with a new manager: <b>32.3%</b>" }); H.fadeIn(tl, [c], 3.6);
  } },
{ id: "S5.6", chapter: "c5", chapterTitle: CH.c5, dur: 22,
  visual: "Kaplan–Meier explainer: a small cohort strip shows a leaver ending in a step down and a stayer being counted to their tenure then leaving the at-risk pool without a step; then the three department step curves draw.",
  beats: ["0.3s explainer: 10 people bars of tenure; red ends = exits, grey ends = still employed", "4s step drops only at red ends", "8s department curves draw: R&D, Sales, HR", "13s 10-year labels: R&D 84.0% · Sales 77.6% · HR 79.1%", "17s snapshot caveat"],
  onscreen: ["Step down = an exit", "Still employed: counted up to current tenure, no step", "After 10 years: R&D 84.0% · Sales 77.6% · HR 79.1%"],
  narration: "The retention curve is a Kaplan Meier estimate. Each exit steps the curve down. People still employed count up to their current tenure, then drop out without a step. After ten years, R and D keeps 84 percent, HR 79, Sales 77.6. With no dates, read it as a shape, not a forecast.",
  features: ["F51"],
  build(L, tl, H, D){
    H.crumb(L, 5, "Career, tenure & growth");
    H.card(L, { x: 64, y: 140, w: 620, h: 740, title: "How it's built" });
    const s = H.svgAt(L, 90, 230, 580, 600), people = [[2, 1], [3, 0], [5, 1], [6, 0], [8, 0], [9, 1], [11, 0], [12, 0], [14, 0], [16, 0]], bars = [];
    people.forEach(([t, ex], i) => { const y = 20 + i * 34; bars.push(H.sv("rect", { x: 20, y, width: t * 30, height: 22, rx: 4, fill: H.C.stay, opacity: .6 }, s)); bars.push(H.sv("circle", { cx: 20 + t * 30, cy: y + 11, r: 10, fill: ex ? H.C.left : "#fff", stroke: ex ? H.C.left : H.C.muted, "stroke-width": 3 }, s)); });
    const kmp = "M20,440 H80 V425 H170 V408 H290 V388 H520"; const step = H.sv("path", { d: kmp, fill: "none", stroke: H.C.accent, "stroke-width": 5 }, s);
    H.sv("text", { x: 20, y: 480, "font-size": 18, fill: H.C.muted }, s, "● exit = step down  ○ still employed = no step");
    tl.from(bars, { scaleX: 0, transformOrigin: "0% 50%", duration: .4, stagger: .1 }, .3); H.drawPath(tl, step, 4, 2.4);
    H.card(L, { x: 710, y: 140, w: 1146, h: 740, title: "Retention curve by department", sub: "Share still employed after N years" });
    const ln = H.lines(L, { x: 730, y: 240, w: 1000, h: 620, xmin: 0, xmax: 35, xstep: 5, ymin: 50, ymax: 100, ystep: 10, step: true, endLabels: true, xlab: "Years at company", right: 30,
      series: [["Research & Development", H.C.c1, "R&D"], ["Sales", H.C.c2, "Sales"], ["Human Resources", H.C.c3, "HR"]].map(([k, c, n]) => ({ name: n, color: c, pts: D.km[k] })) });
    ln.paths.forEach((p, i) => H.drawPath(tl, p, 8 + i * 1.2, 2)); tl.from(ln.ends, { opacity: 0, duration: .3, stagger: .4 }, 11);
    const c = H.callout(L, { x: 1480, y: 270, w: 360, html: "After 10 years<br>R&amp;D <b>84.0%</b><br>HR <b>79.1%</b><br>Sales <b>77.6%</b>" }); H.fadeIn(tl, [c], 13);
    const cv = H.caveat(L, { x: 90, y: 740, w: 570, html: "No hire or exit dates, so tenure stands in for time. Read the <b>shape</b>, not a forecast." }); H.fadeIn(tl, [cv], 17);
  } },
{ id: "S5.7", chapter: "c5", chapterTitle: CH.c5, dur: 12, visual: "Training bars (0× 27.8% is the only clear outlier); decision card.", beats: ["0.3s bars grow", "3s 0× outlier labelled", "7.5s decision card"], onscreen: ["Zero trainings: 27.8% (n=54)", "Otherwise noisy"],
  narration: "Training last year is noisy. Only zero trainings stands out, at 27.8 percent. Decision: invest in onboarding and the first year with a manager.", features: ["F52"],
  build(L, tl, H, D){
    H.crumb(L, 5, "Career, tenure & growth"); H.card(L, { x: 64, y: 140, w: 1300, h: 600, title: "Trainings last year" });
    const ch = H.bars(L, { x: 100, y: 230, w: 1230, h: 480, data: D.TrainingTimesLastYear.map(d => ({ ...d, label: d.k + "×" })), max: 30 }); H.grow(tl, ch, .3, { stagger: .1 });
    const c = H.callout(L, { x: 1400, y: 260, w: 450, html: "<b>0 trainings: 27.8%</b> (n=54). The rest is noise." }); H.fadeIn(tl, [c], 3);
    const dc = H.decision(L, "Talent & L&D", "90-day and 12-month check-ins, manager handovers"); tl.from(dc, { opacity: 0, y: 30, duration: .5 }, 7.5);
  } },

/* ======================================================= CHAPTER 6: ENGAGEMENT */
{ id: "S6.1", chapter: "c6", chapterTitle: CH.c6, dur: 6, visual: "Title card, page 6 highlighted.", beats: ["0.2s title rises"], onscreen: ["Engagement & workload", "How do workload and well-being relate to leaving?"],
  narration: "Page six, engagement and workload. How do workload and well-being relate to leaving?", features: ["F75"],
  build: title(5, "Engagement & workload", "HRBPs & People Ops", "How do workload and well-being relate to leaving, and are we losing our best people?") },
{ id: "S6.2", chapter: "c6", chapterTitle: CH.c6, dur: 12, visual: "So-what types; KPI strip incl. Overtime attrition 30.5% vs 10.4%.", beats: ["0.3s So-what", "3.6s KPI strip"], onscreen: ["Overtime: 30.5% vs 10.4% (2.9×)", "Engagement: leavers 51 · stayers 59"],
  narration: "People working overtime leave at 30.5 percent, nearly three times the 10.4 percent of those who don't. Leavers' engagement averages 51, against 59 for stayers.", features: ["F23", "F53"],
  build: kpiScene({ page: 6, title: "Engagement & workload", sowhat: "People working overtime leave at **30.5%**, 2.9× the rate of those who don't (10.4%). Leavers' engagement averages 51 versus 59 for stayers. Top performers are **not** leaving disproportionately.",
    kpis: [["Overtime share", "28%", "Company baseline"], ["Overtime attrition", "30.5%", "vs 10.4% without", "bad"], ["Avg engagement index", "58 / 100", "Company baseline"], ["Poor work-life balance", "5%", "rated “Bad”"], ["Leavers rated Outstanding", "16%", "stayers 15%"], ["Attrition rate", "16.1%", "Company baseline"]] }) },
{ id: "S6.3", chapter: "c6", chapterTitle: CH.c6, dur: 13, visual: "Overtime × work-life balance heatmap; every overtime cell outranks every no-overtime cell.", beats: ["0.3s cells fill", "4s overtime row outlined", "7.5s caveat: 'Best' balance doesn't protect overtime workers"],
  onscreen: ["Overtime + Bad balance: 45.5%", "Every overtime cell > every no-overtime cell", "Self-rated balance ≠ actual hours"],
  narration: "Crossing overtime with work-life balance, every overtime cell is higher than every no-overtime cell, peaking at 45.5 percent. Even those rating their balance best still leave at 33 percent when they work overtime.", features: ["F54"],
  build(L, tl, H, D){
    H.crumb(L, 6, "Engagement & workload"); H.card(L, { x: 64, y: 140, w: 1300, h: 480, title: "Overtime × work-life balance", sub: "Attrition rate per cell" });
    const hm = H.heat(L, { x: 100, y: 240, w: 1230, h: 350, rows: ["Overtime", "No overtime"], cols: ["Bad", "Good", "Better", "Best"], cells: [D.otwlb.Yes, D.otwlb.No], labelW: 220, fs: 30 });
    tl.from(hm.flat, { opacity: 0, scale: .6, transformOrigin: "50% 50%", duration: .35, stagger: .2 }, .3);
    const box = H.mk("div", { cls: "abs", style: { ...H.px(320, 278, 1024, 160), border: "5px solid " + H.C.fg, borderRadius: "14px" } }, L); tl.from(box, { opacity: 0, duration: .4 }, 4);
    const cv = H.caveat(L, { x: 64, y: 660, w: 1100, html: "\"Best\" work-life balance still means <b>33.3%</b> with overtime. Self-rated balance and actual hours measure different things." }); H.fadeIn(tl, [cv], 7.5);
  } },
{ id: "S6.4", chapter: "c6", chapterTitle: CH.c6, dur: 12, visual: "Travel × overtime grouped bars stack to 41.9%.", beats: ["0.3s no-overtime bars", "2.5s overtime bars", "6s callout: about ten times"], onscreen: ["Frequent travel + overtime: 41.9%", "No travel, no overtime: 4.3%"],
  narration: "Travel and overtime stack. Non-travellers without overtime leave at 4.3 percent. Frequent travellers who work overtime leave at 41.9, about ten times as often.", features: ["F55"],
  build(L, tl, H, D){
    H.crumb(L, 6, "Engagement & workload"); H.card(L, { x: 64, y: 140, w: 1300, h: 700, title: "Business travel × overtime" });
    const tv = ["Non-Travel", "Travel_Rarely", "Travel_Frequently"];
    const ch = H.gbars(L, { x: 100, y: 230, w: 1230, h: 580, max: 45, baseline: true, cats: tv.map(t => TRAVEL[t]), series: [{ name: "No overtime", color: H.C.c1, vals: tv.map(t => D.travot[t][0]) }, { name: "Overtime", color: H.C.c3, vals: tv.map(t => D.travot[t][1]) }] });
    const half = ch.bars.length / 2;
    tl.from(ch.bars.slice(0, half), { scaleY: 0, transformOrigin: "50% 100%", duration: .5, stagger: .15 }, .3); tl.from(ch.bars.slice(half), { scaleY: 0, transformOrigin: "50% 100%", duration: .5, stagger: .15 }, 2.5);
    tl.from(ch.vals, { opacity: 0, duration: .3, stagger: .1 }, 3.5); tl.from(ch.cats, { opacity: 0, duration: .3 }, .3); H.drawLine(tl, ch, 4.2);
    const lg = H.mk("div", { cls: "abs", style: { ...H.px(1400, 200, 450), fontSize: "23px", lineHeight: 1.7 } }, L, `<div><i style="display:inline-block;width:18px;height:18px;background:${H.C.c1};border-radius:3px;margin-right:10px"></i>No overtime</div><div><i style="display:inline-block;width:18px;height:18px;background:${H.C.c3};border-radius:3px;margin-right:10px"></i>Overtime</div>`); H.fadeIn(tl, [lg], .5);
    const c = H.callout(L, { x: 1400, y: 340, w: 450, html: "<b>41.9%</b> vs <b>4.3%</b>: about ten times as likely to have left." }); H.fadeIn(tl, [c], 6);
  } },
{ id: "S6.5", chapter: "c6", chapterTitle: CH.c6, dur: 14,
  visual: "Diverging stacked satisfaction bars centred on neutral, Stayed vs Left rows per item; Left rows labelled red.",
  beats: ["0.3s neutral axis draws", "1s bars grow outward from centre", "7s 'Low' share for leavers vs stayers highlighted: environment 30.4% vs 17.2%"],
  onscreen: ["Left of centre = Low/Medium · right = High/Very high", "Environment 'Low': leavers 30.4% vs stayers 17.2%"],
  narration: "The satisfaction profile centres each survey item on neutral. Leavers lean left. 30.4 percent of leavers rate their environment low, against 17.2 percent of stayers. Job satisfaction and involvement show the same tilt.", features: ["F56"],
  build(L, tl, H, D){
    H.crumb(L, 6, "Engagement & workload"); H.card(L, { x: 64, y: 140, w: 1500, h: 760, title: "Satisfaction profile: stayed vs left", sub: "Share of each group answering Low → Very High" });
    const dims = [["EnvironmentSatisfaction", "Environment"], ["JobSatisfaction", "Job"], ["RelationshipSatisfaction", "Relationships"], ["JobInvolvement", "Involvement"], ["WorkLifeBalance", "Work-life balance"]];
    const s = H.svgAt(L, 100, 240, 1440, 640), mid = 760, sc = 6.2, cols = [H.divc(0.25), H.divc(0.6), H.divc(1.6), H.divc(4)], segs = [];
    const ax = H.sv("line", { x1: mid, x2: mid, y1: 0, y2: 600, stroke: H.C.fg2, "stroke-width": 2.5 }, s);
    dims.forEach(([k, n], i) => ["Stayed", "Left"].forEach((st, j) => { const y = i * 120 + j * 54 + 10, v = D.sat[k][st];
      H.sv("text", { x: 300, y: y + 30, "text-anchor": "end", "font-size": 20, "font-weight": st === "Left" ? 700 : 400, fill: st === "Left" ? H.C.left : H.C.fg2 }, s, `${n} · ${st}`);
      let x = mid; [[1, 0], [0, 1]].forEach(([lev, ci]) => { const w = v[lev] * sc; x -= w; segs.push(H.sv("rect", { x, y, width: w, height: 44, fill: cols[ci === 0 ? 1 : 0], stroke: "#fff", "stroke-width": 1 }, s)); });
      x = mid; [[2, 2], [3, 3]].forEach(([lev, ci]) => { const w = v[lev] * sc; segs.push(H.sv("rect", { x, y, width: w, height: 44, fill: cols[ci], stroke: "#fff", "stroke-width": 1 }, s)); x += w; }); }));
    tl.from(ax, { scaleY: 0, transformOrigin: "50% 0%", duration: .5 }, .3);
    segs.forEach((r, i) => { const left = +r.getAttribute("x") < mid; tl.from(r, { scaleX: 0, transformOrigin: left ? "100% 50%" : "0% 50%", svgOrigin: left ? `${mid} 0` : `${mid} 0`, duration: .5 }, 1 + Math.floor(i / 4) * .25); });
    const lg = H.mk("div", { cls: "abs", style: { ...H.px(1600, 220, 260), fontSize: "21px", lineHeight: 1.7 } }, L, ["Low / Bad", "Medium / Good", "High / Better", "Very high / Best"].map((t, i) => `<div><i style="display:inline-block;width:18px;height:18px;background:${cols[i]};border-radius:3px;margin-right:10px"></i>${t}</div>`).join("")); H.fadeIn(tl, [lg], 1);
    const c = H.callout(L, { x: 1600, y: 460, w: 270, html: "Environment <b>Low</b>: leavers <b>30.4%</b> vs stayers <b>17.2%</b>" }); H.fadeIn(tl, [c], 7);
  } },
{ id: "S6.6", chapter: "c6", chapterTitle: CH.c6, dur: 11, visual: "Engagement histogram: stayed and left distributions slide apart.", beats: ["0.3s stayed bars", "2.5s left bars", "6s callout: under 40 — 15.6% vs 5.1%"], onscreen: ["Under 40: leavers 15.6% · stayers 5.1%", "Shifted, but overlapping"],
  narration: "The engagement histogram shows leavers shifted lower, three times as likely to score under forty. But the two overlap heavily, so engagement alone won't pick out who leaves.", features: ["F57"],
  build(L, tl, H, D){
    H.crumb(L, 6, "Engagement & workload"); H.card(L, { x: 64, y: 140, w: 1300, h: 700, title: "Engagement index distribution", sub: "Share of each group per 10-point band" });
    const cats = [...Array(10).keys()].map(i => i * 10 + "–" + (i * 10 + 10));
    const ch = H.gbars(L, { x: 100, y: 240, w: 1230, h: 570, max: 35, step: 5, cats, labels: false, series: [{ name: "Stayed", color: H.C.stay, vals: D.eng.Stayed.map(r => ({ r })) }, { name: "Left", color: H.C.left, vals: D.eng.Left.map(r => ({ r })) }] });
    const half = ch.bars.length / 2; tl.from(ch.cats, { opacity: 0, duration: .3 }, .3);
    tl.from(ch.bars.slice(0, half), { scaleY: 0, transformOrigin: "50% 100%", duration: .5, stagger: .08 }, .3); tl.from(ch.bars.slice(half), { scaleY: 0, transformOrigin: "50% 100%", duration: .5, stagger: .08 }, 2.5);
    const c = H.callout(L, { x: 1400, y: 280, w: 450, html: "Under 40: leavers <b>15.6%</b>, stayers <b>5.1%</b>. Shifted, but heavily overlapping." }); H.fadeIn(tl, [c], 6);
  } },
{ id: "S6.7", chapter: "c6", chapterTitle: CH.c6, dur: 14, visual: "Two performance bars (Excellent 16.1%, Outstanding 16.4%); 'only two ratings' caveat; decision card.", beats: ["0.3s two bars grow", "3s answer card: No", "6s caveat: only two ratings exist", "9.5s decision card"],
  onscreen: ["Outstanding 16.4% · Excellent 16.1%", "Answer: no, not disproportionately", "Only two ratings: weak evidence"],
  narration: "Are we losing top performers? Outstanding staff leave at 16.4 percent, Excellent at 16.1. So no. But only two ratings exist in the data, which makes this weak evidence. Decision: control workload before adding perks.", features: ["F58"],
  build(L, tl, H, D){
    H.crumb(L, 6, "Engagement & workload"); H.card(L, { x: 64, y: 140, w: 800, h: 600, title: "Are we losing top performers?" });
    const ch = H.bars(L, { x: 100, y: 230, w: 730, h: 480, data: D.PerformanceRating.map(d => ({ ...d, label: d.k === "3" ? "Excellent" : "Outstanding" })), max: 20, step: 5, barMax: 180 }); H.grow(tl, ch, .3, { stagger: .3 });
    const a = H.mk("div", { cls: "abs t-display", style: { ...H.px(920, 220, 900), fontSize: "64px" } }, L, "Answer: no."); tl.from(a, { opacity: 0, x: -20, duration: .4 }, 3);
    const cv = H.caveat(L, { x: 920, y: 360, w: 900, html: "Only <b>two ratings</b> exist (3 = Excellent, 4 = Outstanding), so \"no top-performer drain\" is <b>weak evidence</b>." }); H.fadeIn(tl, [cv], 6);
    const dc = H.decision(L, "HRBPs & People Ops", "cap recurring overtime, rebalance travel"); tl.from(dc, { opacity: 0, y: 30, duration: .5 }, 9.5);
  } },

/* ======================================================= CHAPTER 7: RISK */
{ id: "S7.1", chapter: "c7", chapterTitle: CH.c7, dur: 6, visual: "Title card, page 7 highlighted.", beats: ["0.2s title rises"], onscreen: ["Drivers & flight risk", "Who most warrants a conversation?"],
  narration: "Page seven, drivers and flight risk. Which factors move the odds, and who warrants a conversation first?", features: ["F75"],
  build: title(6, "Drivers & flight risk", "People Analytics & HR leadership", "Which factors move the odds of leaving, and who most warrants a conversation?") },
{ id: "S7.2", chapter: "c7", chapterTitle: CH.c7, dur: 11,
  visual: "Full-width decision-support banner held on screen; three exclusion icons (gender, age, marital status) struck from a model box.",
  beats: ["0.3s banner slides in and holds ≥ 4 s", "5s model box; three traits slide out and are struck"],
  onscreen: ["Decision support, not an automated decision", "Never for pay, promotion or exit decisions", "Gender, age, marital status: excluded"],
  narration: "First, the banner. This is decision support, not an automated decision. Use a score to start a stay conversation, never to decide pay, promotion or exit. Gender, age and marital status are excluded.",
  features: ["F59"],
  build(L, tl, H){
    H.crumb(L, 7, "Drivers & flight risk");
    const b = H.mk("div", { cls: "abs", style: { ...H.px(64, 150, 1792), background: "#fff6f2", border: "2px solid #f0c3b0", borderLeft: "10px solid #b8361f", borderRadius: "16px", padding: "28px 34px", fontSize: "32px", lineHeight: 1.45, color: "#5a2a1c" } }, L,
      "<b>Decision support, not an automated decision.</b> Scores are probabilities from a model trained on one historical snapshot. They show associations, not causes. Use a score to start a stay conversation, <b>never to make pay, promotion or exit decisions</b> about a person.");
    tl.from(b, { opacity: 0, y: 30, duration: .5 }, .3);
    const box = H.mk("div", { cls: "abs", style: { ...H.px(560, 520, 800, 200), border: "3px dashed #264f8c", borderRadius: "18px", display: "grid", placeItems: "center", fontSize: "30px", fontWeight: 700, color: "#264f8c" } }, L, "Risk model inputs");
    const ex = ["Gender", "Age", "Marital status"].map((t, i) => H.mk("div", { cls: "abs chip", style: { ...H.px(620 + i * 240, 600), fontSize: "26px" } }, L, `<span style="text-decoration:line-through;text-decoration-color:#b8361f;text-decoration-thickness:4px">${t}</span>`));
    H.fadeIn(tl, [box], 5); tl.from(ex, { opacity: 0, duration: .3, stagger: .2 }, 5.4); tl.to(ex, { y: 170, opacity: .5, duration: .7, stagger: .2 }, 6.6);
  } },
{ id: "S7.3", chapter: "c7", chapterTitle: CH.c7, dur: 16,
  visual: "AUC explained: a random leaver and a random stayer are drawn; the model scores both; the leaver ranks higher in ~80 of 100 repeated pairings; KPI cards AUC 0.804 / 0.800.",
  beats: ["0.3s one red and one blue-grey figure drop in with score gauges", "4s 100 pairing dots fill: ~80 green ticks, ~20 grey", "10s KPI cards: logistic 0.804 · gradient boosting 0.800 (held-out 294)"],
  onscreen: ["Pick one leaver + one stayer at random", "Leaver ranked higher ≈ 80 times in 100", "0.5 = guessing"],
  narration: "How good is the model? Pick one leaver and one stayer at random. The model gives the leaver the higher score about 80 percent of the time. That is the AUC, measured on held-out people. Half would be guessing. A more flexible model does no better.",
  features: ["F60"],
  build(L, tl, H){
    H.crumb(L, 7, "Drivers & flight risk");
    const pp = H.people(L, { x: 160, y: 200, w: 400, h: 200, n: 2, cols: 2, size: 150, color: i => i ? H.C.stay : H.C.left });
    const g1 = H.text(L, { x: 140, y: 420, w: 220, size: 26, weight: 700, color: H.C.left, html: "Leaver<br>score <b>0.62</b>", align: "center" }), g2 = H.text(L, { x: 330, y: 420, w: 220, size: 26, weight: 700, color: H.C.stay, html: "Stayer<br>score <b>0.09</b>", align: "center" });
    tl.from(pp, { y: -80, opacity: 0, duration: .5, stagger: .3, ease: "bounce.out" }, .3); H.fadeIn(tl, [g1, g2], 1.6, { stagger: .3 });
    const ex = H.text(L, { x: 130, y: 540, w: 460, size: 22, color: H.C.muted, html: "Illustrative pair. The model ranks the leaver higher." }); H.fadeIn(tl, [ex], 2.4);
    const s = H.svgAt(L, 700, 200, 900, 420), dots = [];
    for (let i = 0; i < 100; i++){ const ok = (i * 37) % 100 < 80; dots.push(H.sv("text", { x: (i % 20) * 44 + 10, y: Math.floor(i / 20) * 70 + 50, "font-size": 34, fill: ok ? H.C.good : H.C.smalln, "font-weight": 700 }, s, ok ? "✓" : "·")); }
    tl.from(dots, { opacity: 0, scale: .4, transformOrigin: "50% 50%", duration: .15, stagger: .05 }, 4);
    const lab = H.text(L, { x: 700, y: 560, w: 900, size: 28, weight: 700, html: "≈ <span style='color:#1d7a48'>80 of 100</span> random pairs ranked correctly · 0.5 = guessing" }); H.fadeIn(tl, [lab], 9.2);
    const ks = H.kpis(L, { x: 64, y: 680, w: 1792, h: 140, cards: [["ROC-AUC · logistic", "0.804", "held-out 20% (n=294)"], ["ROC-AUC · gradient boosting", "0.800", "comparison model"], ["Why keep logistic?", "Explainable", "scores as well, simpler"]] });
    H.fadeIn(tl, ks, 10, { stagger: .3 });
  } },
{ id: "S7.4", chapter: "c7", chapterTitle: CH.c7, dur: 17,
  visual: "Precision and recall with people icons: 47 test leavers; 29 flagged correctly, 18 missed; 57 flagged in total of whom 28 stayed. Threshold dial at 0.26.",
  beats: ["0.3s threshold dial set to 0.26", "2s 57 flagged icons (29 red, 28 grey-blue) → precision 51%", "8.5s 47 leaver icons (29 caught, 18 missed outlined) → recall 62%", "14s why 0.26: best F1 with only 16% leavers"],
  onscreen: ["Threshold 0.26 (best F1)", "Precision 51%: of those flagged, half left", "Recall 62%: of those who left, six in ten flagged"],
  narration: "At its chosen threshold, the model flags 57 test employees. About half of them left: that is precision. Of everyone who left, it caught six in ten: that is recall. A higher cut-off would flag too few, because so few people leave.",
  features: ["F60"],
  build(L, tl, H){
    H.crumb(L, 7, "Drivers & flight risk");
    const dial = H.tile(L, { x: 64, y: 150, w: 360, h: 180, l: "Threshold", v: "0.26", d: "chosen for best F1" }); H.fadeIn(tl, [dial], .3);
    H.text(L, { x: 480, y: 150, w: 1300, size: 30, weight: 700, html: "Flagged by the model (57)" });
    const f = H.people(L, { x: 480, y: 200, w: 1380, h: 200, n: 57, cols: 29, size: 38, color: i => i < 29 ? H.C.left : H.C.stay });
    tl.from(f, { opacity: 0, scale: .3, transformOrigin: "50% 50%", duration: .2, stagger: .04 }, 2);
    const pr = H.tile(L, { x: 64, y: 360, w: 360, h: 180, l: "Precision", v: "51%", d: "29 of 57 flagged left", color: H.C.accent }); H.fadeIn(tl, [pr], 5.5);
    H.text(L, { x: 480, y: 480, w: 1300, size: 30, weight: 700, html: "Everyone who left (47)" });
    const lv = H.people(L, { x: 480, y: 530, w: 1380, h: 200, n: 47, cols: 24, size: 38, color: i => i < 29 ? H.C.left : "#f3c9b8" });
    tl.from(lv, { opacity: 0, scale: .3, transformOrigin: "50% 50%", duration: .2, stagger: .04 }, 8.5);
    const rc = H.tile(L, { x: 64, y: 580, w: 360, h: 180, l: "Recall", v: "62%", d: "29 of 47 leavers flagged", color: H.C.accent }); H.fadeIn(tl, [rc], 11.5);
    const n = H.note(L, { x: 480, y: 780, w: 1380, html: "Pale = missed (18). With only 16% leavers, a 0.5 cut-off would flag too few people." }); H.fadeIn(tl, [n], 14);
  } },
{ id: "S7.5", chapter: "c7", chapterTitle: CH.c7, dur: 11, visual: "Confusion matrix fills cell by cell: 29 true positive, 18 missed, 28 false alarm, 219 true negative.", beats: ["0.3s grid", "1.5s cells count up one by one", "7s F1 0.558 vs 0.49"], onscreen: ["29 · 18 · 28 · 219", "F1: logistic 0.558 · boosting 0.49"],
  narration: "The confusion matrix puts it together: leavers caught and missed, false alarms, and correct all-clears. The logistic model's F1 score beats the boosted tree's.", features: ["F63"],
  build(L, tl, H){
    H.crumb(L, 7, "Drivers & flight risk"); H.card(L, { x: 64, y: 140, w: 1100, h: 700, title: "Confusion matrix · logistic @ 0.26", sub: "Held-out test set (294 people)" });
    const hd = (x, y, t) => H.text(L, { x, y, w: 380, size: 24, color: H.C.muted, weight: 700, html: t, align: "center" });
    hd(380, 260, "Predicted leave"); hd(780, 260, "Predicted stay"); hd(110, 380, "Left"); hd(110, 610, "Stayed");
    const cells = [[29, "true positive", "#f6ddd6"], [18, "missed", "#eef1f5"], [28, "false alarm", "#eef1f5"], [219, "true negative", "#dfe7f0"]].map(([v, l, bg], i) => { const e = H.mk("div", { cls: "abs", style: { ...H.px(380 + (i % 2) * 400, 310 + Math.floor(i / 2) * 230, 380, 210), background: bg, borderRadius: "16px", display: "grid", placeItems: "center", textAlign: "center" } }, L, `<div><div class="t-display v" style="font-size:72px">0</div><div style="font-size:24px;color:#3d4a59">${l}</div></div>`); e._t = v; return e; });
    cells.forEach((c, i) => { tl.from(c, { opacity: 0, scale: .8, duration: .3 }, 1.5 + i * 1.2); H.count(tl, c.querySelector(".v"), 0, c._t, Math.round, 1.6 + i * 1.2, .8); });
    const f = H.callout(L, { x: 1220, y: 300, w: 600, html: "F1: logistic <b>0.558</b> vs gradient boosting <b>0.49</b> (at 0.5, class-weighted)" }); H.fadeIn(tl, [f], 7);
  } },
{ id: "S7.6", chapter: "c7", chapterTitle: CH.c7, dur: 17,
  visual: "Left: logistic coefficients (red raises, blue lowers) top 14. Right: gradient-boosting permutation importance. Overtime tops both; agreement badge.",
  beats: ["0.3s coefficient bars grow from zero both ways", "6s importance bars grow", "11s overtime bars in both charts highlight; 'Two models agree' badge", "14s caveat: associations, correlated features split credit"],
  onscreen: ["Overtime: +1.75 (largest)", "Two different models, same top drivers", "Associations, holding others fixed"],
  narration: "Left, the logistic coefficients. Red raises risk, blue lowers it. Overtime is largest at plus 1.75, then frequent travel. Higher pay and more stock options lower it. Right, a boosted tree's importance. Overtime tops both, so the drivers hold up. They are associations, not causes.",
  features: ["F61", "F62"],
  build(L, tl, H, D){
    H.crumb(L, 7, "Drivers & flight risk");
    const NAME = { "OverTime=Yes": "Works overtime", "BusinessTravel=Travel_Frequently": "Travels frequently", "BusinessTravel=Travel_Rarely": "Travels rarely", LogIncome: "Monthly income (log)", TotalWorkingYears: "Total working years", StockOptionLevel: "Stock option level", YearsSinceLastPromotion: "Years since promotion", JobLevel: "Job level", EnvironmentSatisfaction: "Environment satisfaction", YearsAtCompany: "Years at company", NumCompaniesWorked: "Prior employers", JobSatisfaction: "Job satisfaction", YearsInCurrentRole: "Years in current role", JobInvolvement: "Job involvement", RelationshipSatisfaction: "Relationship satisfaction", TrainingTimesLastYear: "Trainings last year" };
    const co = D.report.logistic_coefficients.filter(([f]) => !/^(Department|JobRole|EducationField)=/.test(f)).slice(0, 14);
    H.card(L, { x: 64, y: 140, w: 1000, h: 760, title: "What moves the risk score (logistic)", sub: "Red raises risk · blue lowers it" });
    const s = H.svgAt(L, 84, 240, 960, 640), mid = 640, sc = 160, bh = 34, cb = [];
    H.sv("line", { x1: mid, x2: mid, y1: 0, y2: co.length * 44, stroke: H.C.axis, "stroke-width": 2 }, s);
    co.forEach(([f, v], i) => { const y = i * 44, w = Math.abs(v) * sc; H.sv("text", { x: 340, y: y + bh / 2 + 7, "text-anchor": "end", "font-size": 19, fill: H.C.fg2 }, s, NAME[f] || f);
      const r = H.sv("rect", { x: v > 0 ? mid : mid - w, y, width: w, height: bh, rx: 4, fill: v > 0 ? H.C.divPos : H.C.divNeg }, s); r._pos = v > 0; cb.push(r);
      H.sv("text", { x: v > 0 ? mid + w + 8 : mid - w - 8, y: y + bh / 2 + 7, "text-anchor": v > 0 ? "start" : "end", "font-size": 17, fill: H.C.muted }, s, (v > 0 ? "+" : "") + v.toFixed(2)); });
    cb.forEach((r, i) => tl.from(r, { scaleX: 0, transformOrigin: r._pos ? "0% 50%" : "100% 50%", duration: .5 }, .3 + i * .15));
    H.card(L, { x: 1090, y: 140, w: 766, h: 760, title: "Gradient boosting: importance", sub: "Drop in AUC when shuffled" });
    const gi = D.report.gbm_importance.slice(0, 8);
    const g = H.bars(L, { x: 1100, y: 250, w: 740, h: 560, data: gi.map(([f, v]) => ({ k: f, label: NAME[f] || f, r: v * 1000, n: 999 })), horiz: true, max: 100, step: 25, unit: "", labelW: 280, baseline: false, fmt: d => (d.r / 1000).toFixed(3), color: () => H.C.c1 });
    H.grow(tl, g, 6, { stagger: .12 });
    tl.to([cb[0], g.bars[0]], { stroke: H.C.fg, "stroke-width": 4, duration: .3 }, 11);
    const bd = H.mk("div", { cls: "abs", style: { ...H.px(1140, 830), background: H.C.good, color: "#fff", borderRadius: "999px", padding: "8px 20px", fontSize: "24px", fontWeight: 700 } }, L, "✓ Two models agree: overtime first");
    tl.from(bd, { opacity: 0, scale: .7, duration: .4, ease: "back.out(1.6)" }, 11.4);
  } },
{ id: "S7.7", chapter: "c7", chapterTitle: CH.c7, dur: 17,
  visual: "Out-of-fold idea (5 folds, each person scored by a model that never saw them); risk histogram for current staff with band colours; three band tiles with historic exit rates 64% / 19.9% / 5.7%.",
  beats: ["0.3s five fold blocks; one highlighted as 'held out'", "4s histogram bars grow; band thresholds 15% and 40% marked", "9s band tiles: High 67 · Medium 253 · Low 913", "12.5s historic exit rates fill: 64% / 19.9% / 5.7%"],
  onscreen: ["Out-of-fold: nobody scored by a model that saw them", "Low < 15% · Medium 15–40% · High ≥ 40%", "High band: 64% actually left"],
  narration: "Scores are out of fold: each person is scored by a model that never saw their outcome. Most current staff sit low, with a thin tail of 67 high-risk people. History validates the bands: 64 percent of the high band actually left.",
  features: ["F64", "F65"],
  build(L, tl, H, D){
    H.crumb(L, 7, "Drivers & flight risk");
    const folds = [0, 1, 2, 3, 4].map(i => H.mk("div", { cls: "abs", style: { ...H.px(64 + i * 120, 160, 110, 70), borderRadius: "10px", background: i === 2 ? H.C.accent : "#dfe7f0", color: i === 2 ? "#fff" : "#3d4a59", display: "grid", placeItems: "center", fontSize: "20px", fontWeight: 700 } }, L, i === 2 ? "scored" : "train"));
    H.fadeIn(tl, folds, .3, { stagger: .1 }); const fn = H.text(L, { x: 680, y: 170, w: 1150, size: 24, color: H.C.fg2, html: "5-fold out-of-fold: each fold is scored by a model trained on the other four." }); H.fadeIn(tl, [fn], 1.2);
    H.card(L, { x: 64, y: 270, w: 1200, h: 600, title: "Flight-risk distribution · current employees" });
    const hb = D.riskHist.map((v, i) => ({ k: i * 5 + "%", r: v, n: 999, band: i * 5 < 15 ? "Low" : i * 5 < 40 ? "Medium" : "High" }));
    const ch = H.bars(L, { x: 90, y: 340, w: 1160, h: 500, data: hb.map(d => ({ ...d, label: d.k })), max: Math.ceil(Math.max(...D.riskHist) / 100) * 100, step: 100, unit: "", baseline: false, fmt: d => d.r, color: d => d.band === "High" ? H.C.left : d.band === "Medium" ? H.mix(H.C.left, H.C.stay, .55) : H.C.stay });
    ch.cats.forEach((c, i) => { if (i % 2) c.textContent = ""; });
    H.grow(tl, ch, 4, { stagger: .05, dur: .5 });
    const bands = [["High", 67, "64%", H.C.left], ["Medium", 253, "19.9%", H.mix(H.C.left, H.C.stay, .55)], ["Low", 913, "5.7%", H.C.stay]].map(([b, n, r, c], i) => { const e = H.tile(L, { x: 1290, y: 270 + i * 205, w: 566, h: 190, l: `<span class="pill ${b}">${b}</span> current staff`, v: n, d: `Historic exit rate: <b class="er" style="color:${c}">${r}</b>` }); return e; });
    H.fadeIn(tl, bands, 9, { stagger: .3 }); tl.from(L.querySelectorAll(".er"), { opacity: 0, scale: 1.6, duration: .4, stagger: .4 }, 12.5);
  } },
{ id: "S7.8", chapter: "c7", chapterTitle: CH.c7, dur: 19,
  visual: "Watch list table (employee numbers only) with risk bars, band pills, top 3 drivers and suggested lever; size selector 25/50/100; lever tally for the 67 high-risk staff; decision card.",
  beats: ["0.3s five rows slide in", "4s 'drivers → lever' arrow animates on row 1", "8s cursor opens size selector → 50", "11s lever tally bars: Overtime 38 · Pay 15 · Manager 6 · Travel 5 · Promotion 3", "15s decision card"],
  onscreen: ["Employee numbers only", "Drivers → suggested lever", "Overtime is the first lever for 38 of 67"],
  narration: "The watch list ranks current employees by risk, identified by number only. Each row lists the drivers pushing the score up and the first lever HR can act on. For most high-risk people, the first conversation is about overtime.",
  features: ["F66"],
  build(L, tl, H){
    H.crumb(L, 7, "Drivers & flight risk");
    const rows = [[913, "Research Scientist", 1, 75, "Works overtime · Lower pay · Long since promotion", "Overtime"], [72, "Sales Executive", 2, 75, "Works overtime · Many prior employers · Long commute", "Overtime"], [846, "Sales Executive", 2, 71, "Works overtime · Long since promotion · No / low stock options", "Overtime"], [1961, "Sales Representative", 1, 71, "Lower pay · Low environment satisfaction · Low job satisfaction", "Pay"], [436, "Sales Executive", 2, 71, "Long since promotion · Works overtime · No / low stock options", "Promotion"]];
    const t = H.table(L, { x: 64, y: 140, w: 1792, cols: [{ t: "Emp #", n: 1 }, { t: "Role" }, { t: "Level", n: 1 }, { t: "Risk", n: 1 }, { t: "Band" }, { t: "Top 3 drivers (model)" }, { t: "Suggested lever" }],
      rows: rows.map(r => [r[0], r[1], r[2], `<span style="display:inline-block;width:${r[3] * 1.2}px;height:10px;background:#d4572e;border-radius:2px;margin-right:8px"></span>${r[3]}%`, `<span class="pill High">High</span>`, `<span style="white-space:normal">${r[4]}</span>`, `<b class="lv">${r[5]}</b>`]) });
    H.fadeIn(tl, [t], .3); tl.from(t._rows, { opacity: 0, x: -20, duration: .3, stagger: .15 }, .5);
    const lv = t.querySelectorAll(".lv")[0]; tl.to(lv, { color: H.C.accent, scale: 1.2, transformOrigin: "0% 50%", yoyo: true, repeat: 1, duration: .4 }, 4);
    const sel = H.mk("div", { cls: "abs chip", style: H.px(64, 560) }, L, "Show <b style='color:#15202c' id='wn'>25</b> ▾"); const ps = H.center(sel), wn = sel.querySelector("#wn");
    const cu = H.cursor(L); H.move(tl, cu, ps, 7.2); H.click(tl, cu, 8); H.setText(tl, wn, "50", 8.3);
    H.card(L, { x: 64, y: 640, w: 1100, h: 230, title: "First lever for the 67 high-risk staff" });
    const tally = [["Overtime", 38], ["Pay", 15], ["Manager", 6], ["Travel", 5], ["Promotion", 3]];
    const bars = tally.map(([k, n], i) => H.mk("div", { cls: "abs", style: { ...H.px(90 + i * 210, 710, 200), fontSize: "22px" } }, L, `<div style="height:${n * 2.6}px;background:${i === 0 ? H.C.left : H.C.stay};border-radius:6px;margin-top:${100 - n * 2.6}px" class="tb"></div><b>${k}</b> ${n}`));
    tl.from(L.querySelectorAll(".tb"), { scaleY: 0, transformOrigin: "50% 100%", duration: .5, stagger: .15 }, 11); H.fadeIn(tl, bars, 11, { stagger: .15 });
    const dc = H.decision(L, "HRBPs", "stay conversations, overtime first"); dc.style.bottom = "130px"; dc.style.left = "1500px"; tl.from(dc, { opacity: 0, y: 30, duration: .5 }, 15);
  } },

/* ======================================================= CHAPTER 8: PLAN */
{ id: "S8.1", chapter: "c8", chapterTitle: CH.c8, dur: 6, visual: "Title card, page 8 highlighted.", beats: ["0.2s title rises"], onscreen: ["Action plan & simulator", "What would these levers buy?"],
  narration: "Page eight, the action plan and simulator. If we pulled these levers, what would we avoid, and at what cost?", features: ["F75"],
  build: title(7, "Action plan & simulator", "leadership, cross-functional", "If we pulled these levers, how much attrition would we avoid, and at what cost?") },
{ id: "S8.2", chapter: "c8", chapterTitle: CH.c8, dur: 13,
  visual: "Lever panel: four sliders at 0, replacement-cost input 50%, Reset levers button; outputs at 16.1% / 0.0.",
  beats: ["0.3s sliders appear at 0", "4s each slider label highlights in turn", "9s cost input and Reset levers highlight"],
  onscreen: ["Overtime · Bottom-quartile pay · Promotion · Travel", "Replacement cost: 50% of annual pay", "Reset levers"],
  narration: "The page opens with every lever at zero. Cut overtime, raise pay for the bottom income quartile, promote people waiting five years or more, or move frequent travellers to rare travel. Set the replacement cost, or reset the levers.",
  features: ["F67"],
  build(L, tl, H){
    H.crumb(L, 8, "Action plan & simulator"); H.card(L, { x: 64, y: 140, w: 860, h: 740, title: "Scenario levers", sub: "Applies to the 1,470 employees in view" });
    const labs = ["Cut overtime prevalence by", "Raise pay for bottom income quartile by", "Promote people waiting 5+ yrs: share", "Move frequent travellers to rare travel"];
    const items = labs.map((l, i) => { const y = 260 + i * 120; const e = H.mk("div", { cls: "abs", style: { ...H.px(110, y, 770), fontSize: "24px" } }, L, `<div style="display:flex;justify-content:space-between"><span>${l}</span><b style="color:#264f8c">0%</b></div><div style="height:10px;background:#e8ecf1;border-radius:5px;margin-top:22px;position:relative"><span style="position:absolute;left:-12px;top:-9px;width:28px;height:28px;border-radius:50%;background:#fff;border:4px solid #264f8c"></span></div>`); return e; });
    const cost = H.mk("div", { cls: "abs", style: { ...H.px(110, 750, 770), fontSize: "24px", display: "flex", justifyContent: "space-between", alignItems: "center" } }, L, `<span>Replacement cost per leaver (% of salary)</span><span class="chip" style="padding:6px 18px">50</span>`);
    const rs = H.mk("div", { cls: "abs chip", style: { ...H.px(110, 810), fontWeight: 700 } }, L, "Reset levers");
    H.fadeIn(tl, [...items, cost, rs], .3, { stagger: .15 });
    items.forEach((e, i) => { tl.to(e, { color: H.C.accent, duration: .2 }, 4 + i * 1.1); tl.to(e, { color: H.C.fg, duration: .2 }, 4.9 + i * 1.1); });
    tl.to([cost, rs], { scale: 1.04, transformOrigin: "0% 50%", yoyo: true, repeat: 1, duration: .3 }, 9);
    const ks = H.kpis(L, { x: 960, y: 140, w: 896, h: 150, cards: [["Projected attrition", "16.1%", "+0.0 pp"], ["Leavers avoided", "0.0", "0% fewer"]] }); H.fadeIn(tl, ks, 1);
  } },
{ id: "S8.3", chapter: "c8", chapterTitle: CH.c8, dur: 23,
  visual: "Expected-value method for one real employee (#881, Research Scientist): pay raise applies with certainty; three probabilistic levers branch into 2³ = 8 paths, each with its weight and probability, collapsing to an expected 47.3% from a 71.5% baseline.",
  beats: ["0.3s person card: baseline 71.5%", "3s pay +10% applies to everyone eligible → 69.4%", "6s tree branches: overtime 30% · promotion 25% · travel 25% → 8 leaves", "13s each leaf shows weight × probability", "17s leaves collapse into expected 47.3%", "20s formula: leavers avoided = Σ(baseline − scenario)"],
  onscreen: ["One person, four levers", "Pay applies with certainty; 3 levers branch → 8 paths", "Expected risk: 71.5% → 47.3%", "Leavers avoided = Σ (baseline − scenario)"],
  narration: "How does the simulator estimate this? Take one real employee, risk 71.5 percent. The pay raise applies for certain. The other three levers apply with a probability, so they branch into eight paths, each with a weight and a new risk. Weight them together: 47.3 percent. Add that drop up across everyone, and you get leavers avoided.",
  features: ["F67", "F68"],
  build(L, tl, H){
    H.crumb(L, 8, "Action plan & simulator");
    const person = H.tile(L, { x: 64, y: 160, w: 380, h: 220, l: "Employee #881 · Research Scientist", v: "71.5%", d: "Overtime · bottom quartile · 5+ yrs since promotion · frequent travel" }); H.fadeIn(tl, [person], .3);
    const pay = H.tile(L, { x: 64, y: 420, w: 380, h: 190, l: "Pay +10% (certain)", v: "69.4%", d: "applies to everyone eligible" }); H.fadeIn(tl, [pay], 3);
    const br = [["none", .3937, 69.4], ["OT", .1687, 28.2], ["Promo", .1312, 44.1], ["OT + Promo", .0562, 12.0], ["Travel", .1312, 50.9], ["OT + Travel", .0562, 15.2], ["Promo + Travel", .0437, 26.5], ["All three", .0187, 5.9]];
    const s = H.svgAt(L, 470, 150, 1000, 760), rootY = 380, rootX = 30, edges = [], leaves = [];
    br.forEach(([n, w, p], i) => { const y = 40 + i * 92; edges.push(H.sv("path", { d: `M${rootX},${rootY} C${rootX + 200},${rootY} ${rootX + 200},${y + 30} ${rootX + 400},${y + 30}`, fill: "none", stroke: H.C.axis, "stroke-width": 3 + w * 14 }, s));
      const g = H.sv("g", {}, s); H.sv("rect", { x: rootX + 410, y, width: 520, height: 64, rx: 12, fill: H.C.surface2 }, g);
      H.sv("text", { x: rootX + 430, y: y + 41, "font-size": 22, "font-weight": 700, fill: H.C.fg }, g, n); H.sv("text", { x: rootX + 640, y: y + 41, "font-size": 21, fill: H.C.muted }, g, `w ${w.toFixed(3)}`);
      H.sv("text", { x: rootX + 910, y: y + 41, "text-anchor": "end", "font-size": 24, "font-weight": 700, fill: p > 40 ? H.C.left : H.C.fg }, g, p.toFixed(1) + "%"); leaves.push(g); });
    const lg = H.text(L, { x: 500, y: 110, w: 1000, size: 22, color: H.C.muted, html: "Overtime cut 30% · promotion 25% · travel 25% → 2³ = 8 paths (pay is certain, so it does not branch)" });
    H.fadeIn(tl, [lg], 6); edges.forEach(e => H.drawPath(tl, e, 6.3, 1.2)); tl.from(leaves, { opacity: 0, x: -30, duration: .3, stagger: .25 }, 7.5);
    tl.to(leaves, { x: 0, opacity: .35, duration: .5 }, 17);
    const ex = H.tile(L, { x: 1500, y: 300, w: 380, h: 220, l: "Expected risk", v: "47.3%", d: "Σ weight × path risk", color: H.C.good }); tl.from(ex, { opacity: 0, scale: .7, duration: .5, ease: "back.out(1.6)" }, 17.4);
    const f = H.callout(L, { x: 1500, y: 560, w: 380, html: "Leavers avoided = <b>Σ (baseline − scenario)</b> over everyone in view" }); H.fadeIn(tl, [f], 20);
  } },
{ id: "S8.4", chapter: "c8", chapterTitle: CH.c8, dur: 20,
  visual: "Example scenario: sliders move one at a time to 30% / +10% / 25% / 25%; outputs update at each real checkpoint; final 13.5%, 39.1 avoided, $1.20M saved, $1.04M pay cost, net +$161K.",
  beats: ["0.3s KPI tiles at baseline", "2s overtime → 30%: 24.6 avoided, 14.4%", "5.5s pay → +10%: 29.2, 14.1%", "9s promotion → 25%: 33.8, 13.8%", "12.5s travel → 25%: 39.1, 13.5%", "16s net +$161K card"],
  onscreen: ["16.1% → 13.5%", "39.1 leavers avoided (16% fewer)", "$1.20M saved vs $1.04M pay cost"],
  narration: "Now the example scenario, one lever at a time: overtime, then pay, promotion and travel. Attrition falls to 13.5 percent, about 39 fewer leavers, saving more in replacement cost than the raise costs.",
  features: ["F67", "F68"],
  build(L, tl, H){
    H.crumb(L, 8, "Action plan & simulator");
    const labs = [["Overtime cut", 30], ["Bottom-quartile pay", 10], ["Promotion reach", 25], ["Travel moved", 25]];
    const sl = labs.map(([l, v], i) => { const y = 170 + i * 110, o = H.text(L, { x: 64, y, w: 560, size: 24, html: `${l} <b style="float:right;color:#264f8c" class="sv">0%</b>` });
      const tr = H.mk("div", { cls: "abs", style: { ...H.px(64, y + 48, 560, 10), background: "#e8ecf1", borderRadius: "5px" } }, L); const fl = H.mk("div", { style: { height: "100%", background: H.C.accent, borderRadius: "5px", width: "100%", transformOrigin: "0 50%", transform: "scaleX(0)" } }, tr); return { o: o.querySelector(".sv"), fl, v, max: i === 1 ? 30 : 100 }; });
    const ks = H.kpis(L, { x: 680, y: 160, w: 1176, h: 160, cards: [["Projected attrition", "16.1%", "actual 16.1%"], ["Leavers avoided", "0.0", "of 237"], ["Replacement cost saved", "$0K", "at 50% of salary"], ["Annual pay-lever cost", "$0K", ""]] });
    H.fadeIn(tl, ks, .3, { stagger: .1 });
    const steps = [[24.6, 14.4, 751129, 0], [29.2, 14.1, 814352, 1042410], [33.8, 13.8, 1046640, 1042410], [39.1, 13.5, 1203014, 1042410]]; let p = [0, 16.1, 0, 0];
    steps.forEach((s, i) => { const t = 2 + i * 3.5, S = sl[i];
      tl.to(S.fl, { scaleX: S.v / S.max, duration: .8, ease: "power2.inOut" }, t); H.setText(tl, S.o, (i === 1 ? "+" : "") + S.v + "%", t + .8);
      H.count(tl, ks[0]._v, p[1], s[1], v => v.toFixed(1) + "%", t + .3, .8); H.count(tl, ks[1]._v, p[0], s[0], v => v.toFixed(1), t + .3, .8); H.count(tl, ks[2]._v, p[2], s[2], H.moneyK, t + .3, .8); H.count(tl, ks[3]._v, p[3], s[3], H.moneyK, t + .3, .8);
      p = [s[0], s[1], s[2], s[3]]; });
    const net = H.callout(L, { x: 680, y: 380, w: 1176, html: "<b>16.1% → 13.5%</b> · <b>39.1</b> leavers avoided (16% fewer) · <b>$1.20M</b> saved vs <b>$1.04M</b> pay cost · net about <b>+$161K</b>" }); H.fadeIn(tl, [net], 16);
  } },
{ id: "S8.5", chapter: "c8", chapterTitle: CH.c8, dur: 18,
  visual: "Each lever on its own: overtime 24.6 dominates, travel 5.9, promotion 5.1, pay 4.8; both caveat notes slide in beside the pay and promotion bars.",
  beats: ["0.3s four bars grow", "4s overtime bar highlighted: 'does most of the work'", "7s pay caveat: $66K saved for $1.04M", "12s promotion caveat: raw data shows the opposite"],
  onscreen: ["Overtime alone: 24.6 leavers", "Pay alone: $66K saved for $1.04M", "Promotion figure: read with care"],
  narration: "Each lever on its own. Overtime does most of the work. Pay alone saves a fraction of what it costs. And read promotion with care: in the raw data, people waiting five years leave less, because they are long-tenured.",
  features: ["F69", "F70"],
  build(L, tl, H){
    H.crumb(L, 8, "Action plan & simulator"); H.card(L, { x: 64, y: 140, w: 1000, h: 560, title: "Leavers avoided, each lever on its own" });
    const ch = H.bars(L, { x: 90, y: 230, w: 950, h: 440, horiz: true, data: [["Overtime (30%)", 24.6], ["Travel (25%)", 5.9], ["Promotion (25%)", 5.1], ["Pay (+10% Q1)", 4.8]].map(([k, r]) => ({ k, label: k, r, n: 999 })), max: 30, step: 10, unit: "", labelW: 250, baseline: false, fmt: d => d.r.toFixed(1), color: () => H.C.good });
    H.grow(tl, ch, .3, { stagger: .2 });
    const c = H.callout(L, { x: 64, y: 730, w: 1000, html: "<b>Overtime does most of the work.</b> Combined effects are slightly smaller than the sum, because the levers overlap on the same people." }); H.fadeIn(tl, [c], 4);
    const c1 = H.caveat(L, { x: 1100, y: 150, w: 760, html: "<b>Pay doesn't pay back on replacement cost alone:</b> $66K saved for $1.04M spent. Once level, role and overtime are held fixed, pay has only a modest link to leaving. Do it for fairness and market reasons." });
    const c2 = H.caveat(L, { x: 1100, y: 440, w: 760, html: "<b>Read the promotion figure with care:</b> in the raw data, people waiting 5+ years leave <i>less</i> (14.2% vs 16.5%) because they are long-tenured. The model holds tenure fixed, so it credits promotion with more effect." });
    H.fadeIn(tl, [c1], 7); H.fadeIn(tl, [c2], 12);
  } },
{ id: "S8.6", chapter: "c8", chapterTitle: CH.c8, dur: 17,
  visual: "Cross-functional ownership table fills row by row with live KPIs; general caveat note; decision card.",
  beats: ["0.3s header", "1s seven rows fill one by one", "11s note: order-of-magnitude guide, pilot and re-fit", "13.5s decision card"],
  onscreen: ["Every driver: one owner, one action, one live KPI", "Pilot each lever, measure, re-fit"],
  narration: "Finally, ownership. Every driver gets one owning function, one action and one live KPI that follows your filters. Read the simulator as an order of magnitude: pilot each lever, measure it, and re-fit the model on new data.",
  features: ["F71", "F70"],
  build(L, tl, H){
    H.crumb(L, 8, "Action plan & simulator");
    const rows = [["Overtime & workload", "Ops + Dept heads", "Overtime share 28% · OT attrition 30.5%"], ["Below-market pay", "Comp & Benefits", "Underpaid 291 · no stock 43%"], ["Early-tenure exits", "L&D + HRBPs", "First-2-yr attrition 29.8%"], ["Manager transitions", "Dept heads + HRBPs", "New-manager attrition 28.3%"], ["Frequent travel", "Ops + Dept heads", "Frequent travellers 19%"], ["Low engagement", "HRBPs + People Ops", "Avg engagement 58 / 100"], ["Career growth", "L&D + Comp", "Avg yrs since promotion 2.2"]];
    const t = H.table(L, { x: 64, y: 140, w: 1792, cols: [{ t: "Driver" }, { t: "Owning function" }, { t: "KPI to track (live, current view)" }], rows: rows.map(r => [`<b>${r[0]}</b>`, r[1], r[2]]) });
    H.fadeIn(tl, [t], .3); tl.from(t._rows, { opacity: 0, x: -30, duration: .35, stagger: 1.2 }, 1);
    const n = H.note(L, { x: 64, y: 690, w: 1792, html: "Read the numbers as an order-of-magnitude guide. Pilot each lever, measure the KPI, and re-fit the model on new data." }); H.fadeIn(tl, [n], 11);
    const dc = H.decision(L, "Leadership", "fund and pilot the levers; one owner per KPI"); tl.from(dc, { opacity: 0, y: 30, duration: .5 }, 13.5);
  } },

/* ======================================================= CHAPTER 9: DATA */
{ id: "S9.1", chapter: "c9", chapterTitle: CH.c9, dur: 6, visual: "Title card, Data & definitions highlighted.", beats: ["0.2s title rises"], onscreen: ["Data & definitions", "How do I check the numbers?"],
  narration: "The last page, data and definitions, is where anyone can check the numbers.", features: ["F75"],
  build: title(8, "Data & definitions", "everyone checking the numbers", "How was every number made, and does it reconcile?") },
{ id: "S9.2", chapter: "c9", chapterTitle: CH.c9, dur: 13, visual: "Six data-quality cards tick green one by one; reconciliation 237 / 1,470 = 16.12%.", beats: ["0.3s cards appear", "1s green ticks stamp in sequence", "8s reconciliation card enlarges"],
  onscreen: ["0 nulls · 0 duplicates · 3 constant columns dropped", "237 / 1,470 = 16.12%"],
  narration: "Six checks, all passing. 1,470 rows, no nulls, no duplicate employees, three constant columns dropped, and the header cleaned. 237 out of 1,470 reconciles to 16.12 percent on every page.", features: ["F72"],
  build(L, tl, H){
    H.crumb(L, "·", "Data & definitions");
    const cards = [["Rows × source columns", "1,470 × 35"], ["Nulls", "0"], ["Duplicate rows / IDs", "0 / 0"], ["Constant columns dropped", "3"], ["Header BOM", "Stripped"], ["Reconciliation", "237 / 1,470"]];
    const es = cards.map(([l, v], i) => { const e = H.tile(L, { x: 64 + (i % 3) * 602, y: 170 + Math.floor(i / 3) * 260, w: 580, h: 230, l, v, d: i === 5 ? "16.12% attrition" : "" }); H.mk("div", { cls: "abs tk", style: { right: "22px", top: "18px", width: "54px", height: "54px", borderRadius: "50%", background: H.C.good, color: "#fff", display: "grid", placeItems: "center", fontSize: "32px", fontWeight: 700 } }, e, "✓"); return e; });
    H.fadeIn(tl, es, .3, { stagger: .1 }); tl.from(L.querySelectorAll(".tk"), { scale: 0, duration: .35, stagger: .9, ease: "back.out(2)" }, 1);
    tl.to(es[5], { scale: 1.05, transformOrigin: "50% 50%", borderColor: H.C.good, duration: .4 }, 8);
  } },
{ id: "S9.3", chapter: "c9", chapterTitle: CH.c9, dur: 17,
  visual: "Metric dictionary highlights scroll by (lift, engagement index, compa-ratio, flight-risk score, risk band); method / fairness / limits notes stack.",
  beats: ["0.3s dictionary rows scroll", "8s method note", "11s fairness note", "14s limits note"],
  onscreen: ["Every measure defined once, reused everywhere", "Method · Fairness · Limits"],
  narration: "The metric dictionary defines every measure once, and every chart reuses it. Below it, the method, how the models were trained, the fairness rules, and the limits: one synthetic snapshot, where drivers are associations.", features: ["F73", "F74"],
  build(L, tl, H){
    H.crumb(L, "·", "Data & definitions");
    const dict = [["Lift vs company", "Segment attrition rate ÷ 16.1%"], ["EngagementIndex", "Mean of 5 survey items (1–4), rescaled (mean − 1) ÷ 3 × 100"], ["CompaRatio", "Pay ÷ median pay for the same role and level"], ["FlightRiskScore", "Out-of-fold predicted probability of leaving"], ["RiskBand", "Low < 15%, Medium 15–40%, High ≥ 40%"], ["Leavers avoided", "Σ (baseline probability − scenario probability)"]];
    const t = H.table(L, { x: 64, y: 140, w: 1100, cols: [{ t: "Metric" }, { t: "Definition" }], rows: dict.map(([a, b]) => [`<b>${a}</b>`, `<span style="white-space:normal">${b}</span>`]) });
    H.fadeIn(tl, [t], .3); tl.from(t._rows, { opacity: 0, x: -20, duration: .3, stagger: 1 }, .6);
    const ns = [["Method", "Logistic regression (C=0.5), stratified 80/20 split, class-weighted gradient boosting for comparison, F1-optimal threshold, 5-fold out-of-fold scores."], ["Fairness", "Gender, age and marital status excluded from the model. Groups under 20 flagged. HR has only 63 people."], ["Limits", "One synthetic snapshot with no dates. Drivers are associations. Currency follows the source data."]]
      .map(([h, b], i) => H.note(L, { x: 1200, y: 140 + i * 250, w: 656, html: `<b style="font-size:26px">${h}</b><br>${b}` }));
    ns.forEach((n, i) => H.fadeIn(tl, [n], 8 + i * 3));
  } },

/* ======================================================= CHAPTER 10: STORIES */
{ id: "S10.1", chapter: "c10", chapterTitle: CH.c10, dur: 30,
  visual: "Story 1, CHRO board prep: three panels slide in sequence (Overview → Drivers & risk → Action plan) with the breadcrumb showing 'no filters'; key numbers highlighted; board message card.",
  beats: ["0.3s breadcrumb: All employees · no filters", "1.5s Overview panel: 16.1% · Sales 20.6% · R&D 56% of leavers · Sales L1 42.1%", "9s Drivers panel: AUC 0.80 · overtime first · 67 high risk · High band 64%", "17s Action panel: 13.5% · ~39 avoided · $1.20M vs $1.04M", "24s board message"],
  onscreen: ["Overview → Drivers & risk → Action plan", "Board message: junior Sales & lab roles, overtime and travel, workload-first plan"],
  narration: "Story one: a CHRO preparing a board update, no filters. The overview sizes it: 16.1 percent, Sales highest, R and D with most leavers, Sales level one at 42.1. The risk page adds the model, AUC 0.80, overtime first, 67 people at high risk. The action plan closes it: 13.5 percent, about 39 fewer leavers. The message: a workload-first plan could cut attrition by a sixth.",
  features: ["F17", "F12"],
  build(L, tl, H){
    const cr = H.mk("div", { cls: "abs", style: { ...H.px(64, 90), fontSize: "24px", color: "#677486" } }, L, "All employees · <b style='color:#15202c'>no filters</b> · 1,470 in view");
    H.fadeIn(tl, [cr], .3);
    const panels = [["1 · Executive overview", ["<b>16.1%</b> · 237 leavers", "Sales highest rate <b>20.6%</b>", "R&amp;D <b>56%</b> of leavers", "Sales level 1 <b>42.1%</b>"]], ["7 · Drivers &amp; flight risk", ["AUC <b>0.80</b>", "Overtime first in both models", "<b>67</b> current staff high risk", "High band: <b>64%</b> actually left"]], ["8 · Action plan", ["<b>16.1% → 13.5%</b>", "≈ <b>39</b> leavers avoided", "<b>$1.20M</b> saved vs $1.04M", "Overtime does most of the work"]]];
    panels.forEach(([t, lines], i) => { const x = 64 + i * 610; const c = H.card(L, { x, y: 150, w: 580, h: 520, title: t }); const li = H.mk("div", { cls: "abs", style: { ...H.px(x + 28, 230, 530), fontSize: "27px", lineHeight: 1.9 } }, L, lines.map(l => `<div>${l}</div>`).join(""));
      tl.from([c, li], { opacity: 0, x: 60, duration: .5 }, 1.5 + i * 7.7); tl.from(li.children, { opacity: 0, duration: .3, stagger: 1.2 }, 2 + i * 7.7);
      if (i < 2){ const ar = H.text(L, { x: x + 584, y: 380, w: 30, size: 40, color: H.C.accent, weight: 700, html: "→" }); H.fadeIn(tl, [ar], 7.5 + i * 7.7); } });
    const msg = H.callout(L, { x: 64, y: 700, w: 1792, html: "<b>Board message:</b> attrition is concentrated in junior Sales and lab roles and most closely linked to overtime and travel. A workload-first plan could cut it by about a sixth." });
    msg.style.maxWidth = "1792px"; H.fadeIn(tl, [msg], 24);
  } },
{ id: "S10.2", chapter: "c10", chapterTitle: CH.c10, dur: 32,
  visual: "Story 2, Sales head: filter Department = Sales (446 · 92 · 20.6%) → Organization (Sales Rep 39.8%, 76 of 83 at level 1) → Engagement (frequent travel + overtime 66.7%, n=21) → Watch list (29 high risk; overtime 16, pay 6, manager 5) → optional scenario 10.5 avoided.",
  beats: ["0.3s chip Department Sales; count 446 · 92 leavers · 20.6%", "3s Organization panel", "10s Engagement panel; small-ish n=21 noted", "17s Watch list panel", "24s scenario chip: overtime −30%, travel −25% → 10.5 avoided, ~$379K", "28s takeaway"],
  onscreen: ["Department = Sales: 446 people · 20.6%", "Frequent travel + overtime: 66.7% (n=21)", "29 high-risk · overtime first"],
  narration: "Story two: the Sales department head filters to Sales, 446 people at 20.6 percent. Organization shows Sales Representatives at 39.8, almost all at level one. Engagement shows frequent travellers on overtime leaving at 66.7 percent. The watch list holds 29 high-risk people, overtime first. Cutting overtime and travel would avoid about ten Sales leavers.",
  features: ["F1", "F12", "F19"],
  build(L, tl, H){
    const chip = H.mk("div", { cls: "abs", style: { ...H.px(64, 90), display: "flex", gap: "14px", alignItems: "center", fontSize: "24px", color: "#677486" } }, L, `<span>All employees ›</span><span class="chip"><b>Department</b> Sales<i>×</i></span><span><b style="color:#15202c">446</b> of 1,470 in view · 92 leavers · <b style="color:#b8361f">20.6%</b></span>`);
    H.fadeIn(tl, [chip], .3);
    const panels = [["2 · Organization", ["Sales Representative <b>39.8%</b>", "<b>76 of 83</b> at level 1", "Sales Executive 17.5%", "Sales Manager 5.4%"]], ["6 · Engagement", ["Frequent travel + overtime", "<b>66.7%</b> (n=21)", "Frequent, no overtime 22.2%", "No travel, no overtime 5.6%"]], ["7 · Watch list", ["<b>29</b> high · 90 medium · 235 low", "Overtime <b>16</b> · Pay 6 · Manager 5", "#72, #846 Sales Exec", "#1961 Sales Rep"]]];
    panels.forEach(([t, lines], i) => { const x = 64 + i * 610; const c = H.card(L, { x, y: 160, w: 580, h: 480, title: t }); const li = H.mk("div", { cls: "abs", style: { ...H.px(x + 28, 240, 530), fontSize: "27px", lineHeight: 1.9 } }, L, lines.map(l => `<div>${l}</div>`).join(""));
      tl.from([c, li], { opacity: 0, x: 60, duration: .5 }, 3 + i * 7); tl.from(li.children, { opacity: 0, duration: .3, stagger: 1.1 }, 3.5 + i * 7); });
    const sc = H.tile(L, { x: 64, y: 670, w: 860, h: 190, l: "Scenario with the Sales filter: overtime −30%, travel −25%", v: "≈ 10.5 avoided", d: "about $379K replacement cost saved", color: H.C.good }); H.fadeIn(tl, [sc], 24);
    const tk = H.callout(L, { x: 960, y: 680, w: 896, html: "<b>Takeaway:</b> fix workload and travel for Sales Executives; fix the level-1 Sales Rep proposition: pay, progression, a manager who stays." }); tk.style.maxWidth = "896px"; H.fadeIn(tl, [tk], 28);
  } },
{ id: "S10.3", chapter: "c10", chapterTitle: CH.c10, dur: 30,
  visual: "Story 3, Comp & Benefits: side-by-side comparison of the page-4 what-if (compa-ratio < 0.85, +10%) and the page-8 pay lever (bottom quartile, +10%), then the 'why they differ' explanation with the two coefficients.",
  beats: ["0.3s left card: 291 people · $1.33M · 3.2 avoided · $63K", "6s right card: 369 people · $1.04M · 4.8 avoided · $66K", "12s 'Why they differ' panel: log income −0.93 vs compa-ratio +0.10; 135 of 291 in Q1", "23s takeaway"],
  onscreen: ["Underpaid for level: 291 · $1.33M · 3.2 avoided", "Bottom quartile: 369 · $1.04M · 4.8 avoided", "Model weighs absolute pay (−0.93), not ratio to peers (+0.10)"],
  narration: "Story three: Comp and Benefits compares two raises. Ten percent for people underpaid for their level reaches 291 people, costs 1.33 million, and avoids 3.2 leavers. Ten percent for the bottom quartile reaches 369, costs 1.04 million, and avoids 4.8. Why? The model weighs absolute pay, not pay relative to peers. Neither pays back. Overtime does.",
  features: ["F42", "F67"],
  build(L, tl, H){
    const a = H.card(L, { x: 64, y: 140, w: 880, h: 380, title: "Page 4 · What-if: compa-ratio < 0.85, +10%" }), b = H.card(L, { x: 976, y: 140, w: 880, h: 380, title: "Page 8 · Pay lever: bottom quartile, +10%" });
    const la = H.mk("div", { cls: "abs", style: { ...H.px(100, 220, 820), fontSize: "30px", lineHeight: 1.8 } }, L, "<b>291</b> people · cost <b>$1.33M</b><br>Leavers avoided <b>3.2</b><br>Replacement cost saved <b>$63K</b>");
    const lb = H.mk("div", { cls: "abs", style: { ...H.px(1012, 220, 820), fontSize: "30px", lineHeight: 1.8 } }, L, "<b>369</b> people · cost <b>$1.04M</b><br>Leavers avoided <b>4.8</b><br>Replacement cost saved <b>$66K</b>");
    H.fadeIn(tl, [a, la], .3); H.fadeIn(tl, [b, lb], 6);
    const why = H.card(L, { x: 64, y: 550, w: 1792, h: 300, title: "Why they differ" });
    const w = H.mk("div", { cls: "abs", style: { ...H.px(100, 620, 1720), fontSize: "27px", lineHeight: 1.6 } }, L,
      "<div>• The model's main pay effect is <b>absolute pay</b> (log income, <b>−0.93</b>), so raising the lowest earners moves risk most.</div><div>• Compa-ratio's own coefficient is small and slightly positive (<b>+0.10</b>): lifting it adds nothing once pay is counted.</div><div>• Only <b>135 of the 291</b> underpaid-for-level people are in the bottom quartile.</div>");
    H.fadeIn(tl, [why], 12); tl.from(w.children, { opacity: 0, x: -20, duration: .4, stagger: 3 }, 12.5);
    const tk = H.decision(L, "Comp & Benefits", "aim at the lowest earners and equity; justify on fairness"); tl.from(tk, { opacity: 0, y: 30, duration: .5 }, 23);
  } },

/* ======================================================= CHAPTER 11: WRAP */
{ id: "S11.1", chapter: "c11", chapterTitle: CH.c11, dur: 18,
  visual: "Calm checklist of limits ticking in one by one.",
  beats: ["0.3s five checklist items tick in, 2.5 s apart"],
  onscreen: ["Fictional single snapshot", "Associations, not causes", "Small groups: don't compare", "Scores = decision support only", "Protected traits excluded"],
  narration: "Before acting, remember the limits. This is fictional, single-snapshot data. Drivers are associations, not causes. Small groups are flagged for a reason. Scores are decision support only. And protected traits stay out of scoring. Confirm against current data and pilot every lever.",
  features: ["F21", "F59", "F74"],
  build(L, tl, H){
    const items = ["Fictional, single-snapshot data: patterns illustrate a method", "Associations, not causes: real interventions may behave differently", "Groups under 20 people: don't rank or compare them", "Risk scores are decision support: never pay, promotion or exit decisions", "Gender, age and marital status stay out of scoring"];
    const es = items.map((t, i) => H.mk("div", { cls: "abs", style: { ...H.px(220, 170 + i * 130, 1480, 110), background: "#fff", border: "1.5px solid #dbe1e8", borderRadius: "16px", display: "flex", alignItems: "center", gap: "26px", padding: "0 30px", fontSize: "32px" } }, L, `<span class="ck" style="width:56px;height:56px;border-radius:50%;background:#1d7a48;color:#fff;display:grid;place-items:center;font-weight:700;flex:none">✓</span><span>${t}</span>`));
    es.forEach((e, i) => { tl.from(e, { opacity: 0, x: -40, duration: .4 }, .3 + i * 2.5); tl.from(e.querySelector(".ck"), { scale: 0, duration: .3, ease: "back.out(2)" }, .6 + i * 2.5); });
  } },
{ id: "S11.2", chapter: "c11", chapterTitle: CH.c11, dur: 26,
  visual: "Executive summary: five finding cards with their numbers.",
  beats: ["0.3s five cards appear 4 s apart"],
  onscreen: ["16.1% · Sales Rep 39.8%", "Overtime 30.5% vs 10.4%", "Pay works through level & equity", "Year one 36.4% · new manager 28.3%", "67 high risk · plan → 13.5%"],
  narration: "In summary. Attrition is 16.1 percent, concentrated in junior roles. Overtime is the strongest driver, 30.5 against 10.4 percent. Pay matters mostly through level and equity. The first year and a new manager are the risky moments. And a workload-first plan could bring attrition to about 13.5 percent.",
  features: ["F24"],
  build(L, tl, H){
    const f = [["Where", "16.1% overall · Sales Reps 39.8% · Sales level 1 42.1%"], ["Strongest driver", "Overtime: 30.5% vs 10.4%, first in both models"], ["Pay", "Works through level and equity: Q1 29.3%, no stock 24.4%"], ["When", "Year one 36.4% · new manager 28.3%"], ["What to do", "67 high-risk staff · workload-first plan → about 13.5%"]];
    const es = f.map(([a, b], i) => H.mk("div", { cls: "abs", style: { ...H.px(160, 150 + i * 145, 1600, 125), background: "#fff", border: "1.5px solid #dbe1e8", borderLeft: "8px solid " + (i === 1 ? H.C.left : H.C.accent), borderRadius: "16px", display: "flex", alignItems: "center", gap: "30px", padding: "0 34px" } }, L, `<span class="t-display" style="font-size:36px;min-width:330px">${a}</span><span style="font-size:32px">${b}</span>`));
    es.forEach((e, i) => tl.from(e, { opacity: 0, y: 30, duration: .5 }, .3 + i * 4.6));
  } },
{ id: "S11.3", chapter: "c11", chapterTitle: CH.c11, dur: 12,
  visual: "End card: Attrition Atlas, live URL, repository URL, 'Reset all to start fresh'.",
  beats: ["0.3s title", "1.5s URLs", "4s Reset all chip pulses"],
  onscreen: ["tush95ar.github.io/hr-attrition-atlas", "github.com/tush95ar/hr-attrition-atlas", "Reset all to start fresh"],
  narration: "Open the live dashboard to explore it yourself. Press Reset all to start fresh. Thanks for watching.",
  features: ["F13"],
  build(L, tl, H){
    const t = H.text(L, { x: 160, y: 260, w: 1600, size: 120, weight: 700, cls: "t-display", html: "Attrition Atlas" });
    const u = H.text(L, { x: 164, y: 430, w: 1600, size: 36, color: H.C.accent, weight: 600, html: "tush95ar.github.io/hr-attrition-atlas<br><span style='color:#677486;font-weight:400'>github.com/tush95ar/hr-attrition-atlas</span>" });
    const r = H.mk("div", { cls: "abs chip", style: { ...H.px(164, 600), fontSize: "30px", fontWeight: 700, padding: "12px 26px" } }, L, "Reset all to start fresh");
    H.fadeIn(tl, [t], .3, { y: 40 }); H.fadeIn(tl, [u], 1.5); tl.from(r, { opacity: 0, duration: .4 }, 3.5); tl.to(r, { scale: 1.08, transformOrigin: "0% 50%", yoyo: true, repeat: 3, duration: .35 }, 4);
  } },
];
if (typeof module !== "undefined") module.exports = { SCENES, CH };
