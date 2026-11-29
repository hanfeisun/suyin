/* 溯音 — app */
(() => {
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const app = $("#app");
const LANG = {
  pst: { name: "原始汉藏语", short: "汉藏", era: "约 6000–4000 年前 · 构拟" },
  tib: { name: "藏语", short: "藏语", era: "藏文创制于 7 世纪" },
  bur: { name: "缅语", short: "缅语", era: "缅文始见于 12 世纪" },
  oc: { name: "上古汉语", short: "上古", era: "周秦两汉 · 《诗经》时代" },
  mc: { name: "中古汉语", short: "中古", era: "隋唐 · 《切韵》（601 年）" },
  cmn: { name: "普通话", short: "普通话", era: "北京音系" },
  db: { name: "东北话", short: "东北话", era: "东北官话" },
  yue: { name: "粤语", short: "粤语", era: "广州 / 香港" },
  nan: { name: "闽南语", short: "闽南语", era: "厦漳泉 · 台湾" },
  wuu: { name: "沪语", short: "沪语", era: "吴语 · 上海市区" },
  xa: { name: "西安话", short: "西安话", era: "中原官话 · 关中" },
  cd: { name: "成都话", short: "成都话", era: "西南官话 · 四川" },
  nj: { name: "南京话", short: "南京话", era: "江淮官话" },
  ty: { name: "太原话", short: "太原话", era: "晋语" },
  cs: { name: "长沙话", short: "长沙话", era: "湘语" },
  nc: { name: "南昌话", short: "南昌话", era: "赣语" },
  hak: { name: "客家话", short: "客家话", era: "梅县 / 四县腔" },
  tc: { name: "潮州话", short: "潮州话", era: "闽语 · 潮汕" },
  fz: { name: "福州话", short: "福州话", era: "闽语 · 闽东" },
};
const MODERN = ["cmn", "db", "xa", "cd", "nj", "ty", "wuu", "cs", "nc", "hak", "yue", "nan", "tc", "fz"];
const FAMILY = { cmn: "官话", db: "官话", xa: "官话", cd: "官话", nj: "官话", ty: "晋语", wuu: "吴语", cs: "湘语", nc: "赣语", hak: "客家话", yue: "粤语", nan: "闽语", tc: "闽语", fz: "闽语" };
let showAll = false;
try { showAll = localStorage.getItem("hy-all") === "1"; } catch (e) {}
let SKIP_SCROLL = false;
let DB = null, POEMS = null;

/* ---------- audio ---------- */
const audio = new Audio();
let seq = null, curEl = null;
const player = $("#player"), plLabel = $("#pl-label");
function clearPlaying() { if (curEl) curEl.classList.remove("playing"); curEl = null; }
function stopAll() { seq = null; audio.pause(); clearPlaying(); player.hidden = true; }
function playOne(src, el) {
  return new Promise(res => {
    clearPlaying();
    if (!src) return res();
    audio.src = src; curEl = el || null;
    if (el) el.classList.add("playing");
    const done = () => { audio.onended = audio.onerror = null; if (curEl === el) clearPlaying(); res(); };
    audio.onended = done;
    audio.onerror = () => { if (el) { el.classList.add("noaudio"); setTimeout(() => el.classList.remove("noaudio"), 1800); } done(); };
    audio.play().catch(done);
  });
}
async function playSeq(items, label) {
  // items: [{src, el}]
  const my = seq = {};
  player.hidden = false; plLabel.textContent = label || "";
  for (const it of items) {
    if (seq !== my) return;
    if (it.el && it.scroll) it.el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    await playOne(it.src, it.el);
    if (seq !== my) return;
    await new Promise(r => setTimeout(r, it.gap ?? 260));
  }
  if (seq === my) { seq = null; player.hidden = true; }
}
$("#pl-stop").onclick = stopAll;
document.addEventListener("click", e => {
  const b = e.target.closest(".rd[data-a]");
  if (b) { seq = null; player.hidden = true; playOne(b.dataset.a, b); }
});

/* ---------- small renderers ---------- */
function rd(lang, f, a, sub, extra) {
  if (!f) return "";
  const cls = `rd l-${lang}${a ? "" : " mute"}`;
  return `<button class="${cls}" ${a ? `data-a="audio/${esc(a)}"` : ""} title="${esc(LANG[lang].name)}${a ? " · 点击发音" : ""}">${esc(f)}${extra ? `<span class="sub">${esc(extra)}</span>` : ""}${sub ? `<small>${esc(sub)}</small>` : ""}</button>`;
}
const C = ch => DB.chars[ch];
function cellOC(c, both) {
  let h = "";
  if (c.ocz) h += rd("oc", "*" + c.ocz.f, c.ocz.a, both ? "郑张" : "");
  if (both && c.ocb) h += rd("oc", c.ocb.f, c.ocb.a, "白-沙");
  if (!c.ocz && !both && c.ocb) h += rd("oc", c.ocb.f, c.ocb.a, "白-沙");
  return h;
}
function cellMC(c, full) { return c.mc ? rd("mc", c.mc.f, c.mc.a, "", full ? "" : "") : ""; }
function cellNan(c) { return (c.nan || []).map(x => rd("nan", x.f, x.a, x.k)).join(""); }
function cellWuu(c) { return (c.wuu || []).map(x => rd("wuu", x.ipa, x.a, x.k)).join(""); }
function cellDb(c) {
  if (!c.db) return "";
  let h = rd("db", c.db.f, c.db.a);
  if (c.db.alt) h += rd("db", c.db.alt.f, c.db.alt.a, "口语");
  return h;
}
function cellMod(c, k, full) {
  switch (k) {
    case "cmn": return c.cmn ? rd("cmn", c.cmn.f, c.cmn.a) : "";
    case "db": return cellDb(c);
    case "yue": return c.yue ? rd("yue", c.yue.f, c.yue.a) : "";
    case "nan": return cellNan(c);
    case "wuu": return full ? (c.wuu || []).map(x => rd("wuu", x.ipa, x.a, x.k, x.f ? " " + x.f : "")).join("") : cellWuu(c);
    case "hak": return ((c.dx || {}).hak || []).map(x => rd("hak", x.f, x.a, "", full && x.ipa ? " " + x.ipa : "")).join("");
    default: return ((c.dx || {})[k] || []).map(x => rd(k, x.f, x.a)).join("");
  }
}
function cellCog(c, k) {
  const x = c.pst && c.pst[k]; if (!x) return "";
  return `<span class="scr">${esc(x.s)}</span> ` + rd(k, x.w, x.a, "古") + (x.m ? rd(k, x.m.f, x.m.a, "今") : "");
}
function charLink(ch) { const c = C(ch); const s = c ? c.s : ch; return `<a href="#/chars/${encodeURIComponent(ch)}" title="看「${esc(s)}」的完整演化">${esc(s)}</a>${s !== ch ? `<small>${esc(ch)}</small>` : ""}`; }

function cmpTable(chars, opts = {}) {
  let cols = opts.cols || ["oc", "mc", "cmn", "db", "yue", "nan", "wuu"];
  if (showAll || opts.all) cols = [...cols.filter(k => !MODERN.includes(k)), ...MODERN];
  const hl = new Set(opts.hl || []);
  const head = { pst: "汉藏", tib: "藏语", bur: "缅语", oc: "上古", mc: "中古" };
  MODERN.forEach(k => head[k] = LANG[k].short);
  const cell = (c, k) => {
    switch (k) {
      case "pst": return c.pst ? rd("pst", c.pst.f, c.pst.a) : "";
      case "tib": case "bur": return cellCog(c, k);
      case "oc": return cellOC(c, opts.bothOC);
      case "mc": return c.mc ? rd("mc", c.mc.f, c.mc.a, opts.mcMeta ? c.mc.ini + "母" + c.mc.tone + "声" : "") : "";
      default: return cellMod(c, k);
    }
  };
  const rows = chars.filter(ch => C(ch)).map(ch => {
    const c = C(ch);
    return `<tr><td class="ch">${charLink(ch)}</td>${cols.map(k => `<td class="${hl.has(k) ? "hl" : ""}">${cell(c, k) || '<span style="color:var(--ink3)">—</span>'}</td>`).join("")}</tr>`;
  }).join("");
  const tool = opts.all ? "" : `<div class="tbl-tools"><button class="btn ghost sm" data-toggleall>${showAll ? "－ 只看这条规律的重点方言" : "＋ 展开全部 14 种方言"}</button></div>`;
  return `${tool}<div class="tblwrap"><table class="cmp ${cols.includes("tib") ? "cogtbl" : ""}"><thead><tr><th>字</th>${cols.map(k => `<th class="l-${k}">${head[k]}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
  <p class="tbl-cap">点任何一个读音就能听。上古音用郑张尚芳拟音；中古音用郑张尚芳的《切韵》拟音，右上角的 ˣ 表上声、ᴴ 表去声；闽南语标台罗、客家话标白话字、粤语标粤拼，其余方言标国际音标（右上角数字是五度调值）；文＝读书音，白＝口语音。</p>`;
}

/* ---------- flow (one character through time) ---------- */
function flow(ch, o = {}) {
  const c = C(ch); if (!c) return `<p>暂未收录「${esc(ch)}」。</p>`;
  const st = (lang, body, cls = "") => `<div class="stage l-${lang} ${cls}"><h4>${LANG[lang].name}</h4><div class="era">${LANG[lang].era}</div>${body}</div>`;
  const mst = (lang, body) => `<div class="stage l-${lang}"><h4>${LANG[lang].short}<i>${FAMILY[lang]}</i></h4><div>${body || '<span style="color:var(--ink3)">—</span>'}</div></div>`;
  const pst = c.pst ? rd("pst", c.pst.f, c.pst.a) + (c.pst.n ? `<div class="meta">${c.pst.n}</div>` : "") : `<div class="meta">暂无可靠的同源构拟</div>`;
  let oc = "";
  if (c.ocz) oc += rd("oc", "*" + c.ocz.f, c.ocz.a, "郑张尚芳");
  if (c.ocb) oc += rd("oc", c.ocb.f, c.ocb.a, "白一平-沙加尔");
  if (c.ocz && c.ocz.grp) oc += `<div class="meta">韵部：${esc(c.ocz.grp)}部</div>`;
  let mc = "";
  if (c.mc) {
    mc = rd("mc", c.mc.f, c.mc.a, "郑张拟音") +
      `<div class="meta">${esc(c.mc.ini)}母 · ${esc(c.mc.fin)}韵 · ${esc(c.mc.kh)}口${esc(c.mc.div)}等 · ${esc(c.mc.tone)}声<br>反切：${esc(c.mc.fq)}切　白一平转写：<span class="ipa">${esc(c.mc.bx)}</span></div>`;
  }
  const cog = c.pst && (c.pst.tib || c.pst.bur) ? `<div class="flow-cog">同源词：${c.pst.tib ? `<span class="cog">藏语 ${cellCog(c, "tib")}</span>` : ""}${c.pst.bur ? `<span class="cog">缅语 ${cellCog(c, "bur")}</span>` : ""}<span style="color:var(--ink3)">（古＝按文字拼写读，今＝现代口语）</span></div>` : "";
  const notes = (c.notes || []).length && !o.brief ? `<ul class="notes">${c.notes.map(n => `<li><a class="tag" href="#/rules/${n.r}">${esc(RULE_NAME[n.r] || n.r)}</a>${n.t}</li>`).join("")}</ul>` : "";
  const story = c.story && !o.brief ? `<div class="story">${c.story}</div>` : "";
  const seqBtn = `<button class="btn ghost" data-flowplay="${esc(ch)}">▶ 从古到今连着听</button>`;
  return `<div class="flow" data-ch="${esc(ch)}">
    <div class="flow-head"><div class="flow-ch han">${esc(c.s)}${c.s !== ch ? `<small title="繁体">${esc(ch)}</small>` : ""}</div>
      <div class="flow-gloss"><b>本义 / 常用义</b>${esc(c.g || "")}</div><div style="flex:1"></div>${seqBtn}
      ${o.link ? `<a class="btn ghost" href="#/chars/${encodeURIComponent(ch)}">看完整讲解 →</a>` : ""}</div>
    <div class="flow-grid">
      ${st("pst", pst, c.pst ? "" : "empty")}<div class="arrow">→</div>
      ${st("oc", oc)}<div class="arrow">→</div>
      ${st("mc", mc)}
    </div>${cog}
    <div class="moderns-h">今天各地怎么念 <span>${MODERN.length} 种口音</span></div>
    <div class="moderns">${MODERN.map(k => mst(k, cellMod(c, k, true))).join("")}</div>
    ${story}${notes}</div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-flowplay]");
  if (!b) return;
  const box = b.closest(".flow");
  const order = [".stage.l-pst", ".stage.l-oc", ".stage.l-mc", ...MODERN.map(k => ".stage.l-" + k)];
  const items = [];
  order.forEach(sel => { const el = $(sel + " .rd[data-a]", box); if (el) items.push({ src: el.dataset.a, el, gap: 380 }); });
  playSeq(items, `「${C(b.dataset.flowplay).s}」从古到今`);
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-toggleall]");
  if (!b) return;
  const i = $$("[data-toggleall]").indexOf(b), top = b.getBoundingClientRect().top;
  showAll = !showAll;
  try { localStorage.setItem("hy-all", showAll ? "1" : "0"); } catch (err) {}
  SKIP_SCROLL = true; route(); SKIP_SCROLL = false;
  const nb = $$("[data-toggleall]")[i];
  if (nb) window.scrollBy({ top: nb.getBoundingClientRect().top - top, behavior: "instant" });
});
const RULE_NAME = {};

