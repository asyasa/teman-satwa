/* =====================================================
   Custom cursor
   - Hidden on touch devices via CSS.
   - Reads `data-cursor-target` to morph state.
   ===================================================== */
(function () {
  const el = document.querySelector("[data-cursor]");
  if (!el) return;
  if (window.matchMedia("(hover: none)").matches) {
    el.remove();
    return;
  }

  const dot = el.querySelector(".cursor__dot");
  const ring = el.querySelector(".cursor__ring");
  let x = innerWidth / 2, y = innerHeight / 2;
  let rx = x, ry = y;
  let dx = x, dy = y;

  document.addEventListener("mousemove", (e) => {
    x = e.clientX; y = e.clientY;
  });

  // Smooth follow
  const tick = () => {
    dx += (x - dx) * 0.6;
    dy += (y - dy) * 0.6;
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    if (ring) ring.style.transform =
      `translate3d(${rx - dx}px, ${ry - dy}px, 0) ${ring.style.transform.includes("scale") ? "" : ""}`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  // Hover handlers
  document.addEventListener("mouseover", (e) => {
    const t = e.target.closest("[data-cursor-target]");
    el.classList.remove("is-cta", "is-hover", "is-text");
    if (!t) return;
    const kind = t.getAttribute("data-cursor-target");
    if (kind === "cta") el.classList.add("is-cta");
    else if (kind === "text") el.classList.add("is-text");
    else el.classList.add("is-hover");
  });

  document.addEventListener("mouseleave", () => {
    el.classList.remove("is-cta", "is-hover", "is-text");
  });
})();
