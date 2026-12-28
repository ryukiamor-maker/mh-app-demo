(() => {
  "use strict";
  let api,
    zoom = 1,
    offset = { x: 0, y: 0 },
    drag = null;
  const b = (action, html, cls = "", attrs = "") =>
    api.btn("map-" + action, html, cls, attrs);
  const image = () =>
    `<img data-art="map" alt="本次运动路线示意图" draggable="false">`;
  function mapView() {
    const requested = api.data().sports.find((s) => s.id === api.ui().sport);
    const s =
      requested?.name === "室外跑"
        ? requested
        : api.data().sports.find((s) => s.name === "室外跑");
    api.ui().sport = s.id;
    const notes = s.notes.map((id) =>
      api.data().notes.find((n) => n.id === id),
    );
    return {
      header: api.nav("运动路线"),
      body: `<div class="map-heading"><b>${s.name}</b><span>${s.date} · ${s.km} 公里</span></div><div class="map-gesture-help">拖动查看路线 · 双指、滚轮或 + / − 缩放</div><div id="map-canvas" class="map-canvas" tabindex="0" aria-label="可拖拽缩放的路线示意图"><div class="map-transform" style="transform:translate(${offset.x}px,${offset.y}px) scale(${zoom})">${image()}${notes.map((n, i) => b("locate", api.icon("mic", "fill"), "map-record-pin", `data-id="${n.id}" style="left:${i ? 64 : 26}%;top:${i ? 58 : 35}%" aria-label="定位${n.time}的音频"`)).join("")}</div><div class="map-tools">${b("plus", api.icon("plus"), "", 'aria-label="放大地图"')}${b("minus", api.icon("minus"), "", 'aria-label="缩小地图"')}${b("reset", "复位", "", 'aria-label="重置地图位置"')}</div><div class="map-scale">${zoom.toFixed(1)} 倍</div></div><div class="map-service-note"><b>地图服务说明</b>正式产品需要接入地图服务，展示真实路线并支持移动与缩放。本原型使用设计稿中的地图图片模拟交互，不读取位置或请求在线地图。</div><div class="section-label">路线上的随心记</div>${notes.map((n) => b("locate", `<span><b>${n.time}</b><small>${n.km} 公里处 · ${n.title}</small></span>${api.icon("next")}`, "map-note-link", `data-id="${n.id}"`)).join("")}`,
    };
  }
  function transform(smooth = false) {
    const el = document.querySelector(".map-transform");
    if (el) {
      el.classList.toggle("smooth", smooth);
      const limitX = (el.clientWidth * (zoom - 0.55)) / 2,
        limitY = (el.clientHeight * (zoom - 0.55)) / 2;
      offset.x = Math.max(-limitX, Math.min(limitX, offset.x));
      offset.y = Math.max(-limitY, Math.min(limitY, offset.y));
      for (const pin of el.querySelectorAll("button"))
        pin.style.transform = "scale(" + 1 / zoom + ") translate(-50%,-100%)";
      el.style.transform = `translate(${offset.x}px,${offset.y}px) scale(${zoom})`;
    }
    const label = document.querySelector(".map-scale");
    if (label) label.textContent = zoom.toFixed(1) + " 倍";
  }
  function changeZoom(delta, smooth = true) {
    zoom = Math.max(1, Math.min(4, +(zoom + delta).toFixed(1)));
    if (zoom === 1) offset = { x: 0, y: 0 };
    transform(smooth);
  }
  function locate(id) {
    if (api.ui().history[api.ui().history.length - 1]?.page === "sportDetail")
      api.back();
    else api.go("sportDetail", api.ui().sport, true);
    const audio = document.getElementById("audio-" + id);
    audio?.scrollIntoView({
      block: "start",
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "instant"
        : "smooth",
    });
    document
      .querySelectorAll(".audio-card")
      .forEach((n) => n.classList.remove("located-audio"));
    audio?.classList.add("located-audio");
    api.showToast("已定位到对应音频，可进入同一条随心记");
  }
  function handle(a, el) {
    switch (a) {
      case "map-open":
        zoom = 1;
        offset = { x: 0, y: 0 };
        api.go("mapView");
        break;
      case "map-plus":
        changeZoom(0.5);
        break;
      case "map-minus":
        changeZoom(-0.5);
        break;
      case "map-reset":
        zoom = 1;
        offset = { x: 0, y: 0 };
        transform(true);
        break;
      case "map-locate":
        locate(el.dataset.id);
        break;
    }
  }
  function init(a) {
    api = a;
    const root = document.getElementById("phone-app");
    const points = new Map();
    let pinDrag = false;
    function measure() {
      const [first, second = first] = points.values();
      return {
        x: (first.x + second.x) / 2,
        y: (first.y + second.y) / 2,
        d: Math.hypot(first.x - second.x, first.y - second.y),
      };
    }
    function remember(e) {
      points.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }
    root.addEventListener("pointerdown", (e) => {
      const canvas = e.target.closest("#map-canvas");
      if (!canvas || e.target.closest(".map-tools") || e.button !== 0) return;
      canvas.querySelector(".map-transform")?.classList.remove("smooth");
      if (e.isPrimary) {
        points.clear();
        pinDrag = false;
      } else pinDrag = true;
      const rect = canvas.getBoundingClientRect();
      (e.target.closest(".map-record-pin") || canvas).setPointerCapture(
        e.pointerId,
      );
      remember(e);
      drag = {
        ...measure(),
        originX: e.clientX,
        originY: e.clientY,
        cx: rect.left + rect.width / 2,
        cy: rect.top + rect.height / 2,
        ratio: canvas.offsetWidth / rect.width,
      };
    });
    root.addEventListener("pointermove", (e) => {
      if (!drag || !points.has(e.pointerId)) return;
      remember(e);
      const now = measure(),
        before = zoom;
      if (Math.hypot(now.x - drag.originX, now.y - drag.originY) > 6)
        pinDrag = true;
      if (drag.d > 0) zoom = Math.min(4, Math.max(1, (zoom * now.d) / drag.d));
      const factor = zoom / before;
      offset.x =
        (now.x - drag.cx) * drag.ratio -
        ((drag.x - drag.cx) * drag.ratio - offset.x) * factor;
      offset.y =
        (now.y - drag.cy) * drag.ratio -
        ((drag.y - drag.cy) * drag.ratio - offset.y) * factor;
      Object.assign(drag, now);
      transform();
    });
    function end(e) {
      if (!points.delete(e.pointerId)) return;
      if (points.size) Object.assign(drag, measure());
      else drag = null;
    }
    root.addEventListener("pointerup", end);
    root.addEventListener("pointercancel", end);
    root.addEventListener(
      "click",
      (e) => {
        if (pinDrag && e.detail && e.target.closest(".map-record-pin")) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      },
      true,
    );
    root.addEventListener(
      "wheel",
      (e) => {
        if (!e.target.closest("#map-canvas")) return;
        e.preventDefault();
        changeZoom(e.deltaY < 0 ? 0.2 : -0.2);
      },
      { passive: false },
    );
    root.addEventListener("keydown", (e) => {
      if (e.target.id !== "map-canvas") return;
      if (e.key === "+" || e.key === "=") changeZoom(0.5);
      if (e.key === "-") changeZoom(-0.5);
    });
  }
  window.MH_MAP = { init, handle, pages: { mapView } };
})();
