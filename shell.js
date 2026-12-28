(() => {
  "use strict";
  const panel = document.getElementById("docs-panel"),
    tree = document.getElementById("structure-tree");
  const esc = (v) =>
    String(v ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const arrow = glyph("ChevronRight");
  let currentPage = "device",
    context = {},
    search = "",
    visited = [],
    lastPage,
    activeTreeId = "device-root";
  const opened = new Set(["device-root", "records-root"]);
  const docs = () => window.MH_DOCS || {};
  const treeData = () =>
    window.MH_TREE || [
      {
        id: "device-root",
        label: "设备页",
        page: "device",
        children: [
          { id: "settings", label: "设备设置", page: "deviceSettings" },
          { id: "metronome", label: "节拍器", page: "metronome" },
          { id: "voiceSettings", label: "运动数据播报", page: "voiceSettings" },
        ],
      },
      {
        id: "records-root",
        label: "记录页",
        page: "records",
        children: [
          {
            id: "records",
            label: "运动记录",
            page: "records",
            children: [
              { id: "overview", label: "运动总览", page: "overview" },
              { id: "sportDetail", label: "运动详情", page: "sportDetail" },
            ],
          },
          {
            id: "notes",
            label: "随心记录",
            page: "notes",
            children: [
              { id: "noteDetail", label: "随心记详情", page: "noteDetail" },
            ],
          },
          {
            id: "meetings",
            label: "会议记录",
            page: "meetings",
            children: [
              { id: "meetingDetail", label: "会议详情", page: "meetingDetail" },
            ],
          },
          { id: "todos", label: "待办事项", page: "todos" },
        ],
      },
    ];
  function getDoc() {
    const base = docs()[currentPage] || {
      title: context.title || "设备功能",
      level: "设备页",
      purpose: "查看和设置当前设备功能。",
      path: ["设备页", context.title || "设备功能"],
      features: [],
      expectations: ["设置结果应清晰可见，操作后及时反馈。"],
      next: [{ label: "返回设备首页", page: "device" }],
      rules: ["当前为流程演示，不连接真实耳机。"],
    };
    const d = {
      ...base,
      features: [...(base.features || [])],
      next: [...(base.next || [])],
      rules: [...(base.rules || [])],
      path: [...(base.path || [])],
    };
    const demo = window.MH_DEMO;
    if (currentPage === "overview" && demo)
      d.title =
        { all: "全部运动总览", run: "跑步运动总览", swim: "游泳运动总览" }[
          demo.ui.overviewType
        ] || d.title;
    if (currentPage === "noteDetail" && demo) {
      const n = demo.data.notes.find((n) => n.id === demo.ui.note);
      if (n) {
        d.title = n.title;
        if (!n.sport) d.next = d.next.filter((n) => n.page !== "sportDetail");
      }
    }
    if (currentPage === "sportDetail" && demo) {
      const s = demo.data.sports.find((s) => s.id === demo.ui.sport);
      if (s?.type === "swim") {
        d.title = "游泳详情";
        d.purpose = "回顾一次泳池游泳的距离、配速、时长和基础指标。";
        d.features = [
          {
            title: "游泳数据",
            desc: "展示距离、每 100 米配速、时长、心率、消耗和泳池长度。",
          },
          {
            title: "收藏与空状态",
            desc: "可以收藏当前运动；本例没有语音记录，不展示录音标记和 AI 待办。",
          },
        ];
        d.expectations = [
          "用户能清楚回顾本次游泳表现，数据与跑步使用各自适合的单位。",
        ];
        d.next = [{ label: "返回运动记录", page: "records" }];
        d.rules = ["游泳为基础示例，不代表完整复刻 ORCA 既有能力。"];
      } else if (s && !s.notes.length) {
        d.features = d.features.filter(
          (f) =>
            !["路线与录音标记", "AI 待办与灵感", "回看同一条语音"].includes(
              f.title,
            ),
        );
        d.features.push({
          title: "无录音状态",
          desc: "本次运动没有随心记，展示空状态；室内跑不显示 GPS 路线。",
        });
        d.next = d.next.filter(
          (n) => !["mapView", "noteDetail"].includes(n.page),
        );
      }
    }
    if (currentPage === "platforms") {
      const music = window.MH_DEVICE?.state?.platformGroup === "music";
      d.title = music ? "绑定音乐平台" : "绑定运动平台";
      d.path = ["设备页", d.title];
    }
    if (currentPage === "platformDetail") {
      const p = window.MH_DEVICE?.state?.platform;
      d.title = p === "Garmin" ? "佳明 Garmin" : p || d.title;
      d.path = ["设备页", "平台连接", d.title];
    }
    return d;
  }
  function navigate(page, id, group, overviewType, action) {
    const demo = window.MH_DEMO;
    if (group && page === "platforms" && window.MH_DEVICE?.state)
      window.MH_DEVICE.state.platformGroup = group;
    if (demo && !id && currentPage === "sportDetail" && page === "noteDetail")
      id = demo.data.sports.find((s) => s.id === demo.ui.sport)?.notes[0];
    if (demo && !id && currentPage === "noteDetail" && page === "sportDetail")
      id = demo.data.notes.find((n) => n.id === demo.ui.note)?.sport;
    if (demo && id) {
      const action = {
        sportDetail: "sport",
        noteDetail: "note",
        meetingDetail: "meeting",
      }[page];
      if (action) {
        demo.handle(action, { dataset: { id } });
        return;
      }
    }
    if (typeof window.go === "function") window.go(page);
    else if (typeof window.MH_DEVICE?.go === "function")
      window.MH_DEVICE.go(page);
    if (demo && demo.ui.page === page && overviewType && page === "overview")
      demo.handle("type-select", { dataset: { type: overviewType } });
    if (demo && demo.ui.page === page && action)
      demo.handle(action, { dataset: {} });
  }
  let docMode = "detail";
  function renderPanel(changed) {
    const scroll = panel.scrollTop,
      d = getDoc();
    const featureIcons = [
      "PanelTop",
      "Bluetooth",
      "AudioLines",
      "NotebookPen",
      "MonitorSmartphone",
    ];
    const title = context.title || d.title;
    const follow = (page, label, id, attrs = "") =>
      `<button class="jump" data-panel-go="${esc(page)}" ${id ? 'data-panel-id="' + esc(id) + '"' : ""} ${attrs}>${esc(label)}${glyph("ArrowUpRight")}</button>`;
    const itemIcons = [
      "MousePointerClick",
      "Layers",
      "SlidersHorizontal",
      "CircleCheck",
      "SquarePen",
      "Info",
    ];
    const list = d.features
      .map(
        (f, i) =>
          `<article><div class="sign">${glyph((currentPage === "device" ? featureIcons : itemIcons)[i] || "CircleDot", "solid-tint")}</div><div><h4>${esc(f.title)}</h4><p>${esc(f.desc)}</p></div></article>`,
      )
      .join("");
    const details = `<section class="intro"><div class="doc-title"><h2>${esc(title)}</h2><span>${esc(d.level.split(" · ")[0])}</span></div><p>${esc(d.purpose)}</p>${d.path.length > 1 ? `<div class="crumbs">${d.path.map(esc).join(arrow)}</div>` : ""}</section>
    <section class="features"><h3>功能与交互</h3>${list}</section>
    <section class="intent"><h3>${glyph("Target", "solid-tint")}产品预期</h3>${(
      d.expectations || [d.expectation]
    )
      .filter(Boolean)
      .map((x) => `<p>${esc(x)}</p>`)
      .join("")}</section>
    ${d.pending ? `<p class="pending">待明确 · ${esc(d.pending)}</p>` : ""}
    ${d.next.length ? `<section class="links"><h3>相关页面</h3><div>${d.next.map((n) => follow(n.page, n.label, n.id, n.page === "platforms" ? 'data-panel-group="' + (n.label.includes("音乐") ? "music" : "sport") + '"' : "")).join("")}</div></section>` : ""}
    <details><summary>演示约定与说明 ${glyph("ChevronDown")}</summary>${d.rules.map((x) => `<p>${esc(x)}</p>`).join("")}<p>音频、日历、平台授权和设备连接均为模拟。原型依据 11/13 需求表、补充修改意见及设计稿整理，待明确内容仅供评审。</p></details>`;
    const trail = `<section class="history"><h3>最近访问</h3>${visited
      .slice()
      .reverse()
      .map(
        (x, i) =>
          `<div class="step ${i ? "" : "now"}">${follow(x.page, x.title, x.id, `data-panel-group="${esc(x.group)}" data-overview-type="${esc(x.type)}"`)}${!i ? "<small>当前</small>" : ""}</div>`,
      )
      .join("")}</section>`;
    const html = docMode === "detail" ? details : trail;
    if (panel.innerHTML !== html)
      morphdom(panel, `<div id="docs-panel">${html}</div>`, {
        childrenOnly: true,
        onBeforeElUpdated(from, to) {
          if (from.tagName === "DETAILS" && from.open && !changed)
            to.open = true;
          if (
            from.tagName === "svg" &&
            from.dataset?.kName &&
            from.dataset.kName === to.dataset?.kName &&
            from.dataset.kVar === to.dataset?.kVar
          )
            return false;
          return !from.isEqualNode(to);
        },
      });
    hydrateKubai(panel);
    panel.scrollTop = changed ? 0 : scroll;
  }
  function hasCurrent(node) {
    return node.id === activeTreeId || (node.children || []).some(hasCurrent);
  }
  function syncActiveNode() {
    const all = [];
    const walk = (ns) =>
      ns.forEach((n) => {
        all.push(n);
        walk(n.children || []);
      });
    walk(treeData());
    const preferred = {
      device: "设备页",
      records: "运动健康",
      notes: "随心记",
      meetings: "会议记录",
      eq: "音效模式",
      deviceSettings: "设置入口",
      my: "我的",
    };
    const score = (n) =>
      (n.label === preferred[currentPage] ? 50 : 0) +
      (n.group
        ? n.group === window.MH_DEVICE?.state?.platformGroup
          ? 40
          : -50
        : 0) +
      (n.overviewType
        ? n.overviewType === window.MH_DEMO?.ui?.overviewType
          ? 40
          : -50
        : 0) +
      (n.record ? (n.record === window.MH_DEMO?.ui?.sport ? 20 : -10) : 0) +
      ((n.children || []).length ? 2 : 0);
    const candidates = all
      .filter((n) => n.page === currentPage)
      .sort((a, b) => score(b) - score(a));
    activeTreeId = candidates[0]?.id || "";
  }
  function matches(node) {
    return (
      !search ||
      node.label.toLowerCase().includes(search) ||
      (node.children || []).some(matches)
    );
  }
  const sectionIcons = {
    device: "Headphones",
    records: "ChartNoAxesColumn",
    tags: "Tags",
    my: "UserRound",
  };
  function nodeHtml(node, depth = 0) {
    if (!matches(node)) return "";
    const kids = node.children || [],
      active = node.id === activeTreeId,
      ancestor = kids.some(hasCurrent),
      open = search ? true : opened.has(node.id);
    const toggle = `data-tree-toggle="${esc(node.id)}" aria-expanded="${!!open}"`;
    const target = node.page
      ? `data-panel-go="${esc(node.page)}" data-panel-id="${esc(node.record || "")}" data-panel-group="${esc(node.group || "")}" data-overview-type="${esc(node.overviewType || "")}" data-panel-action="${esc(node.action || "")}"`
      : kids.length
        ? toggle
        : "";
    const tag = target ? "button" : "span";
    const marker = depth === 0 ? glyph(sectionIcons[node.page]) : "<i></i>";
    return `<div class="branch depth-${depth}"><div class="tree-row ${active ? "current" : ""} ${ancestor ? "ancestor" : ""} ${node.page ? "route" : ""}">
      <${tag} class="tree-name" ${target} ${active ? 'aria-current="page"' : ""} title="${esc(node.description || node.label)}">${marker}<span>${esc(node.label)}</span></${tag}>
      ${node.pending ? "<small>待明确</small>" : node.supplement ? "<small>补充</small>" : ""}
      ${kids.length ? `<button class="tree-toggle" ${toggle} aria-label="${open ? "收起" : "展开"}${esc(node.label)}">${glyph("ChevronRight")}</button>` : ""}
    </div>${kids.length && open ? `<div class="subtree">${kids.map((c) => nodeHtml(c, depth + 1)).join("")}</div>` : ""}</div>`;
  }
  function renderTree() {
    if (tree) {
      const scroll = tree.scrollTop;
      tree.innerHTML =
        treeData()
          .map((n) => nodeHtml(n))
          .join("") || '<p class="tree-empty">没有匹配的功能</p>';
      hydrateKubai(tree);
      tree.scrollTop = scroll;
    }
  }
  function openParents(nodes = treeData(), chain = []) {
    for (const n of nodes) {
      if (n.id === activeTreeId) chain.forEach((id) => opened.add(id));
      openParents(n.children || [], [...chain, n.id]);
    }
  }
  window.updatePanel = (page, newContext = {}) => {
    const changed = page !== currentPage;
    currentPage = page;
    context = newContext || {};
    const same =
      lastPage === page &&
      visited[visited.length - 1]?.title === (context.title || getDoc().title);
    if (same) return;
    if (lastPage === page && page === "overview") visited.pop();
    {
      visited.push({
        page,
        title: context.title || getDoc().title,
        id: {
          sportDetail: window.MH_DEMO?.ui.sport,
          noteDetail: window.MH_DEMO?.ui.note,
          meetingDetail: window.MH_DEMO?.ui.meeting,
        }[page],
        group: window.MH_DEVICE?.state.platformGroup,
        type: window.MH_DEMO?.ui.overviewType,
      });
      visited = visited.slice(-20);
      lastPage = page;
    }
    syncActiveNode();
    openParents();
    renderTree();
    renderPanel(changed);
    if (changed && !search)
      tree
        ?.querySelector?.(".tree-row.current")
        ?.scrollIntoView({
          block: "nearest",
          behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
            ? "instant"
            : "smooth",
        });
  };
  document.addEventListener("click", (event) => {
    const jump = event.target.closest("[data-panel-go]");
    if (jump) {
      closeWings();
      const label = jump.textContent.trim();
      const d = jump.dataset;
      if (
        d.panelGo === "onboarding" &&
        label.endsWith("新手引导") &&
        label !== "新手引导"
      )
        window.MH_DEVICE.state.guide = label.replace("新手引导", "");
      navigate(
        d.panelGo,
        d.panelId,
        d.panelGroup,
        d.overviewType,
        d.panelAction,
      );
      const anchor = {
        播放器: ".dev-player",
        演示条件: ".dev-section-title",
        杜比音效: ".dev-switch",
        音效模式: ".dev-options",
      }[label];
      if (anchor)
        document
          .querySelector("#phone-app " + anchor)
          ?.scrollIntoView({
            block: "center",
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          });
      return;
    }
    const toggle = event.target.closest("[data-tree-toggle]");
    if (toggle) {
      const id = toggle.dataset.treeToggle;
      opened.has(id) ? opened.delete(id) : opened.add(id);
      renderTree();
      return;
    }
    const all = event.target.closest("[data-tree-expand]");
    if (all) {
      const walk = (ns) =>
        ns.forEach((n) => {
          all.dataset.treeExpand === "all"
            ? opened.add(n.id)
            : opened.delete(n.id);
          walk(n.children || []);
        });
      walk(treeData());
      const expand = all.dataset.treeExpand === "none";
      all.dataset.treeExpand = expand ? "all" : "none";
      all.title = expand ? "全部展开" : "全部收起";
      all.setAttribute("aria-label", all.title);
      all.innerHTML = glyph(expand ? "ChevronsUpDown" : "ChevronsDownUp");
      hydrateKubai(all);
      renderTree();
      return;
    }
  });
  document.getElementById("tree-search")?.addEventListener("input", (event) => {
    search = event.target.value.trim().toLowerCase();
    renderTree();
  });
  const stage = document.querySelector(".stage");
  const body = document.body;
  const small = matchMedia(
    "(max-width: 700px), (pointer:coarse) and (max-height:520px)",
  );
  const focusButton = document.querySelector("[data-focus]");
  function fitPhone() {
    if (small.matches) return;
    const scale = Math.min(
      (stage.clientWidth - 48) / 410,
      (stage.clientHeight - 54) / 850,
      1.18,
    );
    document.documentElement.style.setProperty(
      "--phone-scale",
      Math.max(0.25, scale).toFixed(4),
    );
  }
  new ResizeObserver(fitPhone).observe(stage);
  fitPhone();
  function closeWings() {
    delete body.dataset.wing;
  }
  window.addEventListener("resize", () => {
    if (innerWidth > 1120) closeWings();
  });
  function focusMode() {
    const on = body.classList.toggle("focus-mode");
    closeWings();
    focusButton.innerHTML =
      glyph(on ? "Minimize" : "Maximize") +
      "<span>" +
      (on ? "退出专注" : "专注模式") +
      "</span>";
    hydrateKubai(focusButton);
    focusButton.setAttribute("aria-pressed", on);
    fitPhone();
  }
  const resetBox = document.getElementById("reset");
  resetBox.addEventListener("close", () => {
    if (resetBox.returnValue !== "reset") return;
    visited = [];
    lastPage = null;
    search = "";
    document.getElementById("tree-search").value = "";
    opened.clear();
    opened.add("device-root");
    opened.add("records-root");
    closeWings();
    document.querySelector('[data-doc="detail"]').click();
    const expand = document.querySelector("[data-tree-expand]");
    expand.dataset.treeExpand = "all";
    expand.title = "全部展开";
    expand.setAttribute("aria-label", expand.title);
    expand.innerHTML = glyph("ChevronsUpDown");
    hydrateKubai(expand);
    window.resetDemo();
    tree.scrollTop = 0;
  });
  document.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    if (button.hasAttribute("data-reset")) {
      resetBox.returnValue = "";
      resetBox.showModal();
    }
    if (button === focusButton) focusMode();
    if (button.dataset.open) {
      if (
        button.closest(".phone-tools") &&
        body.classList.contains("focus-mode")
      )
        focusMode();
      if (button.dataset.open === "right" && innerWidth > 1120)
        body.classList.remove("hide-info");
      else body.dataset.wing = button.dataset.open;
    }
    if (button.hasAttribute("data-close") || button.id === "veil") {
      if (innerWidth > 1120 && button.closest(".right"))
        body.classList.add("hide-info");
      closeWings();
    }
    if (button.dataset.doc) {
      docMode = button.dataset.doc;
      document
        .querySelectorAll("[data-doc]")
        .forEach((b) => b.classList.toggle("chosen", b === button));
      renderPanel(true);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (resetBox.open) return;
    if (e.key === "Escape") {
      if (body.dataset.wing) closeWings();
      else if (document.querySelector(".sheet-host>div:not(.leaving)"))
        document.querySelector('.sheet-host [aria-label="关闭弹层"]')?.click();
      else if (body.classList.contains("focus-mode")) focusMode();
      else if (document.activeElement.id === "tree-search") {
        document.activeElement.value = "";
        search = "";
        renderTree();
        document.activeElement.blur();
      } else if (window.MH_DEMO?.ui.history.length) window.MH_DEMO.back();
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (body.classList.contains("focus-mode")) focusMode();
      if (innerWidth <= 900) body.dataset.wing = "left";
      document.getElementById("tree-search").select();
    }
  });
  window.refreshStructure = () => {
    openParents();
    renderTree();
    renderPanel(false);
  };
  window.updatePanel("device");
})();
