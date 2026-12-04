importScripts("defaults.js");
const day = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
async function get() {
  const s = await chrome.storage.local.get(["cfg", "sess", "log", "blocks", "pending"]);
  return { cfg: { ...DEF, ...(s.cfg || {}) }, sess: s.sess || { active: false }, log: s.log || {}, blocks: s.blocks || {}, pending: s.pending || null };
}
const hostOf = (u) => { try { return new URL(u).hostname; } catch (e) { return ""; } };
const allowedList = (cfg) => [...new Set([...cfg.allow, ...cfg.trusted, ...AUTH, hostOf(cfg.appUrl)].filter(Boolean))];
// Blocked pages send you back to the PrepBuddy page (falls back to the built-in block page).
const okUrl = (u) => /^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)[:\/])/.test(u || "");
const target = (cfg) => okUrl(cfg.appUrl) ? cfg.appUrl : chrome.runtime.getURL("blocked.html");
const redirectAction = (cfg) => okUrl(cfg.appUrl) ? { type: "redirect", redirect: { url: cfg.appUrl } } : { type: "redirect", redirect: { extensionPath: "/blocked.html" } };

// Study time only counts while a session is on and the browser window is in front.
async function accrue() {
  const { sess, log } = await get();
  if (!sess.active) return;
  const now = Date.now(), gap = Math.min((now - (sess.last || now)) / 1000, 90);
  if (sess.focused && gap > 0) {
    const d = day();
    log[d] = log[d] || {};
    log[d][sess.subject] = (log[d][sess.subject] || 0) + gap;
    await chrome.storage.local.set({ log });
  }
  sess.last = now;
  await chrome.storage.local.set({ sess });
}
async function applyRules(on) {
  const { cfg } = await get();
  const red = redirectAction(cfg), add = [];
  if (on) {
    if (cfg.strict) add.push({ id: 1, priority: 1, action: red, condition: { urlFilter: "|http", resourceTypes: ["main_frame"] } });
    else if (cfg.block.length) add.push({ id: 1, priority: 1, action: red, condition: { requestDomains: cfg.block, resourceTypes: ["main_frame"] } });
    add.push({ id: 2, priority: 2, action: { type: "allow" }, condition: { requestDomains: allowedList(cfg), resourceTypes: ["main_frame"] } });
  }
  await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [1, 2], addRules: add });
}
// Sends tabs that are already open on a blocked site to the block page.
async function sweep() {
  const { cfg } = await get(), al = allowedList(cfg);
  for (const t of await chrome.tabs.query({})) {
    if (!t.url || !/^https?:/.test(t.url)) continue;
    const h = new URL(t.url).hostname;
    const bad = cfg.strict ? !hostOk(h, al) : (hostOk(h, cfg.block) && !hostOk(h, al));
    if (bad) { chrome.tabs.update(t.id, { url: target(cfg) }); countBlock(); }
  }
}
async function countBlock() { const d = day(), { blocks } = await get(); blocks[d] = (blocks[d] || 0) + 1; await chrome.storage.local.set({ blocks }); }
try { chrome.declarativeNetRequest.onRuleMatchedDebug.addListener((i) => { if (i.rule && i.rule.ruleId === 1) countBlock(); }); } catch (e) {}
async function start(subject) {
  await accrue();
  await chrome.storage.local.set({ sess: { active: true, subject, focused: true, started: Date.now(), last: Date.now() } });
  await applyRules(true);
  await sweep();
  chrome.alarms.create("tick", { periodInMinutes: 0.5 });
}
async function stop() {
  await accrue();
  await chrome.storage.local.set({ sess: { active: false } });
  await applyRules(false);
  chrome.alarms.clear("tick");
}
async function status() {
  const { cfg, sess, blocks } = await get();
  return { pb: "ext", type: "status", active: !!sess.active, subject: sess.subject || null, allow: cfg.allow.length, strict: !!cfg.strict, blocks: blocks[day()] || 0 };
}
chrome.alarms.onAlarm.addListener((a) => { if (a.name === "tick") accrue(); });
chrome.windows.onFocusChanged.addListener(async (id) => {
  await accrue();
  const { sess } = await get();
  if (sess.active) {
    sess.focused = id !== chrome.windows.WINDOW_ID_NONE;
    sess.last = Date.now();
    await chrome.storage.local.set({ sess });
  }
});
chrome.runtime.onStartup.addListener(async () => {
  const { sess } = await get();
  if (sess.active) {
    sess.focused = true; sess.last = Date.now();
    await chrome.storage.local.set({ sess });
    chrome.alarms.create("tick", { periodInMinutes: 0.5 });
  }
});
function frameHost(sender) {
  const out = [];
  for (const u of [sender.origin, sender.url, sender.tab && sender.tab.url]) { try { out.push(new URL(u).hostname); } catch (e) {} }
  return out;
}
chrome.runtime.onMessage.addListener((m, sender, send) => {
  (async () => {
    const { cfg } = await get();
    // ---- messages from a web page (through bridge.js) ----
    if (m.type === "web") {
      if (!frameHost(sender).some((h) => hostOk(h, cfg.trusted))) {
        const h = frameHost(sender).find(Boolean) || "unknown page";
        await chrome.storage.local.set({ pending: { origin: h, at: Date.now() } });
        chrome.action.setBadgeText({ text: "!" });
        chrome.action.setBadgeBackgroundColor({ color: "#ff2d55" });
        return send(null);
      }
      const d = m.msg || {};
      const tu = sender.tab && sender.tab.url;
      if (tu && /^https:\/\/[^/]*claude\.ai\/artifact\//.test(tu)) { const u = tu.split("#")[0].split("?")[0]; if (u !== cfg.appUrl) { cfg.appUrl = u; await chrome.storage.local.set({ cfg: { ...cfg, appUrl: u } }); } }
      if (Array.isArray(d.allow)) {
        const allow = [...new Set(d.allow.slice(0, 200).map(dom).filter((x) => x.includes(".")))];
        await chrome.storage.local.set({ cfg: { ...cfg, allow, strict: true } });
        const { sess } = await get();
        if (sess.active) { await applyRules(true); await sweep(); }
      }
      if (d.type === "focus") { if (d.on) await start(String(d.subject || "Study")); else await stop(); }
      return send(await status());
    }
    // ---- messages from the extension's own pages ----
    if (sender.id !== chrome.runtime.id) return send(null);
    if (m.type === "start") await start(m.subject);
    if (m.type === "stop") await stop();
    if (m.type === "apply") { const { sess } = await get(); if (sess.active) { await applyRules(true); await sweep(); } }
    if (m.type === "trust") {
      const h = dom(m.host);
      if (h) await chrome.storage.local.set({ cfg: { ...cfg, trusted: [...new Set([...cfg.trusted, h])] } });
      await chrome.storage.local.remove("pending");
      chrome.action.setBadgeText({ text: "" });
    }
    if (m.type === "ignore") { await chrome.storage.local.remove("pending"); chrome.action.setBadgeText({ text: "" }); }
    if (m.type === "block") { const d = day(); const { blocks } = await get(); blocks[d] = (blocks[d] || 0) + 1; await chrome.storage.local.set({ blocks }); }
    send({ ok: true });
  })();
  return true;
});