/* ---------- pages ---------- */
/* ---------- pictures (js/pics.js, generated by tools/pics.py) ---------- */
function pic(...keys) {
  const P = window.PICS || {};
  const k = keys.find(x => P[x]); if (!k) return "";
  const p = P[k], r = p.w / p.h;
  const cls = r < 0.9 ? "tall" : r > 1.9 ? "wide" : "";
  const credit = [p.by, p.lic].filter(Boolean).join(" · ");
  return `<figure class="pic ${cls}" style="max-width:${p.w}px"><img src="${p.src}" width="${p.w}" height="${p.h}" loading="lazy" alt="${esc(p.cap)}"><figcaption>${esc(p.cap)}${p.page ? ` <a href="${esc(p.page)}" target="_blank" rel="noopener" title="在维基共享资源查看原图和授权">图：${esc(credit || "维基共享资源")}</a>` : ""}</figcaption></figure>`;
}
document.addEventListener("click", e => {
  const lb = e.target.closest(".lightbox"); if (lb) { lb.remove(); return; }
  const im = e.target.closest(".pic img"); if (!im) return;
  const d = document.createElement("div"); d.className = "lightbox";
  d.innerHTML = `<img src="${im.getAttribute("src")}" alt="">`;
  document.body.appendChild(d);
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { const lb = document.querySelector(".lightbox"); if (lb) lb.remove(); } });

