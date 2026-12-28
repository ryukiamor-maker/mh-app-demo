let pendingClick = null;
const springs = new WeakMap();
function rubberband(overshoot, dim = 140, c = 0.35) {
  return (overshoot * dim * c) / (dim + c * Math.abs(overshoot));
}
function consumeGesture(e) {
  if (!pendingClick) return false;
  const block =
    performance.now() < pendingClick.until &&
    pendingClick.target.contains(e.target) &&
    e.detail !== 0;
  pendingClick = null;
  return block;
}
function settleCard(wrap, open, velocity = 0) {
  const face = wrap.querySelector(".swipe-front");
  const x = new DOMMatrix(getComputedStyle(face).transform).m41;
  springs.get(face)?.stop();
  wrap.classList.toggle("swipe-open", open);
  wrap.classList.remove("dragging");
  const target = open ? -174 : 0;
  const draw = (v) => (face.style.transform = "translate3d(" + v + "px,0,0)");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    draw(target);
    return;
  }
  springs.set(
    face,
    animate(x, target, {
      type: "spring",
      duration: 0.45,
      bounce: 0.16,
      velocity,
      onUpdate: draw,
    }),
  );
}
function syncSheetVisuals(app, sheet, y, travel) {
  const progress = Math.min(1, Math.max(0, y / Math.max(1, travel)));
  sheet.style.transform = "translate3d(0," + y + "px,0)";
  sheet.parentElement.style.backgroundColor =
    "rgba(13,15,19," + (0.38 * (1 - progress)).toFixed(3) + ")";
  const surface = app.querySelector(".surface");
  if (surface && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const s = 0.968 + 0.032 * progress;
    surface.style.transform = "scale(" + s.toFixed(4) + ")";
  }
}
function wireGestures() {
  const app = document.getElementById("phone-app");
  let g, hold;
  app.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    pendingClick = null;
    const sheet = e.target.closest('[role="dialog"]'),
      card = e.target.closest(".swipe-card");
    for (const w of app.querySelectorAll(".swipe-open"))
      if (w !== card) settleCard(w, false);
    if (e.target.closest("button,input,select,textarea,a,label")) return;
    if (sheet) {
      const handleArea = e.target.closest(
        ".sheet-handle,.sheet-title,.dev-dialog>.dev-setting-line",
      );
      if (!handleArea && sheet.scrollTop > 0) return;
    }
    if (!sheet && !card) return;
    const face = sheet || card.querySelector(".swipe-front");
    const scale = app.getBoundingClientRect().width / app.offsetWidth;
    const matrix = new DOMMatrix(getComputedStyle(face).transform);
    g = {
      sheet,
      card,
      face,
      scale,
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      start: sheet ? matrix.m42 : matrix.m41,
      travel: sheet ? sheet.offsetHeight : 174,
      velocity: 0,
      delta: 0,
      time: e.timeStamp,
      active: false,
    };
    if (card)
      hold = setTimeout(() => {
        if (!g) return;
        g = null;
        pendingClick = { target: card, until: performance.now() + 600 };
        window.MH_DEMO.handle("item-menu", {
          dataset: { kind: card.dataset.swipeKind, id: card.dataset.swipeId },
        });
      }, 520);
  });
  app.addEventListener("pointermove", (e) => {
    if (!g || e.pointerId !== g.id) return;
    const dx = (e.clientX - g.x) / g.scale,
      dy = (e.clientY - g.y) / g.scale;
    const d = g.sheet ? dy : dx,
      cross = g.sheet ? dx : dy;
    if (!g.active) {
      if (Math.max(Math.abs(d), Math.abs(cross)) < 6) return;
      clearTimeout(hold);
      if (Math.abs(cross) > Math.abs(d)) {
        g = null;
        return;
      }
      // Inside sheet body (non-handle), scrolling upward should scroll normally
      if (
        g.sheet &&
        d < 0 &&
        g.sheet.scrollHeight > g.sheet.clientHeight + 2
      ) {
        g = null;
        return;
      }
      g.active = true;
      springs.get(g.face)?.stop();
      g.card?.classList.add("dragging");
      if (g.sheet) {
        g.sheet.parentElement.classList.add("tracking");
        g.sheet.style.transition = "none";
        const surface = app.querySelector(".surface");
        if (surface) surface.style.transition = "none";
      }
      g.face.setPointerCapture(g.id);
    }
    g.velocity = ((d - g.delta) * 1000) / Math.max(8, e.timeStamp - g.time);
    g.time = e.timeStamp;
    g.delta = d;
    let position = g.start + d;
    if (g.sheet) {
      if (position < 0) position = -rubberband(-position, 140, 0.35);
      syncSheetVisuals(app, g.sheet, position, g.travel);
    } else {
      if (position > 0) position = rubberband(position, 120, 0.18);
      if (position < -174)
        position = -174 - rubberband(-174 - position, 120, 0.28);
      g.face.style.transform = "translate3d(" + position + "px,0,0)";
    }
  });
  function finish(e) {
    if (!g || g.id !== e.pointerId) return;
    clearTimeout(hold);
    const drag = g;
    g = null;
    if (!drag.active) return;
    pendingClick = { target: drag.face, until: performance.now() + 350 };
    const cancelled = e.type === "pointercancel",
      v = e.timeStamp - drag.time > 50 || cancelled ? 0 : drag.velocity;
    const rawPos = drag.start + drag.delta;
    if (drag.sheet) {
      const sheet = drag.sheet;
      const surface = app.querySelector(".surface");
      const currentY =
        rawPos < 0 ? -rubberband(-rawPos, 140, 0.35) : rawPos;
      const shouldDismiss =
        !cancelled && v >= -200 && (v > 480 || rawPos > 0.36 * drag.travel);
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cleanup = () => {
        sheet.parentElement?.classList.remove("tracking");
        if (sheet.parentElement) sheet.parentElement.style.backgroundColor = "";
        sheet.style.transition = "";
        sheet.style.transform = "";
        if (surface) {
          surface.style.transition = "";
          surface.style.transform = "";
        }
      };
      if (shouldDismiss) {
        if (reduced) {
          cleanup();
          sheet.querySelector('[aria-label="关闭弹层"]')?.click();
        } else {
          springs.get(sheet)?.stop();
          const ctrl = animate(currentY, drag.travel + 24, {
            type: "spring",
            duration: 0.3,
            bounce: 0,
            velocity: Math.max(v, 260),
            onUpdate: (y) => syncSheetVisuals(app, sheet, y, drag.travel),
            onComplete: () => {
              sheet.parentElement?.classList.remove("tracking");
              if (surface) {
                surface.style.transition = "";
                surface.style.transform = "";
              }
              sheet.querySelector('[aria-label="关闭弹层"]')?.click();
            },
          });
          springs.set(sheet, ctrl);
        }
      } else {
        if (reduced) {
          cleanup();
        } else {
          springs.get(sheet)?.stop();
          const ctrl = animate(currentY, 0, {
            type: "spring",
            duration: 0.4,
            bounce: 0.08,
            velocity: v,
            onUpdate: (y) => syncSheetVisuals(app, sheet, y, drag.travel),
            onComplete: cleanup,
          });
          springs.set(sheet, ctrl);
        }
      }
    } else
      settleCard(
        drag.card,
        !cancelled && v < 200 && (v < -480 || rawPos < -78),
        v,
      );
  }
  document.addEventListener("pointerup", finish);
  document.addEventListener("pointercancel", finish);
  app.addEventListener("contextmenu", (e) => {
    const card = e.target.closest(".swipe-card");
    if (card) {
      clearTimeout(hold);
      g = null;
      e.preventDefault();
      window.MH_DEMO.handle("item-menu", {
        dataset: { kind: card.dataset.swipeKind, id: card.dataset.swipeId },
      });
    }
  });
  app.addEventListener("click", (e) => {
    if (e.target.matches(".dev-overlay"))
      e.target.querySelector(".dev-dialog-close")?.click();
    // Crisp tactile micro-pop on todo check & favorite toggle
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const pop = e.target.closest(".check-circle, .favorite");
      if (pop) {
        pop.getAnimations().forEach((a) => a.cancel());
        pop.animate(
          [
            { transform: "scale(0.86)" },
            { transform: "scale(1.12)", offset: 0.52 },
            { transform: "scale(1)" },
          ],
          { duration: 220, easing: "cubic-bezier(0.23,1,0.32,1)" },
        );
      }
    }
  });
  app.addEventListener("input", (e) => {
    const input = e.target;
    if (!input.matches(".dev-slider input")) return;
    paintRange(input);
    const value = input.closest("label").querySelector("b");
    value.textContent = input.value + value.textContent.replace(/^-?\d+/, "");
    if (input.dataset.devField === "metro.bpm")
      app.querySelector(".dev-tempo strong").textContent = input.value;
  });
  app.addEventListener("keydown", (e) => {
    const sheet = e.target.closest('[role="dialog"]');
    if (!sheet || e.key !== "Tab") return;
    const controls = sheet.querySelectorAll(
      "button:not(:disabled),input,select",
    );
    const first = controls[0],
      last = controls[controls.length - 1];
    if (e.shiftKey && (e.target === first || e.target === sheet)) {
      e.preventDefault();
      last.focus();
    }
    if (!e.shiftKey && e.target === last) {
      e.preventDefault();
      first.focus();
    }
  });
}
wireGestures();
function paintRange(input) {
  const fraction = (+input.value - input.min) / (input.max - input.min);
  input.style.setProperty("--progress", fraction * 100 + "%");
}
