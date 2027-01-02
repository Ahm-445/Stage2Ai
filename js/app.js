(function () {
"use strict";
/* ---------- saved data (this browser only) ---------- */
const KEY = "stage2study.v1";
const fresh = () => ({ name: "", start: "", done: {}, ans: {}, labs: {}, prac: {}, exams: {}, history: [], ar: false });
let st = fresh();
try { st = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
/* Content v3 (KAUST 2026_Introduction_To_AI): questions and tasks that no longer exist leave the saved exams. */
function upgrade() {
  if (st.v === 3) return;
  Object.keys(st.exams).forEach(k => { const x = st.exams[k];
    if (x.k === "t") { x.qs = x.qs.filter(id => Q[id]); Object.keys(x.a).forEach(id => { if (!Q[id]) delete x.a[id]; }); x.cur = Math.min(x.cur, Math.max(0, x.qs.length - 1)); }
    else [x.code, x.self].forEach(o => Object.keys(o || {}).forEach(c => { const q = +c.split(".")[0]; if (q === 3 || (q === 2 && k !== "p2")) delete o[c]; })); });
  st.v = 3; save();
}
let warned = false;
function save() { Sync.dirty(); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { if (!warned) { warned = true; toast("This browser is not saving. Turn off private mode."); } } }

/* ---------- helpers ---------- */
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const app = $("#app"), P = window.PLAN, LABS = window.LABS, LAB = Object.fromEntries(LABS.map(l => [l.id, l]));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let tT; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tT); tT = setTimeout(() => t.classList.remove("on"), 2600); }
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const bar = (a, b) => `<span class="bar" role="img" aria-label="${a} of ${b} done"><i style="width:${pct(a, b)}%"></i></span>`;
const tick = on => `<span class="tick ${on ? "on" : ""}" role="img" aria-label="${on ? "done" : "not done"}"></span>`;
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ (h >>> 13)) >>> 0; };
const mix = (arr, seed, f) => arr.map(x => [hash(seed + (f ? f(x) : x)), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const DAY = 864e5, utc = s => Date.parse(s + "T00:00:00Z"), iso = t => new Date(t).toISOString().slice(0, 10);
const today = () => { const d = new Date(); return iso(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); };
const nice = (s, long) => new Date(utc(s)).toLocaleDateString("en-GB", { day: "numeric", month: long ? "long" : "short", timeZone: "UTC" });
function ask(title, text, yes, fn) {
  const d = document.createElement("dialog");
  d.innerHTML = `<form method="dialog" class="stack"><h2>${esc(title)}</h2><p>${esc(text)}</p><div class="row"><button class="btn main" value="y">${esc(yes)}</button><button class="btn" value="n">Cancel</button></div></form>`;
  document.body.append(d); d.addEventListener("close", () => { const y = d.returnValue === "y"; d.remove(); if (y) fn(); }); d.showModal();
}
function math(t, block) { try { return window.katex.renderToString(t, { displayMode: block, throwOnError: false }); } catch (e) { return `<code>${esc(t)}</code>`; } }
function md(s) {
  const keep = [], k = h => "\u0001" + (keep.push(h) - 1) + "\u0002";
  s = String(s || "").replace(/```\w*\n?([\s\S]*?)```/g, (_, c) => "\n\n" + k(`<pre>${paint(c.trim())}</pre>`) + "\n\n").replace(/`([^`]+)`/g, (_, c) => k(`<code>${esc(c)}</code>`))
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, c) => k(math(c, true))).replace(/\$([^$\n]+?)\$/g, (_, c) => k(math(c, false)));
  s = esc(s).replace(/\*\*([\s\S]+?)\*\*/g, "<b>$1</b>");
  const out = []; let list = null;
  const close = () => { if (list) { out.push(`</${list}>`); list = null; } };
  s.split(/\n/).forEach(l => {
    const m = l.match(/^\s*(?:(\d+)\.|-)\s+(.*)$/);
    if (m) { const t = m[1] ? "ol" : "ul"; if (list !== t) { close(); out.push(m[1] ? `<ol start="${m[1]}">` : "<ul>"); list = t; } out.push(`<li>${m[2]}</li>`); }
    else { close(); if (l.trim()) out.push(`<p>${l}</p>`); }
  }); close();
  return out.join("").replace(/\u0001(\d+)\u0002/g, (_, i) => keep[i]);
}
const mdi = s => md(s).replace(/^<p>([\s\S]*)<\/p>$/, "$1").replace(/<\/p><p>/g, "<br>");
const KW = "import|from|as|def|class|return|for|in|if|else|elif|with|while|not|and|or|lambda|None|True|False|pass|break";
function paint(code, gaps, draw) {
  const G = gaps && gaps.length ? "|(?<![\\w])(" + gaps.map(g => g.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![\\w])" : "";
  const re = new RegExp(`(#.*)|("(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*')${G || "|(\\u0000)"}|\\b(${KW})\\b|\\b(\\d[\\d.e-]*)\\b`, "g");
  let o = "", i = 0, m;
  while ((m = re.exec(code))) {
    o += esc(code.slice(i, m.index)); i = re.lastIndex;
    o += m[1] ? `<span class="c">${esc(m[1])}</span>` : m[2] ? `<span class="s">${esc(m[2])}</span>` : m[3] && draw ? draw(gaps.indexOf(m[3])) : m[4] ? `<span class="k">${m[4]}</span>` : m[5] ? `<span class="n">${m[5]}</span>` : esc(m[0]);
  }
  return o + esc(code.slice(i));
}
function editor(ta) {   // Tab indents; press Escape first to leave the editor with Tab
  let free = false;
  ta.addEventListener("keydown", e => {
    if (e.key === "Escape") { free = true; return; }
    if (e.key === "Tab" && !e.shiftKey && !free) { e.preventDefault(); ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); }
    if (e.key !== "Tab") free = false;
  });
}

/* ---------- questions ---------- */
const BANKS = ["ml-foundations", "ml-algorithms", "deep-learning", "unsupervised-learning", "ai-labs", "new-topics"];
const BANKNAME = { "ml-foundations": "Machine learning foundations", "ml-algorithms": "Machine learning algorithms", "deep-learning": "Deep learning", "unsupervised-learning": "Unsupervised learning", "ai-labs": "NumPy and PyTorch", "new-topics": "New topics" };
const Q = {}, ALL = [], TOPIC = {};
BANKS.forEach(b => { const s = window.QUESTION_BANK[b]; s.topics.forEach(t => TOPIC[t.id] = t.title); s.questions.forEach(q => { q.bank = b; Q[q.id] = q; ALL.push(q); }); });
upgrade();
const byTopics = ts => ts.flatMap(t => ALL.filter(q => q.topic === t));
const UNIT = Object.fromEntries(P.study.map(u => [u.id, u])), REV = Object.fromEntries(P.revision.map(r => [r.id, r]));
const moreOf = u => byTopics(u.more ? [u.more] : []).map(q => q.id);   // practice for the new slides, kept out of the quick checks and the full exams
const revTopics = r => r.units.flatMap(u => UNIT[u].topics).concat(r.units.map(u => UNIT[u].more).filter(Boolean));
const quick = u => { const all = byTopics(u.topics).filter(q => !q.flag), n = Math.min(8, all.length); return Array.from({ length: n }, (_, i) => all[Math.floor(i * all.length / n)].id); };
const answered = ids => ids.filter(i => st.ans[i]).length, right = ids => ids.filter(i => st.ans[i] && st.ans[i].c).length;
const missed = () => Object.keys(st.ans).filter(i => Q[i] && !st.ans[i].c && st.ans[i].d < today());

/* ---------- plan ---------- */
function plan(start) {
  const n = Math.round((utc(P.exam) - utc(start)) / DAY);
  if (!(n >= 4 && n <= 20)) return null;
  const rev = Math.max(1, Math.round(n * .25)), mock = n >= 10 ? 3 : 1, study = n - rev - mock, days = [];
  for (let i = 0; i < n; i++) days.push({ date: iso(utc(start) + i * DAY), kind: i < study ? "study" : i < study + rev ? "rev" : "mock", items: [] });
  P.study.forEach((u, i) => days[Math.floor(i * study / P.study.length)].items.push(u));
  P.revision.forEach((r, i) => days[study + Math.floor(i * rev / P.revision.length)].items.push(r));
  for (let i = 0; i < mock; i++) days[study + rev + i].items.push({ id: "x" + (i + 1), title: "Full exam " + (i + 1) });
  return { n, study, rev, mock, days };
}
const exDone = l => Object.keys((st.labs[l.id] || {}).ex || {}).length, chDone = l => Object.keys((st.labs[l.id] || {}).ch || {}).length;
const labCount = l => [exDone(l) + chDone(l) + ((st.labs[l.id] || {}).order ? 1 : 0), l.ex.length + l.ch.length + 1];
const labFull = l => { const [a, b] = labCount(l); return a >= b; };
const core = u => u.lessons.filter(l => !l[4]), doneIn = u => core(u).filter(l => st.done[l[0]]).length;
const allDone = ts => ts.every(k => k.on || k.opt);
function tasksOf(it) {
  if (it.lessons) {
    const must = core(it), d = doneIn(it), next = must.find(l => !st.done[l[0]]) || must[0], q = quick(it), vids = must.some(l => l[2]);
    return (must.length ? [{ t: `${vids ? "Videos and notes" : "Notes"}: ${it.title} (${d} of ${must.length})`, h: `#/study/${it.id}/${next[0]}`, on: d === must.length }] : [])
      .concat(it.labs.map(i => ({ t: (LAB[i].exr ? "Exercise: " : "Lab: ") + LAB[i].title, h: "#/lab/" + i, on: labFull(LAB[i]) })), q.length ? [{ t: `Quick check, ${q.length} questions`, h: "#/quiz/" + it.id, on: answered(q) === q.length }] : [], it.more ? [{ t: `New topics, ${moreOf(it).length} practice questions`, h: "#/quiz/" + it.more, on: answered(moreOf(it)) === moreOf(it).length }] : [], it.lessons.filter(l => l[4]).map(l => ({ t: "Optional: " + l[1], h: `#/study/${it.id}/${l[0]}`, on: !!st.done[l[0]], opt: true })));
  }
  if (it.units) { const ids = byTopics(revTopics(it)).map(q => q.id);
    return [{ t: `${it.title}: notes and ${ids.length} questions`, h: "#/revision/" + it.id, on: answered(ids) === ids.length }].concat(it.practical.map(p => { const q = prac(p); return { t: yearOf(q) + " practical: " + q.short.replace(/^Q\d · /, ""), h: "#/practical/" + p, on: q.steps.every(s => st.prac[p + ":" + s.id]) }; })); }
  const n = it.id.slice(1); return [{ t: `Theory exam ${n}`, h: "#/exams", on: !!(st.exams["t" + n] || {}).end }, { t: `Practical exam ${n}`, h: "#/exams", on: !!(st.exams["p" + n] || {}).end }];
}
const PCOL = { study: "#1f6f69", rev: "#dda03f", mock: "#6d4fa3" };
function curve(pl, o) {
  const X = t => 30 + 610 * t, Y = t => 28 + o.h * (1 - (1 - t) * (1 - t)); let d = "";
  for (let i = 0; i <= 50; i++) d += (i ? "L" : "M") + X(i / 50).toFixed(1) + " " + Y(i / 50).toFixed(1);
  const t0 = today(), dots = pl.days.map((x, i) => { const c = PCOL[x.kind], now = o.now && x.date === t0, past = o.now && x.items.length && x.items.every(it => allDone(tasksOf(it))); return `<circle cx="${X(i / pl.n).toFixed(1)}" cy="${Y(i / pl.n).toFixed(1)}" r="${now ? 13 : 8}" fill="${!o.now || now || past ? c : "#fffef9"}" stroke="${o.now ? c : "#fffef9"}" stroke-width="3"/>`; }).join("");
  return `<svg class="curve" viewBox="0 0 680 ${o.h + 60}" role="img" aria-label="${pl.n} days shown as steps down a gradient descent curve to the exam"><path d="${d}" fill="none" stroke="#27807a" stroke-width="4" stroke-linecap="round"/>${dots}<circle cx="640" cy="${28 + o.h}" r="13" fill="#b0432c"/><text x="58" y="30" font-size="17" font-weight="700" fill="#2b2d42">Start, ${nice(pl.days[0].date, 1)}</text><text x="652" y="${o.h - 12}" text-anchor="end" font-size="17" font-weight="700" fill="#b0432c">Exam, ${nice(P.exam, 1)}</text></svg>`;
}

/* ---------- pages ---------- */
const resources = () => `<div class="row"><a class="btn" href="notes/Machine_Learning_Study_Notes_By_Samar.pdf" download>Download Samar's notes (PDF, 5 MB)</a><a class="btn" href="https://github.com/KAUST-Academy/2026_Introduction_To_AI" target="_blank" rel="noopener">Open the KAUST repo on GitHub</a></div>`;
function vStart() {
  document.body.className = "paper";
  const lo = iso(utc(P.exam) - 20 * DAY), hi = iso(utc(P.exam) - 4 * DAY), t = today(), def = st.start || (t < lo ? lo : t > hi ? hi : t);
  app.innerHTML = `<div class="wrap cols" style="align-items:center;min-height:80vh"><form class="stack" style="flex:1 1 320px"><h1 style="font-size:clamp(32px,5vw,46px)">Get ready for the Stage 2 exam</h1><p>Tell us when you start. The site divides the lessons, labs and past questions over the days you have.</p>
  <label class="field">Your name<input id="nm" required maxlength="40" autocomplete="given-name" value="${esc(st.name)}"></label>
  <div class="row" style="align-items:flex-start"><label class="field" style="flex:1 1 160px">Start date<input id="sd" type="date" required min="${lo}" max="${hi}" value="${def}"></label><div class="field" style="flex:1 1 150px">Exam date<span style="height:50px;display:flex;align-items:center;font-size:17px;color:var(--brick)">${nice(P.exam, 1)} 2027</span></div></div>
  <div class="row"><button class="btn main">Make my plan</button></div><p class="muted">Your name and progress stay in this browser. No account needed. Already started on another device? <a href="#/sync">Use your sync link</a>. <a href="privacy.html">Privacy policy</a></p>${resources()}</form><div id="pv" class="stack" style="flex:1.35 1 420px;min-width:0" aria-live="polite"></div></div>`;
  const draw = () => { const pl = plan($("#sd").value); $("#pv").innerHTML = pl ? `<h2>${pl.n} days, one step each day</h2>${curve(pl, { h: 290 })}<div class="legend"><span style="--c:${PCOL.study}">${pl.study} days study and labs</span><span style="--c:${PCOL.rev}">${pl.rev} ${pl.rev > 1 ? "days" : "day"} revision</span><span style="--c:${PCOL.mock}">${pl.mock} ${pl.mock > 1 ? "days" : "day"} full exams</span></div>` : `<div class="warn">Choose a start date from ${nice(lo, 1)} to ${nice(hi, 1)}, so there is time to study before the exam.</div>`; };
  $("#sd").addEventListener("input", draw); draw();
  $("form").addEventListener("submit", e => { e.preventDefault(); if (!plan($("#sd").value)) return; if (!st.name) st.news = P.news.id; st.name = $("#nm").value.trim(); st.start = $("#sd").value; save(); location.hash = "#/plan"; });
}
function vPlan() {
  document.body.className = "paper";
  const pl = plan(st.start), t = today(), left = Math.round((utc(P.exam) - utc(t)) / DAY);
  const idx = pl.days.findIndex(d => d.date === t), cur = idx >= 0 ? pl.days[idx] : t < pl.days[0].date ? pl.days[0] : pl.days[pl.n - 1];
  const tasks = cur.items.flatMap(tasksOf), next = tasks.find(x => !x.on && !x.opt), late = pl.days.filter(d => d.date < cur.date && d.items.some(i => !allDone(tasksOf(i)))), m = missed();
  const link = it => it.lessons ? "#/day/" + it.id : it.units ? "#/revision/" + it.id : "#/exams";
  const sub = it => it.lessons ? it.labs.length ? it.labs.length + (LAB[it.labs[0]].exr ? " exercises with solutions" : " labs") + (it.lessons.length ? ", " + it.lessons.length + (it.lessons.length > 1 ? " optional videos" : " optional video") : "") : (n => n ? n + " videos and notes" : "Notes")(core(it).filter(l => l[2]).length) : it.units ? (it.practical.length ? "Write the code, then compare" : "Notes, then past questions") : "Theory and practical";
  const phase = (k, name, ci) => { const ds = pl.days.filter(d => d.kind === k); return `<section class="phase" style="--c:${PCOL[k]};--ci:${ci}"><h2>${name}, ${ds.length} ${ds.length > 1 ? "days" : "day"}</h2>${ds.map(d => d.items.map((it, i) => { const ts = tasksOf(it); return `<a class="day ${d.date === t ? "now" : ""}" href="${link(it)}"><span class="d">${i ? "" : nice(d.date)}</span><span class="m"><b>${esc(it.title)}</b><small>${esc(sub(it))}</small></span>${tick(allDone(ts))}</a>`; }).join("")).join("")}</section>`; };
  app.innerHTML = `<div class="wrap stack" style="gap:34px"><div class="cols" style="align-items:center"><div style="flex:1.5 1 440px"><p class="muted">Hello, ${esc(st.name)}</p><h1>${left > 1 ? left + " days to the exam" : left === 1 ? "The exam is tomorrow" : left === 0 ? "The exam is today. Good luck!" : "The exam has passed"}</h1>${curve(pl, { h: 205, now: true })}</div>
  <section class="today" style="flex:1 1 340px"><h2>${cur.date === t ? "Today" : nice(cur.date, 1)}</h2>${tasks.map(x => `<a class="task" href="${x.h}">${tick(x.on)}<span>${esc(x.t)}</span></a>`).join("")}${m.length ? `<a class="task" href="#/quiz/missed">${tick(false)}<span>Try ${m.length} missed ${m.length > 1 ? "questions" : "question"} again</span></a>` : ""}<a class="btn amber" href="${next ? next.h : "#/labs"}">${next ? "Start studying" : "Day done. Look at the labs"}</a>${late.length ? `<p class="muted" style="margin-top:10px">${late.length} earlier ${late.length > 1 ? "days are" : "day is"} not finished: <a style="color:#f0c06a" href="${link(late[0].items.find(i => !allDone(tasksOf(i))))}">${nice(late[0].date)}</a></p>` : ""}</section></div>
  ${resources()}
  <div class="cols"><div style="flex:1.7 1 420px">${phase("study", "Theory first, then labs", "#1f6f69")}</div><div class="stack" style="flex:1 1 320px;gap:32px">${phase("rev", "Revision", "#855400")}${phase("mock", "Full exams", "#6d4fa3")}</div></div></div>`;
}
function vDay(id) {
  const u = UNIT[id]; if (!u) return vLost();
  app.innerHTML = `<div class="wrap stack"><h1>${esc(u.title)}</h1><div class="list">${tasksOf(u).map(x => `<a class="item" href="${x.h}">${tick(x.on)}<b class="g">${esc(x.t)}</b></a>`).join("")}</div>${u.lessons.length ? `<h2 style="margin-top:12px">Lessons</h2>${lessonList(u)}` : ""}</div>`;
}
/* New lessons get a label for people who started before the update. */
const isNew = id => P.news.lessons.includes(id) && !st.done[id] && st.start <= P.news.date;
const NEWTAG = ' <b class="new">New</b>';
const lessonList = (u, cur) => `<ul class="lessons">${u.lessons.map(l => `<li><a href="#/study/${u.id}/${l[0]}" ${l[0] === cur ? 'aria-current="page"' : ""} data-l="${l[0]}">${tick(st.done[l[0]])}<span class="t">${esc(l[1])}${isNew(l[0]) ? NEWTAG : ""}</span><span class="d">${l[4] ? "Optional" + (l[2] ? ", " + l[2].d : "") : l[2] ? l[2].d || "Video" : "Notes"}</span></a></li>`).join("")}</ul>`;
function vStudyHome() {
  app.innerHTML = `<div class="wrap stack"><h1>Study</h1><div class="list">${P.study.map(u => { const m = core(u), d = doneIn(u); return m.length ? `<a class="item" href="#/study/${u.id}/${(m.find(l => !st.done[l[0]]) || m[0])[0]}"><span class="g"><b>${esc(u.title)}</b></span><span class="muted">${(n => n ? `<b class="new">${n} new</b> ` : "")(m.filter(l => isNew(l[0])).length)}${d} of ${m.length} lessons</span>${bar(d, m.length)}</a>` : `<a class="item" href="#/day/${u.id}"><span class="g"><b>${esc(u.title)}</b></span><span class="muted">${u.labs.length} ${LAB[u.labs[0]].exr ? "exercises" : "labs"}</span></a>`; }).join("")}</div><h2 style="margin-top:14px">KAUST slides, updated</h2><div class="list">${["d1", "d2", "d3", "d4"].map(d => `<a class="item" href="#/summary/${d}"><b class="g">${sumName(d)}</b><span class="muted">${P.sumPages[d]} pages</span></a>`).join("")}</div><p><a href="#/new">What changed in the new slides</a></p></div>`;
}
function pagesOf(s) { return s.split(" ").filter(Boolean).flatMap(p => { const [w, r] = p.split(":"), [a, b] = r.split("-").map(Number); return Array.from({ length: (b || a) - a + 1 }, (_, i) => [w, a + i]); }); }
const pageSrc = ([w, n]) => "notes/" + w + "/" + n + ".webp" + (w === "ml" ? "?v=2" : "");
const figs = s => pagesOf(s).map(p => `<figure><img loading="lazy" width="1300" height="${p[0] === "ml" ? 1840 : 732}" src="${pageSrc(p)}" alt="${P.noteNames[p[0]]}, page ${p[1]}"><figcaption>${P.noteNames[p[0]]}, page ${p[1]}. <a href="${pageSrc(p)}" target="_blank" rel="noopener">Open larger</a></figcaption></figure>`).join("");
function vStudy(uid, lid) {
  const u = UNIT[uid]; if (!u) return vLost();
  const i = Math.max(0, u.lessons.findIndex(l => l[0] === lid)), [id, title, v, notes] = u.lessons[i], nx = u.lessons[i + 1];
  const media = !v ? "" : v.yt ? `<iframe class="video" src="https://www.youtube-nocookie.com/embed/${v.yt}?rel=0" title="${esc(title)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
    : `<div class="ext"><p>This video is on the DeepLearning.AI website.<br>You need to sign in there to watch it.</p><a class="btn amber" target="_blank" rel="noopener" href="https://www.deeplearning.ai/specializations/machine-learning/lesson/${v.dl}">Open the video</a></div>`;
  app.innerHTML = `<div class="study ${v ? "" : "solo"}" ${notes ? "" : 'style="max-width:1000px;margin:0 auto"'}><section class="l stack">${media}<div class="row"><div style="flex:1 1 240px"><h1 style="font-size:25px">${esc(title)}</h1><p class="muted">${esc(u.title)}${v && v.d ? ", " + v.d : ""}${v && v.yt ? ` <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${v.yt}">Open on YouTube</a>` : ""}</p></div><button class="btn teal" id="mk"></button></div>
  ${v ? "" : '<p class="muted">No video for this topic. Study the notes.</p>'}<div class="row">${nx ? `<a class="btn main" href="#/study/${uid}/${nx[0]}">Next: ${esc(nx[1])}</a>` : `<a class="btn main" href="${u.labs.length ? "#/day/" + uid : "#/quiz/" + uid}">${u.labs.length ? "Go to the labs" : "Quick check"}</a>`}</div>${lessonList(u, id)}</section>${notes ? `<section class="r" aria-label="Notes"><div class="pages" tabindex="0">${figs(notes)}</div></section>` : ""}</div>`;
  const mk = $("#mk"), paintB = () => { const on = !!st.done[id]; mk.className = "btn teal" + (on ? " on" : ""); mk.textContent = on ? "Done" : "Mark as done"; mk.setAttribute("aria-pressed", on); $(`[data-l="${id}"] .tick`).outerHTML = tick(on); };
  mk.onclick = () => { if (st.done[id]) delete st.done[id]; else st.done[id] = today(); save(); paintB(); }; paintB();
}

/* ---------- labs ---------- */
function vLabs() {
  const rows = x => `<div class="list">${LABS.filter(l => !!l.exr === x).map(l => { const [a, b] = labCount(l); return `<a class="item" href="#/lab/${l.id}">${tick(a >= b)}<span class="g"><b>${esc(l.title)}</b></span><span class="muted">Day ${l.day}, ${a} of ${b} done</span>${bar(a, b)}</a>`; }).join("")}</div>`;
  app.innerHTML = `<div class="wrap stack"><h1>Labs</h1><p>Learn the steps and the key words of each lab, then change the code as you will in the exam.</p><div class="note"><b>Finish the theory first.</b> The practical part counts for much less than the theory, and the labs apply what the theory explains. The main libraries are pandas, scikit-learn and PyTorch.<br>Optional videos: ${P.study.flatMap(u => u.lessons.filter(l => l[4] && l[2]).map(l => `<a href="#/study/${u.id}/${l[0]}">${esc(l[1])}</a>`)).join(", ")}</div>${rows(false)}<h2 style="margin-top:14px">KAUST exercises</h2><p>One for each day. KAUST gives them with gaps to fill, so they are good practice for the practical exam.</p>${rows(true)}</div>`;
}
const codeNorm = s => s.split("\n").map(x => x.replace(/(^|\s)#.*$/, "")).join("\n").replace(/"/g, "'").replace(/[ \t]+/g, "");
const passes = (c, code) => { const n = codeNorm(code); return c.must.every(r => new RegExp(r).test(n)) && !(c.not || []).some(r => new RegExp(r).test(n)); };
function vLab(id) {
  const l = LAB[id]; if (!l) return vLost();
  const S = st.labs[id] = Object.assign({ ex: {}, ch: {} }, st.labs[id]);
  let mode = exDone(l) < l.ex.length ? 0 : !S.order ? 1 : 2, i = Math.max(0, l.ex.findIndex((_, k) => !S.ex[k])), c = Math.max(0, l.ch.findIndex((_, k) => !S.ch[k]));
  const allG = [...new Set(l.ex.flatMap(e => e.gaps))];
  app.innerHTML = `<div class="wrap stack"><div class="row"><div style="flex:1 1 400px"><h1>${esc(l.title)}</h1><p class="muted">Day ${l.day} ${l.exr ? "exercise. The code comes from the KAUST solution." : "lab. The code comes from the KAUST notebook."}</p></div><a target="_blank" rel="noopener" href="${l.colab}">${l.exr ? "Open the empty exercise in Colab" : "Open the full lab in Colab"}</a>${l.sol ? `<a target="_blank" rel="noopener" href="${l.sol}">Full solution</a>` : ""}</div><div class="tabs">${["1. Fill in the key words", "2. Order the steps", "3. Change the code"].map((t, k) => `<button data-m="${k}">${t}</button>`).join("")}</div><div id="lb"></div></div>`;
  const lb = $("#lb"); $$(".tabs button").forEach(b => b.onclick = () => { mode = +b.dataset.m; draw(); });
  const side = (items, cur, done, pick) => `<section style="flex:1 1 260px"><h2 style="margin-bottom:6px">${mode ? "Tasks" : "The steps"}</h2><ol class="steps">${items.map((t, k) => `<li><button data-p="${k}" class="${done[k] ? "on" : ""}" ${k === cur ? 'aria-current="step"' : ""}><span class="num">${k + 1}</span><span>${mdi(t)}</span></button></li>`).join("")}</ol></section>`;
  function draw() {
    $$(".tabs button").forEach((b, k) => b.setAttribute("aria-pressed", k === mode));
    [fill, order, change][mode]();
  }
  function fill() {
    const e = l.ex[i], fillv = e.gaps.map(() => ""), decoy = mix(allG.filter(g => !new RegExp("(?<!\\w)" + g.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?!\\w)").test(e.code)), id + i).slice(0, 2), words = mix(e.gaps.concat(decoy), "w" + id + i);
    let checked = false;
    lb.innerHTML = `<div class="cols">${side(l.ex.map(x => x.t), i, S.ex)}<section class="stack" style="flex:2.6 1 480px"><div><h2>${esc(e.t)}</h2><p class="muted">Choose a word to put it in the next gap. Select a filled gap to empty it.</p></div><pre class="gapped"></pre><div class="words pick"></div><div class="row"><button class="btn main" id="ck">Check my answer</button><button class="link" id="sh">Show the answer</button><div class="msg" role="status"></div></div></section></div>`;
    $$("[data-p]", lb).forEach(b => b.onclick = () => { i = +b.dataset.p; fill(); });
    const R = () => {
      $("pre", lb).innerHTML = paint(e.code, e.gaps, k => { const w = fillv[k], ok = w === e.gaps[k]; return `<button class="gap ${w ? "full" : ""} ${checked && w ? (ok ? "ok" : "no") : ""}" data-g="${k}" aria-label="${w ? "Gap: " + esc(w) + ". Empty it" : "Empty gap"}">${esc(w)}</button>`; });
      $(".words", lb).innerHTML = words.map(w => `<button class="word" ${fillv.includes(w) ? "disabled" : ""}>${esc(w)}</button>`).join("");
      $$(".gap", lb).forEach(b => b.onclick = () => { fillv[+b.dataset.g] = ""; checked = false; msg(""); R(); });
      $$(".word", lb).forEach((b, k) => b.onclick = () => { const seen = [...new Set($$(".gap", lb).map(x => +x.dataset.g))], g = seen.find(x => !fillv[x]); if (g === undefined) return; fillv[g] = words[k]; checked = false; msg(""); R(); const nb = $$(".word", lb).find(x => !x.disabled); if (nb && fillv.some(x => !x)) nb.focus({ preventScroll: true }); else $("#ck").focus({ preventScroll: true }); });
    };
    const msg = (t, ok) => { const m = $(".msg", lb); m.textContent = t; m.className = "msg " + (ok ? "ok-t" : "no-t"); };
    const nextStep = () => { const a = $("#sh"); a.textContent = i + 1 < l.ex.length ? "Next step" : "Order the steps"; a.onclick = () => { if (i + 1 < l.ex.length) { i++; fill(); } else { mode = 1; draw(); } }; };
    $("#ck").onclick = () => { if (fillv.some(x => !x)) return msg("Fill every gap, then check again."); checked = true; R(); if (fillv.every((w, k) => w === e.gaps[k])) { S.ex[i] = 1; save(); $(`[data-p="${i}"]`).classList.add("on"); msg("Correct. " + e.why, true); nextStep(); } else msg("Some words are in the wrong gap. Look at the red ones."); };
    $("#sh").onclick = () => { e.gaps.forEach((g, k) => fillv[k] = g); checked = true; R(); msg(e.why + " Empty the gaps and try it yourself.", true); };
    R();
  }
  function order() {
    const names = l.ex.map(e => e.t); let got = [], sh = mix(names.map((_, k) => k), "o" + id + names.length);
    if (sh.every((x, k) => x === k)) sh.reverse();
    lb.innerHTML = `<div class="cols"><section class="stack" style="flex:1 1 380px"><p>Select the steps in the order of the notebook, from first to last.</p><div class="stack s8" id="pool"></div><div class="msg no-t" role="status"></div></section><section style="flex:1 1 380px"><h2 style="margin-bottom:6px">Your order</h2><ol class="steps" id="got"></ol></section></div>`;
    const R = () => {
      $("#pool").innerHTML = sh.filter(k => !got.includes(k)).map(k => `<button class="opt" data-k="${k}"><span class="v">${esc(names[k])}</span></button>`).join("") || `<div class="note"><b>All in order.</b> Next, change the code.</div><button class="btn main" id="go">Change the code</button>`;
      $("#got").innerHTML = got.map((k, n) => `<li style="display:flex;gap:12px;align-items:center;padding:10px 0"><span class="num on">${n + 1}</span>${esc(names[k])}</li>`).join("") || '<li class="muted" style="padding:10px 0">Nothing yet</li>';
      $$("[data-k]", lb).forEach(b => b.onclick = () => { const k = +b.dataset.k, m = $(".msg", lb); if (k === got.length) { got.push(k); m.textContent = ""; if (got.length === names.length) { S.order = 1; save(); } R(); const f = $("#pool button"); if (f) f.focus({ preventScroll: true }); } else m.textContent = `“${names[k]}” comes later. ${got.length ? "What comes after “" + names[got[got.length - 1]] + "”?" : "What comes first?"}`; });
      if ($("#go")) $("#go").onclick = () => { mode = 2; draw(); };
    }; R();
  }
  function change() {
    const x = l.ch[c], key = "code" + c;
    lb.innerHTML = `<div class="cols">${side(l.ch.map((_, k) => "Task " + (k + 1)), c, S.ch)}<section class="stack" style="flex:2.6 1 480px"><div class="md q">${md(x.task)}</div><label class="field">Your code<textarea class="ed" spellcheck="false" autocapitalize="off" autocomplete="off" rows="${Math.max(5, x.code.split("\n").length + 2)}"></textarea></label><div class="row"><button class="btn main" id="ck">Check my answer</button><button class="btn" id="rs">Reset the code</button><button class="link" id="sh">Show the solution</button></div><div class="msg" role="status" style="flex:none"></div><div id="sol"></div></section></div>`;
    $$("[data-p]", lb).forEach(b => b.onclick = () => { c = +b.dataset.p; change(); });
    const ta = $("textarea", lb), msg = (t, ok) => { const m = $(".msg", lb); m.textContent = t; m.className = "msg " + (ok ? "ok-t" : "no-t"); };
    ta.value = S[key] || x.code; editor(ta); ta.addEventListener("input", () => { S[key] = ta.value; save(); msg(""); });
    $("#rs").onclick = () => { delete S[key]; save(); ta.value = x.code; msg(""); };
    $("#sh").onclick = () => $("#sol").innerHTML = `<pre>${paint(x.sol)}</pre><p style="margin-top:10px">${esc(x.why)}</p>`;
    $("#ck").onclick = () => { if (passes(x, ta.value)) { S.ch[c] = 1; save(); $(`[data-p="${c}"]`).classList.add("on"); msg("Correct. " + x.why, true); if (c + 1 < l.ch.length) { const b = $("#sh"); b.textContent = "Next task"; b.onclick = () => { c++; change(); }; } } else msg("Not yet. Read the task again and check the names and values. The site compares your code; it does not run it."); };
  }
  draw();
}

/* ---------- questions, one at a time ---------- */
function expl(q) { const e = q.explanation || {}, ar = st.ar && e.ar; return `<div class="md ${ar ? "ar" : ""}" ${ar ? 'lang="ar"' : ""}>${md(ar ? e.ar : e.en)}</div>${q.flag ? `<p class="muted" style="margin-top:8px"><b>Unclear answer key:</b> ${esc(q.flag)}</p>` : ""}${e.ar ? `<button class="link" data-ar>${st.ar ? "Explain in English" : "اشرح بالعربي"}</button>` : ""}`; }
const qBody = q => `<div class="q md">${md(q.text)}</div>${q.code ? `<pre>${paint(q.code)}</pre>` : ""}${q.image ? `<img src="${esc(q.image)}" alt="${esc(q.imageAlt || "")}">` : ""}`;
const srcLabel = q => q.isCompilation ? "Past exam or compilation question" : q.extra ? "Practice, not a past exam question" : "Practice question";
function vQuiz(src) {
  let ids, title, back;
  if (UNIT[src]) { ids = quick(UNIT[src]); title = "Quick check: " + UNIT[src].title; back = "#/plan"; }
  else if (REV[src]) { ids = byTopics(revTopics(REV[src])).map(q => q.id); title = REV[src].title; back = "#/revision/" + src; }
  else if (src === "missed") { ids = missed(); title = "Missed questions"; back = "#/plan"; }
  else if (TOPIC[src]) { ids = byTopics([src]).map(q => q.id); title = TOPIC[src]; const r = P.revision.find(r => revTopics(r).includes(src)); back = "#/revision/" + (r ? r.id : "r1"); }
  else return vLost();
  if (!ids.length) { app.innerHTML = `<div class="wrap stack"><h1>${esc(title)}</h1><p>No questions to repeat. Questions you miss come back here the next day.</p><p><a href="#/plan">Back to the plan</a></p></div>`; return; }
  const retry = src === "missed", now = {};
  let i = retry ? 0 : Math.max(0, ids.findIndex(x => !st.ans[x]));
  const pickOf = id => retry ? now[id] : st.ans[id] && st.ans[id].p;
  function draw(focus) {
    const q = Q[ids[i]], p = pickOf(q.id), done = p !== undefined && p !== false, a = ids.filter(x => pickOf(x) !== undefined);
    app.innerHTML = `<div class="wrap cols"><aside class="stack" style="flex:1 1 240px"><h1 style="font-size:28px">${esc(title)}</h1><p>${a.length} of ${ids.length} answered, ${a.filter(x => Q[x].answer === pickOf(x)).length} correct</p>${ids.length <= 60 ? `<div class="grid">${ids.map((x, k) => { const v = pickOf(x); return `<button data-i="${k}" aria-label="Question ${k + 1}" class="${v === undefined ? "" : v === Q[x].answer ? "g" : "b"}" ${k === i ? 'aria-current="true"' : ""}>${k + 1}</button>`; }).join("")}</div>` : bar(a.length, ids.length)}<a href="${back}">Finish for now</a></aside>
    <section class="box stack" style="flex:2.6 1 480px"><div class="row muted" style="justify-content:space-between"><span>Question ${i + 1} of ${ids.length}, ${esc(TOPIC[q.topic])}</span><span>${srcLabel(q)}</span></div>${qBody(q)}<div class="opts">${q.options.map((o, k) => { const g = done && k === q.answer, b = done && k === p && !g; return `<button class="opt ${g ? "good" : b ? "bad" : ""}" data-o="${k}" ${done ? "disabled" : ""}><span class="k">${"ABCDEFGH"[k]}</span><span class="v">${mdi(o)}</span>${g ? '<span class="tag">Correct answer</span>' : b ? '<span class="tag">Your answer</span>' : ""}</button>`; }).join("")}</div>
    ${done ? `<div class="note" role="status"><b>${p === q.answer ? "Correct." : "Not quite."}</b>${expl(q)}${q.slide ? `<p><a target="_blank" rel="noopener" href="${pageSrc(pagesOf(q.slide)[0])}">See the slide</a></p>` : ""}</div>` : ""}<div class="row">${i ? '<button class="btn" id="pv">Back</button>' : ""}${done && !retry ? '<button class="link" id="ag">Try again</button>' : ""}<button class="btn main push" id="nx">${i + 1 < ids.length ? (done ? "Next question" : "Skip") : "Finish"}</button></div></section></div>`;
    $$("[data-i]").forEach(b => b.onclick = () => { i = +b.dataset.i; draw(1); });
    $$("[data-o]").forEach(b => b.onclick = () => { const k = +b.dataset.o; now[q.id] = k; st.ans[q.id] = { p: k, c: k === q.answer, d: today() }; save(); draw(); $("#nx").focus({ preventScroll: true }); });
    const ar = $("[data-ar]"); if (ar) ar.onclick = () => { st.ar = !st.ar; save(); draw(); };
    if ($("#ag")) $("#ag").onclick = () => { delete st.ans[q.id]; save(); draw(); };
    if ($("#pv")) $("#pv").onclick = () => { i--; draw(1); };
    $("#nx").onclick = () => { if (i + 1 < ids.length) { i++; draw(1); } else location.hash = back; };
    if (focus) scrollTo(0, 0);
  }
  draw();
}

/* ---------- revision ---------- */
const PB = window.PRACTICAL_BANK["practical-exam"], prac = id => PB.questions.find(q => q.id === id), yearOf = q => q.year || 2024;
function vRevHome() {
  const m = missed();
  app.innerHTML = `<div class="wrap stack"><h1>Revision</h1><div class="list">${P.revision.map(r => { const ids = byTopics(revTopics(r)).map(q => q.id); return `<a class="item" href="#/revision/${r.id}"><span class="g"><b>${esc(r.title)}</b></span><span class="muted">${answered(ids)} of ${ids.length} questions, ${right(ids)} correct</span>${bar(answered(ids), ids.length)}</a>`; }).join("")}</div>${m.length ? `<p><a class="btn" href="#/quiz/missed">Try ${m.length} missed ${m.length > 1 ? "questions" : "question"} again</a></p>` : ""}${[2026, 2024].map(y => `<h2 style="margin-top:14px">${y} practical exam, step by step</h2><div class="list">${PB.questions.filter(q => yearOf(q) === y).map(q => { const d = q.steps.filter(s => st.prac[q.id + ":" + s.id]).length; return `<a class="item" href="#/practical/${q.id}"><span class="g"><b>${esc(q.title)}</b></span><span class="muted">${d} of ${q.steps.length} steps</span>${bar(d, q.steps.length)}</a>`; }).join("")}</div>`).join("")}</div>`;
}
function vRev(id) {
  const r = REV[id]; if (!r) return vLost();
  const ts = revTopics(r), ids = byTopics(ts).map(q => q.id), labs = r.units.flatMap(u => UNIT[u].labs);
  const notes = r.units.map(u => UNIT[u]).filter(u => u.lessons.some(l => l[3])), blocks = [];
  if (notes.length) blocks.push(["Read the notes again", `<div class="list">${r.sheets.length ? `<a class="item" href="#/sheets/${id}"><b class="g">Review sheets, all in short</b><span class="muted">${r.sheets.length} ${r.sheets.length > 1 ? "pages" : "page"}</span></a>` : ""}${r.sums.map(d => `<a class="item" href="#/summary/${d}"><b class="g">${sumName(d)}</b><span class="muted">${P.sumPages[d]} pages</span></a>`).join("")}${notes.map(u => `<a class="item" href="#/notes/${u.id}"><b class="g">${esc(u.title)}</b><span class="muted">${new Set(core(u).flatMap(l => pagesOf(l[3]).map(String))).size} pages</span></a>`).join("")}</div>`]);
  const theory = ["Theory questions", `<div class="row"><a class="btn main" href="#/quiz/${id}">${answered(ids) ? "Continue" : "Start"}, ${ids.length} questions</a><span class="muted">${answered(ids)} answered, ${right(ids)} correct</span></div><div class="list">${ts.map(t => { const q = byTopics([t]).map(x => x.id); return q.length ? `<a class="item" href="#/quiz/${t}"><b class="g">${esc(TOPIC[t])}</b><span class="muted">${answered(q)} of ${q.length}</span>${bar(answered(q), q.length)}</a>` : ""; }).join("")}</div>`];
  const pr = r.practical.length || labs.length ? ["Practical tasks", `<div class="list">${r.practical.map(p => { const q = prac(p); return `<a class="item" href="#/practical/${p}">${tick(q.steps.every(s => st.prac[p + ":" + s.id]))}<b class="g">${yearOf(q)} exam: ${esc(q.title)}</b></a>`; }).join("")}${labs.map(i => `<a class="item" href="#/lab/${i}">${tick(labFull(LAB[i]))}<b class="g">${LAB[i].exr ? "Exercise" : "Lab"}: ${esc(LAB[i].title)}</b></a>`).join("")}</div>`] : null;
  if (r.practical.length) blocks.push(pr, theory); else blocks.push(theory, ...(pr ? [pr] : []));
  app.innerHTML = `<div class="wrap stack" style="gap:34px"><h1>Revise: ${esc(r.title)}</h1>${blocks.map((b, i) => `<section class="stack"><h2>${i + 1}. ${b[0]}</h2>${b[1]}</section>`).join("")}</div>`;
}
function vSheets(id) {
  const r = REV[id]; if (!r) return vLost();
  app.innerHTML = `<div class="wrap stack" style="max-width:900px"><h1>Review sheets: ${esc(r.title)}</h1><div class="pages" style="height:auto">${r.sheets.map(n => figs("ml:" + n)).join("")}</div></div>`;
}
const sumName = d => d[0] === "d" ? P.noteNames[d] : "KAUST " + P.noteNames[d].toLowerCase().replace("day", "Day");
function vSummary(d) {
  const n = P.sumPages[d]; if (!n) return vLost();
  app.innerHTML = `<div class="wrap stack" style="max-width:1000px"><h1>${sumName(d)}</h1><p class="muted">${d[0] === "d" ? "The updated slides from KAUST Academy." : "By Hassan Mohammed Nasr, made for the older slides. Use it to revise, not in place of the notes."}</p><div class="pages" style="height:auto">${figs(d + ":1-" + n)}</div></div>`;
}
function vNotes(id) {
  const u = UNIT[id]; if (!u) return vLost(); const seen = new Set(), out = u.lessons.map(l => { const p = pagesOf(l[3]).filter(x => !seen.has(String(x)) && seen.add(String(x))); return p.length ? `<h2>${esc(l[1])}</h2>${p.map(x => figs(x[0] + ":" + x[1])).join("")}` : ""; }).join("");
  app.innerHTML = `<div class="wrap stack" style="max-width:900px"><h1>${esc(u.title)}</h1><div class="pages" style="height:auto">${out}</div></div>`;
}
function vPractical(id) {
  const q = prac(id); if (!q) return vLost();
  app.innerHTML = `<div class="wrap stack"><h1>${esc(q.title)}</h1><p class="muted">${yearOf(q)} practical exam. ${esc(q.author || "")}${q.colab ? `Source: <a href="https://github.com/KAUST-Academy/Artificial-Intelligence-Courses/tree/main/Labs/Exams/2026/Introduction" target="_blank" rel="noopener">KAUST Academy on GitHub</a>.` : ""} Write your code first, then compare it. The site does not run the code.</p>${q.task ? `<details class="box"><summary style="cursor:pointer;font-weight:700">The full exam question</summary><div class="md" style="margin-top:12px">${md(q.task)}</div></details>` : ""}${q.dataset ? `<p>Dataset for Colab: <code>${esc(q.dataset.id)}</code>${q.colab ? ` <a href="${esc(q.colab)}" target="_blank" rel="noopener">Open the empty exam in Colab</a>` : ""}</p>` : ""}<div class="stack" id="ss">${q.steps.map((s, n) => `<section class="box stack" data-s="${s.id}"><div class="row">${`<span class="num ${st.prac[id + ":" + s.id] ? "on" : ""}">${n + 1}</span>`}<h2>${esc(s.title)}${s.bonus ? " (bonus)" : ""}</h2></div><div class="md">${md(s.task)}</div>${s.code ? `<label class="field">Your code<textarea class="ed" spellcheck="false" autocapitalize="off" rows="6"></textarea></label>` : ""}<div class="row"><button class="btn small" data-v>Show the solution</button><button class="btn small teal" data-d></button></div><div data-o></div></section>`).join("")}</div></div>`;
  $$("[data-s]").forEach(el => {
    const s = q.steps.find(x => x.id === el.dataset.s), k = id + ":" + s.id, ta = $("textarea", el), d = $("[data-d]", el);
    if (ta) { ta.value = (st.prac.code || {})[k] || ""; editor(ta); ta.addEventListener("input", () => { (st.prac.code = st.prac.code || {})[k] = ta.value; save(); }); }
    const D = () => { const on = !!st.prac[k]; d.textContent = on ? "I can do this" : "Mark: I can do this"; d.classList.toggle("on", on); d.setAttribute("aria-pressed", on); $(".num", el).classList.toggle("on", on); }; D();
    d.onclick = () => { if (st.prac[k]) delete st.prac[k]; else st.prac[k] = 1; save(); D(); };
    const show = () => { const ar = st.ar && s.ar; $("[data-o]", el).innerHTML = `<div class="stack">${s.code ? `<pre>${paint(s.code)}</pre>` : ""}${s.output ? `<div><b>Output</b><pre style="background:#ebe8da;color:var(--ink);max-height:300px">${esc(s.output)}</pre></div>` : ""}${s.image ? `<img src="${esc(s.image)}" alt="${esc(s.imageAlt || "")}" loading="lazy">` : ""}${s.comment ? `<div class="md"><b>Comment to write:</b> ${mdi(s.comment)}</div>` : ""}<div class="note"><div class="md ${ar ? "ar" : ""}">${md(ar ? s.ar : s.en)}</div>${s.ar ? `<button class="link" data-ar>${st.ar ? "Explain in English" : "اشرح بالعربي"}</button>` : ""}</div></div>`; const a = $("[data-ar]", el); if (a) a.onclick = () => { st.ar = !st.ar; save(); show(); }; };
    $("[data-v]", el).onclick = show;
  });
}

/* ---------- full exams ---------- */
const THEORY_N = 100, THEORY_MIN = 120, PRAC_MIN = 180, PX = Object.fromEntries(window.PRACTICAL_EXAMS.map(e => [e.id, e]));
function theorySet(n) {
  const ok = ALL.filter(q => !q.flag && !q.extra), past = ok.filter(q => q.isCompilation), other = ok.filter(q => !q.isCompilation), half = (a, k) => a.filter((_, i) => i % 2 === k);
  const e = k => half(past, k).slice(0, 97).concat(half(other, k).filter((_, i) => i % 6 === 0).slice(0, 3)).map(q => q.id);
  if (n < 3) return mix(e(n - 1), "exam" + n);
  const used = new Set(e(0).concat(e(1))), miss = ok.filter(q => st.ans[q.id] && !st.ans[q.id].c), out = [...new Set(miss.concat(ok.filter(q => !used.has(q.id)), mix(ok, "x3", q => q.id)).map(q => q.id))];
  return mix(out.slice(0, THEORY_N), "exam3");
}
function choiceOrder(q, seed) { const ix = q.options.map((_, i) => i); return q.options.some(o => /\b(all|none|both|neither) (of|are|a |b |1|2)|above|below|^\(?[A-D]\)?( and| &|,)/i.test(String(o))) || q.options.length < 3 ? ix : mix(ix, seed + q.id); }
const left = x => x.start + x.limit * 6e4 - Date.now();
const hms = ms => { const s = Math.max(0, Math.floor(ms / 1000)), p = n => String(n).padStart(2, "0"); return Math.floor(s / 3600) + ":" + p(Math.floor(s / 60) % 60) + ":" + p(s % 60); };
function scoreOf(x) { if (x.k === "p" && !x.id) x.id = Object.keys(st.exams).find(k => st.exams[k] === x); return x.k === "t" ? x.qs.filter(id => x.a[id] === Q[id].answer).length : Object.keys(x.self || {}).filter(c => !PX[x.id].q[+c.split(".")[0]].bonus).length; }
const bonusOf = (x, n) => { const E = PX["p" + n], i = E.q.findIndex(q => q.bonus); return i < 0 ? "" : `Bonus: ${Object.keys(x.self).filter(c => +c.split(".")[0] === i).length} of ${E.q[i].steps.length} steps`; };
const pSteps = n => PX["p" + n].q.reduce((a, q) => a + (q.bonus ? 0 : q.steps.length), 0);
function finish(key) { const x = st.exams[key]; if (!x || x.end) return; x.end = Math.min(Date.now(), x.start + x.limit * 6e4); if (x.k === "t") x.qs.forEach(id => { if (x.a[id] !== undefined) st.ans[id] = { p: x.a[id], c: x.a[id] === Q[id].answer, d: today() }; }); if (x.k === "t") st.history.push({ key, score: scoreOf(x), of: x.qs.length, d: today() }); save(); }
function vExams() {
  const card = (key, n) => { const t = key[0] === "t", x = st.exams[key]; const what = t ? `${THEORY_N} questions, ${THEORY_MIN} minutes` : `3 questions and a bonus, ${PRAC_MIN} minutes`;
    return `<div class="row" style="padding:16px 0;border-bottom:1px solid #d9d4c0"><div style="flex:1 1 260px"><b>${t ? "Theory" : "Practical"} exam ${n}</b><br><span class="muted">${t ? what : what + ": " + PX[key].q.filter(q => !q.bonus).map(q => q.title.split(":")[0].toLowerCase()).join(", ")}</span></div>${x && x.end ? `<span><b>${scoreOf(x)}</b> of ${t ? x.qs.length : pSteps(n) + " steps"}</span><a class="btn small" href="#/result/${key}">See the result</a><button class="btn small" data-new="${key}">Start again</button>` : x ? `<span>${hms(left(x))} left</span><a class="btn small main" href="#/exam/${key}">Continue</a>` : `<button class="btn small main" data-new="${key}">Start</button>`}</div>`; };
  Object.keys(st.exams).forEach(k => { if (!st.exams[k].end && left(st.exams[k]) <= 0) finish(k); });
  app.innerHTML = `<div class="wrap stack"><h1>Full exams</h1><p style="max-width:70ch">The same format as the 2024 exam. The time keeps running when you close the page, and answers appear only after you finish.</p>${[1, 2, 3].map(n => `<section><h2>Exam ${n}</h2>${card("t" + n, n)}${card("p" + n, n)}</section>`).join("")}<div class="note"><p><b>Theory.</b> Exams 1 and 2 each have 97 past questions and 3 practice questions, and share none. Exam 3 starts with the questions you missed.</p><p style="margin-top:8px"><b>Give most of your time to the theory.</b> The practical part counts for much less.</p><p style="margin-top:8px"><b>Practical.</b> Each exam has three questions and an optional bonus. These tasks are made from your KAUST labs. The real 2026 and 2024 practical exams are in <a href="#/revision">Revision</a>.</p></div>${st.history.length ? `<section><h2>Your theory scores</h2><table><tr><th>Date</th><th>Exam</th><th>Score</th></tr>${st.history.slice().reverse().map(h => `<tr><td>${nice(h.d)}</td><td>Theory exam ${h.key.slice(1)}</td><td>${h.score} of ${h.of}</td></tr>`).join("")}</table></section>` : ""}</div>`;
  $$("[data-new]").forEach(b => b.onclick = () => { const key = b.dataset.new, n = +key.slice(1), t = key[0] === "t", go = () => { st.exams[key] = t ? { k: "t", qs: theorySet(n), a: {}, f: {}, cur: 0, start: Date.now(), limit: THEORY_MIN } : { k: "p", code: {}, self: {}, cur: 0, start: Date.now(), limit: PRAC_MIN }; save(); location.hash = "#/exam/" + key; };
    ask(`Start ${t ? "theory" : "practical"} exam ${n}?`, `You have ${t ? THEORY_MIN : PRAC_MIN} minutes. The time cannot be paused.${st.exams[key] ? " Your last result for this exam will be replaced." : ""}`, "Start the exam", go); });
}
let timer;
function vExam(key) {
  const x = st.exams[key]; if (!x) { location.hash = "#/exams"; return; } if (x.end || left(x) <= 0) { finish(key); location.hash = "#/result/" + key; return; }
  const n = key.slice(1), t = x.k === "t"; $("#top").hidden = true;
  app.innerHTML = `<div class="exbar"><h1>${t ? "Theory" : "Practical"} exam ${n}</h1><div>Time left: <b id="tm"></b></div><a href="#/exams" style="color:#fff">Leave</a><button class="btn small" id="fin">Finish exam</button></div><div id="ex"></div>`;
  const tickT = () => { if (!$("#tm")) return clearInterval(timer); $("#tm").textContent = hms(left(x)); if (left(x) <= 0) { clearInterval(timer); finish(key); toast("Time is up"); location.hash = "#/result/" + key; } }; clearInterval(timer); timer = setInterval(tickT, 1000); tickT();
  $("#fin").onclick = () => { const e = t ? x.qs.length - Object.keys(x.a).length : PX["p" + n].q.reduce((a, q, qi) => a + (q.bonus ? 0 : 1) * q.steps.filter((_, si) => !(x.code[qi + "." + si] || "").trim()).length, 0); ask("Finish the exam?", e ? `${e} ${t ? (e > 1 ? "questions have" : "question has") : (e > 1 ? "steps have" : "step has")} no answer.` : "You have answered everything.", "Finish exam", () => { finish(key); location.hash = "#/result/" + key; }); };
  const D = () => t ? drawT() : drawP();
  function drawT() {
    const q = Q[x.qs[x.cur]], ord = choiceOrder(q, key);
    $("#ex").innerHTML = `<div class="wrap cols"><section class="stack" style="flex:2.2 1 480px"><p class="muted">Question ${x.cur + 1} of ${x.qs.length}</p>${qBody(q)}<div class="opts">${ord.map((o, k) => `<button class="opt ${x.a[q.id] === o ? "sel" : ""}" aria-pressed="${x.a[q.id] === o}" data-o="${o}"><span class="k">${"ABCDEFGH"[k]}</span><span class="v">${mdi(q.options[o])}</span></button>`).join("")}</div><div class="row"><button class="btn" id="pv" ${x.cur ? "" : "disabled"}>Back</button><button class="btn" id="fl" aria-pressed="${!!x.f[q.id]}">${x.f[q.id] ? "Remove the mark" : "Mark for later"}</button><button class="btn main push" id="nx" ${x.cur + 1 < x.qs.length ? "" : "disabled"}>Next</button></div></section><aside style="flex:1 1 280px"><p class="muted" style="margin-bottom:10px">${Object.keys(x.a).length} of ${x.qs.length} answered. A yellow dot means marked.</p><div class="grid">${x.qs.map((id, k) => `<button data-i="${k}" class="${x.a[id] !== undefined ? "a" : ""} ${x.f[id] ? "f" : ""}" ${k === x.cur ? 'aria-current="true"' : ""} aria-label="Question ${k + 1}${x.a[id] !== undefined ? ", answered" : ""}${x.f[id] ? ", marked" : ""}">${k + 1}</button>`).join("")}</div></aside></div>`;
    const go = k => { x.cur = k; save(); D(); scrollTo(0, 0); };
    $$("[data-o]").forEach(b => b.onclick = () => { const o = +b.dataset.o; if (x.a[q.id] === o) delete x.a[q.id]; else x.a[q.id] = o; save(); D(); const f = $(`[data-o="${o}"]`); f.focus({ preventScroll: true }); });
    $$("[data-i]").forEach(b => b.onclick = () => go(+b.dataset.i)); $("#pv").onclick = () => go(x.cur - 1); $("#nx").onclick = () => go(x.cur + 1);
    $("#fl").onclick = () => { if (x.f[q.id]) delete x.f[q.id]; else x.f[q.id] = 1; save(); D(); };
  }
  function drawP() {
    const E = PX["p" + n], q = E.q[x.cur];
    $("#ex").innerHTML = `<div class="wrap stack"><div class="tabs">${E.q.map((y, k) => `<button data-i="${k}" aria-pressed="${k === x.cur}">${y.bonus ? "Bonus" : "Question " + (k + 1)}</button>`).join("")}</div><h2 style="font-size:26px">${esc(q.title)}</h2><div class="md" style="max-width:70ch">${md(q.intro)}</div>${q.steps.map((s, k) => `<section class="stack s8" style="margin-top:10px"><label class="field" for="c${k}"><span style="font-size:17px">${k + 1}. ${mdi(s.task)}</span></label><textarea class="ed" id="c${k}" spellcheck="false" autocapitalize="off" rows="7"></textarea></section>`).join("")}<div class="row">${x.cur + 1 < E.q.length ? `<button class="btn main push" data-i="${x.cur + 1}">Go to ${E.q[x.cur + 1].bonus ? "the bonus" : "question " + (x.cur + 2)}</button>` : ""}</div></div>`;
    q.steps.forEach((_, k) => { const ta = $("#c" + k), c = x.cur + "." + k; ta.value = x.code[c] || ""; editor(ta); ta.addEventListener("input", () => { x.code[c] = ta.value; save(); }); });
    $$("[data-i]").forEach(b => b.onclick = () => { x.cur = +b.dataset.i; save(); D(); scrollTo(0, 0); });
  }
  D();
}
function vResult(key) {
  const x = st.exams[key]; if (!x || !x.end) { location.hash = "#/exams"; return; }
  const n = key.slice(1), mins = Math.round((x.end - x.start) / 6e4);
  if (x.k === "t") {
    const groups = BANKS.map(b => { const g = x.qs.filter(id => Q[id].bank === b); return [BANKNAME[b], g.filter(id => x.a[id] === Q[id].answer).length, g.length]; }).filter(g => g[2]);
    let f = "bad";
    app.innerHTML = `<div class="wrap stack" style="gap:28px"><h1>Theory exam ${n}: result</h1><div class="cols" style="align-items:center"><div><div class="score">${scoreOf(x)} of ${x.qs.length}</div><p class="muted">${mins} minutes used</p></div><table style="flex:1 1 340px;width:auto"><tr><th>Topic</th><th>Score</th><th></th></tr>${groups.map(g => `<tr><td>${g[0]}</td><td>${g[1]} of ${g[2]}</td><td>${bar(g[1], g[2])}</td></tr>`).join("")}</table></div><div class="tabs"><button data-f="bad">Wrong or empty</button><button data-f="all">All questions</button></div><div class="stack" id="rv"></div></div>`;
    const R = () => { $$("[data-f]").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === f)); const ids = x.qs.filter(id => f === "all" || x.a[id] !== Q[id].answer);
      $("#rv").innerHTML = ids.map(id => { const q = Q[id], p = x.a[id]; return `<section class="box stack"><p class="muted">Question ${x.qs.indexOf(id) + 1}, ${esc(TOPIC[q.topic])}</p>${qBody(q)}<div class="opts">${choiceOrder(q, key).map((o, k) => `<div class="opt ${o === q.answer ? "good" : o === p ? "bad" : ""}"><span class="k">${"ABCDEFGH"[k]}</span><span class="v">${mdi(q.options[o])}</span>${o === q.answer ? '<span class="tag">Correct answer</span>' : o === p ? '<span class="tag">Your answer</span>' : ""}</div>`).join("")}</div>${p === undefined ? "<p><b>You left this empty.</b></p>" : ""}<div class="note">${expl(q)}</div></section>`; }).join("") || "<p>Nothing wrong. Excellent work.</p>";
      $$("[data-ar]").forEach(b => b.onclick = () => { const y = scrollY; st.ar = !st.ar; save(); R(); scrollTo(0, y); }); };
    $$("[data-f]").forEach(b => b.onclick = () => { f = b.dataset.f; R(); }); R(); return;
  }
  const E = PX["p" + n], tot = pSteps(n);
  app.innerHTML = `<div class="wrap stack" style="gap:28px"><h1>Practical exam ${n}: review</h1><p style="max-width:70ch">Compare your code with the KAUST lab code and mark each step yourself. Different code can also be correct. ${mins} minutes used.</p><div><div class="score" id="sc"></div><p class="muted" id="bn"></p></div>${E.q.map((q, qi) => `<section class="stack"><div class="row"><h2>${q.bonus ? "Bonus" : "Question " + (qi + 1)}: ${esc(q.title)}</h2><a class="push" target="_blank" rel="noopener" href="${q.colab}">Open this lab in Colab</a></div>${q.steps.map((s, si) => { const c = qi + "." + si, code = (x.code[c] || "").trim(), miss = s.keys.filter(k => !code.includes(k)); return `<div class="box stack"><h3>${si + 1}. ${mdi(s.task)}</h3><div class="cols" style="gap:16px"><div class="stack s8" style="flex:1 1 340px"><b>Your code</b><pre>${code ? paint(code) : '<span class="c">No answer</span>'}</pre></div><div class="stack s8" style="flex:1 1 340px"><b>Lab code</b><pre>${paint(s.sol)}</pre></div></div>${code ? `<p>${miss.length ? "Not found in your code: " + miss.map(k => `<code>${esc(k)}</code>`).join(" ") : "All the key words are in your code."}</p>` : ""}<div><button class="btn small teal" data-c="${c}"></button></div></div>`; }).join("")}</section>`).join("")}</div>`;
  const S = () => { $("#sc").textContent = `${scoreOf(x)} of ${tot} steps`; $("#bn").textContent = bonusOf(x, n); $$("[data-c]").forEach(b => { const on = !!x.self[b.dataset.c]; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.textContent = on ? "Marked correct" : "My code is correct"; }); };
  $$("[data-c]").forEach(b => b.onclick = () => { const c = b.dataset.c; if (x.self[c]) delete x.self[c]; else x.self[c] = 1; save(); S(); }); S();
}

/* ---------- settings ---------- */
function vSettings() {
  app.innerHTML = `<div class="wrap stack" style="max-width:760px;gap:28px"><h1>Settings</h1><section class="stack s8"><h2>Name and start date</h2><p>${esc(st.name)}, from ${nice(st.start, 1)}</p><p><a class="btn" href="#/start">Change them</a></p></section><section class="stack s8" id="sy"></section><section class="stack s8"><h2>Backup</h2><p>Your progress is saved in this browser. Download a backup before you clear the browser data.</p><div class="row"><button class="btn" id="dl">Download backup</button><label class="btn">Restore a backup<input type="file" id="up" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></label></div></section><section class="stack s8"><h2>Delete progress</h2><p>This deletes your name, answers and exams from this browser.</p><p><button class="btn" id="rm">Delete my progress</button></p></section><p class="muted">Course content: KAUST Academy labs, exercises and slides. Day summaries: Hassan Mohammed Nasr. Videos: Andrew Ng, DeepLearning.AI. Study notes by Samar. Questions: Study Question Bank by @os17re. <a href="privacy.html">Privacy policy</a></p></div>`;
  syncBox();
  $("#dl").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(st)], { type: "application/json" })); a.download = "stage2-backup-" + today() + ".json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  $("#up").onchange = async e => { try { const o = JSON.parse(await e.target.files[0].text()); if (!o || typeof o !== "object" || !plan(o.start) || !o.ans || !o.done) throw 0; ask("Restore this backup?", "It replaces the progress in this browser.", "Restore backup", () => { st = Object.assign(fresh(), o); upgrade(); save(); toast("Backup restored"); location.hash = "#/plan"; }); } catch (_) { toast("This file is not a backup from this site"); } };
  $("#rm").onclick = () => ask("Delete your progress?", Sync.on ? "This deletes it from this device and turns off sync here. Your online copy and your other devices stay as they are." : "This cannot be undone. Download a backup first if you may need it.", "Delete progress", () => { Sync.stop(); st = fresh(); save(); location.hash = "#/start"; });
}
function syncLine() {
  const e = $("#syst"); if (!e) return;
  const t = Sync.at ? new Date(Sync.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) : "";
  e.textContent = Sync.state === "busy" ? "Syncing…" : Sync.state === "error" ? "Could not sync now. Your progress is saved on this device, and the site will try again." : t ? "Last synced at " + t : "";
}
const loadQR = () => window.qrcode ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = "js/qrcode.js?v=5"; s.onload = ok; s.onerror = no; document.head.append(s); });
function syncBox() {
  const el = $("#sy"); if (!el) return;
  if (!Sync.on) {
    el.innerHTML = `<h2>Sync my devices</h2><p>Use the same progress on your phone and laptop. You get a private link to open on your other device. No account needed.</p><div class="row"><button class="btn main" id="son">Turn on sync</button><a href="#/sync">I have a sync link</a></div><p class="msg no-t" id="serr" role="status" style="flex:none"></p>`;
    $("#son").onclick = async e => { const b = e.target; b.disabled = true; b.textContent = "Turning on…"; $("#serr").textContent = ""; try { await Sync.create(); syncBox(); toast("Sync is on"); } catch (x) { console.warn("Sync:", x.message); b.disabled = false; b.textContent = "Turn on sync"; $("#serr").textContent = "Could not turn on sync. Check your internet connection and try again."; } };
    return;
  }
  el.innerHTML = `<h2>Sync my devices</h2><p><b>Sync is on.</b> <span id="syst" role="status"></span></p><p>On your other device, scan this code with the camera or open the link.</p><div class="row" style="align-items:flex-start"><div id="qr" style="width:190px;height:190px;background:#fff;border:1px solid var(--line);border-radius:8px;padding:10px"></div><div class="stack s8" style="flex:1 1 260px"><button class="btn main" id="scp">Copy my sync link</button><button class="btn" id="snow">Sync now</button><p class="muted"><b>Keep this link private.</b> Anyone who has it can see and change your progress. Save it somewhere safe: if you lose all your devices, it is the only way back.</p></div></div><div class="row"><button class="link" id="soff">Turn off sync on this device</button><button class="link" id="sdel">Delete the online copy</button></div>`;
  syncLine();
  loadQR().then(() => { const q = $("#qr"); if (!q || !Sync.on) return; const c = qrcode(0, "M"); c.addData(Sync.link()); c.make(); q.innerHTML = c.createSvgTag({ cellSize: 4, margin: 0, scalable: true, title: "QR code of your sync link" }); }).catch(() => { const q = $("#qr"); if (q) q.remove(); });
  $("#scp").onclick = async () => { try { await navigator.clipboard.writeText(Sync.link()); toast("Link copied"); } catch (e) { prompt("Copy your sync link:", Sync.link()); } };
  $("#snow").onclick = () => Sync.now();
  $("#soff").onclick = () => ask("Turn off sync here?", "Your progress stays on this device and online, but this device stops sharing changes. Keep your link if you want to connect again.", "Turn off sync", () => { Sync.stop(); syncBox(); });
  $("#sdel").onclick = () => ask("Delete the online copy?", "Sync stops on all your devices. Each device keeps its own progress.", "Delete online copy", async () => { try { await Sync.remove(); syncBox(); toast("Online copy deleted"); } catch (e) { toast("Could not delete it. Try again."); } });
}
function vSync(code) {
  document.body.className = "paper";
  const c = Sync.parse(code || ""), has = Object.keys(st.done).length + Object.keys(st.ans).length > 0;
  if (c && Sync.code === c) { location.replace("#/settings"); return; }
  app.innerHTML = `<div class="wrap" style="max-width:620px"><form class="stack"><h1>Sync this device</h1><p>${c ? "This device will share progress with your other devices." : "Open Settings on your other device, turn on sync, and copy the link."}</p>${c ? "" : `<label class="field">Your sync link<input id="sl" required autocomplete="off" spellcheck="false" placeholder="Paste the link"></label>`}${st.name ? "" : `<label class="field">Your name<input id="nm" required maxlength="40" autocomplete="given-name"></label>`}${has ? `<p class="note">The progress on this device and the online progress will be joined. Nothing is lost.</p>` : ""}${Sync.on ? `<p class="warn">This device already syncs with another link. It will use the new link instead.</p>` : ""}<div class="row"><button class="btn main">Sync this device</button><a href="${st.name && plan(st.start) ? "#/plan" : "#/start"}">Not now</a></div><p class="msg no-t" role="status" style="flex:none"></p></form></div>`;
  $("form").onsubmit = async e => {
    e.preventDefault(); const k = c || Sync.parse($("#sl").value), m = $(".msg", app), b = $("button", app), nm = $("#nm") ? $("#nm").value.trim() : st.name;
    if (!k) { m.textContent = "This is not a sync link. Copy it again from Settings on your other device."; return; }
    b.disabled = true; b.textContent = "Syncing…"; m.textContent = "";
    try {
      if (!await Sync.join(k)) { m.textContent = "This link does not work any more. Copy a new one from your other device."; b.disabled = false; b.textContent = "Sync this device"; return; }
      st.name = nm; save(); toast("This device is synced"); location.replace("#/plan");
    } catch (x) { console.warn("Sync:", x.message); m.textContent = "Could not connect. Check your internet connection and try again."; b.disabled = false; b.textContent = "Sync this device"; }
  };
}
/* ---------- what is new ---------- */
const newItems = () => P.study.flatMap(u => u.lessons.filter(l => P.news.lessons.includes(l[0])).map(l => [u, l]));
function vNew() {
  const it = newItems(), d = it.filter(([, l]) => st.done[l[0]]).length;
  app.innerHTML = `<div class="wrap stack" style="max-width:860px;gap:28px"><h1>What changed</h1><p>KAUST Academy updated the slides for the four days. The notes and lessons here follow the new version. The full exams still use the past exam questions.</p><section class="stack s8"><h2>New lessons, ${d} of ${it.length} done</h2><ul class="lessons">${it.map(([u, l]) => `<li><a href="#/study/${u.id}/${l[0]}">${tick(st.done[l[0]])}<span class="t">${esc(l[1])}</span><span class="d">${esc(u.title)}</span></a></li>`).join("")}</ul></section><section class="stack s8"><h2>Practice questions for the new topics</h2><p>Written for this site. They are not past exam questions.</p><div class="list">${P.study.filter(u => u.more).map(u => { const q = moreOf(u); return `<a class="item" href="#/quiz/${u.more}"><b class="g">${esc(TOPIC[u.more].replace("New: ", "").replace(/^./, c => c.toUpperCase()))}</b><span class="muted">${answered(q)} of ${q.length}</span>${bar(answered(q), q.length)}</a>`; }).join("")}</div></section><section class="stack s8"><h2>Explanations that changed</h2>${P.news.changed.map(c => `<p><b>${esc(c[0])}.</b> ${esc(c[1])}</p>`).join("")}</section><section class="stack s8"><h2>2026 practical exam</h2><div class="list">${PB.questions.filter(q => yearOf(q) === 2026).map(q => `<a class="item" href="#/practical/${q.id}">${tick(q.steps.every(s => st.prac[q.id + ":" + s.id]))}<b class="g">${esc(q.title)}</b></a>`).join("")}</div></section></div>`;
}
/* Shown once to each person who already had a plan. New people do not need it. */
let newsReady = !Sync.on;   // with sync on, wait: another device may have shown it already
function showNews() {
  const p = location.hash.replace(/^#\/?/, "").split("/")[0];
  if (!newsReady || !["plan", "", "day", "study", "labs", "revision", "exams", "settings"].includes(p) || !st.name || st.news === P.news.id || $("dialog[open]")) return;
  const n = newItems().filter(([, l]) => !st.done[l[0]]).length, d = document.createElement("dialog");
  d.innerHTML = `<form method="dialog" class="stack"><h2>The slides were updated</h2><p>KAUST Academy changed the slides for the four days, so this site has new content:</p><ul style="padding-left:20px;display:grid;gap:8px"><li><b>${n} new lessons.</b> They show as not done, so your progress may go down a little.</li><li><b>${ALL.filter(q => q.extra).length} practice questions</b> for the new topics.</li><li><b>The 2026 practical exam</b>, with solutions.</li><li><b>Samar's new notes</b> on every page, and as a PDF.</li><li><b>Some explanations changed</b>, such as squared error for classification and the F1 baseline.</li></ul><p>Everything you finished is still saved.</p><div class="row"><button class="btn main" value="y">See what changed</button><button class="btn" value="n">Close</button></div></form>`;
  document.body.append(d);
  d.addEventListener("close", () => { const y = d.returnValue === "y"; d.remove(); st.news = P.news.id; save(); if (y) location.hash = "#/new"; });
  d.showModal();
}
function vLost() { app.innerHTML = `<div class="wrap stack"><h1>This page does not exist</h1><p><a href="#/plan">Go to your plan</a></p></div>`; }

/* ---------- routes ---------- */
const ROUTES = { start: [vStart], plan: [vPlan, "Plan"], day: [vDay, "Study"], study: [(a, b) => a ? vStudy(a, b) : vStudyHome(), "Study"], notes: [vNotes, "Revision"], sheets: [vSheets, "Revision"], summary: [vSummary, "Revision"], labs: [vLabs, "Labs"], lab: [vLab, "Labs"], quiz: [vQuiz, "Revision"], revision: [a => a ? vRev(a) : vRevHome(), "Revision"], practical: [vPractical, "Revision"], exams: [vExams, "Exams"], exam: [vExam, "Exams"], result: [vResult, "Exams"], settings: [vSettings, "Settings"], sync: [vSync], new: [vNew, "Study"] };
let first = true;
function route() {
  clearInterval(timer);
  const [p, a, b] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
  if (!plan(st.start) || !st.name) { if (p !== "start" && p !== "sync") { location.replace("#/start"); if (p === "" || first) { first = false; } return; } }
  const r = ROUTES[p || "plan"], cur = r && r[1];
  document.body.className = ""; const top = $("#top"); top.hidden = p === "start" || p === "sync";
  top.innerHTML = `<div class="in"><a class="brand" href="#/plan">Stage 2 study</a>${["Plan", "Study", "Labs", "Revision", "Exams", "Settings"].map(n => `<a href="#/${n.toLowerCase()}" ${n === cur ? 'aria-current="page"' : ""}>${n}</a>`).join("")}</div>`;
  (r ? r[0] : vLost)(a, b);
  const h = $("h1", app); document.title = (h ? h.textContent + " | " : "") + "Stage 2 study";
  showNews();
  if (!first) { scrollTo(0, 0); app.focus({ preventScroll: true }); } first = false;
}
addEventListener("hashchange", route);
addEventListener("storage", e => { if (e.key === KEY && e.newValue) { try { st = Object.assign(fresh(), JSON.parse(e.newValue)); } catch (_) {} } });
if (!location.hash) history.replaceState(null, "", "#/plan");
route();
Sync.init({
  get: () => st, changed() { if (!newsReady && Sync.state !== "busy") { newsReady = true; setTimeout(showNews, 0); } if (Sync.state === "gone") { toast("The online copy was deleted. Sync is off."); syncBox(); } else syncLine(); },
  applied() {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
    const [p, a] = location.hash.replace(/^#\/?/, "").split("/"), x = p === "exam" && st.exams[a];
    if (x && x.end) location.hash = "#/result/" + a;
    else if (["", "plan", "day", "labs", "exams"].includes(p) || (["study", "revision"].includes(p) && !a)) { if (document.querySelector("dialog[open]")) return; const y = scrollY; route(); scrollTo(0, y); }
  }
});
window.S2 = { theorySet, plan, paint, passes, pagesOf, pageSrc, Q, ALL };
})();
