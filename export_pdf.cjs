/* Export the Attrition Atlas dashboard to a navigable PDF.
 *
 * Usage:  npm i puppeteer-core@24
 *         node export_pdf.cjs [dashboard-url] [out.pdf]
 * Default URL is http://127.0.0.1:8791/index.html (serve hr_attrition_dashboard.html there),
 * default output is hr_attrition_dashboard.pdf next to this script.
 *
 * Each dashboard page is rendered once (all employees, no filters, light theme), every chart is
 * snapshotted at 2.5× resolution, and the pages are stacked into one document with a linked
 * contents page, a link strip on every section and a bookmark outline built from the headings.
 */
const path = require("path");
const puppeteer = require("puppeteer-core");

const URL_IN = process.argv[2] || "http://127.0.0.1:8791/index.html";
const OUT = process.argv[3] || path.join(__dirname, "hr_attrition_dashboard.pdf");
const LIVE = "https://tush95ar.github.io/hr-attrition-atlas/";
const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const W = 1440, H = 1018;   // A4-landscape proportions, in CSS px

// Example scenario from insight_summary.md, so page 8 shows a worked result rather than zeros.
const STATE = { f: {}, attr: "all", page: "overview", theme: "light", watchN: 25,
  wi: { x: 0.85, y: 10 }, sim: { ot: 30, pay: 10, promo: 25, travel: 25, cost: 50 } };

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }]);
  await page.evaluateOnNewDocument(s => { try { localStorage.setItem("atlas-state", s); } catch (e) {} }, JSON.stringify(STATE));
  await page.goto(URL_IN, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);

  const sections = await page.evaluate(async (LIVE) => {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    // Full-width layout without the rail and filter bar, so snapshots match the printed width.
    const st = document.createElement("style");
    st.textContent = `.rail,.fbar{display:none!important} .app{grid-template-columns:1fr!important} main{padding-inline:32px!important}`;
    document.head.appendChild(st);
    window.dispatchEvent(new Event("resize"));
    update();
    await wait(300);

    const out = document.createElement("div");
    out.id = "pdf";
    const today = new Date().toISOString().slice(0, 10);
    const nav = cur => `<nav class="pnav">${PAGES.map(p => `<a href="#sec-${p.id}" class="${p.id === cur ? "on" : ""}">${p.num ? p.num + " · " : ""}${p.t}</a>`).join("")}
      <a href="#sec-contents">Contents</a><a href="${LIVE}" class="ext">Open live dashboard ↗</a></nav>`;

    // Contents page
    out.insertAdjacentHTML("beforeend", `<section class="psec cover" id="sec-contents">
      <div class="eyebrow">People analytics · snapshot exported ${today}</div>
      <h1 style="font-size:46px">Attrition Atlas</h1>
      <p class="sowhat">Eight-page attrition dashboard on the IBM HR Analytics sample: <b>1,470 employees, 237 leavers (16.1%)</b>. Every page in this PDF shows all employees with no filters applied.</p>
      <h2 class="toc-h">Contents</h2>
      <ol class="toc">${PAGES.map(p => `<li><a href="#sec-${p.id}"><span class="n">${p.num || "·"}</span><span class="t">${p.t}</span><span class="a">${p.aud}</span></a></li>`).join("")}</ol>
      <div class="note" style="margin-top:22px;max-width:900px"><b>Using this PDF.</b> Click any contents entry, or the link strip at the top of each section, to jump around. Your PDF viewer's bookmarks panel lists every page and chart. Charts are static here, so filters, hover tooltips, cross-filtering and the simulators only work in the <a href="${LIVE}">live dashboard</a>. The action plan shows an example scenario: overtime cut 30%, bottom-quartile pay +10%, 25% of people waiting 5+ years promoted, 25% of frequent travel cut. The pay what-if uses compa-ratio &lt; 0.85, +10%.</div>
    </section>`);

    for (const p of PAGES) {
      go(p.id);
      await wait(900);
      const root = document.getElementById("page");
      // Snapshot every chart to a high-resolution image before the next page disposes it.
      root.querySelectorAll(".chart").forEach(el => {
        const inst = echarts.getInstanceByDom(el);
        if (!inst) return;
        const bg = getComputedStyle(document.documentElement).getPropertyValue("--surface").trim();
        const url = inst.getDataURL({ type: "png", pixelRatio: 2.5, backgroundColor: bg });
        el.setAttribute("data-img", url);
      });
      const clone = root.cloneNode(true);
      clone.querySelectorAll(".chart[data-img]").forEach(el => {
        el.innerHTML = `<img alt="${el.getAttribute("aria-label") || "chart"}" src="${el.getAttribute("data-img")}" style="width:100%;height:100%;object-fit:contain;display:block">`;
        el.removeAttribute("data-img");
      });
      root.querySelectorAll(".chart[data-img]").forEach(el => el.removeAttribute("data-img"));
      clone.querySelectorAll("a[data-go]").forEach(a => { a.setAttribute("href", "#sec-" + a.dataset.go); a.removeAttribute("data-go"); });
      clone.querySelectorAll("[id]").forEach(e => e.removeAttribute("id"));
      clone.querySelectorAll("input,select,button").forEach(e => e.setAttribute("tabindex", "-1"));
      const sec = document.createElement("section");
      sec.className = "psec"; sec.id = "sec-" + p.id;
      sec.innerHTML = nav(p.id);
      sec.append(...clone.childNodes);
      out.appendChild(sec);
    }

    document.querySelector(".app").remove();
    document.getElementById("ctx")?.remove();
    document.getElementById("modal")?.remove();
    const ps = document.createElement("style");
    ps.textContent = `
      @page { size: ${1440}px ${1018}px; margin: 0 }
      html, body { background: var(--bg); height: auto }
      #pdf { padding: 0 }
      .psec { break-before: page; padding: 26px 32px 30px }
      .psec:first-child { break-before: auto }
      .cover { min-height: 1018px; display: flex; flex-direction: column; gap: 10px; justify-content: center; padding-inline: 90px }
      .toc-h { font-family: var(--f-display); font-size: 18px; margin: 18px 0 4px }
      .toc { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 6px 28px; max-width: 1100px }
      .toc a { display: grid; grid-template-columns: 34px minmax(0,1fr); gap: 0 8px; padding: 9px 12px; border: 1px solid var(--line); border-radius: 9px; background: var(--surface); color: var(--fg); text-decoration: none }
      .toc .n { grid-row: span 2; font-family: var(--f-display); font-weight: 700; font-size: 22px; color: var(--accent) }
      .toc .t { font-weight: 700; font-size: 15px } .toc .a { font-size: 12px; color: var(--muted) }
      .pnav { display: flex; flex-wrap: wrap; gap: 4px; padding-bottom: 10px; border-bottom: 1px solid var(--line) }
      .pnav a { font-size: 11.5px; color: var(--fg2); text-decoration: none; padding: 3px 9px; border-radius: 999px; border: 1px solid var(--line); background: var(--surface) }
      .pnav a.on { background: var(--accent); border-color: var(--accent); color: #fff; font-weight: 600 }
      .pnav a.ext { margin-left: auto; color: var(--accent); border-color: var(--accent) }
      .card, .kpi, .callout .k, .tile, .note, tr, .section-label { break-inside: avoid }
      .section-label { break-after: avoid }
      .tw { max-height: none !important; overflow: visible !important }
      .ph { padding-block: 14px 0 }
      a { color: var(--accent) }
      .more .btn { display: none }
    `;
    document.head.appendChild(ps);
    document.body.appendChild(out);
    document.title = "Attrition Atlas";
    await wait(300);
    return PAGES.length;
  }, LIVE);

  await page.pdf({ path: OUT, width: `${W}px`, height: `${H}px`, printBackground: true, outline: true, tagged: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await browser.close();
  console.log(`Wrote ${OUT} (${sections} dashboard pages + contents)`);
})().catch(e => { console.error(e); process.exit(1); });
