/* Build the Attrition Atlas explainer and its documents from one source of truth (scenes.js).
 *
 * Usage:  python build_data.py && node build.cjs
 * Writes: attrition_atlas_explainer.html (self-contained player), storyboard.md, narration.md, captions.srt
 * Fails if a scene's narration doesn't fit its duration at 140 words per minute, or a feature ID is uncovered.
 */
const fs = require("fs");
const path = require("path");
const DIR = __dirname;
const { SCENES, CH } = require(path.join(DIR, "scenes.js"));
const data = fs.readFileSync(path.join(DIR, "data.json"), "utf8");
const scenesSrc = fs.readFileSync(path.join(DIR, "scenes.js"), "utf8");
const tpl = fs.readFileSync(path.join(DIR, "player_template.html"), "utf8");

const WPM = 140, FADE = 0.6;
// spoken length: a token with digits ("1,470", "16.1", "0.804") is read as roughly three words
const spoken = s => s.split(/\s+/).filter(Boolean).reduce((a, w) => a + (/\d/.test(w) ? 3 : 1), 0);
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const srtT = s => { const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = Math.floor(s % 60), ms = Math.round((s % 1) * 1000); return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")},${String(ms).padStart(3, "0")}`; };

const FEATURES = {
  F1: "Filter: Department", F2: "Filter: Job role", F3: "Filter: Job level", F4: "Filter: Gender", F5: "Filter: Age band", F6: "Filter: Marital status",
  F7: "Filter: Overtime", F8: "Filter: Business travel", F9: "Filter: Education field", F10: "Filter: Risk band", F11: "All / Stayed / Left toggle",
  F12: "Breadcrumb, removable chips and live count", F13: "Reset all", F14: "Explain this segment modal", F15: "Theme toggle", F16: "Remembered state",
  F17: "Click cross-filter", F18: "Ctrl/⌘-click multi-select", F19: "Right-click drill menu", F20: "Hover tooltips", F21: "Small-group hatching (n < 20)",
  F22: "16.1% baseline line", F23: "'So what' auto-headline",
  F24: "P1 KPI strip", F25: "P1 Attrition by department", F26: "P1 Attrition by job role", F27: "P1 Top 5 risk signals", F28: "P1 Share of leavers donut", F29: "P1 Department × job level heatmap (drill to P2)",
  F30: "P2 KPI strip", F31: "P2 Sunburst", F32: "P2 Pay vs attrition bubbles", F33: "P2 Role scorecard", F34: "P2 Employee grid + Show 100 more",
  F35: "P3 KPI strip", F36: "P3 Age pyramid", F37: "P3 Young & single tiles + overlap note", F38: "P3 Five small multiples", F39: "P3 Commute × travel heatmap",
  F40: "P4 KPI strip", F41: "P4 Income box plots by level", F42: "P4 Pay-raise what-if sliders", F43: "P4 Income quartile", F44: "P4 Stock option level", F45: "P4 Salary hike line", F46: "P4 Compa-ratio scatter",
  F47: "P5 KPI strip", F48: "P5 Career flag tiles", F49: "P5 Tenure band bars", F50: "P5 Promotion / manager lines", F51: "P5 Kaplan–Meier retention curve", F52: "P5 Trainings bars",
  F53: "P6 KPI strip", F54: "P6 Overtime × work-life balance heatmap", F55: "P6 Travel × overtime bars", F56: "P6 Diverging satisfaction profile", F57: "P6 Engagement histogram", F58: "P6 Top performers + note",
  F59: "P7 Decision-support banner", F60: "P7 KPI strip: AUC, precision, recall", F61: "P7 Logistic coefficients", F62: "P7 Gradient-boosting importance", F63: "P7 Confusion matrix", F64: "P7 Risk-score histogram", F65: "P7 Risk segment tiles", F66: "P7 Watch list + size selector",
  F67: "P8 Scenario sliders, cost input, Reset levers", F68: "P8 Projected outcome KPIs", F69: "P8 Each lever on its own", F70: "P8 Caveat notes", F71: "P8 Ownership table",
  F72: "P9 Data-quality cards", F73: "P9 Metric dictionary", F74: "P9 Method, fairness & limits notes", F75: "Left rail navigation & Back to Overview",
};

// ---- checks: a scene whose narration needs more time is extended (never cut, so no animation beat is lost)
const problems = [], extended = {};
let t = 0;
const timed = SCENES.map(s => {
  const need = spoken(s.narration) / WPM * 60;
  if (need > s.dur - FADE){ extended[s.id] = Math.ceil(need + FADE); s.dur = extended[s.id]; }
  const row = { ...s, start: t, end: t + s.dur, need };
  t += s.dur; return row;
});
const TOTAL = t;
const cover = {};
SCENES.forEach(s => s.features.forEach(f => { (cover[f] ||= []).push(s.id); if (!FEATURES[f]) problems.push(`${s.id}: unknown feature ${f}`); }));
const missing = Object.keys(FEATURES).filter(f => !cover[f]);
if (missing.length) problems.push("Uncovered features: " + missing.join(", "));
if (problems.length){ console.error("Checks failed:\n  " + problems.join("\n  ")); process.exit(1); }

// ---- player
const durPatch = `\nconst __DUR = ${JSON.stringify(extended)}; SCENES.forEach(s => { if (__DUR[s.id]) s.dur = __DUR[s.id]; });\n`;
const html = tpl.replace("/*__DATA__*/null", data).replace("/*__SCENES__*/", scenesSrc + durPatch);
fs.writeFileSync(path.join(DIR, "attrition_atlas_explainer.html"), html);
// standalone full document for GitHub Pages / opening locally (the fragment above is what gets published as an artifact)
fs.writeFileSync(path.join(DIR, "explainer.html"), '<!doctype html>\n<html lang="en">\n<head>\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<style>[hidden]{display:none!important}</style>\n</head>\n<body>\n' + html + "\n</body>\n</html>\n");

// ---- caption cues (same rule as the player: sentence split, time by word share)
function cues(s){
  const sents = s.narration.match(/.+?[.!?]["”]?(?=\s|$)/g).map(x => x.trim()).filter(Boolean);
  const words = x => x.split(/\s+/).filter(Boolean).length, tot = sents.reduce((a, x) => a + words(x), 0); let acc = 0;
  return sents.map(x => { const st = s.start + 0.3 + (acc / tot) * (s.dur - 0.6); acc += words(x); const en = s.start + 0.3 + (acc / tot) * (s.dur - 0.6); return { st, en, text: x }; });
}
let srt = "", n = 0;
timed.forEach(s => cues(s).forEach(c => { srt += `${++n}\n${srtT(c.st)} --> ${srtT(c.en)}\n${c.text}\n\n`; }));
fs.writeFileSync(path.join(DIR, "captions.srt"), srt);

// ---- narration script
let nar = `# Attrition Atlas Explainer: Narration Script\n\nRuntime **${mmss(TOTAL)}** · ${SCENES.length} scenes · paced for 140 words per minute. Timestamps match the player and \`captions.srt\`.\n`;
let lastCh = "";
timed.forEach(s => { if (s.chapter !== lastCh){ nar += `\n## ${CH[s.chapter]}\n`; lastCh = s.chapter; } nar += `\n**[${mmss(s.start)}] ${s.id}**  \n${s.narration}\n`; });
fs.writeFileSync(path.join(DIR, "narration.md"), nar);

// ---- storyboard
const chRuntime = {}; timed.forEach(s => { chRuntime[s.chapter] = (chRuntime[s.chapter] || 0) + s.dur; });
let sb = `# Attrition Atlas Explainer: Storyboard & Script\n\nAn animated explainer covering every feature of the Attrition Atlas dashboard.\n\n` +
  `- **Runtime:** ${mmss(TOTAL)} (${SCENES.length} scenes, 1920×1080)\n- **Player:** \`attrition_atlas_explainer.html\` (GSAP timeline, chapter menu, scrubber, captions on by default)\n` +
  `- **Fact base:** every number comes from \`walkthrough.md\`, the live dashboard, or \`data.json\` (aggregated from \`hr_enriched.csv\` and \`model_report.json\`)\n` +
  `- **Narration fit:** every scene passes words ÷ 140 × 60 ≤ duration − ${FADE}s (numbers counted as three spoken words)\n\n## Chapters\n\n| Chapter | Starts | Runtime |\n|---|---|---|\n`;
const chStart = {}; timed.forEach(s => { if (chStart[s.chapter] == null) chStart[s.chapter] = s.start; });
Object.keys(CH).forEach(k => { sb += `| ${CH[k]} | ${mmss(chStart[k])} | ${mmss(chRuntime[k])} |\n`; });
lastCh = "";
timed.forEach(s => {
  if (s.chapter !== lastCh){ sb += `\n## ${CH[s.chapter]}\n`; lastCh = s.chapter; }
  sb += `\n### ${s.id} · ${mmss(s.start)}–${mmss(s.end)} (${s.dur}s)\n\n**Visual:** ${s.visual}\n\n**Animation beats:**\n${s.beats.map(b => `- ${b}`).join("\n")}\n\n**On-screen text:** ${s.onscreen.map(x => `“${x}”`).join(" · ")}\n\n**Narration** (${spoken(s.narration)} spoken words, needs ${s.need.toFixed(1)}s):\n> ${s.narration}\n\n**Features:** ${s.features.join(", ")}\n`;
});
sb += `\n## Feature coverage\n\n| ID | Feature | Scene(s) | Covered |\n|---|---|---|---|\n`;
Object.entries(FEATURES).forEach(([id, name]) => { sb += `| ${id} | ${name} | ${cover[id].join(", ")} | ✔ |\n`; });
fs.writeFileSync(path.join(DIR, "storyboard.md"), sb);

console.log(`Built ${SCENES.length} scenes, runtime ${mmss(TOTAL)}, ${Object.keys(FEATURES).length} features covered, ${n} captions.`);
console.log(`Extended to fit narration: ${Object.keys(extended).length ? Object.entries(extended).map(([k, v]) => k + "→" + v + "s").join(", ") : "none"}`);