function pageHome() {
  const feat = window.FEATURED;
  const first = feat[0];
  app.innerHTML = `
  <section class="hero">
    <h1>一个字，念了<em>三千年</em></h1>
    <p class="lead">“日”字，周朝人大概念 <span class="ipa">*njiɡ</span>，唐朝人念 <span class="ipa">ȵiɪt</span>，今天广州人念 jat⁶、闽南人念 ji̍t、上海人念 <span class="ipa">ȵiɪʔ</span>、北京人念 rì、东北老乡有时念 yì。它们是同一个词，沿着不同的河道流到了今天。这里把每一步都标出来，并且让你<b>听得见</b>。</p>
    <div class="picker" id="picker">${feat.map((ch, i) => `<button class="${i ? "" : "on"}" data-ch="${esc(ch)}">${esc(C(ch) ? C(ch).s : ch)}</button>`).join("")}</div>
    <div id="heroflow">${flow(first, { brief: true, link: true })}</div>
  </section>
  <div class="sec-title"><h2>从哪里看起</h2><span>四条路线</span></div>
  <div class="cards">
    <a class="card" href="#/tree"><div class="big">源</div><h3>源流：一棵语言树</h3><p>从原始汉藏语到上古、中古，再到官话、吴、粤、闽——谁先分家，谁留下了什么。</p></a>
    <a class="card" href="#/rules"><div class="big">变</div><h3>音变：${window.RULES.length} 条规律</h3><p>古无轻唇音、入声去哪了、浊音清化、尖团合流……每条规律配一张可以点着听的对照表。</p></a>
    <a class="card" href="#/chars"><div class="big">字</div><h3>字谱：${Object.keys(DB.chars).filter(k => !DB.chars[k].poemOnly).length} 个字的履历</h3><p>数词、身体、天地、鸟兽——每个字从上古一路念到十四种方言口音。</p></a>
    <a class="card" href="#/poems"><div class="big">诗</div><h3>诗经：各种口音读同一首诗</h3><p>《关雎》《蒹葭》《桃夭》《子衿》《采薇》，用上古音、中古音和今天南北各地的口音各读一遍。</p></a>
  </div>
  <div class="sec-title"><h2>先听三个例子</h2><span>规律是这样被发现的</span></div>
  <div class="cards">
    ${window.TEASERS.map(t => `<a class="card" href="#/rules/${t.r}"><h3>${t.h}</h3><p>${t.p}</p></a>`).join("")}
  </div>
  <p class="sibling">姊妹站：<a href="https://hanfeisun.github.io/suyin-en/">溯音 · 英语语音六千年</a> —— 同样的做法讲英语：从原始印欧语、古英语、中古英语到今天二十三种口音，旁及德语、法语、西班牙语等亲属语言。</p>`;
  $("#picker").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#picker button").forEach(x => x.classList.toggle("on", x === b));
    stopAll();
    $("#heroflow").innerHTML = flow(b.dataset.ch, { brief: true, link: true });
  };
}

