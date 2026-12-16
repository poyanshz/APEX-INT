/* Depth: geometric backdrop, card and logo drift with device tilt (gyroscope) or pointer. */
(() => {
  const root = document.documentElement;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let targetX = 0, targetY = 0, posX = 0, posY = 0, raf = 0, sensor = false;

  const frame = () => {
    posX += (targetX - posX) * 0.16;
    posY += (targetY - posY) * 0.16;
    root.style.setProperty("--px", posX.toFixed(4));
    root.style.setProperty("--py", posY.toFixed(4));
    raf = (Math.abs(targetX - posX) > 0.0015 || Math.abs(targetY - posY) > 0.0015)
      ? requestAnimationFrame(frame)
      : 0;
  };

  const set = (x, y) => {
    targetX = clamp(x, -1, 1);
    targetY = clamp(y, -1, 1);
    if (!raf) raf = requestAnimationFrame(frame);
  };

  const onOrient = (e) => {
    if (e.gamma == null && e.beta == null) return;
    sensor = true;
    set((e.gamma || 0) / 8.5, ((e.beta || 0) - 38) / 11.5);
  };
  window.addEventListener("deviceorientation", onOrient, true);

  let asked = false;
  document.addEventListener("pointerdown", () => {
    if (asked) return;
    asked = true;
    const DOE = window.DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === "function") {
      DOE.requestPermission()
        .then((state) => {
          if (state !== "granted") window.removeEventListener("deviceorientation", onOrient, true);
        })
        .catch(() => window.removeEventListener("deviceorientation", onOrient, true));
    }
  }, { once: true });

  window.addEventListener("pointermove", (e) => {
    if (sensor) return;
    set((e.clientX / window.innerWidth - 0.5) * 2.6, (e.clientY / window.innerHeight - 0.5) * 2.6);
  }, { passive: true });

  window.addEventListener("pointerleave", () => { if (!sensor) set(0, 0); });
})();
