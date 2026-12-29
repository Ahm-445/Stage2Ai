/* Device sync with a private code. No accounts and no cookies.
 * The addresses below are public by design: the database only answers to three functions, and each needs the code.
 * Never put a Neon connection string or password in this file. See setup/neon-sync.sql. */
(function () {
"use strict";
const AUTH = "https://ep-aged-butterfly-bnh41uya.neonauth.c-10.us-east-2.aws.neon.tech/neondb/auth";
const API = "https://ep-aged-butterfly-bnh41uya.apirest.c-10.us-east-2.aws.neon.tech/neondb/rest/v1";
const KEY = "stage2study.sync", WAIT = 20000;
const obj = x => x !== null && typeof x === "object" && !Array.isArray(x);
const canon = x => Array.isArray(x) ? "[" + x.map(canon).join() + "]" : obj(x) ? "{" + Object.keys(x).filter(k => x[k] !== undefined).sort().map(k => JSON.stringify(k) + ":" + canon(x[k])).join() + "}" : JSON.stringify(x === undefined ? null : x);
const same = (a, b) => a === b || (a !== undefined && b !== undefined && canon(a) === canon(b));
const copy = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));

/* Three-way merge. base = the last version both devices agreed on. */
function merge(base, mine, theirs, path) {
  if (same(mine, theirs) || same(theirs, base)) return copy(mine);
  if (same(mine, base)) return copy(theirs);
  const p = path || [];
  if (p.length === 2 && p[0] === "ans" && obj(mine) && obj(theirs)) return copy(theirs.d > mine.d ? theirs : mine);
  if (p.length === 2 && p[0] === "exams" && obj(mine) && obj(theirs) && mine.start !== theirs.start) return copy(theirs.start > mine.start ? theirs : mine);
  if (Array.isArray(mine) && Array.isArray(theirs)) {
    if (p[0] !== "history") return copy(mine);
    const seen = new Set(), all = [];
    theirs.concat(mine).forEach(x => { const k = canon(x); if (!seen.has(k)) { seen.add(k); all.push(copy(x)); } });
    return all.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
  }
  if (obj(mine) && obj(theirs)) {
    const b = obj(base) ? base : {}, o = {};
    new Set(Object.keys(theirs).concat(Object.keys(mine))).forEach(k => { const v = merge(b[k], mine[k], theirs[k], p.concat(k)); if (v !== undefined) o[k] = v; });
    return o;
  }
  if (p[0] === "start" && base === undefined) return theirs || mine;
  if (typeof mine === "string" && typeof theirs === "string" && base === undefined) return theirs.length > mine.length ? theirs : mine;
  return mine === undefined ? undefined : copy(mine);
}
/* Changes an object without replacing it, so open pages keep working on the same data. */
function assign(to, from) {
  Object.keys(to).forEach(k => { if (!(k in from)) delete to[k]; });
  Object.keys(from).forEach(k => { if (obj(to[k]) && obj(from[k])) assign(to[k], from[k]); else if (!same(to[k], from[k])) to[k] = copy(from[k]); });
}

