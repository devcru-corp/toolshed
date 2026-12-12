// Vanilla lightbox for figure.shot images. No dependencies, no build step.
// Click (or Enter/Space) a screenshot to enlarge; Esc, Close, or a click
// outside the image dismisses it.
(() => {
  const shots = document.querySelectorAll("figure.shot img");
  if (!shots.length) return;

  const overlay = document.createElement("div");
  overlay.className = "lightbox";
  overlay.hidden = true;
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Enlarged screenshot");
  const img = document.createElement("img");
  const cap = document.createElement("p");
  cap.className = "lightbox-cap";
  const close = document.createElement("button");
  close.className = "lightbox-close";
  close.type = "button";
  close.textContent = "Close";
  overlay.append(img, cap, close);
  document.body.append(overlay);

  let lastFocus = null;
  const open = (source) => {
    img.src = source.currentSrc || source.src;
    img.alt = source.alt;
    cap.textContent = source.alt;
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    close.focus();
  };
  const shut = () => {
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  shots.forEach((s) => {
    s.classList.add("zoomable");
    s.tabIndex = 0;
    s.setAttribute("role", "button");
    s.title = "Click to enlarge";
    s.addEventListener("click", () => open(s));
    s.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(s);
      }
    });
  });

  overlay.addEventListener("click", (e) => {
    if (e.target !== img) shut();
  });
  close.addEventListener("click", shut);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) shut();
  });
})();
