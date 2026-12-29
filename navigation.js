// Keep one tab bar alive across renders. The lens travels in tab units, so it
// stays aligned when the desktop preview scales or a phone rotates.
function installNavigation(surface, reduced) {
  const destinations = [
    ["device", "Home", "设备"],
    ["records", "FileText", "记录"],
    ["my", "User", "我的"],
  ];
  const dock = document.createElement("nav");
  dock.className = "bottom-nav";
  dock.setAttribute("aria-label", "主导航");
  dock.innerHTML =
    '<i class="tab-lens" aria-hidden="true"></i>' +
    destinations
      .map(
        ([page, symbol, label]) =>
          `<button type="button" data-a="nav" data-page="${page}">
        <span aria-hidden="true">${glyph(symbol)}${glyph(symbol, "fill")}</span>${label}
      </button>`,
      )
      .join("");
  surface.append(dock);
  const buttons = [...dock.querySelectorAll("button")];
  const lens = dock.querySelector(".tab-lens");
  let selected = -1,
    current = 0,
    spring,
    drag;
  const draw = (pos) => {
    current = pos;
    lens.style.transform = `translate3d(${pos * 100}%,0,0)`;
  };
  const settle = (target, velocity = 0, immediate = false) => {
    spring?.stop();
    if (immediate || reduced.matches || Math.abs(current - target) < 0.001) {
      draw(target);
      return;
    }
    spring = animate(current, target, {
      type: "spring",
      duration: 0.36,
      bounce: 0.12,
      velocity: Math.max(-6, Math.min(6, velocity)),
      onUpdate: draw,
      onComplete: () => draw(target),
    });
  };
  const nearest = (n) =>
    Math.min(buttons.length - 1, Math.max(0, Math.round(n)));
  function setPreview(index) {
    buttons.forEach((b, i) => b.classList.toggle("active", i === index));
  }
  function sync(page) {
    const index = destinations.findIndex(([p]) => p === page);
    if (index === selected) return;
    const entering = selected < 0;
    selected = index;
    surface.classList.toggle("has-dock", index >= 0);
    dock.inert = index < 0;
    if (dock.inert) {
      drag = null;
      dock.classList.remove("tracking");
      spring?.stop();
      return;
    }
    setPreview(index);
    buttons.forEach((b, i) => {
      if (i === index) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    settle(index, 0, entering);
  }
  dock.addEventListener("pointerdown", (e) => {
    const button = e.target.closest("button");
    if (!button || !e.isPrimary || e.button !== 0) return;
    const width = button.getBoundingClientRect().width;
    drag = {
      id: e.pointerId,
      start: e.clientX,
      last: e.clientX,
      time: e.timeStamp,
      origin: buttons.indexOf(button),
      width,
      velocity: 0,
      active: false,
    };
    button.setPointerCapture(e.pointerId);
  });
  dock.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.start;
    if (!drag.active) {
      if (Math.abs(dx) < 5) return;
      drag.active = true;
      spring?.stop();
      dock.classList.add("tracking");
    }
    const v =
      ((e.clientX - drag.last) * 1000) / Math.max(8, e.timeStamp - drag.time);
    drag.velocity = 0.4 * drag.velocity + (0.6 * v) / drag.width;
    drag.last = e.clientX;
    drag.time = e.timeStamp;
    const pos = drag.origin + dx / drag.width;
    const bounded = Math.min(buttons.length - 1, Math.max(0, pos));
    draw(bounded + rubberband(pos - bounded, 0.16, 0.23));
    setPreview(nearest(current));
  });
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const g = drag;
    drag = null;
    if (!g.active) return;
    dock.classList.remove("tracking");
    const cancelled = e.type !== "pointerup";
    const velocity = cancelled || e.timeStamp - g.time > 65 ? 0 : g.velocity;
    const target = cancelled
      ? selected
      : nearest(current + Math.min(0.28, Math.max(-0.28, velocity * 0.05)));
    // Native click after capture belongs to the button that started the drag.
    // Only the release position should choose the tab.
    pendingClick = { target: dock, until: performance.now() + 380 };
    if (target !== selected) window.MH_DEMO.handle("nav", buttons[target]);
    setPreview(selected);
    settle(selected, velocity);
  }
  dock.addEventListener("pointerup", release);
  dock.addEventListener("pointercancel", release);
  dock.addEventListener("lostpointercapture", release);
  dock.addEventListener("keydown", (e) => {
    const delta = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!delta) return;
    e.preventDefault();
    const target =
      (buttons.indexOf(e.target) + delta + buttons.length) % buttons.length;
    buttons[target].focus({ preventScroll: true });
    buttons[target].click();
  });
  return sync;
}