let host, meta = null, busy = null, timer = 0, token = null, tokenEnd = 0, state = "idle", lastError = "";
try { meta = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
const store = () => { try { if (meta) localStorage.setItem(KEY, JSON.stringify(meta)); else localStorage.removeItem(KEY); } catch (e) {} };
const cloud = () => { const s = copy(host.get()); delete s.name; return s; };
const tell = (s, e) => { state = s; lastError = e || ""; host.changed(); };

async function http(url, opt) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 20000);
  try { return await fetch(url, Object.assign({ credentials: "omit", cache: "no-store", signal: c.signal }, opt)); } finally { clearTimeout(t); }
}
async function getToken() {
  if (token && Date.now() < tokenEnd - 60000) return token;
  const r = await http(AUTH + "/token/anonymous"); if (!r.ok) throw new Error("token " + r.status);
  token = (await r.json()).token;
  try { tokenEnd = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).exp * 1000; } catch (e) { tokenEnd = Date.now() + 300000; }
  return token;
}
async function call(fn, args, again) {
  const r = await http(API + "/rpc/" + fn, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + await getToken() }, body: JSON.stringify(args) });
  if (r.status === 401 && !again) { token = null; return call(fn, args, true); }
  if (!r.ok) throw new Error(fn + " " + r.status + " " + (await r.text()).slice(0, 200));
  let v = await r.json(); if (Array.isArray(v)) v = v[0]; if (v && v[fn]) v = v[fn];
  return v;
}
function take(theirs, rev) {
  const mine = cloud(), out = merge(meta.base || undefined, mine, theirs);
  meta.base = copy(theirs); meta.rev = rev; store();
  if (!same(out, mine)) { out.name = host.get().name; assign(host.get(), out); host.applied(); }
}
function gone() { meta = null; store(); tell("gone"); }
async function run() {
  for (let i = 0; i < 5 && meta; i++) {
    const now = cloud(), code = meta.code;
    if (meta.rev && same(now, meta.base)) {
      const r = await call("sync_load", { p_code: code, p_rev: meta.rev });
      if (!meta || meta.code !== code) return;
      if (!r.found) return gone();
      if (!r.data) break;
      take(r.data, r.rev);
    } else {
      const r = await call("sync_save", { p_code: code, p_rev: meta.rev, p_data: now });
      if (!meta || meta.code !== code) return;
      if (r.ok) { meta.base = now; meta.rev = r.rev; store(); if (same(cloud(), now)) break; }
      else if (r.found === false) return gone();
      else take(r.data, r.rev);
    }
  }
  if (meta) { meta.at = Date.now(); store(); tell("ok"); }
}
function sync() {
  clearTimeout(timer); timer = 0;
  if (!meta) return Promise.resolve();
  if (busy) return busy;
  tell("busy");
  busy = run().catch(e => { console.warn("Sync:", e.message); tell("error", e.message); }).finally(() => { busy = null; });
  return busy;
}
const newCode = () => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const parse = t => { const m = String(t || "").trim().match(/(?:^|#\/sync\/)([A-Za-z0-9_-]{22})$/); return m ? m[1] : null; };

window.Sync = {
  merge, assign, parse, canon,
  init(h) {
    host = h; if (!meta) return; sync();
  },
  get on() { return !!meta; }, get code() { return meta && meta.code; }, get at() { return meta && meta.at; }, get state() { return state; }, get error() { return lastError; },
  link: () => location.href.split("#")[0] + "#/sync/" + meta.code,
  /* After every change: wait for a quiet moment, so many clicks make one save. */
  dirty() { if (meta && !timer) timer = setTimeout(sync, WAIT); },
  now: sync,
  async create() { const code = newCode(), data = cloud(), r = await call("sync_save", { p_code: code, p_rev: 0, p_data: data }); if (!r.ok) throw new Error("not created"); meta = { code, rev: r.rev, base: data, at: Date.now() }; store(); tell("ok"); },
  /* Joins an existing code. Returns false if the code does not exist. */
  async join(code) { const r = await call("sync_load", { p_code: code, p_rev: 0 }); if (!r.found) return false; meta = { code, rev: 0, base: null, at: 0 }; take(r.data, r.rev); await sync(); return true; },
  stop() { clearTimeout(timer); timer = 0; meta = null; store(); state = "idle"; },
  async remove() { await call("sync_delete", { p_code: meta.code }); this.stop(); }
};
addEventListener("visibilitychange", () => { if (!meta) return; if (document.visibilityState === "visible") sync(); else if (timer) sync(); });
addEventListener("online", () => sync());
addEventListener("storage", e => { if (e.key === KEY) { try { meta = JSON.parse(e.newValue || "null"); } catch (_) {} } });
})();