function pageTree(sel) {
  const T = window.TREE;
  const W = T.W || 1150, H = T.H || 630;
  const node = n => `<g class="tree-node l-${n.lang || ""} ${n.minor ? "minor" : ""}" data-id="${n.id}" transform="translate(${n.x},${n.y})"><rect x="${-n.w / 2}" y="-17" width="${n.w}" height="34" rx="9"></rect><text>${n.label}</text></g>`;
  const byId = Object.fromEntries(T.nodes.map(n => [n.id, n]));
  const link = ([a, b]) => { const A = byId[a], B = byId[b]; const my = (A.y + B.y) / 2; return `<path class="tree-link" d="M${A.x},${A.y + 17} C${A.x},${my} ${B.x},${my} ${B.x},${B.y - 17}"/>`; };
  const axis = T.axis.map(a => `<g class="tree-axis"><line x1="120" x2="${W - 10}" y1="${a.y}" y2="${a.y}"/><text x="8" y="${a.y + 4}">${a.t}</text></g>`).join("");
  app.innerHTML = `
  <div class="page-head"><h1>源流：一棵语言树</h1><p>汉语不是一条直线传下来的。闽语在汉代前后就走上了自己的路，所以保留了比《切韵》还老的东西；粤语、吴语、官话则大体是中古汉语的后代，各自丢掉、各自保留。点任何一个节点看它的特征，并听一听。</p></div>
  <div class="treewrap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="汉语谱系树">${axis}${T.links.map(link).join("")}${T.nodes.map(node).join("")}</svg></div>
  <div id="stagepanel"></div>
  <div class="sec-title"><h2>年表</h2><span>语音史的几个路标</span></div>
  <div class="prose">${window.TIMELINE}</div>`;
  const show = id => {
    const s = window.STAGES[id]; if (!s) return;
    $$(".tree-node").forEach(g => g.classList.toggle("on", g.dataset.id === id));
    const smp = (s.samples || []).filter(ch => C(ch)).map(ch => {
      const c = C(ch); let h = "";
      if (s.lang === "pst") h = c.pst ? rd("pst", c.pst.f, c.pst.a) : "";
      else if (s.lang === "tib" || s.lang === "bur") h = cellCog(c, s.lang);
      else if (s.lang === "oc") h = cellOC(c, false);
      else if (s.lang === "mc") h = cellMC(c);
      else h = cellMod(c, s.lang);
      return h ? `<span class="s"><span class="han">${esc(c.s)}</span>${h}</span>` : "";
    }).join("");
    $("#stagepanel").innerHTML = `<div class="stage-panel l-${s.lang}"><h2>${s.title}</h2><div class="era">${s.era}</div>${pic("stage/" + id)}<div class="prose">${s.html}</div>${smp ? `<div class="samples">${smp}</div>` : ""}${s.more ? `<p style="margin:12px 0 0">${s.more}</p>` : ""}</div>`;
  };
  $(".treewrap").onclick = e => { const g = e.target.closest(".tree-node:not(.minor)"); if (g) { history.replaceState(null, "", "#/tree/" + g.dataset.id); show(g.dataset.id); } };
  show(sel && window.STAGES[sel] ? sel : "oc");
}

