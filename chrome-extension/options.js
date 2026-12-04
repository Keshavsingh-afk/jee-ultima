const $ = (id) => document.getElementById(id);
const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let cfg = DEF;
async function load() { cfg = { ...DEF, ...((await chrome.storage.local.get("cfg")).cfg || {}) }; draw(); }
async function save(p) { cfg = { ...cfg, ...p }; await chrome.storage.local.set({ cfg }); await chrome.runtime.sendMessage({ type: "apply" }); draw(); }
function draw() {
  $("sl").innerHTML = cfg.allow.map((d) => `<span class="chip on">${esc(d)} <b data-rm="${esc(d)}">✕</b></span>`).join("") || '<span class="mu">No sites allowed. Everything will be blocked during focus.</span>';
  $("spre").innerHTML = PRESETS.map(([n, ds], i) => { const on = ds.every((x) => cfg.allow.includes(x)); return `<button class="chip ${on ? "on" : ""}" data-pre="${i}">${on ? "✓ " : "+ "}${n}</button>`; }).join("");
  $("tl").innerHTML = cfg.trusted.map((d) => `<span class="chip">${esc(d)} <b data-tr="${esc(d)}">✕</b></span>`).join("");
  $("strict").checked = !!cfg.strict; $("app").value = cfg.appUrl || ""; $("b").value = cfg.block.join("\n");
}
$("sl").onclick = (e) => { const r = e.target.closest("[data-rm]"); if (r) save({ allow: cfg.allow.filter((x) => x !== r.dataset.rm) }); };
$("tl").onclick = (e) => { const r = e.target.closest("[data-tr]"); if (r) save({ trusted: cfg.trusted.filter((x) => x !== r.dataset.tr) }); };
$("spre").onclick = (e) => { const b = e.target.closest("[data-pre]"); if (!b) return; const ds = PRESETS[+b.dataset.pre][1], on = ds.every((x) => cfg.allow.includes(x)); save({ allow: on ? cfg.allow.filter((x) => !ds.includes(x)) : [...new Set([...cfg.allow, ...ds])] }); };
function add() { const d = dom($("sin").value); if (!d || !d.includes(".")) { $("msg").textContent = "Enter a site like pw.live"; return; } $("sin").value = ""; $("msg").textContent = ""; save({ allow: [...new Set([...cfg.allow, d])] }); }
$("sadd").onclick = add; $("sin").onkeydown = (e) => { if (e.key === "Enter") add(); };
$("asv").onclick = () => { const u = $("app").value.trim(); save({ appUrl: /^https:\/\//.test(u) ? u : "" }); };
$("strict").onchange = () => save({ strict: $("strict").checked });
$("sb").onclick = () => save({ block: [...new Set($("b").value.split(/[\n,]+/).map(dom).filter(Boolean))] });
load();
