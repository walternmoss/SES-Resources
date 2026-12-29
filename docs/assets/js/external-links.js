function applyExternalLinkTargets() {
  document.querySelectorAll('a[href^="http"]').forEach((link) => {
    if (link.hostname && link.hostname !== window.location.hostname) {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    }
  });
}

if (typeof document$ !== "undefined") {
  document$.subscribe(applyExternalLinkTargets);
} else {
  document.addEventListener("DOMContentLoaded", applyExternalLinkTargets);
}