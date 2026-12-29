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
  let docMode = "detail";
  let currentPage = "device",
    context = {},
    search = "",
    visited = [],
    lastPage,
    activeTreeId = "device-root";
  const opened = new Set(["device-root", "records-root"]);
  const docs = () => window.MH_DOCS || {};
  const treeData = () => window.MH_TREE;
  function getDoc() {
    return docs()[currentPage] || docs().device;
  }
  // The record root and its sport tab share one screen but have separate review notes.
  let recordOverview = false;
  function navigate(page, id, group, overviewType, action) {
    recordOverview = page === "records";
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
  const featureIcons = ["Headphones", "AudioLines", "NotebookPen", "All"];
  function featureIcon(title, i) {
    if (currentPage === "device") return featureIcons[i];
    for (const [pattern, name] of [
      [/更多操作/, "MoreHorizontal"],
      [/蓝牙|连接|设备/, "Bluetooth"],
      [/播放|音效|声音/, "AudioLines"],
      [/录音|录制/, "Mic"],
      [/记录|笔记|随心记/, "NotebookPen"],
      [/运动|跑步/, "Run"],
      [/待办|任务/, "ListTodo"],
      [/提醒|通知/, "Bell"],
      [/设置|调整|筛选/, "SlidersHorizontal"],
      [/删除|清空/, "Trash2"],
      [/编辑|修改/, "SquarePen"],
      [/账号|个人/, "UserRound"],
      [/标签/, "Tags"],
      [/平台|绑定/, "Layers"],
      [/日历|同步/, "CalendarCheck"],
      [/AI|摘要|总结/, "Sparkles"],
      [/确认|保存/, "CircleCheck"],
    ])
      if (pattern.test(title)) return name;
    return (
      [
        "MousePointerClick",
        "Layers",
        "SlidersHorizontal",
        "CircleCheck",
        "SquarePen",
      ][i] || "Info"
    );
  }
  function renderPanel(changed) {
    const d = getDoc(),
      title = context.title || d.title;
    const scroll = panel.scrollTop;
    const follow = (page, label, id = "", extra = "") =>
      `<button class="jump" data-panel-go="${esc(page)}" data-panel-id="${esc(id)}" ${extra}>${esc(label)}${glyph("ArrowUpRight")}</button>`;
    const intro = `<section class="intro"><div class="doc-title"><h2>${esc(title)}</h2>${title === d.level ? "" : `<span>${esc(d.level?.split(" · ")[0])}</span>`}</div>${docMode === "detail" ? `<p>${esc(d.purpose)}</p>` : ""}</section>`;
    const paragraphs = (items) =>
      items
        .filter(Boolean)
        .map((x) => `<p>${esc(x)}</p>`)
        .join("");
    let html = intro;
    if (docMode === "detail") {
      html += `<section class="features"><h3>功能与交互</h3>${d.features.map((f, i) => `<article><div class="sign">${glyph(featureIcon(f.title, i))}</div><div><h4>${esc(f.title)}</h4><p>${esc(f.desc)}</p></div></article>`).join("")}</section>`;
      if (d.next.length) {
        const expanded =
          !changed && panel.querySelector(".links")
            ? panel.querySelector(".links").open
            : d.next.length <= 5;
        html += `<details class="links" ${expanded ? "open" : ""}><summary>相关页面<small>${d.next.length}</small>${glyph("ChevronDown")}</summary><div>${d.next.map((n) => follow(n.page, n.label, n.id)).join("")}</div></details>`;
      }
    } else if (docMode === "review") {
      html += `<section class="intent"><h3>${glyph("Target", "fill")}产品预期</h3>${paragraphs(d.expectations || [d.expectation])}</section>`;
      if (d.pending)
        html += `<section class="intent pending"><h3>${glyph("CircleAlert")}待明确</h3><p>${esc(d.pending)}</p></section>`;
      html += `<section class="rules"><h3>演示约定与说明</h3>${paragraphs(d.rules)}<p>音频、日历、AI、平台授权和耳机设置均为演示，不调用真实服务。尚未明确的规则不作为正式需求定稿。</p></section>`;
    } else {
      html += `<section class="hierarchy"><h3>页面归属与层级</h3><nav class="crumbs">${d.path.map(esc).join(arrow)}</nav></section>
        <section class="history"><h3>本次浏览路径</h3>${visited
          .slice()
          .reverse()
          .map(
            (x, i) =>
              `<div class="step ${i ? "" : "now"}">${i ? follow(x.page, x.title, x.id, `data-panel-group="${esc(x.group)}" data-overview-type="${esc(x.type)}"`) : `<strong>${esc(x.title)}</strong><small>当前</small>`}</div>`,
          )
          .join("")}</section>`;
    }
    if (panel.innerHTML !== html)
      morphdom(panel, `<div id="docs-panel">${html}</div>`, {
        childrenOnly: true,
      });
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
    const marker =
      depth === 0
        ? glyph(
            sectionIcons[node.page],
            active || ancestor ? "fill" : "outline",
          )
        : "<i></i>";
    return `<div class="branch depth-${depth}"><div class="tree-row ${active ? "current" : ""} ${ancestor ? "ancestor" : ""} ${node.page ? "route" : ""}">
      <${tag} class="tree-name ${node.page ? "tree-page" : ""}" ${target} ${active ? 'aria-current="page"' : ""} title="${esc(node.description || node.label)}">${marker}<span>${esc(node.label)}</span></${tag}>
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
    if (page !== "sports6") recordOverview = false;
    if (recordOverview) page = "records";
    const changed = page !== currentPage;
    currentPage = page;
    context = newContext || {};
    const same =
      lastPage === page &&
      visited[visited.length - 1]?.title === (context.title || getDoc().title);

    if (!same) {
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
    if (changed) openParents();
    renderTree();
    renderPanel(changed);
    if (changed && !search)
      tree
        ?.querySelector?.(".tree-row.current")
        ?.scrollIntoView({
          block: "nearest",
          behavior: reducedUI.matches ? "instant" : "smooth",
        });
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
      const expand = all.dataset.treeExpand === "none";
      all.dataset.treeExpand = expand ? "all" : "none";
      all.title = expand ? "全部展开" : "全部收起";
      all.setAttribute("aria-label", all.title);
      all.innerHTML = glyph(expand ? "ChevronsUpDown" : "ChevronsDownUp");
      renderTree();
      return;
    }
  });
  document.getElementById("tree-search")?.addEventListener("input", (event) => {
    search = event.target.value.trim().toLowerCase();
    renderTree();
  });
  const body = document.body,
    stage = document.querySelector(".stage");
  const small = matchMedia(
    "(max-width:700px), (pointer:coarse) and (max-height:520px)",
  );
  const overlay = {
    left: matchMedia("(max-width:900px)"),
    right: matchMedia("(max-width:1120px)"),
  };
  const reducedUI = matchMedia("(prefers-reduced-motion:reduce)");
  const focusButton = document.querySelector("[data-focus]");
  const searchBox = document.getElementById("tree-search");
  const quickButton = document.querySelector("[data-quick]");
  const menu = document.getElementById("jump-menu");
  const resetBox = document.getElementById("reset");
  function fitPhone() {
    if (small.matches) return;
    const scale = Math.min(
      (stage.clientWidth - 48) / 410,
      (stage.clientHeight - 40) / 850,
      1.18,
    );
    document.documentElement.style.setProperty(
      "--phone-scale",
      Math.max(0.25, scale).toFixed(4),
    );
  }
  new ResizeObserver(fitPhone).observe(stage);
  fitPhone();
  const drawer = (side) => small.matches || overlay[side].matches;
  function syncPanels() {
    const active = body.dataset.wing;
    const focus = body.classList.contains("focus-mode");
    for (const side of ["left", "right"]) {
      const open =
        !focus &&
        (drawer(side)
          ? active === side
          : !body.classList.contains("hide-" + side));
      document.getElementById(side).inert =
        !open || !!(active && active !== side);
      document
        .querySelectorAll('[aria-controls="' + side + '"]')
        .forEach((b) => b.setAttribute("aria-expanded", open));
    }
    document.querySelector(".preview").inert = !!active;
  }
  function closeWings() {
    delete body.dataset.wing;
    syncPanels();
  }
  function setPanel(side, open) {
    delete body.dataset.wing;
    if (drawer(side)) {
      if (open) body.dataset.wing = side;
    } else body.classList.toggle("hide-" + side, !open);
    syncPanels();
    if (open) {
      document
        .querySelector('[data-close="' + side + '"]')
        .focus({ preventScroll: true });
    } else {
      const bar = small.matches ? ".review-controls" : ".stage-tools";
      document
        .querySelector(bar + ' [data-open="' + side + '"]')
        .focus({ preventScroll: true });
    }
  }
  function focusMode() {
    const on = body.classList.toggle("focus-mode");
    focusButton.innerHTML =
      glyph(on ? "Minimize" : "Maximize") +
      "<span>" +
      (on ? "退出专注" : "专注模式") +
      "</span>";
    focusButton.setAttribute("aria-pressed", on);
    closeWings();
  }
  for (const query of [small, overlay.left, overlay.right])
    query.addEventListener("change", () => {
      if (small.matches && body.classList.contains("focus-mode")) focusMode();
      toggleQuick(false);
      closeWings();
      fitPhone();
    });
  syncPanels();
  function toggleQuick(open) {
    menu.hidden = !open;
    quickButton.setAttribute("aria-expanded", open);
  }
  resetBox.addEventListener("close", () => {
    if (resetBox.returnValue !== "reset") return;
    visited = [];
    lastPage = null;
    search = searchBox.value = "";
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
    window.resetDemo();
    tree.scrollTop = 0;
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b === quickButton) {
      toggleQuick(menu.hidden);
      return;
    }
    toggleQuick(false);
    if (!b) return;
    if (b.hasAttribute("data-reset")) {
      resetBox.returnValue = "";
      resetBox.showModal();
    }
    if (b === focusButton) focusMode();
    if (b.dataset.open) setPanel(b.dataset.open, true);
    if (b.dataset.close) setPanel(b.dataset.close, false);
    if (b.id === "veil" && body.dataset.wing)
      setPanel(body.dataset.wing, false);
    if (b.dataset.doc) {
      docMode = b.dataset.doc;
      document.querySelectorAll("[data-doc]").forEach((t) => {
        t.classList.toggle("chosen", t === b);
        t.setAttribute("aria-pressed", t === b);
      });
      renderPanel(true);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (resetBox.open) return;
    if (e.key === "Escape") {
      if (!menu.hidden) {
        toggleQuick(false);
        quickButton.focus();
      } else if (document.activeElement === searchBox && search) {
        e.preventDefault();
        search = searchBox.value = "";
        renderTree();
      } else if (body.dataset.wing) setPanel(body.dataset.wing, false);
      else if (document.querySelector(".sheet-host>div:not(.leaving)"))
        document.querySelector('.sheet-host [aria-label="关闭弹层"]')?.click();
      else if (body.classList.contains("focus-mode")) focusMode();
      else if (document.activeElement === searchBox) searchBox.blur();
      else if (window.MH_DEMO?.ui.history.length) window.MH_DEMO.back();
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      toggleQuick(false);
      if (body.classList.contains("focus-mode")) focusMode();
      setPanel("left", true);
      searchBox.select();
    }
  });
  window.refreshStructure = () => {
    openParents();
    renderTree();
    renderPanel(false);
  };
  window.updatePanel("device");
})();
