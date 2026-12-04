// Lets the PrepBuddy web page talk to the extension. It only forwards messages
// the page posts to itself; the extension decides whether that page is trusted.
window.addEventListener("message", (e) => {
  if (e.source !== window) return;
  const d = e.data;
  if (!d || d.pb !== "web" || !d.type) return;
  try {
    chrome.runtime.sendMessage({ type: "web", msg: d }, (r) => {
      void chrome.runtime.lastError;
      if (r && r.pb === "ext") window.postMessage(r, "*");
    });
  } catch (x) {}
});
