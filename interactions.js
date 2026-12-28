let pendingClick = null;
const springs = new WeakMap();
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
      duration: 0.5,
      bounce: 0.2,
      velocity,
      onUpdate: draw,
    }),
  );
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
    if (
      sheet &&
      !e.target.closest(
        ".sheet-handle,.sheet-title,.dev-dialog>.dev-setting-line",
      )
    )
      return;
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
      g.active = true;
      springs.get(g.face)?.stop();
      g.card?.classList.add("dragging");
      if (g.sheet) {
        g.sheet.parentElement.classList.add("tracking");
        g.sheet.style.transition = "none";
      }
      g.face.setPointerCapture(g.id);
    }
    g.velocity = ((d - g.delta) * 1000) / Math.max(8, e.timeStamp - g.time);
    g.time = e.timeStamp;
    g.delta = d;
    let position = g.start + d;
    if (g.sheet) {
      position = Math.max(0, position);
      g.sheet.style.transform = "translateY(" + position + "px)";
      g.sheet.parentElement.style.backgroundColor =
        "rgba(13,15,19," + Math.max(0, 0.38 * (1 - position / g.travel)) + ")";
    } else {
      if (position > 0) position *= 0.1;
      if (position < -174) position = -174 + (position + 174) * 0.2;
      g.face.style.transform = "translateX(" + position + "px)";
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
    const distance = drag.start + drag.delta;
    if (drag.sheet) {
      const sheet = drag.sheet;
      sheet.parentElement.classList.remove("tracking");
      sheet.parentElement.style.backgroundColor = "";
      sheet.style.transition = "";
      if (
        !cancelled &&
        v >= -200 &&
        (v > 500 || distance > 0.4 * drag.travel)
      ) {
        sheet.querySelector('[aria-label="关闭弹层"]').click();
      }
      sheet.style.transform = "";
    } else
      settleCard(
        drag.card,
        !cancelled && v < 200 && (v < -500 || distance < -78),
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
