/* Rift Select web analytics. Set websiteId to the public Website ID from your own Umami Cloud account. No API keys or passwords belong here. */
(() => {
  const websiteId = "";
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(websiteId)) return;
  if (location.hostname !== "kerlern4109-svg.github.io" || !location.pathname.startsWith("/rift-select/")) return;
  const tracker = document.createElement("script");
  tracker.src = "https://cloud.umami.is/script.js";
  tracker.defer = true;
  tracker.setAttribute("data-website-id", websiteId);
  tracker.setAttribute("data-domains", "kerlern4109-svg.github.io");
  tracker.setAttribute("data-do-not-track", "true");
  tracker.setAttribute("data-exclude-hash", "true");
  document.head.appendChild(tracker);
})();
