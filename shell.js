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
  const arrow =
    '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 4 4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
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
            label: "随心记",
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
    return docs()[currentPage] || docs().device;
  }
  function navigate(page, id, group, overviewType, action) {
    const demo = window.MH_DEMO;
    if (page === "sports6") page = "records";
    if (page === "platformDetail") {
      demo.ui.platform = "Garmin";
      demo.ui.auth = null;
    }
    if (page === "exportV" && demo) {
      let u = demo.ui,
        prior = u.ex;
      u.ex = {
        kind: "note",
        id: u.note,
        ...structuredClone(
          demo.data.pref || { to: "ChatGPT", fields: ["转写稿"] },
        ),
      };
      if (
        currentPage === "book" ||
        (currentPage === "exportV" && prior?.kind === "book")
      ) {
        u.ex.kind = "book";
        u.ex.id = u.bookId || demo.data.books[0]?.id;
      }
    }
    if (page === "bookEdit" && demo) demo.ui.draft = null;
    if (group && window.MH_DEVICE?.state)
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
    if (demo && demo.ui.page === page && action) {
      if (action.startsWith("pickTarget")) {
        demo.ui.ex.to = [
          "Notion",
          "Google Keep",
          "Apple Notes",
          "Todoist",
          "Google Tasks",
          "Google Calendar",
          "ChatGPT",
          "Claude",
          "WorkBuddy",
        ][+action.slice(10)];
        demo.render();
      } else demo.handle(action, { dataset: {} });
    }
  }
  function pathTrail() {
    const history = window.MH_DEMO?.ui?.history || [];
    let pages = [...history.map((s) => s.page), currentPage]
      .filter((p) => docs()[p])
      .filter((p, i, a) => !i || p !== a[i - 1]);
    pages = visited;
    const recent = pages.slice(-4);
    return `<div class="browsing-trail"><div class="trail-caption"><span>本次浏览路径</span><small>实际跳转${pages.length > 4 ? " · 最近 4 步" : ""}</small></div><div class="trail-steps">${pages.length > 4 ? '<span class="trail-ellipsis">…</span>' : ""}${recent.map((p, i) => `${i ? arrow : ""}<span class="trail-chip ${i === recent.length - 1 ? "current" : ""}">${esc(docs()[p]?.title || p)}</span>`).join("")}</div></div>`;
  }
  function renderPanel(changed) {
    if (!panel) return;
    const scroll = panel.scrollTop,
      d = getDoc(),
      title = typeof context.title === "string" ? context.title : d.title;
    document.getElementById("preview-name").textContent = title;
    panel.innerHTML = `<div class="panel-page-heading"><h2>${esc(title)}</h2><span class="panel-level">${esc(d.level?.split(" · ")[0] || "当前页面")}</span></div><p class="panel-purpose">${esc(d.purpose)}</p><div class="panel-section-title">页面归属与层级<span>静态结构</span></div><nav class="panel-breadcrumb" aria-label="当前页面层级">${d.path.map((p, i) => `${i ? arrow : ""}${i === d.path.length - 1 ? `<strong>${esc(p)}</strong>` : `<span>${esc(p)}</span>`}`).join("")}</nav>${pathTrail()}<div class="panel-section-title">本页功能与交互<span>在手机中操作</span></div><div class="feature-list">${d.features.map((f, i) => `<article class="feature-card"><span class="feature-number">${String(i + 1).padStart(2, "0")}</span><div><h3>${esc(f.title)}</h3><p>${esc(f.desc)}</p></div></article>`).join("")}</div><div class="panel-section-title">产品预期<span>希望用户获得什么</span></div><div class="expectation-list">${(d.expectations || [d.expectation || "用户能理解当前信息，并清楚地完成下一步操作。"]).map((e) => `<p>${esc(e)}</p>`).join("")}</div>${d.pending ? `<div class="pending-note">待明确：${esc(d.pending)}</div>` : ""}${d.next.length ? `<div class="panel-section-title">本页相关跳转<span>点击快捷预览</span></div><div class="next-page-list">${d.next.map((n) => `<button type="button" class="next-page-button" data-panel-go="${esc(n.page)}" ${n.id ? `data-panel-id="${esc(n.id)}"` : ""}>${esc(n.label)}${arrow}</button>`).join("")}</div>` : ""}<details class="rules-disclosure"><summary>演示约定与说明</summary>${d.rules.map((r) => `<p>${esc(r)}</p>`).join("")}<p>音频、日历、平台授权和耳机设置均为演示，不调用真实服务。尚未明确的规则不作为正式需求定稿。</p></details><div class="source-note">MH  ·  V6　交互评审</div></div>`;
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
      (n.id === currentPage + "-root" ? 100 : 0) +
      (n.action?.startsWith("pickTarget")
        ? n.label === window.MH_DEMO?.ui.ex?.to
          ? 60
          : -50
        : 0) +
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
  function nodeHtml(node, depth = 0) {
    if (!matches(node)) return "";
    const children = node.children || [],
      active = node.id === activeTreeId,
      ancestor = children.some(hasCurrent),
      open = search ? true : opened.has(node.id);
    const label = node.page
      ? `<button class="tree-page" type="button" data-panel-go="${esc(node.page)}" ${node.record ? `data-panel-id="${esc(node.record)}"` : ""} ${node.group ? `data-panel-group="${esc(node.group)}"` : ""} ${node.overviewType ? `data-overview-type="${esc(node.overviewType)}"` : ""} ${node.action ? `data-panel-action="${esc(node.action)}"` : ""} ${active ? 'aria-current="page"' : ""}>${esc(node.label)}</button>`
      : `<span class="tree-label" ${node.description ? `title="${esc(node.description)}"` : ""}>${esc(node.label)}</span>`;
    return `<div class="tree-item tree-level-${Math.min(depth, 4)}"><div class="tree-row ${active ? "current" : ""} ${ancestor ? "parent-current" : ""}">${children.length ? `<button type="button" class="tree-toggle ${open ? "open" : ""}" data-tree-toggle="${esc(node.id)}" aria-expanded="${open}" aria-label="${open ? "收起" : "展开"}${esc(node.label)}">▶</button>` : '<span class="tree-indent">·</span>'}${label}${node.pending ? '<span class="tree-badge pending">待明确</span>' : node.supplement ? '<span class="tree-badge">补充</span>' : ""}${active ? '<span class="tree-current-dot"></span>' : ""}</div>${children.length && open ? `<div class="tree-children">${children.map((c) => nodeHtml(c, depth + 1)).join("")}</div>` : ""}</div>`;
  }
  function renderTree() {
    if (tree) {
      const scroll = tree.scrollTop;
      tree.innerHTML =
        treeData()
          .map((n) => nodeHtml(n))
          .join("") || '<p class="tree-empty">没有匹配的功能</p>';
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
    if (lastPage !== page) {
      visited.push(page);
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
        ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  document.addEventListener("click", (event) => {
    const jump = event.target.closest("[data-panel-go]");
    if (jump) {
      closeWings();
      navigate(
        jump.dataset.panelGo,
        jump.dataset.panelId,
        jump.dataset.panelGroup,
        jump.dataset.overviewType,
        jump.dataset.panelAction,
      );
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
      renderTree();
      return;
    }
    if (event.target.closest('[data-shell-action="reset"]')) {
      closeWings();
      visited = [];
      lastPage = null;
      search = "";
      document.getElementById("tree-search").value = "";
      opened.clear();
      opened.add("device-root");
      opened.add("records-root");
      window.resetDemo?.();
    }
  });
  document.getElementById("tree-search")?.addEventListener("input", (event) => {
    search = event.target.value.trim().toLowerCase();
    renderTree();
  });
  function closeWings() {
    document.body.removeAttribute("data-wing");
  }
  document.querySelectorAll("button[data-wing]").forEach((button) => {
    button.onclick = () => {
      document.body.dataset.wing = button.dataset.wing;
    };
  });
  document.getElementById("veil").onclick = closeWings;
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (document.body.dataset.wing) closeWings();
      else if (document.querySelector(".sheet-host [role=dialog]"))
        document.querySelector('.sheet-host [aria-label="关闭弹层"]')?.click();
      else if (window.MH_DEMO?.ui.history.length) window.MH_DEMO.back();
    }
  });
  const stage = document.querySelector(".phone-stage");
  function fitPhone() {
    if (stage) {
      const scale = Math.min(
        (stage.clientWidth - 32) / 410,
        (stage.clientHeight - 30) / 850,
        1.12,
      );
      document.documentElement.style.setProperty(
        "--phone-scale",
        Math.max(0.3, scale).toFixed(4),
      );
    }
  }
  if (stage && typeof ResizeObserver !== "undefined")
    new ResizeObserver(fitPhone).observe(stage);
  window.addEventListener("resize", fitPhone);
  fitPhone();
  window.refreshStructure = () => {
    openParents();
    renderTree();
    renderPanel(false);
  };
  window.updatePanel("device");
})();