// Only mount the inert previous page while swiping. The authoritative page
// is rendered again on commit, so edits in a child view are reflected.
function installBackSwipe(surface, screen, reduced, getUI, back, previewPage) {
  const snapshots = new WeakMap();
  let gesture,
    frame,
    settling,
    progress = 0;
  const parent = () => getUI().history.at(-1);
  function remember(entry, html) {
    const nav = surface.classList.contains("has-dock")
      ? surface.querySelector(".bottom-nav").outerHTML
      : "";
    snapshots.set(entry, { html, nav });
  }
  function show(entry) {
    const { html: cached, nav } = snapshots.get(entry);
    const html = cached ?? previewPage(entry);
    frame = document.createElement("div");
    frame.className = "surface history-frame" + (nav ? " has-dock" : "");
    frame.classList.toggle("scrolled", entry.scroll > 8);
    frame.dataset.view = entry.page;
    frame.inert = true;
    frame.innerHTML = '<div class="page-deck">' + html + "</div>" + nav;
    // Kubai filled icons use SVG masks. Keep the links intact and unique
    // while the live dock and its inert snapshot are both mounted.
    for (const node of frame.querySelectorAll("[id]")) {
      if (node.closest("svg")) node.id = "preview-" + node.id;
      else node.removeAttribute("id");
    }
    for (const node of frame.querySelectorAll("svg [mask]"))
      node.setAttribute(
        "mask",
        node.getAttribute("mask").replace("url(#", "url(#preview-"),
      );
    for (const img of frame.querySelectorAll("img[data-art]"))
      img.src = images[img.dataset.art];
    surface.append(frame);
    frame.querySelector(".app-scroll").scrollTop = entry.scroll;
    const modes = frame.querySelector(".dev-modes");
    if (modes) modes.scrollLeft = entry.modes || 0;
    for (const slider of frame.querySelectorAll("input[type=range]"))
      paintRange(slider);
    const active = frame.querySelector(".record-tabs .active");
    const ink = frame.querySelector(".tab-ink");
    if (ink && active) {
      ink.style.width = active.offsetWidth + "px";
      ink.style.transform = "translateX(" + active.offsetLeft + "px)";
    }
    surface.classList.add("sliding");
  }
  function draw(p) {
    progress = Math.max(0, Math.min(1, p));
    if (reduced.matches || !frame) return;
    screen.style.transform = `translate3d(${progress * 100}%,0,0)`;
    frame.style.transform = `translate3d(${-24 * (1 - progress)}%,0,0)`;
    frame.style.opacity = 0.68 + 0.32 * progress;
  }
  function reset() {
    settling?.stop();
    settling = gesture = null;
    if (!frame) return;
    frame.remove();
    frame = null;
    screen.style.transform = "";
    surface.classList.remove("sliding");
    progress = 0;
  }
  screen.addEventListener("pointerdown", (e) => {
    if (
      !e.isPrimary ||
      e.button !== 0 ||
      getUI().batch ||
      surface.inert ||
      surface.classList.contains("has-dock") ||
      !snapshots.has(parent()) ||
      e.target.closest(
        ".map-canvas,.swipe-card,.sw6,.dev-modes,input,select,textarea,.dev-switch-button",
      )
    )
      return;
    const rect = surface.getBoundingClientRect();
    if (
      Math.abs(e.clientX - rect.left - progress * rect.width) >
      rect.width * 0.075
    )
      return;
    gesture = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      width: rect.width,
      last: e.clientX,
      time: e.timeStamp,
      active: false,
      velocity: 0,
    };
  });
  screen.addEventListener("pointermove", (e) => {
    const g = gesture;
    if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x;
    if (!g.active) {
      const dy = e.clientY - g.y;
      if (Math.hypot(dx, dy) < 6) return;
      if ((!frame && dx < 0) || Math.abs(dy) > Math.abs(dx)) {
        gesture = null;
        return;
      }
      settling?.stop();
      g.active = true;
      g.start = progress;
      screen.setPointerCapture(e.pointerId);
      if (!frame) show(parent());
    }
    g.velocity =
      (((e.clientX - g.last) / Math.max(8, e.timeStamp - g.time)) * 1000) /
      g.width;
    g.last = e.clientX;
    g.time = e.timeStamp;
    draw(g.start + dx / g.width);
  });
  function release(e) {
    const g = gesture;
    if (!g || e.pointerId !== g.id) return;
    gesture = null;
    if (!g.active) return;
    pendingClick = { target: surface, until: performance.now() + 350 };
    const v = e.timeStamp - g.time > 65 ? 0 : g.velocity;
    const commit =
      e.type === "pointerup" && v > -0.65 && (progress > 0.42 || v > 1.4);
    const confirm = getUI().page === "customEq" && window.MH_DEVICE.eqDirty();
    const finish = () => {
      reset();
      if (commit) back(true);
    };
    if (reduced.matches) return finish();
    settling = animate(progress, commit && !confirm ? 1 : 0, {
      type: "spring",
      duration: 0.32,
      bounce: 0,
      velocity: Math.max(-4, Math.min(4, v)),
      onUpdate: draw,
      onComplete: finish,
    });
  }
  screen.addEventListener("pointerup", release);
  screen.addEventListener("pointercancel", release);
  screen.addEventListener("lostpointercapture", (e) => {
    // A touch starts with implicit capture on the nested scroll view.
    if (e.target === screen) release(e);
  });
  return { remember, reset };
}
