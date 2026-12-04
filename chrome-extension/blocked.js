chrome.runtime.sendMessage({ type: "block" });
const Q = ["Discipline today, success tomorrow.", "One more chapter. One more question.", "Small steps every day beat big plans someday.", "Study now, shine later."];
document.getElementById("q").textContent = "“" + Q[Math.floor(Date.now() / 864e5) % Q.length] + "”";
const day = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
async function r() {
  const s = await chrome.storage.local.get(["sess", "log", "cfg"]);
  const sess = s.sess || {}, log = (s.log || {})[day()] || {}, cfg = { ...DEF, ...(s.cfg || {}) };
  const tot = Object.values(log).reduce((a, b) => a + b, 0);
  document.getElementById("t").textContent = Math.floor(tot / 3600) + "h " + String(Math.floor(tot % 3600 / 60)).padStart(2, "0") + "m studied today";
  if (sess.active) document.getElementById("p").textContent = `You are studying ${sess.subject}. Only your allowed sites are open.`;
  const g = document.getElementById("g");
  if (!g.dataset.done) { g.dataset.done = 1; g.innerHTML = cfg.allow.map((d) => `<a href="https://${d}">${d}</a>`).join("") || '<span class="mu">No sites allowed.</span>'; }
}
let sure = false;
document.getElementById("end").onclick = async (e) => {
  if (!sure) { sure = true; e.target.textContent = "Tap again to end focus mode"; e.target.classList.add("sure"); setTimeout(() => { sure = false; e.target.textContent = "End focus session"; e.target.classList.remove("sure"); }, 4000); return; }
  await chrome.runtime.sendMessage({ type: "stop" }); history.length > 1 ? history.back() : window.close();
};
r(); setInterval(r, 2000);
