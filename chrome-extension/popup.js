const $ = (id) => document.getElementById(id);
const SUBJ = [["Physics", "#ff3b5c"], ["Chemistry", "#f5b942"], ["Maths", "#4aa8ff"]];
let pick = "Physics";
const day = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const fmt = (s) => { s = Math.floor(s); return Math.floor(s / 3600) + ":" + String(Math.floor(s % 3600 / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
async function render() {
  const s = await chrome.storage.local.get(["cfg", "sess", "log", "blocks", "pending"]);
  const sess = s.sess || { active: false }, log = (s.log || {})[day()] || {}, cfg = { ...DEF, ...(s.cfg || {}) };
  const live = sess.active && sess.focused ? Math.min((Date.now() - sess.last) / 1000, 90) : 0;
  $("t").textContent = fmt(Object.values(log).reduce((a, b) => a + b, 0) + live);
  $("sub").innerHTML = SUBJ.map(([n, c]) => {
    const on = sess.active ? sess.subject === n : pick === n;
    return `<button class="sb ${on ? "on" : ""}" data-s="${n}" style="--c:${c}"><span>${on && sess.active ? "❚❚" : "▶"}</span><b>${n}</b><time>${fmt((log[n] || 0) + (sess.active && sess.subject === n ? live : 0))}</time></button>`;
  }).join("");
  $("go").textContent = sess.active ? "Stop focus" : "Start focus";
  $("go").className = "go" + (sess.active ? " stop" : "");
  $("st").textContent = sess.active ? "Focus on" : "Idle"; $("st").className = "pill" + (sess.active ? " on" : "");
  $("blk").textContent = `Blocked ${(s.blocks || {})[day()] || 0} times today` + (sess.active && !sess.focused ? " · paused, browser not in front" : "");
  $("chips").innerHTML = cfg.allow.slice(0, 8).map((d) => `<span class="chip">${esc(d)}</span>`).join("") + (cfg.allow.length > 8 ? `<span class="chip">+${cfg.allow.length - 8}</span>` : "") || '<span class="mu">No sites allowed</span>';
  const p = s.pending;
  $("pend").hidden = !p;
  if (p) $("pend").innerHTML = `<b>A page wants to control focus mode</b><br>${esc(p.origin)}<br><button class="y" id="yes">Trust it</button><button class="n" id="no">Ignore</button>`;
}
$("sub").onclick = async (e) => {
  const b = e.target.closest(".sb"); if (!b) return;
  const s = (await chrome.storage.local.get("sess")).sess || {};
  if (s.active) await chrome.runtime.sendMessage({ type: "start", subject: b.dataset.s }); else pick = b.dataset.s;
  render();
};
$("go").onclick = async () => {
  const s = (await chrome.storage.local.get("sess")).sess || {};
  await chrome.runtime.sendMessage(s.active ? { type: "stop" } : { type: "start", subject: pick });
  render();
};
document.addEventListener("click", async (e) => {
  if (e.target.id === "yes") { const p = (await chrome.storage.local.get("pending")).pending; await chrome.runtime.sendMessage({ type: "trust", host: p.origin }); render(); }
  if (e.target.id === "no") { await chrome.runtime.sendMessage({ type: "ignore" }); render(); }
});
$("opt").onclick = () => chrome.runtime.openOptionsPage();
render(); setInterval(render, 1000);