function pageRules(sel) {
  const R = window.RULES;
  const groups = [...new Set(R.map(r => r.group))];
  app.innerHTML = `
  <div class="page-head"><h1>音变：语音是怎么变的</h1><p>语音演变不是一个字一个字乱变，而是一类音整批地变——这就是“规律”。清代学者靠读古书发现了头几条，二十世纪的语言学家又用方言和亲属语言把它们一条条证实。下面每条规律都配了例字，横着看是一个字的一生，竖着看是一种语言的脾气。</p></div>
  <div class="rules-layout">
    <aside class="rules-toc" id="toc">${groups.map(g => `<h5>${g}</h5>` + R.filter(r => r.group === g).map(r => `<a href="#/rules/${r.id}" data-id="${r.id}">${r.title}</a>`).join("")).join("")}</aside>
    <div>${R.map(r => `<article class="rule" id="rule-${r.id}">
      <div class="when">${r.group} · ${r.when}</div><h2>${r.title}</h2><p class="one">${r.one}</p>
      ${pic("rule/" + r.id)}<div class="prose">${r.html}</div>
      ${(r.tables || []).map(t => `${t.cap ? `<h3 style="font-size:16px;margin:18px 0 0">${t.cap}</h3>` : ""}${cmpTable(t.chars, t)}`).join("")}
      ${r.after ? `<div class="prose">${r.after}</div>` : ""}
    </article>`).join("")}</div>
  </div>`;
  const mark = id => $$("#toc a").forEach(a => a.classList.toggle("on", a.dataset.id === id));
  if (sel) {
    const t0 = Date.now(), skip = SKIP_SCROLL;
    const jump = () => { const el = $("#rule-" + sel); if (el && !skip && Date.now() - t0 < 1500 && location.hash.endsWith("/" + sel)) el.scrollIntoView({ behavior: "instant", block: "start" }); };
    jump(); mark(sel);
    requestAnimationFrame(() => requestAnimationFrame(jump));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(jump);
  }
  else if (!SKIP_SCROLL) window.scrollTo({ top: 0, behavior: "instant" });
  const io = new IntersectionObserver(es => { es.forEach(en => { if (en.isIntersecting) mark(en.target.id.slice(5)); }); }, { rootMargin: "-80px 0px -70% 0px" });
  $$(".rule").forEach(el => io.observe(el));
  pageCleanup = () => io.disconnect();
}

