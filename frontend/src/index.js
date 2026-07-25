// Static site (LocateNow) is served from /public/index.html.
// This React entry intentionally does nothing so it never overlays the static page.
const rootEl = document.getElementById("root");
if (rootEl) {
  // No React UI for this static marketing site.
  rootEl.style.display = "none";
}