function pageChars(sel) {
  const themes = DB.themes;
  let cur = "all";
  const all = themes.flatMap(t => t.chars).filter((c, i, a) => a.indexOf(c) === i);
  if (sel && !C(sel)) sel = null;
  const chosen = sel || "日";
  app.innerHTML = `
  <div class="page-head"><h1>字谱：每个字的履历</h1><p>挑一个字，看它从上古到今天的每一站。能追到汉藏语源头的字，还会列出藏文、缅文里的同源词。</p></div>
  <div class="filters" id="filters"><button class="on" data-t="all">全部</button>${themes.map(t => `<button data-t="${t.id}">${t.name}</button>`).join("")}<input class="search" id="q" placeholder="输入汉字查找…" maxlength="4"></div>
  <div class="chargrid" id="grid">${all.map(ch => { const c = C(ch); return `<a href="#/chars/${encodeURIComponent(ch)}" data-ch="${esc(ch)}" class="${ch === chosen ? "on" : ""}"><b>${esc(c.s)}</b><i>${esc(c.mc ? c.mc.bx : "")}</i></a>`; }).join("")}</div>
  <div id="detail">${flow(chosen)}</div>`;
  const apply = () => {
    const set = cur === "all" ? null : new Set(themes.find(t => t.id === cur).chars);
    const q = $("#q").value.trim();
    $$("#grid a").forEach(a => { const ch = a.dataset.ch; const c = C(ch); const ok = (!set || set.has(ch)) && (!q || [...q].some(x => x === ch || x === c.s)); a.classList.toggle("dim", !ok); });
  };
  $("#filters").onclick = e => { const b = e.target.closest("button"); if (!b) return; cur = b.dataset.t; $$("#filters button").forEach(x => x.classList.toggle("on", x === b)); apply(); };
  $("#q").oninput = apply;
  $("#grid").onclick = e => {
    const a = e.target.closest("a"); if (!a) return; e.preventDefault(); stopAll();
    history.replaceState(null, "", a.getAttribute("href"));
    $$("#grid a").forEach(x => x.classList.toggle("on", x === a));
    $("#detail").innerHTML = flow(a.dataset.ch);
    $("#detail").scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  if (sel) $("#detail").scrollIntoView({ block: "start", behavior: "instant" }); else window.scrollTo({ top: 0, behavior: "instant" });
}

const PLANGS_ALL = ["oc", "mc", "cmn", "db", "xa", "cd", "wuu", "hak", "yue", "nan"];
function pagePoems(pid, lang) {
  const p = POEMS.find(x => x.id === pid) || POEMS[0];
  const PLANGS = PLANGS_ALL.filter(k => p.lines[0].r[k]);
  if (!PLANGS.includes(lang)) lang = "oc";
  let selLine = 0;
  const lineHtml = (ln, i) => {
    const r = ln.r[lang] || {};
    const f = r.f || [];
    const chars = [...ln.t];
    const simp = [...ln.s];
    return `<div class="pline l-${lang}" data-i="${i}">${chars.map((ch, k) => `<span class="pc ${ln.rh && ln.rh.includes(k) ? "rh" : ""}"><i>${esc(f[k] || "")}</i><b>${esc(simp[k])}</b></span>`).join("")}<button class="play" title="读这一句">▶</button></div>`;
  };
  let idx = 0;
  const stanzas = p.stanza.map(n => { const h = `<div class="stanza">${p.lines.slice(idx, idx + n).map((ln, k) => lineHtml(ln, idx + k)).join("")}</div>`; idx += n; return h; }).join("");
  app.innerHTML = `
  <div class="page-head"><h1>诗经：${PLANGS.length} 种口音读同一首诗</h1><p>《诗经》是押韵的歌。用普通话念，许多韵脚已经对不上了；换成上古音，它们又严丝合缝。同一首诗，从周人的嘴里一路念到今天南北各地的方言——标红加线的字是韵脚，留意它们在每种口音里还押不押。</p></div>
  <div class="poemtabs" id="ptabs">${POEMS.map(x => `<button class="${x.id === p.id ? "on" : ""}" data-id="${x.id}">${esc(x.st)}<small>${esc(x.src)}</small></button>`).join("")}</div>
  <div class="langbar" id="lbar">${PLANGS.map(k => `<button class="l-${k} ${k === lang ? "on" : ""}" data-l="${k}">${LANG[k].name}</button>`).join("")}<span class="sp"></span><button class="btn" id="playall">▶ 朗读全诗</button></div>
  <div class="poem-layout">
    <div class="poem l-${lang}"><h2>${esc(p.st)}</h2><div class="src">${esc(p.src)} · 现在显示：<span class="lang-name">${LANG[lang].name}</span>（${esc(window.POEM_LANG_NOTE[lang])}）</div>${stanzas}
      ${pic("poem/" + p.id)}<div class="prose" style="font-size:15px">${p.intro || ""}</div></div>
    <aside class="side">
      <div class="panel" id="cmp"></div>
      <div class="panel"><h3>韵脚</h3>${(p.rhymes || []).map(r => `<div class="rhy">${r}</div>`).join("")}</div>
    </aside>
  </div>`;
  const showCmp = i => {
    selLine = i; const ln = p.lines[i];
    $$(".pline").forEach(el => el.classList.toggle("sel", +el.dataset.i === i));
    $("#cmp").innerHTML = `<h3>这一句的 ${PLANGS.length} 种读法：<span class="han" style="font-size:20px;font-weight:400">${esc(ln.s)}</span></h3>` +
      PLANGS.map(k => { const r = ln.r[k]; return `<div class="cmpline l-${k}"><span class="lang-name" style="font-size:14px">${LANG[k].short}</span><span>${r ? rd(k, (r.f || []).join(" "), r.a) : "—"}</span></div>`; }).join("") +
      `<p class="hint" style="margin:8px 0 0">点左边任意一句切换。<button class="btn ghost" id="cmpall" style="padding:3px 12px;font-size:13px;margin-left:6px">▶ 全部连着听</button></p>`;
    $("#cmpall").onclick = () => playSeq($$("#cmp .rd[data-a]").map(el => ({ src: el.dataset.a, el, gap: 420 })), `「${ln.s}」各种读法`);
  };
  showCmp(0);
  $(".poem").onclick = e => {
    const ln = e.target.closest(".pline"); if (!ln) return;
    const i = +ln.dataset.i; showCmp(i);
    if (e.target.closest(".play") || true) { seq = null; player.hidden = true; const r = p.lines[i].r[lang]; if (r && r.a) playOne("audio/" + r.a, ln); }
  };
  $("#playall").onclick = () => playSeq($$(".pline").map(el => ({ src: "audio/" + (p.lines[+el.dataset.i].r[lang] || {}).a, el, scroll: true, gap: 320 })).filter(x => !x.src.endsWith("undefined")), `${p.st} · ${LANG[lang].name}`);
  $("#ptabs").onclick = e => { const b = e.target.closest("button"); if (b) location.hash = `#/poems/${b.dataset.id}/${lang}`; };
  $("#lbar").onclick = e => { const b = e.target.closest("button[data-l]"); if (b) { stopAll(); history.replaceState(null, "", `#/poems/${p.id}/${b.dataset.l}`); const y = window.scrollY; pagePoems(p.id, b.dataset.l); window.scrollTo({ top: y, behavior: "instant" }); } };
}

function pageAbout() {
  app.innerHTML = `<div class="page-head"><h1>说明：这些音是怎么来的</h1></div><div class="prose">${window.ABOUT}</div>`;
}

/* ---------- router ---------- */
let pageCleanup = null;
function route() {
  stopAll();
  if (pageCleanup) { pageCleanup(); pageCleanup = null; }
  const parts = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
  const r = parts[0] || "home";
  $$("#nav a").forEach(a => a.classList.toggle("on", a.dataset.r === r));
  const scrollTop = () => { if (!SKIP_SCROLL) window.scrollTo({ top: 0, behavior: "instant" }); };
  if (r === "tree") { pageTree(parts[1]); scrollTop(); }
  else if (r === "rules") pageRules(parts[1]);
  else if (r === "chars") pageChars(parts[1]);
  else if (r === "poems") { pagePoems(parts[1], parts[2]); scrollTop(); }
  else if (r === "about") { pageAbout(); scrollTop(); }
  else { pageHome(); scrollTop(); }
}
async function boot() {
  try {
    const [a, b] = await Promise.all([fetch("data/chars.json").then(r => r.json()), fetch("data/poems.json").then(r => r.json())]);
    DB = a; POEMS = b;
    window.RULES.forEach(r => RULE_NAME[r.id] = r.short || r.title);
    window.addEventListener("hashchange", route);
    route();
  } catch (e) {
    app.innerHTML = `<p class="loading">数据没有加载出来：${esc(e.message)}。请通过本地服务器打开本站（不要直接双击 html 文件）。</p>`;
  }
}
boot();
})();
