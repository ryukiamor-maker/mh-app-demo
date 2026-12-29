/* MH research prototype. Layout and hierarchy checked against the locally decoded .fig.
   Demo data and product rules are intentionally coherent replacements for draft placeholders. */
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const root = $("#phone-app");
  const escape = (s) =>
    String(s ?? "").replace(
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
  const shapes = {
    log: "ChartNoAxesColumn",
    home: "Headphones",
    note: "FileText",
    user: "UserRound",
    back: "ChevronLeft",
    next: "ChevronRight",
    list: "ListTodo",
    filter: "SlidersHorizontal",
    mic: "Mic",
    chart: "ChartColumn",
    edit: "SquarePen",
    star: "Star",
    trash: "Trash2",
    calendar: "CalendarCheck",
    bulb: "Lightbulb",
    clock: "Clock3",
    info: "Info",
    plus: "Plus",
    minus: "Minus",
    close: "X",
    check: "Check",
    play: "Play",
    pause: "Pause",
    run: "Run",
    swim: "Swim",
    all: "All",
    more: "MoreHorizontal",
    swap: "ArrowLeftRight",
  };
  const icon = (n, variant) => glyph(shapes[n] || "CircleDot", variant);
  const btn = (a, html, cls = "icon-btn", attrs = "") =>
    `<button type="button" class="${cls}" data-a="${a}" ${attrs}>${html}</button>`;
  const metric = (label, value) =>
    `<div><div class="metric-label">${label}</div><div class="metric-value">${value}</div></div>`;
  function seed() {
    return {
      autoSync: false,
      sports: [
        {
          id: "s1",
          type: "run",
          name: "室外跑",
          date: "2026-11-12",
          time: "18:20",
          km: 5.2,
          minutes: 32,
          cal: 312,
          hr: 138,
          steps: 5504,
          cadence: 172,
          up: 16,
          down: 12,
          fav: false,
          notes: ["n1", "n2"],
        },
        {
          id: "s2",
          type: "run",
          name: "室内跑",
          date: "2026-11-12",
          time: "07:30",
          km: 3,
          minutes: 19,
          cal: 180,
          hr: 132,
          steps: 3192,
          cadence: 168,
          up: 0,
          down: 0,
          fav: true,
          notes: [],
        },
        {
          id: "s3",
          type: "swim",
          name: "泳池游泳",
          date: "2026-11-11",
          time: "19:10",
          km: 1,
          minutes: 25,
          cal: 220,
          hr: 126,
          fav: false,
          notes: [],
        },
        {
          id: "s4",
          type: "run",
          name: "室外跑",
          date: "2026-11-10",
          time: "18:00",
          km: 6.8,
          minutes: 41,
          cal: 408,
          hr: 142,
          steps: 7216,
          cadence: 176,
          up: 23,
          down: 20,
          fav: false,
          notes: ["n4"],
        },
        {
          id: "s5",
          type: "swim",
          name: "泳池游泳",
          date: "2026-10-29",
          time: "19:00",
          km: 1.5,
          minutes: 38,
          cal: 330,
          hr: 128,
          fav: true,
          notes: [],
        },
      ],
      notes: [
        {
          id: "n1",
          sport: "s1",
          date: "2026-11-12",
          time: "18:45:30",
          duration: 30,
          title: "跑步时想到的两件事",
          tag: "工作",
          fav: false,
          summary:
            "记录了寄送测试样机的安排，以及耳机 App 可增加运动中语音标记的想法。",
          text: "明天上午十点记得把测试样机寄出去。还有一个想法，跑步时按一下耳机就能记下灵感，回到 App 后可以直接在路线图上找到这段语音。周五再和设计师过一遍这个流程。",
          inspiration: "运动中的灵感可以通过耳机快速记录，并在路线图上回溯。",
          km: "4.1",
          elapsed: "25:30",
          pace: "6′13″",
        },
        {
          id: "n2",
          sport: "s1",
          date: "2026-11-12",
          time: "18:32:50",
          duration: 45,
          title: "把跑步配速提示做得更轻一点",
          tag: "运动",
          fav: true,
          summary: "运动播报减少打断，用简短提示帮助用户保持当前节奏。",
          text: "今天跑起来感觉不错。配速播报可以再短一点，不用每次都报所有数据。偏离目标时提醒一下，其余时间让用户安心听音乐。",
          inspiration: "只在偏离目标配速时提示，减少常规播报对音乐的打断。",
          km: "2.0",
          elapsed: "12:50",
          pace: "6′25″",
        },
        {
          id: "n3",
          sport: null,
          date: "2026-11-11",
          time: "12:10:00",
          duration: 22,
          title: "下周的用户访谈安排",
          tag: "工作",
          fav: false,
          summary: "安排下周的开放式耳机用户访谈，准备运动场景的问题。",
          text: "下周约三位开放式耳机用户做个访谈，重点问问跑步时的操作习惯。记得先整理一版问题，周五发给团队看。",
          inspiration: "用户访谈应同时观察操作行为，而不只收集功能偏好。",
        },
        {
          id: "n4",
          sport: "s4",
          date: "2026-11-10",
          time: "18:21:12",
          duration: 18,
          title: "晚跑后的补水提醒",
          tag: "生活",
          fav: false,
          summary: "记录运动后的补水习惯和下次跑步的准备。",
          text: "跑完步要记得补水。下次出门前带一小瓶水，跑完慢慢喝，不要一下子喝太多。",
          inspiration: "出门前在运动清单中增加带水提醒。",
          km: "3.4",
          elapsed: "21:12",
          pace: "6′14″",
        },
      ],
      meetings: [
        {
          id: "m1",
          date: "2026-11-12",
          time: "14:00",
          duration: 1800,
          title: "MH 预研方案讨论",
          summary: "对齐记录入口、AI 待办确认和运动中语音记录的体验方向。",
          fav: false,
        },
      ],
      tasks: [
        {
          id: "t1",
          note: "n1",
          sport: "s1",
          date: "2026-11-12",
          time: "18:45",
          title: "寄出测试样机",
          due: "2026-11-13T10:00",
          status: "suggested",
          synced: false,
        },
        {
          id: "t2",
          note: "n1",
          sport: "s1",
          date: "2026-11-12",
          time: "18:45",
          title: "和设计师核对运动记录流程",
          due: "2026-11-13T15:00",
          status: "suggested",
          synced: false,
        },
        {
          id: "t8",
          note: "n1",
          sport: "s1",
          date: "2026-11-12",
          time: "18:45",
          title: "整理耳机快捷记录的交互想法",
          due: "",
          status: "suggested",
          synced: false,
        },
        {
          id: "t3",
          note: "n1",
          sport: "s1",
          date: "2026-11-12",
          time: "18:45",
          title: "整理本轮跑步体验记录",
          due: "",
          status: "open",
          synced: false,
        },
        {
          id: "t4",
          note: "n2",
          sport: "s1",
          date: "2026-11-12",
          time: "18:32",
          title: "记录配速播报的体验问题",
          due: "",
          status: "done",
          synced: false,
        },
        {
          id: "t5",
          meeting: "m1",
          date: "2026-11-12",
          time: "14:28",
          title: "汇总预研方案的待确认项",
          due: "2026-11-13T17:00",
          status: "open",
          synced: true,
        },
        {
          id: "t6",
          note: "n3",
          date: "2026-11-11",
          time: "12:10",
          title: "整理用户访谈提纲",
          due: "2026-11-13T11:00",
          status: "open",
          synced: false,
        },
        {
          id: "t7",
          note: "n4",
          sport: "s4",
          date: "2026-11-10",
          time: "18:21",
          title: "准备下次夜跑的随身水瓶",
          due: "",
          status: "done",
          synced: false,
        },
      ],
      feedback: {},
    };
  }
  let data;
  try {
    data = JSON.parse(localStorage.getItem("mh-studio-v3")) || seed();
  } catch {
    data = seed();
  }
  function hydrateLabels() {
    if (!Array.isArray(data.tags)) data.tags = ["工作", "运动", "生活"];
    for (const n of data.notes) {
      if (!Array.isArray(n.tags)) n.tags = n.tag ? [n.tag] : [];
    }
    for (const t of data.tasks) {
      if (!Array.isArray(t.tags)) {
        const n = data.notes.find((n) => n.id === t.note);
        t.tags = n ? n.tags.slice() : t.meeting ? ["工作"] : [];
      }
    }
  }
  hydrateLabels();
  const initialUI = () => ({
    page: "device",
    sport: "s1",
    note: "n1",
    meeting: "m1",
    history: [],
    tabScroll: {},
    lastRecordsPage: "records",
    aiTab: "todo",
    expanded: false,
    batch: false,
    selected: [],
    filter: {},
    overlay: null,
    overviewType: "run",
    period: "周",
    anchor: "2026-11-13",
    chartIndex: null,
    playing: null,
    audioId: null,
    progress: 0,
    metricModes: {},
    newNote: null,
    mappedNote: null,
  });
  let ui = initialUI(),
    toastTimer;
  const sport = () =>
    data.sports.find((s) => s.id === ui.sport) || data.sports[0];
  const note = () => data.notes.find((n) => n.id === ui.note) || data.notes[0];
  const meeting = () =>
    data.meetings.find((m) => m.id === ui.meeting) || data.meetings[0];
  const taskById = (id) => data.tasks.find((t) => t.id === id);
  const save = () => {
    try {
      localStorage.setItem("mh-studio-v3", JSON.stringify(data));
    } catch {}
  };
  const openCount = () => data.tasks.filter((t) => t.status === "open").length;
  const endTime = (s) => {
    const t = +s.time.slice(0, 2) * 60 + +s.time.slice(3) + s.minutes;
    return (
      String(Math.floor(t / 60) % 24).padStart(2, "0") +
      ":" +
      String(t % 60).padStart(2, "0")
    );
  };
  const fmtDuration = (m) =>
    `${Math.floor(m / 60) ? Math.floor(m / 60) + "小时" : ""}${m % 60}分`;
  const fmtPace = (s) => {
    const secs = Math.round(
      (s.minutes * 60) / (s.type === "swim" ? s.km * 10 : s.km),
    );
    return `${Math.floor(secs / 60)}′${String(secs % 60).padStart(2, "0")}″`;
  };
  const source = (t) =>
    t.meeting ? "会议" : t.sport ? "跑步随心记" : "随心记";
  const groupByDate = (items, renderItem) => {
    if (!items.length)
      return empty("没有符合条件的内容", "试试调整筛选条件，或清除筛选。");
    const dates = [...new Set(items.map((x) => x.date))].sort().reverse();
    return dates
      .map(
        (d) =>
          `<div class="date-row"><span>${d}</span><small>${items.filter((x) => x.date === d).length} 条记录</small></div>${items
            .filter((x) => x.date === d)
            .map(renderItem)
            .join("")}`,
      )
      .join("");
  };
  const empty = (title, desc) =>
    `<div class="empty-state">${icon("note")}<b>${title}</b>${desc}</div>`;
  const currentFilter = () => ui.filter[ui.page] || {};
  function listFilter(items) {
    const f = currentFilter();
    return items.filter(
      (x) =>
        (!f.date || x.date === f.date) &&
        (!f.fav || x.fav) &&
        (!f.type || x.type === f.type) &&
        (!f.tag || (x.tags || [x.tag]).includes(f.tag)) &&
        (!f.status || x.status === f.status) &&
        (!f.source || (f.source === "meeting" ? !!x.meeting : !!x.note)),
    );
  }
  const selectedTaskList = () =>
    data.tasks.filter(
      (t) =>
        ui.selected.includes(t.id) &&
        !["deleted", "suggested"].includes(t.status),
    );
  const chipNames = {
    date: "日期",
    fav: "仅收藏",
    type: "类型",
    tag: "标签",
    status: "状态",
    source: "来源",
  };
  const chipValue = {
    true: "",
    run: "跑步",
    swim: "游泳",
    open: "未完成",
    done: "已完成",
    meeting: "会议",
    note: "随心记",
  };
  function chips() {
    return `<div class="filter-chips">${Object.entries(currentFilter())
      .filter(([, v]) => v)
      .map(([k, v]) =>
        btn(
          "remove-filter",
          `${chipNames[k]}${v === true ? "" : ": " + escape(chipValue[v] || v)} ×`,
          "filter-chip",
          `data-key="${k}"`,
        ),
      )
      .join("")}</div>`;
  }
  const filterButton = () =>
    btn("filter", icon("filter"), "icon-btn", 'aria-label="筛选当前列表"');
  function nav(
    title,
    left = btn("back", icon("back"), "icon-btn", 'aria-label="返回上一页"'),
    right = "",
  ) {
    return `<div class="app-nav"><div class="nav-side" style="justify-content:flex-start">${left}</div><h2>${title}</h2><div class="nav-side">${right}</div></div>`;
  }
  const favorite = (collection, item) =>
    btn(
      "favorite",
      icon("star", item.fav ? "fill" : "outline"),
      `icon-btn favorite ${item.fav ? "selected" : ""}`,
      `data-collection="${collection}" data-id="${item.id}" aria-label="${item.fav ? "取消收藏" : "收藏"}" aria-pressed="${item.fav}"`,
    );
  const tabs = () =>
    `<div class="record-tabs">${[
      ["records", "运动记录"],
      ["meetings", "会议记录"],
      ["notes", "随心记录"],
    ]
      .map(([p, l]) =>
        btn(
          "tab",
          l,
          ui.page === p ? "active" : "",
          `data-page="${p}" aria-pressed="${ui.page === p}"`,
        ),
      )
      .join("")}<i class="tab-ink" aria-hidden="true"></i></div>`;
  const listHeader = () =>
    nav(
      "设备记录",
      "",
      btn(
        "nav",
        `${icon("list")}${openCount()}`,
        "count-btn",
        'data-page="todos" aria-label="打开全部待办"',
      ),
    ) + tabs();
  const labelsFor = (x) =>
    (x.tags || [])
      .map((t) => `<span class="content-label">${escape(t)}</span>`)
      .join("");
  const menuButton = (kind, id) =>
    btn(
      "item-menu",
      icon("more"),
      "item-more",
      `data-kind="${kind}" data-id="${id}" aria-label="${kind === "task" ? "待办" : "随心记"}更多操作"`,
    );
  function swipeWrap(kind, id, html) {
    return `<div class="swipe-card" data-swipe-kind="${kind}" data-swipe-id="${id}"><div class="swipe-actions">${btn("item-sync", icon("calendar") + "<span>同步日历</span>", "swipe-action", `data-kind="${kind}" data-id="${id}"`)}${btn("edit-labels", icon("edit") + "<span>标签</span>", "swipe-action", `data-kind="${kind}" data-id="${id}"`)}${btn("item-delete", icon("trash") + "<span>删除</span>", "swipe-action danger", `data-kind="${kind}" data-id="${id}"`)}</div><div class="swipe-front">${html}</div></div>`;
  }
  function sportCard(s) {
    const tasks = data.tasks.filter(
      (t) => t.sport === s.id && t.status !== "deleted",
    ).length;
    return `<article class="sport-card" data-a="sport" data-id="${s.id}" tabindex="0" role="button" aria-label="查看${s.name}详情"><div class="card-heading"><div><b>${s.name}</b><div class="card-time">${s.time} — ${endTime(s)}</div></div>${favorite("sports", s)}</div><div class="sport-main"><div class="three-stats">${metric("距离", `${s.type === "swim" ? s.km * 1000 : s.km}<small>${s.type === "swim" ? "米" : "公里"}</small>`)}${metric("平均配速", fmtPace(s))}${metric("时长", `${s.minutes}<small>分</small>`)}</div><div class="mini-route">${s.type === "run" && s.name === "室外跑" ? `<img data-art="map" alt="路线缩略图">` : icon(s.type === "swim" ? "swim" : "run")}</div></div><div class="card-tags"><span class="tag">${icon(s.type === "run" ? "run" : "swim")}${s.type === "run" ? "跑步" : "游泳"}</span><span>${icon("bulb")} ${s.notes.length} 灵感</span><span>${icon("list")} ${tasks} 待办总结</span><span style="margin-left:auto">${s.type === "run" ? "分/公里" : "分/100米"}</span></div></article>`;
  }
  function noteCard(n) {
    const tasks = data.tasks.filter(
      (t) => t.note === n.id && t.status !== "deleted",
    ).length;
    const html = `<article class="note-card" data-a="note" data-id="${n.id}" role="button" tabindex="0"><div class="note-title">${ui.newNote === n.id ? '<span class="new-note">新增</span>' : ""}${escape(n.title)}</div>${favorite("notes", n)}${menuButton("note", n.id)}<div class="note-excerpt">${escape(n.summary)}</div><div class="note-meta"><span>${icon("clock")} ${n.time.slice(0, 5)}</span><span>${n.duration} 秒</span><span>${tasks} 待办总结 · 1 灵感</span></div><div class="card-tags"><span class="tag">${n.sport ? "跑步记录" : "独立记录"}</span><span>${labelsFor(n)}</span></div></article>`;
    return swipeWrap("note", n.id, html);
  }
  function records() {
    return {
      header: listHeader(),
      body:
        btn(
          "nav",
          `<span>${icon("chart", "fill")}运动总览</span>${icon("next")}`,
          "overview-entry",
          'data-page="overview"',
        ) +
        `<div class="date-row"><span>运动记录</span>${filterButton()}</div>` +
        chips() +
        groupByDate(listFilter(data.sports), sportCard),
      bottom: "records",
    };
  }
  function notes() {
    return {
      header: listHeader(),
      body:
        `<div class="date-row"><span>随心记录 <small>${data.notes.filter((n) => !n.hiddenFromList).length} 条</small></span>${filterButton()}</div><div class="list-action-hint">卡片左滑、长按或点击「···」可操作</div>` +
        chips() +
        groupByDate(
          listFilter(data.notes.filter((n) => !n.hiddenFromList)),
          noteCard,
        ),
      bottom: "records",
    };
  }
  function meetings() {
    return {
      header: listHeader(),
      body:
        `<div class="info-hint">会议功能复用 UAS；此处补充基础示例，用于走通记录与待办的关联。</div><div class="date-row"><span>会议记录</span>${filterButton()}</div>` +
        chips() +
        groupByDate(
          listFilter(data.meetings),
          (m) =>
            `<article class="note-card" data-a="meeting" data-id="${m.id}" tabindex="0" role="button"><div class="note-title">${m.title}</div>${favorite("meetings", m)}<div class="note-meta"><span>${m.time} 开始</span><span>30 分钟</span><span>${data.tasks.filter((t) => t.meeting === m.id && t.status === "open").length} 待办</span></div><div class="note-excerpt">${m.summary}</div></article>`,
        ),
      bottom: "records",
    };
  }
  function scopeTasks() {
    if (ui.page === "sportDetail")
      return data.tasks.filter(
        (t) => t.sport === ui.sport && t.status !== "deleted",
      );
    if (ui.page === "meetingDetail")
      return data.tasks.filter(
        (t) => t.meeting === ui.meeting && t.status !== "deleted",
      );
    return data.tasks.filter(
      (t) => t.note === ui.note && t.status !== "deleted",
    );
  }
  function todoCard(t, global = false) {
    const isSuggested = t.status === "suggested";
    const selected = ui.selected.includes(t.id);
    const html = `<div class="todo-card ${ui.batch && selected ? "batch-active" : ""}" ${global ? `data-a="${ui.batch ? "select-task" : "task-detail"}" data-id="${t.id}" role="button" tabindex="0"` : ""}>${ui.batch && selected ? '<span class="batch-tick">✓</span>' : ""}${btn(isSuggested ? "add-task" : "toggle-task", isSuggested ? icon("plus") : t.status === "done" ? icon("check") : "", `check-circle ${isSuggested ? "add" : t.status === "done" ? "done" : ""}`, `data-id="${t.id}" aria-label="${isSuggested ? "添加待办" : t.status === "done" ? "设为未完成" : "完成待办"}"`)}<div class="todo-content"><div class="todo-title ${t.status === "done" ? "completed" : ""}">${escape(t.title)}</div><div class="todo-sub"><span>${t.time} 产生</span>${global ? btn("source", source(t), "todo-source", `data-id="${t.id}"`) : ""}${t.synced ? `<span class="calendar-mark" title="已模拟同步日历">${icon("calendar")} 已同步</span>` : ""}</div>${t.due ? `<div class="todo-sub">到期 ${t.due.replace("T", " ").slice(5)}</div>` : ""}<div class="content-labels">${labelsFor(t)}</div></div>${global && !ui.batch ? menuButton("task", t.id) : ""}</div>`;
    return global && !ui.batch ? swipeWrap("task", t.id, html) : html;
  }
  function aiBlock() {
    const ts = scopeTasks(),
      suggestions = ts.filter((t) => t.status === "suggested");
    let inspirations;
    if (ui.page === "sportDetail")
      inspirations = data.notes.filter((n) => n.sport === ui.sport);
    else if (ui.page === "meetingDetail")
      inspirations = [
        {
          inspiration: "记录结果需要区分 AI 建议与用户确认的行动。",
          tag: "工作",
          time: "14:28",
        },
      ];
    else inspirations = [note()];
    const shown = ui.expanded ? suggestions : suggestions.slice(0, 2);
    return `<section class="ai-card"><div class="section-label"><span>AI 总结事件</span><span class="phone-badge">${ui.page === "sportDetail" ? "本次运动" : "当前记录"}</span></div><div class="segmented">${btn("ai-tab", "待办", ui.aiTab === "todo" ? "active" : "", 'data-tab="todo"')}${btn("ai-tab", "灵感", ui.aiTab === "idea" ? "active" : "", 'data-tab="idea"')}</div>${
      ui.aiTab === "todo"
        ? `${suggestions.length ? `<div class="ai-intro"><span>${suggestions.length} 条 AI 建议待确认</span>${btn("add-all", "全部添加", "pill-btn")}</div>${shown.map((t) => todoCard(t)).join("")}${suggestions.length > 2 ? btn("expand", ui.expanded ? "收起" : "展开剩余建议", "expand-btn") : ""}` : '<div class="ai-intro">AI 建议已处理，以下为已确认事项</div>'}${ts
            .filter((t) => t.status !== "suggested")
            .map((t) => todoCard(t))
            .join("")}${!ts.length ? '<p class="tiny">暂无待办建议</p>' : ""}`
        : `<div class="ai-intro">${inspirations.length} 条灵感</div>${inspirations.map((n) => `<div class="inspiration">${escape(n.inspiration)}<small>${icon("bulb")} ${n.tag}灵感 · ${n.time}</small></div>`).join("")}`
    }</section>`;
  }
  function player(n, full = false) {
    let id = n.id;
    const playing = ui.playing === id;
    const p = ui.audioId === id ? ui.progress : 0;
    const waves = Array.from(
      { length: full ? 58 : 48 },
      (_, i) =>
        `<i style="height:${5 + ((i * 17) % 19)}px" class="${i / (full ? 58 : 48) < p / n.duration ? "played" : ""}"></i>`,
    ).join("");
    return `<div class="audio-card" id="audio-${id}"><div class="audio-header"><span>${n.time} · ${n.duration} 秒</span><span>示例音频</span></div><div class="audio-player">${btn("play", icon(playing ? "pause" : "play", "fill"), "play-btn", `data-id="${id}" aria-label="${playing ? "暂停" : "播放"}示例进度"`)}<div class="waveform" data-wave="${id}">${waves}</div><span class="audio-time" data-time="${id}">${String(Math.floor(p / 60)).padStart(2, "0")}:${String(p % 60).padStart(2, "0")}</span></div><div class="${full ? "demo-small" : "transcript"}">${full ? "进度模拟演示，不包含原始录音" : escape(n.text.length > 70 ? n.text.slice(0, 70) + "…" : n.text)}</div>${n.km ? `<div class="card-tags"><span>${n.km} 公里</span><span>${n.elapsed}</span><span>${n.pace}/公里</span></div>` : ""}${!full ? btn("note", "查看语音与 AI 整理 →", "audio-link", `data-id="${id}"`) : ""}</div>`;
  }
  function sportDetail() {
    const s = sport(),
      swim = s.type === "swim",
      m = ui.metricModes;
    const switchMetric = (key, label, value, altLabel, altValue) =>
      `<div class="switch-metric"><div class="metric-label">${m[key] ? altLabel : label} ${btn("metric-mode", icon("swap"), "metric-switch", `data-metric="${key}" aria-label="切换${label}与${altLabel}"`)}</div><div class="metric-value">${m[key] ? altValue : value}</div></div>`;
    const avgPace = fmtPace(s),
      fastPace = fmtPace({ ...s, minutes: s.minutes * 0.87 });
    let details =
      metric(
        "距离",
        `${swim ? s.km * 1000 : s.km}<small>${swim ? "米" : "公里"}</small>`,
      ) +
      switchMetric("pace", "平均配速", avgPace, "最快配速", fastPace) +
      metric("时长", `${s.minutes}<small>分</small>`);
    if (!swim)
      details +=
        metric("累计爬升", `${s.up}<small>米</small>`) +
        metric("累计下降", `${s.down}<small>米</small>`) +
        metric("平均步频", `${s.cadence}<small>步/分</small>`);
    details +=
      switchMetric(
        "hr",
        "平均心率",
        `${s.hr}<small>bpm</small>`,
        "最高心率",
        `${s.hr + 23}<small>bpm</small>`,
      ) + metric("消耗", `${s.cal}<small>千卡</small>`);
    if (!swim)
      details += `<div>${metric("总步数", `${s.steps}<small>步</small>`)}${btn("metric-mode", `${m.steps ? "最高" : "平均"} ${m.steps ? s.cadence + 16 : s.cadence} 步/分 ${icon("swap")}`, "steps-switch", 'data-metric="steps"')}<div class="demo-small">每分钟步数 · 演示口径</div></div>`;
    return {
      header: nav(s.name, undefined, favorite("sports", s)),
      body: `${!swim && s.name === "室外跑" ? `<div class="route-map"><img data-art="map" alt="原设计稿中的运动路线地图">${btn("map-open", "展开地图", "map-open", 'aria-label="展开地图"')}${s.notes[0] ? btn("map-note", icon("mic", "fill"), "map-pin one", `data-id="${s.notes[0]}" aria-label="定位第一个音频"`) : ""}${s.notes[1] ? btn("map-note", icon("mic", "fill"), "map-pin two", `data-id="${s.notes[1]}" aria-label="定位第二个音频"`) : ""}<span class="map-hint">点击标记，定位到对应音频</span></div>` : `<div class="info-card" style="text-align:center;padding:25px">${icon(swim ? "swim" : "run")}<div class="tiny">${swim ? "泳池游泳不展示 GPS 路线" : "室内跑不展示 GPS 路线"}</div></div>`}<div class="detail-datetime"><b>${s.date}</b><span>${s.time} — ${endTime(s)}</span></div><div class="detail-stats">${details}</div>${!swim ? aiBlock() : ""}<div class="section-label"><span>随心记录</span><span class="tiny">${s.notes.length} 段语音</span></div>${s.notes.length ? s.notes.map((id) => player(data.notes.find((n) => n.id === id))).join("") : empty("本次运动没有语音记录", "有语音记录时，会在这里关联展示。")}`,
    };
  }
  function noteDetail() {
    const n = note();
    return {
      header: nav("随心记详情", undefined, favorite("notes", n)),
      body: `<h3 class="detail-title note-real-title">${escape(n.title)}</h3><div class="detail-source"><span>${n.date} ${n.time}</span><span>｜ ${n.sport ? "跑步记录" : "独立随心记"}</span>${n.sport ? btn("sport", "查看运动", "source-return", `data-id="${n.sport}"`) : ""}</div><div class="note-label-row"><div class="content-labels">${labelsFor(n) || '<span class="tiny">尚未添加标签</span>'}</div>${btn("edit-labels", "编辑标签", "label-edit-button", `data-kind="note" data-id="${n.id}"`)}</div><div class="summary-box"><b>AI 摘要</b>${n.summary}</div>${player(n, true)}<div class="section-label" style="margin-top:18px"><span>语音转写</span><span class="tiny">示例内容</span></div><div class="transcript" style="font-size:14px;color:#4b594e">${n.text}</div><div class="divider"></div>${aiBlock()}<div class="end-note">AI 整理结果供参考，可自行确认与修改</div><div class="tiny" style="text-align:center">转写的效果怎么样？</div><div class="feedback">${btn("feedback", "赞", data.feedback[n.id] === "up" ? "active" : "", 'data-value="up"')}${btn("feedback", "踩", data.feedback[n.id] === "down" ? "active" : "", 'data-value="down"')}</div>`,
    };
  }
  function meetingDetail() {
    const m = meeting();
    return {
      header: nav("会议详情", undefined, favorite("meetings", m)),
      body: `<div class="info-hint">基础示例：用于展示会议记录到待办的路径，未复刻 UAS 全部能力。</div><h3 style="font-size:21px;margin:5px 0 8px">${m.title}</h3><div class="detail-source">${m.date} · ${m.time} · 30 分钟</div><div class="summary-box"><b>AI 会议总结 · 示例</b>${m.summary}<br>1. 三种场景统一进入记录页。<br>2. AI 待办经用户确认后加入全局列表。<br>3. 下一步评审运动与语音的关联体验。</div>${aiBlock()}<div class="section-label">会议转写 · 节选示例</div><div class="transcript">我们先把记录入口和待办闭环走通，重点看用户能否在跑完步后找回当时记下的灵感。请把这轮预研中还没有定下来的问题整理出来，明天一起评审。</div>`,
    };
  }
  function todos() {
    let ts = listFilter(
      data.tasks.filter(
        (t) => t.status !== "suggested" && t.status !== "deleted",
      ),
    );
    const count = ui.selected.length;
    return {
      header: ui.batch
        ? nav(
            `<span class="selection-count">已选择 ${count} 项</span>`,
            btn(
              "exit-batch",
              icon("close"),
              "icon-btn",
              'aria-label="退出批量操作"',
            ),
            btn("select-all", "全选", "", 'aria-label="全选当前筛选结果"'),
          )
        : nav(
            "待办事项",
            undefined,
            btn(
              "auto-sync",
              `自动同步`,
              "switch " + (data.autoSync ? "on" : ""),
              `aria-label="自动同步日历${data.autoSync ? "已开启" : "已关闭"}" aria-pressed="${data.autoSync}"`,
            ) +
              btn(
                "batch",
                icon("all"),
                "icon-btn",
                'aria-label="批量管理待办"',
              ),
          ),
      body: `<div class="date-row"><span>${openCount()} 项未完成 <small>不含 AI 建议</small></span>${!ui.batch ? filterButton() : ""}</div>${!ui.batch ? '<div class="list-action-hint">左滑、长按或点击「···」：同步 / 标签 / 删除</div>' : ""}${chips()}${groupByDate(ts, (t) => todoCard(t, true))}${ui.batch ? '<div style="height:75px"></div>' : ""}`,
      floating: ui.batch
        ? `<div class="batch-toolbar">${btn("batch-complete", `${icon("check")}完成`, "", count ? "" : "disabled")}${btn("batch-sync", `${icon("calendar")}同步日历`, "", count ? "" : "disabled")}${btn("batch-delete", `${icon("trash")}删除`, "danger", count ? "" : "disabled")}</div>`
        : "",
    };
  }
  function range() {
    let d = new Date(ui.anchor + "T12:00:00"),
      start = new Date(d),
      end = new Date(d);
    if (ui.period === "周") {
      let n = (d.getDay() + 6) % 7;
      start.setDate(d.getDate() - n);
      end.setDate(start.getDate() + 6);
    } else if (ui.period === "月") {
      start.setDate(1);
      end = new Date(d.getFullYear(), d.getMonth() + 1, 0, 12);
    } else if (ui.period === "年") {
      start = new Date(d.getFullYear(), 0, 1, 12);
      end = new Date(d.getFullYear(), 11, 31, 12);
    } else if (ui.period === "总") {
      return { start: "0000", end: "9999", label: "全部历史记录" };
    }
    const str = (x) =>
      `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
    return {
      start: str(start),
      end: str(end),
      label:
        ui.period === "日"
          ? str(d)
          : ui.period === "年"
            ? `${d.getFullYear()} 年`
            : ui.period === "月"
              ? `${d.getFullYear()} 年 ${d.getMonth() + 1} 月`
              : `${str(start).slice(5)} — ${str(end).slice(5)}`,
    };
  }
  function overview() {
    const r = range(),
      all = data.sports.filter(
        (s) => ui.overviewType === "all" || s.type === ui.overviewType,
      ),
      ss = all.filter((s) => s.date >= r.start && s.date <= r.end);
    const sum = (k) => ss.reduce((a, s) => a + s[k], 0);
    const swim = ui.overviewType === "swim",
      km = sum("km"),
      minutes = sum("minutes"),
      title = { all: "全部运动", run: "跑步运动", swim: "游泳运动" }[
        ui.overviewType
      ];
    let labels, vals;
    if (ui.period === "周") {
      const a = new Date(r.start + "T12:00:00");
      labels = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(a);
        d.setDate(a.getDate() + i);
        return `${d.getMonth() + 1}/${d.getDate()}`;
      });
      vals = labels.map((l, i) => {
        const d = new Date(a);
        d.setDate(a.getDate() + i);
        return ss
          .filter(
            (s) =>
              s.date ===
              `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
          )
          .reduce(
            (v, s) => v + (ui.overviewType === "all" ? s.minutes : s.km),
            0,
          );
      });
    } else if (ui.period === "日") {
      labels = ["0–6", "6–12", "12–18", "18–24"];
      vals = labels.map((l, i) =>
        ss
          .filter((s) => Math.floor(+s.time.slice(0, 2) / 6) === i)
          .reduce(
            (v, s) => v + (ui.overviewType === "all" ? s.minutes : s.km),
            0,
          ),
      );
    } else if (ui.period === "月") {
      labels = ["1–7日", "8–14日", "15–21日", "22–月底"];
      vals = labels.map((l, i) =>
        ss
          .filter(
            (s) => Math.min(3, Math.floor((+s.date.slice(8) - 1) / 7)) === i,
          )
          .reduce(
            (v, s) => v + (ui.overviewType === "all" ? s.minutes : s.km),
            0,
          ),
      );
    } else if (ui.period === "年") {
      labels = Array.from({ length: 12 }, (_, i) => `${i + 1}月`);
      vals = labels.map((l, i) =>
        ss
          .filter((s) => +s.date.slice(5, 7) === i + 1)
          .reduce(
            (v, s) => v + (ui.overviewType === "all" ? s.minutes : s.km),
            0,
          ),
      );
    } else {
      labels = [...new Set(ss.map((s) => s.date.slice(0, 7)))].sort();
      vals = labels.map((l) =>
        ss
          .filter((s) => s.date.startsWith(l))
          .reduce(
            (v, s) => v + (ui.overviewType === "all" ? s.minutes : s.km),
            0,
          ),
      );
    }
    const max = Math.max(...vals, 1),
      ci =
        ui.chartIndex ??
        Math.max(
          0,
          vals.findIndex((v) => v === max),
        );
    const pace = ss.length
      ? fmtPace({ km, minutes, type: swim ? "swim" : "run" })
      : "—";
    return {
      header: nav(
        btn(
          "overview-type",
          `${title}${glyph("ChevronDown")}`,
          "overview-title-btn",
        ),
        undefined,
        btn(
          "overview-type",
          icon("filter"),
          "icon-btn",
          'aria-label="切换运动类型"',
        ),
      ),
      body: `<div class="segmented">${["日", "周", "月", "年", "总"].map((p) => btn("period", p, ui.period === p ? "active" : "", `data-period="${p}"`)).join("")}</div><div class="period-line">${ui.period !== "总" ? btn("prev-period", icon("back"), "icon-btn", 'aria-label="上一时间范围"') : "<span></span>"}${btn("overview-date", r.label, "")}${ui.period !== "总" ? btn("next-period", icon("next"), "icon-btn", 'aria-label="下一时间范围"') : "<span></span>"}</div>${ui.overviewType !== "all" && ui.period === "总" && ss.length ? `<div class="info-card"><div class="section-label">最佳记录 <span class="tiny">全部历史记录</span></div><div class="best-records"><div>最远距离<b>${Math.max(...ss.map((s) => s.km))}${swim ? " km" : " km"}</b></div><div>最长时长<b>${Math.max(...ss.map((s) => s.minutes))} 分</b></div><div>最多消耗<b>${Math.max(...ss.map((s) => s.cal))} 千卡</b></div><div>最佳平均配速<b>${fmtPace(ss.reduce((a, s) => (a.minutes / a.km < s.minutes / s.km ? a : s)))}</b></div><div>累计次数<b>${ss.length} 次</b></div></div></div>` : ""}<div class="info-card">${ui.overviewType === "all" ? `<div class="metric-label">累计运动时长</div><div class="summary-big">${minutes}<small> 分钟</small></div><div class="summary-grid"><div><div class="metric-label">运动次数</div><b>${ss.length}</b> <small>次</small></div><div><div class="metric-label">累计消耗</div><b>${sum("cal")}</b> <small>千卡</small></div></div>` : `<div class="metric-label">累计距离</div><div class="summary-big">${swim ? Math.round(km * 1000) : km.toFixed(1)} <small>${swim ? "米" : "公里"}</small></div><div class="summary-grid"><div><div class="metric-label">平均配速</div><b>${pace}</b> <small>${swim ? "/100米" : "/公里"}</small></div><div><div class="metric-label">总时长</div><b>${fmtDuration(minutes)}</b></div><div><div class="metric-label">累计消耗</div><b>${sum("cal")}</b> <small>千卡</small></div><div><div class="metric-label">累计次数</div><b>${ss.length}</b> <small>次</small></div>${!swim ? `<div><div class="metric-label">平均步频</div><b>${minutes ? Math.round(ss.reduce((a, s) => a + s.cadence * s.minutes, 0) / minutes) : "—"}</b> <small>步/分</small></div><div><div class="metric-label">平均心率</div><b>${minutes ? Math.round(ss.reduce((a, s) => a + s.hr * s.minutes, 0) / minutes) : "—"}</b> <small>bpm</small></div><div><div class="metric-label">总步数</div><b>${sum("steps")}</b> <small>步</small></div>` : ""}</div>`}</div><div class="info-card chart-card"><div class="section-label">${ui.overviewType === "all" ? "时长趋势" : "里程趋势"} <span class="tiny">${ui.overviewType === "all" ? "分钟" : swim ? "米" : "公里"} · 点击柱形查看</span></div><div class="chart">${labels.map((l, i) => `<div class="chart-col ${ci === i ? "selected" : ""}">${ci === i ? `<span class="chart-tip">${ui.overviewType === "all" ? vals[i] : swim ? Math.round(vals[i] * 1000) : vals[i].toFixed(1)} ${ui.overviewType === "all" ? "分钟" : swim ? "米" : "公里"}</span>` : ""}${btn("chart", "", "chart-bar", `data-index="${i}" aria-label="${l} ${vals[i]}${ui.overviewType === "all" ? "分钟" : "公里"}" style="height:${Math.max(3, (vals[i] / max) * 114)}px"`)}<label>${l}</label></div>`).join("")}</div></div>${!ss.length ? empty("这个时间范围还没有运动", "可以切换时间，或查看全部历史记录。") : `<div class="section-label">本期运动 <span class="tiny">${ss.length} 次</span></div>${ss.map(sportCard).join("")}`}`,
    };
  }
  let returning = false,
    focusOrigin;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  root.innerHTML = `<div class="statusbar"><span>9:41</span><div class="island"></div><div class="reception"><i></i>${glyph("Wifi")}<span class="battery"></span></div></div><div class="surface"><div class="page-deck"></div></div><div class="home-indicator"></div><div class="sheet-host"></div>`;
  const surface = root.querySelector(".surface"),
    syncDock = installNavigation(surface, reduced),
    screen = surface.querySelector(".page-deck"),
    host = root.querySelector(".sheet-host");
  const swipe = installBackSwipe(
    surface,
    screen,
    reduced,
    () => ui,
    back,
    previewPage,
  );
  let previous = "",
    renderedHTML = "";
  // Re-measure the record segment after a rotation or a desktop resize.
  new ResizeObserver(() => positionTabInk(null)).observe(surface);
  function patch(node, html) {
    const template = document.createElement("div");
    template.innerHTML = html;
    morphdom(node, template, {
      childrenOnly: true,
      onBeforeElUpdated(from, to) {
        if (from.tagName === "IMG" && from.dataset.art === to.dataset.art)
          return false;
        if (from.tagName === "INPUT" || from.tagName === "SELECT") return true;
        return !from.isEqualNode(to);
      },
    });
  }
  let sheetCloseTimer;
  function present(html) {
    const open = host.firstElementChild;
    if (html) {
      clearTimeout(sheetCloseTimer);
      root.querySelector(".app-toast")?.remove();
      const first = !open || open.classList.contains("leaving");
      if (first) {
        if (screen.contains(document.activeElement))
          focusOrigin = document.activeElement;
        host.innerHTML = html;
      } else patch(host, html);
      surface.inert = true;
      surface.style.transform = "";
      surface.style.borderRadius = "";
      root.classList.add("sheet-open");
      const sheet = host.querySelector('[role="dialog"]');
      if (first && sheet) {
        sheet.tabIndex = -1;
        sheet.focus({ preventScroll: true });
      }
      return;
    }
    if (!open || open.classList.contains("leaving")) return;
    surface.inert = false;
    surface.style.transition = "";
    surface.style.transform = "";
    surface.style.borderRadius = "";
    root.classList.remove("sheet-open");
    open.inert = true;
    if (focusOrigin?.isConnected) focusOrigin.focus({ preventScroll: true });
    focusOrigin = null;
    if (open.dataset.dismissed) {
      open.remove();
      return;
    }
    open.classList.add("leaving");
    clearTimeout(sheetCloseTimer);
    if (reduced.matches) {
      sheetCloseTimer = setTimeout(() => open.remove(), 140);
    } else {
      sheetCloseTimer = setTimeout(() => open.remove(), 300);
    }
  }
  function positionTabInk(prevRect) {
    const bar = screen.querySelector(".record-tabs");
    const activeBtn = bar?.querySelector("button.active");
    const ink = bar?.querySelector(".tab-ink");
    if (!bar || !activeBtn || !ink) return;
    const barRect = bar.getBoundingClientRect();
    const nextRect = activeBtn.getBoundingClientRect();
    if (!barRect.width || !nextRect.width) return;
    const scale = barRect.width / bar.offsetWidth || 1;
    const w = nextRect.width / scale;
    const left = (nextRect.left - barRect.left) / scale;
    ink.style.width = w + "px";
    ink.style.transform = `translate3d(${left}px,0,0)`;
    if (prevRect && !reduced.matches) {
      const prevW = prevRect.width / scale;
      const prevLeft = (prevRect.left - barRect.left) / scale;
      ink.getAnimations().forEach((a) => a.cancel());
      ink.animate(
        [
          {
            transform: `translate3d(${prevLeft}px,0,0) scaleX(${prevW / w})`,
          },
          { transform: `translate3d(${left}px,0,0) scaleX(1)` },
        ],
        { duration: 240, easing: "cubic-bezier(0.32,0.72,0,1)" },
      );
    }
  }
  const pages = {
    records,
    notes,
    meetings,
    sportDetail,
    noteDetail,
    meetingDetail,
    todos,
    overview,
    tags,
  };
  function pageHandler(name) {
    return (
      pages[name] || window.MH_DEVICE?.pages[name] || window.MH_MAP?.pages[name]
    );
  }
  function pageMarkup(p) {
    const tools =
      ui.page === "my"
        ? `<section class="dev-card phone-tools"><button data-open="left">${glyph("PanelLeft")}功能导航</button><button data-open="right">${glyph("FileText")}页面说明</button><button data-reset>${glyph("RotateCcw")}重置演示</button></section>`
        : "";
    return (
      p.header +
      `<div class="app-scroll" tabindex="-1">${p.body}${tools}</div>` +
      (ui.batch ? p.floating || "" : "")
    );
  }
  function previewPage(entry) {
    // Form drafts and map transforms belong to the live editor. For other
    // routes, render the previous context with the latest device and list data.
    if (entry.page === "customEq" || entry.page === "mapView") return null;
    const current = ui;
    try {
      ui = { ...current, ...entry, batch: false, overlay: null };
      return pageMarkup(pageHandler(entry.page)());
    } finally {
      ui = current;
    }
  }
  function render(preserve = false) {
    const handler = pageHandler(ui.page);
    if (!handler) {
      showToast("该页面尚未开放");
      return;
    }
    swipe.reset();
    const p = handler(),
      changed = ui.page !== previous,
      old = screen.querySelector(".app-scroll")?.scrollTop || 0;
    const subTabs = ["records", "meetings", "notes"];
    const tabPages = ["device", "records", "meetings", "notes", "my"];
    const isSubTab = subTabs.includes(ui.page) && subTabs.includes(previous);
    const tab = tabPages.includes(ui.page) && tabPages.includes(previous);
    const prevTabRect = isSubTab
      ? screen
          .querySelector(".record-tabs button.active")
          ?.getBoundingClientRect()
      : null;
    if (changed && tabPages.includes(previous)) ui.tabScroll[previous] = old;
    if (subTabs.includes(ui.page)) ui.lastRecordsPage = ui.page;
    root.dataset.page = surface.dataset.view = ui.page;
    if (returning === "swiped") surface.classList.add("settled");
    syncDock(p.bottom);
    const html = pageMarkup(p);
    renderedHTML = html;
    if (changed && !isSubTab) screen.innerHTML = html;
    else patch(screen, html);
    for (const img of screen.querySelectorAll("img[data-art]:not([src])"))
      img.src = images[img.dataset.art];
    const scroller = screen.querySelector(".app-scroll");
    scroller.scrollTop = preserve
      ? old
      : tab && changed
        ? ui.tabScroll[ui.page] || 0
        : 0;
    const onScroll = () => {
      surface.classList.toggle("scrolled", scroller.scrollTop > 8);
    };
    scroller.onscroll = onScroll;
    onScroll();
    positionTabInk(prevTabRect);
    if (returning === "swiped") {
      surface.getBoundingClientRect();
      surface.classList.remove("settled");
      root.querySelector(".app-toast")?.remove();
    } else if (changed && previous) {
      root.querySelector(".app-toast")?.remove();
      screen.getAnimations().forEach((a) => a.cancel());
      scroller.getAnimations().forEach((a) => a.cancel());
      const navTitle = screen.querySelector(".app-nav h2");
      navTitle?.getAnimations().forEach((a) => a.cancel());
      if (reduced.matches) {
        scroller.animate([{ opacity: 0.78 }, { opacity: 1 }], {
          duration: 130,
          easing: "ease",
        });
      } else if (isSubTab) {
        const dir =
          subTabs.indexOf(ui.page) > subTabs.indexOf(previous) ? 1 : -1;
        scroller.animate(
          [
            { opacity: 0.72, transform: `translate3d(${dir * 16}px,0,0)` },
            { opacity: 1, transform: "translate3d(0,0,0)" },
          ],
          { duration: 190, easing: "cubic-bezier(0.23,1,0.32,1)" },
        );
      } else if (tab) {
        scroller.animate(
          [
            { opacity: 0.72, transform: "translate3d(0,6px,0)" },
            { opacity: 1, transform: "translate3d(0,0,0)" },
          ],
          { duration: 165, easing: "cubic-bezier(0.23,1,0.32,1)" },
        );
      } else {
        const dx = returning ? -20 : 26;
        scroller.animate(
          [
            { opacity: 0.65, transform: `translate3d(${dx}px,0,0)` },
            { opacity: 1, transform: "translate3d(0,0,0)" },
          ],
          {
            duration: returning ? 200 : 230,
            easing: "cubic-bezier(0.23,1,0.32,1)",
          },
        );
        navTitle?.animate(
          [
            { opacity: 0.5, transform: `translate3d(${dx * 0.45}px,0,0)` },
            { opacity: 1, transform: "translate3d(0,0,0)" },
          ],
          {
            duration: returning ? 190 : 210,
            easing: "cubic-bezier(0.23,1,0.32,1)",
          },
        );
      }
    }
    previous = ui.page;
    returning = false;
    present(ui.overlay ? renderOverlay() : ui.batch ? "" : p.floating || "");
    for (const slider of root.querySelectorAll("input[type=range]"))
      paintRange(slider);
    window.updatePanel?.(ui.page, {
      title:
        ui.page === "sportDetail"
          ? `${sport().name}详情`
          : ui.page === "noteDetail"
            ? note().title
            : undefined,
    });
  }
  function showToast(text) {
    let el = root.querySelector(".app-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "app-toast";
      el.setAttribute("role", "status");
      root.append(el);
    }
    el.textContent = text;
    el.classList.remove("fade");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add("fade");
      toastTimer = setTimeout(() => el.remove(), 200);
    }, 2100);
  }
  function go(page, id, replace = false) {
    if (window.MH_DEVICE?.beforeNavigate?.(page) === false) return;
    if (window.MH_DEVICE?.state) window.MH_DEVICE.state.overlay = null;
    if (!replace && ui.page !== page) {
      const entry = {
        page: ui.page,
        sport: ui.sport,
        note: ui.note,
        meeting: ui.meeting,
        scroll: screen.querySelector(".app-scroll")?.scrollTop || 0,
      };
      swipe.remember(
        entry,
        ["customEq", "mapView"].includes(entry.page) ? renderedHTML : null,
      );
      ui.history.push(entry);
    }
    ui.page = page;
    if (page === "sportDetail" && id) ui.sport = id;
    if (page === "noteDetail" && id) ui.note = id;
    if (page === "meetingDetail" && id) ui.meeting = id;
    ui.batch = false;
    ui.selected = [];
    ui.overlay = null;
    ui.aiTab = "todo";
    ui.expanded = false;
    ui.playing = null;
    if (page === "todos" && !data.todoIntroSeen) {
      data.todoIntroSeen = true;
      save();
      ui.overlay = { type: "todo-intro" };
    }
    if (page === "notes" && ui.newNote) {
      const fresh = data.notes.find((n) => n.id === ui.newNote);
      if (fresh) fresh.hiddenFromList = false;
    }
    render();
  }
  function back(swiped = false) {
    if (window.MH_DEVICE?.beforeNavigate?.("$back") === false) return;
    if (window.MH_DEVICE?.state) window.MH_DEVICE.state.overlay = null;
    const old = ui.history.pop();
    returning = swiped === true ? "swiped" : true;
    if (old) {
      Object.assign(ui, {
        page: old.page,
        sport: old.sport,
        note: old.note,
        meeting: old.meeting,
      });
      ui.batch = false;
      ui.overlay = null;
      ui.playing = null;
      render();
      const scroller = screen.querySelector(".app-scroll");
      scroller.scrollTop = old.scroll;
      scroller.onscroll();
    } else
      go(window.MH_DEVICE.pages[ui.page] ? "device" : "records", null, true);
  }
  function addTasks(ts) {
    let n = 0;
    ts.forEach((t) => {
      if (t.status === "suggested") {
        t.status = "open";
        if (data.autoSync && t.due) t.synced = true;
        n++;
      }
    });
    save();
    render(true);
    showToast(
      `${n} 条待办已添加${data.autoSync ? "；有到期时间的事项已模拟同步" : ""}`,
    );
  }
  function setOverlay(type, extra = {}) {
    ui.overlay = { type, ...extra };
    render(true);
  }
  const field = (title, body) =>
    `<label class="field"><strong>${title}</strong>${body}</label>`;
  const actionSheet = (heading, body) =>
    `<div class="modal-backdrop" data-a="backdrop"><section class="app-sheet action-sheet" role="dialog" aria-modal="true" aria-label="${escape(heading)}"><div class="sheet-handle"></div><div class="sheet-title"><b>${escape(heading)}</b>${btn("close-overlay", icon("close"), "icon-btn", 'aria-label="关闭弹层"')}</div>${body}</section></div>`;
  const labelOptions = (selected = []) =>
    data.tags
      .map((t) =>
        btn(
          "label-toggle",
          `${selected.includes(t) ? "✓ " : ""}${escape(t)}`,
          `label-choice ${selected.includes(t) ? "selected" : ""}`,
          `data-tag="${escape(t)}" aria-pressed="${selected.includes(t)}"`,
        ),
      )
      .join("");
  function tags() {
    return {
      header: nav("标签管理"),
      body: `<p class="info-hint">标签可用于随心记和待办。删除标签只移除分类，不会删除记录。</p><form id="new-tag-form" class="new-tag-form"><label class="field"><strong>新标签名称</strong><input id="new-tag-name" name="name" maxlength="12" placeholder="例如：产品想法"></label>${btn("create-tag", "创建标签", "label-create")}</form><div class="tag-manager-list">${data.tags.length ? data.tags.map((t) => `<div class="tag-manager-row"><div><b>${escape(t)}</b><small>${data.notes.filter((n) => !n.hiddenFromList && (n.tags || []).includes(t)).length} 条随心记 · ${data.tasks.filter((x) => x.status !== "deleted" && (x.tags || []).includes(t)).length} 条待办总结</small></div><div>${btn("rename-tag", "改名", "label-text-button", `data-tag="${escape(t)}"`)}${btn("delete-tag", "删除", "label-text-button danger", `data-tag="${escape(t)}"`)}</div></div>`).join("") : empty("还没有自定义标签", "创建一个标签，再为记录或待办选择。")}</div>`,
    };
  }
  function filterOverlay() {
    const f = currentFilter();
    const tagField = field(
      "标签",
      `<select name="tag"><option value="">全部标签</option>${data.tags.map((t) => `<option value="${escape(t)}" ${f.tag === t ? "selected" : ""}>${escape(t)}</option>`).join("")}</select>`,
    );
    return actionSheet(
      "筛选记录",
      `<form id="filter-form">${field("产生日期", `<input type="date" name="date" value="${escape(f.date || "")}">`)}${ui.page === "records" ? field("运动类型", `<select name="type"><option value="">全部运动</option><option value="run" ${f.type === "run" ? "selected" : ""}>跑步</option><option value="swim" ${f.type === "swim" ? "selected" : ""}>游泳</option></select>`) : ""}${ui.page === "notes" || ui.page === "todos" ? tagField : ""}${ui.page === "todos" ? field("完成状态", `<select name="status"><option value="">全部状态</option><option value="open" ${f.status === "open" ? "selected" : ""}>未完成</option><option value="done" ${f.status === "done" ? "selected" : ""}>已完成</option></select>`) + field("内容来源", `<select name="source"><option value="">全部来源</option><option value="note" ${f.source === "note" ? "selected" : ""}>随心记（含运动中记录）</option><option value="meeting" ${f.source === "meeting" ? "selected" : ""}>会议</option></select>`) : field("收藏状态", `<select name="fav"><option value="">全部记录</option><option value="1" ${f.fav ? "selected" : ""}>仅已收藏</option></select>`)}</form>${ui.page === "notes" || ui.page === "todos" ? btn("manage-tags", "管理自定义标签 →", "label-edit-button") : ""}<div class="sheet-actions">${btn("clear-filter", "清除筛选", "")}${btn("apply-filter", "应用筛选", "primary")}</div>`,
    );
  }
  function actionOverlay(o) {
    if (o.type === "todo-intro")
      return actionSheet(
        "待办与日历同步",
        `<p class="sheet-copy">这里汇总已确认的事项；尚未添加的 AI 建议保留在来源记录中。<br><br>右上角「自动同步」开关用于模拟自动同步日历。单条事项也可左滑、长按或点击「···」，选择同步、标签或删除。<br><br>只有填写了到期时间的已确认待办可以同步。本原型不请求真实权限，也不写入系统日历。</p><div class="sheet-actions">${btn("close-overlay", "知道了", "primary")}</div>`,
      );
    if (o.type === "item-menu") {
      const item =
        o.kind === "note"
          ? data.notes.find((n) => n.id === o.id)
          : taskById(o.id);
      return actionSheet(
        "更多操作",
        `<div class="menu-item-title">${escape(item?.title || "")}</div><div class="item-action-menu">${btn("item-sync", icon("calendar") + "同步日历", "menu-action", `data-kind="${o.kind}" data-id="${o.id}"`)}${btn("edit-labels", icon("edit") + "编辑标签", "menu-action", `data-kind="${o.kind}" data-id="${o.id}"`)}${btn("item-delete", icon("trash") + "删除", "menu-action danger", `data-kind="${o.kind}" data-id="${o.id}"`)}</div><p class="sheet-copy">左滑卡片也可以打开这些操作。</p>`,
      );
    }
    if (o.type === "edit-labels")
      return actionSheet(
        "编辑标签",
        `<p class="sheet-copy">可以选择多个标签，也可以不选择。</p><div class="label-choices">${labelOptions(o.selection)}</div>${!data.tags.length ? '<p class="tiny">还没有标签，请先到标签管理中创建。</p>' : ""}${btn("manage-tags", "管理自定义标签 →", "label-edit-button")}<div class="sheet-actions">${btn("close-overlay", "取消", "")}${btn("save-labels", "保存标签", "primary")}</div>`,
      );
    if (o.type === "rename-tag")
      return actionSheet(
        "修改标签名称",
        `${field("标签名称", `<input id="rename-tag-input" maxlength="12" value="${escape(o.tag)}">`)}<p class="sheet-copy">修改名称会同时更新所有随心记和待办中的这个标签。</p><div class="sheet-actions">${btn("close-overlay", "取消", "")}${btn("confirm-rename-tag", "保存名称", "primary")}</div>`,
      );
    if (o.type === "delete-tag")
      return actionSheet(
        "删除标签？",
        `<p class="sheet-copy">删除「${escape(o.tag)}」后，会从随心记和待办中移除这个标签。记录、待办内容和完成状态都保留。</p><div class="sheet-actions">${btn("close-overlay", "取消", "")}${btn("confirm-delete-tag", "删除标签", "primary")}</div>`,
      );
    if (o.type === "remove-note")
      return actionSheet(
        "删除这条随心记？",
        `<p class="sheet-copy">本演示仅把「${escape(data.notes.find((n) => n.id === o.id)?.title || "")}」从随心记列表移除。<br><br>关联运动中的原始录音、转写和已有待办仍保留，待办仍可回看来源。「重置演示」可以恢复列表。</p><div class="sheet-actions">${btn("close-overlay", "取消", "")}${btn("confirm-remove-note", "确认移出列表", "primary")}</div>`,
      );
    return "";
  }
  function itemSync(kind, id) {
    let ts =
      kind === "note"
        ? data.tasks.filter(
            (t) =>
              t.note === id &&
              !["suggested", "deleted"].includes(t.status) &&
              t.due,
          )
        : [taskById(id)].filter(
            (t) => t && !["suggested", "deleted"].includes(t.status) && t.due,
          );
    if (!ts.length) {
      ui.overlay = null;
      render(true);
      showToast(
        kind === "note"
          ? "这条记录还没有已确认且有到期时间的待办"
          : "请先确认待办并补充到期时间，再同步日历",
      );
      return;
    }
    setOverlay("sync", { ids: ts.map((t) => t.id) });
  }
  function labelName(value) {
    return String(value || "")
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 12);
  }
  function uniqueLabel(value, exclude = "") {
    return (
      !!value &&
      !data.tags.some(
        (t) =>
          t !== exclude && t.toLocaleLowerCase() === value.toLocaleLowerCase(),
      )
    );
  }
  function renderOverlay() {
    const o = ui.overlay;
    let title = "",
      body = "";
    const actions = (primary, label = "确认") =>
      `<div class="sheet-actions">${btn("close-overlay", "取消", "")}${btn(primary, label, "primary")}</div>`;
    if (o.type === "filter") return filterOverlay();
    if (
      [
        "todo-intro",
        "item-menu",
        "edit-labels",
        "rename-tag",
        "delete-tag",
        "remove-note",
      ].includes(o.type)
    )
      return actionOverlay(o);
    if (o.type === "overview-type") {
      title = "选择运动类型";
      body = `<div class="option-row">${[
        ["all", "全部"],
        ["run", "跑步"],
        ["swim", "游泳"],
      ]
        .map(([v, l]) =>
          btn(
            "type-select",
            l,
            ui.overviewType === v ? "active" : "",
            `data-type="${v}"`,
          ),
        )
        .join(
          "",
        )}</div><p class="sheet-copy">全部运动仅汇总通用指标。跑步、游泳分别使用对应的配速单位。</p>`;
    }
    if (o.type === "overview-date") {
      title = "选择统计日期";
      body =
        field(
          "选择所在日 / 周 / 月 / 年",
          `<input id="overview-date" type="date" value="${ui.anchor}">`,
        ) + actions("apply-overview-date", "查看该时间范围");
    }
    if (o.type === "task-detail") {
      const t = taskById(o.id);
      title = t.status === "done" ? "已完成事项" : "待办事项";
      body = `<form id="task-form">${field("事项内容", `<input name="title" maxlength="60" value="${escape(t.title)}">`)}${field("到期时间（选填）", `<input name="due" type="datetime-local" value="${t.due || ""}">`)}</form><p class="sheet-copy">产生于 ${t.date} ${t.time} · ${source(t)}<br>产生日期与到期时间分别记录。</p><div class="option-row">${btn("source", "查看来源记录", "", 'data-id="' + t.id + '"')}${btn("sync-single", t.synced ? "已模拟同步日历" : "模拟同步日历", "", `data-id="${t.id}"`)}</div>${actions("save-task", "保存修改")}`;
    }
    if (o.type === "sync") {
      title = "模拟同步到日历";
      const ts = o.ids.map(taskById).filter(Boolean),
        valid = ts.filter((t) => t.due);
      body = `<p class="sheet-copy">${valid.length} 项有到期时间，可生成模拟日历事件。${ts.length > valid.length ? `<br>${ts.length - valid.length} 项缺少到期时间，将保留在待办列表；可点击事项补充。` : ""}<br><br>本演示不会请求系统权限，也不会写入真实日历。</p>${actions("confirm-sync", "确认模拟同步")}`;
    }
    if (o.type === "auto-sync") {
      title = data.autoSync ? "关闭自动同步？" : "开启自动同步演示？";
      body = `<p class="sheet-copy">开启后，之后确认添加且有到期时间的待办会标记为“已同步”。<br>现有事项可通过批量操作同步。关闭开关不会移除已同步标记。<br><br>此为日历行为模拟，不访问系统日历。</p>${actions("confirm-auto-sync", data.autoSync ? "关闭" : "开启")}`;
    }
    if (o.type === "delete") {
      title = "删除所选待办？";
      body = `<p class="sheet-copy">将移除 ${o.ids.length} 项待办，来源录音和转写保持不变。可以通过“重置演示”恢复初始数据。<br>已同步的模拟日历标记会一并清除。</p>${actions("confirm-delete", "删除待办")}`;
    }
    if (o.type === "map-note") {
      const n = data.notes.find((n) => n.id === o.id);
      title = "路线上的语音记录";
      body = `<div class="phone-badge" style="display:inline-block;margin-bottom:8px">${n.time} · ${n.km} 公里处</div><h3 style="font-size:17px">${n.title}</h3><p class="sheet-copy">${n.summary}</p>${btn("note", "打开这条随心记 →", "source-return", `data-id="${n.id}"`)}`;
    }
    return `<div class="modal-backdrop" data-a="backdrop"><section class="app-sheet" role="dialog" aria-modal="true" aria-label="${title}"><div class="sheet-handle"></div><div class="sheet-title"><b>${title}</b>${btn("close-overlay", icon("close"), "icon-btn", 'aria-label="关闭弹层"')}</div>${body}</section></div>`;
  }
  function movePeriod(delta) {
    const d = new Date(ui.anchor + "T12:00:00");
    if (ui.period === "日") d.setDate(d.getDate() + delta);
    if (ui.period === "周") d.setDate(d.getDate() + delta * 7);
    if (ui.period === "月") {
      d.setDate(1);
      d.setMonth(d.getMonth() + delta);
    }
    if (ui.period === "年") d.setFullYear(d.getFullYear() + delta);
    ui.anchor = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    ui.chartIndex = null;
    render();
  }
  function handle(a, el) {
    if (a.startsWith("dev-")) {
      window.MH_DEVICE?.handle(a, el);
      return;
    }
    if (a.startsWith("map-") && a !== "map-note") {
      window.MH_MAP?.handle(a, el);
      return;
    }
    const id = el.dataset.id;
    switch (a) {
      case "manage-tags":
        go("tags");
        break;
      case "item-menu":
        setOverlay("item-menu", { kind: el.dataset.kind, id });
        break;
      case "item-sync":
        itemSync(el.dataset.kind, id);
        break;
      case "edit-labels": {
        const kind = el.dataset.kind;
        const item =
          kind === "note" ? data.notes.find((n) => n.id === id) : taskById(id);
        if (item)
          setOverlay("edit-labels", {
            kind,
            id,
            selection: (item.tags || []).slice(),
          });
        break;
      }
      case "label-toggle": {
        const t = el.dataset.tag;
        const o = ui.overlay;
        o.selection = o.selection.includes(t)
          ? o.selection.filter((v) => v !== t)
          : [...o.selection, t];
        render(true);
        break;
      }
      case "save-labels": {
        const o = ui.overlay,
          item =
            o.kind === "note"
              ? data.notes.find((n) => n.id === o.id)
              : taskById(o.id);
        if (item) {
          item.tags = o.selection.filter((t) => data.tags.includes(t));
          if (o.kind === "note") item.tag = item.tags[0] || "未分类";
        }
        save();
        ui.overlay = null;
        render(true);
        showToast("标签已保存");
        break;
      }
      case "create-tag": {
        const value = labelName($("#new-tag-name")?.value);
        if (!uniqueLabel(value)) {
          showToast(value ? "已经有同名标签，请换一个名称" : "请填写标签名称");
          break;
        }
        data.tags.push(value);
        save();
        render();
        showToast("已创建标签「" + value + "」");
        break;
      }
      case "rename-tag":
        setOverlay("rename-tag", { tag: el.dataset.tag });
        break;
      case "confirm-rename-tag": {
        const old = ui.overlay.tag,
          value = labelName($("#rename-tag-input")?.value);
        if (!uniqueLabel(value, old)) {
          showToast(value ? "已经有同名标签，请换一个名称" : "请填写标签名称");
          break;
        }
        data.tags = data.tags.map((t) => (t === old ? value : t));
        for (const item of [...data.notes, ...data.tasks]) {
          item.tags = (item.tags || []).map((t) => (t === old ? value : t));
          if (item.tag === old) item.tag = value;
        }
        for (const f of Object.values(ui.filter)) {
          if (f.tag === old) f.tag = value;
        }
        save();
        ui.overlay = null;
        render(true);
        showToast("标签名称已更新");
        break;
      }
      case "delete-tag":
        setOverlay("delete-tag", { tag: el.dataset.tag });
        break;
      case "confirm-delete-tag": {
        const old = ui.overlay.tag;
        data.tags = data.tags.filter((t) => t !== old);
        for (const item of [...data.notes, ...data.tasks]) {
          item.tags = (item.tags || []).filter((t) => t !== old);
          if (item.tag === old) item.tag = item.tags[0] || "未分类";
        }
        for (const f of Object.values(ui.filter)) {
          if (f.tag === old) delete f.tag;
        }
        save();
        ui.overlay = null;
        render(true);
        showToast("已删除标签，内容保留");
        break;
      }
      case "item-delete":
        if (el.dataset.kind === "note") setOverlay("remove-note", { id });
        else setOverlay("delete", { ids: [id] });
        break;
      case "confirm-remove-note": {
        const n = data.notes.find((n) => n.id === ui.overlay.id);
        if (n) n.hiddenFromList = true;
        save();
        ui.overlay = null;
        render(true);
        showToast("已移出随心记列表；运动录音与待办保留");
        break;
      }
      case "nav":
        if (el.closest(".bottom-nav")) {
          const target =
            el.dataset.page === "records"
              ? ui.lastRecordsPage
              : el.dataset.page;
          if (target === ui.page) {
            screen.querySelector(".app-scroll").scrollTo({
              top: 0,
              behavior: reduced.matches ? "instant" : "smooth",
            });
            break;
          }
          ui.history = [];
          go(target, null, true);
        } else go(el.dataset.page);
        break;
      case "tab":
        go(el.dataset.page, null, true);
        break;
      case "sport":
        go("sportDetail", id);
        break;
      case "note":
        ui.newNote = null;
        go("noteDetail", id);
        break;
      case "meeting":
        go("meetingDetail", id);
        break;
      case "back":
        back();
        break;
      case "favorite": {
        const x = data[el.dataset.collection].find((x) => x.id === id);
        x.fav = !x.fav;
        save();
        render(true);
        showToast(x.fav ? "已收藏" : "已取消收藏");
        break;
      }
      case "filter":
        setOverlay("filter");
        break;
      case "remove-filter":
        delete currentFilter()[el.dataset.key];
        render();
        break;
      case "clear-filter":
        ui.filter[ui.page] = {};
        ui.overlay = null;
        render();
        break;
      case "apply-filter": {
        const values = Object.fromEntries(
          new FormData($("#filter-form")).entries(),
        );
        values.fav = !!values.fav;
        ui.filter[ui.page] = values;
        ui.overlay = null;
        render();
        break;
      }
      case "metric-mode":
        ui.metricModes[el.dataset.metric] = !ui.metricModes[el.dataset.metric];
        render(true);
        break;
      case "ai-tab":
        ui.aiTab = el.dataset.tab;
        render(true);
        break;
      case "expand":
        ui.expanded = !ui.expanded;
        render(true);
        break;
      case "add-task":
        addTasks([taskById(id)]);
        break;
      case "add-all":
        addTasks(scopeTasks().filter((t) => t.status === "suggested"));
        break;
      case "toggle-task":
        if (ui.batch) {
          handle("select-task", el);
          break;
        }
        {
          const t = taskById(id);
          t.status = t.status === "done" ? "open" : "done";
          save();
          render(true);
          showToast(
            t.status === "done"
              ? "已完成；所有页面已同步更新"
              : "已恢复为未完成",
          );
          break;
        }
      case "source": {
        if (ui.batch) break;
        const t = taskById(id);
        t.meeting ? go("meetingDetail", t.meeting) : go("noteDetail", t.note);
        break;
      }
      case "task-detail":
        setOverlay("task-detail", { id });
        break;
      case "save-task": {
        const values = Object.fromEntries(
          new FormData($("#task-form")).entries(),
        );
        if (!values.title.trim()) {
          showToast("请填写事项内容");
          break;
        }
        const t = taskById(ui.overlay.id);
        t.title = values.title.trim();
        if (t.due !== values.due) t.synced = false;
        t.due = values.due;
        save();
        ui.overlay = null;
        render(true);
        showToast("待办已更新");
        break;
      }
      case "sync-single": {
        const t = taskById(id);
        setOverlay("sync", { ids: [t.id] });
        break;
      }
      case "batch":
        ui.batch = true;
        ui.selected = [];
        render(true);
        break;
      case "exit-batch":
        ui.batch = false;
        ui.selected = [];
        render(true);
        break;
      case "select-task":
        ui.selected = ui.selected.includes(id)
          ? ui.selected.filter((x) => x !== id)
          : [...ui.selected, id];
        render(true);
        break;
      case "select-all": {
        const ts = listFilter(
          data.tasks.filter(
            (t) => !["suggested", "deleted"].includes(t.status),
          ),
        );
        ui.selected = ts.every((t) => ui.selected.includes(t.id))
          ? []
          : ts.map((t) => t.id);
        render(true);
        break;
      }
      case "batch-complete": {
        const n = selectedTaskList().length;
        selectedTaskList().forEach((t) => (t.status = "done"));
        ui.selected = [];
        ui.batch = false;
        save();
        render(true);
        showToast(`${n} 项已完成`);
        break;
      }
      case "batch-sync":
        setOverlay("sync", { ids: ui.selected.slice() });
        break;
      case "confirm-sync": {
        let n = 0;
        ui.overlay.ids
          .map(taskById)
          .filter((t) => t?.due)
          .forEach((t) => {
            t.synced = true;
            n++;
          });
        save();
        ui.overlay = null;
        ui.selected = [];
        ui.batch = false;
        render(true);
        showToast(
          n ? `${n} 项已模拟同步到日历` : "未同步；请先为事项补充到期时间",
        );
        break;
      }
      case "auto-sync":
        setOverlay("auto-sync");
        break;
      case "confirm-auto-sync":
        data.autoSync = !data.autoSync;
        save();
        ui.overlay = null;
        render(true);
        showToast(data.autoSync ? "自动同步演示已开启" : "自动同步演示已关闭");
        break;
      case "batch-delete":
        setOverlay("delete", { ids: ui.selected.slice() });
        break;
      case "confirm-delete": {
        const n = ui.overlay.ids.length;
        ui.overlay.ids
          .map(taskById)
          .filter(Boolean)
          .forEach((t) => {
            t.status = "deleted";
            t.synced = false;
          });
        save();
        ui.overlay = null;
        ui.batch = false;
        ui.selected = [];
        render(true);
        showToast(`${n} 项已移除`);
        break;
      }
      case "map-note":
        ui.mappedNote = id;
        {
          const audio = document.getElementById("audio-" + id);
          audio?.scrollIntoView({
            block: "start",
            behavior: reduced.matches ? "instant" : "smooth",
          });
          root
            .querySelectorAll(".audio-card")
            .forEach((n) => n.classList.remove("located-audio"));
          audio?.classList.add("located-audio");
          showToast(
            "已定位到 " + data.notes.find((n) => n.id === id).time + " 的语音",
          );
        }
        break;
      case "play":
        if (ui.audioId !== id) {
          ui.audioId = id;
          ui.progress = 0;
        }
        ui.playing = ui.playing === id ? null : id;
        render(true);
        break;
      case "feedback":
        data.feedback[note().id] = el.dataset.value;
        save();
        render(true);
        showToast("已记录你的反馈");
        break;
      case "overview-type":
        setOverlay("overview-type");
        break;
      case "type-select":
        ui.overviewType = el.dataset.type;
        ui.overlay = null;
        ui.chartIndex = null;
        render();
        break;
      case "period":
        ui.period = el.dataset.period;
        ui.chartIndex = null;
        render();
        break;
      case "prev-period":
        movePeriod(-1);
        break;
      case "next-period":
        movePeriod(1);
        break;
      case "overview-date":
        if (ui.period !== "总") setOverlay("overview-date");
        break;
      case "apply-overview-date":
        if (!$("#overview-date").value) {
          showToast("请选择日期");
          break;
        }
        ui.anchor = $("#overview-date").value;
        ui.overlay = null;
        ui.chartIndex = null;
        render();
        break;
      case "chart":
        ui.chartIndex = +el.dataset.index;
        render(true);
        break;
      case "backdrop":
        if (el !== eventTarget) break;
        ui.overlay = null;
        render(true);
        break;
      case "close-overlay":
        ui.overlay = null;
        render(true);
        break;
    }
  }
  let eventTarget;
  root.addEventListener("submit", (e) => {
    e.preventDefault();
    if (e.target.id === "task-form") handle("save-task", e.target);
    if (e.target.id === "filter-form") handle("apply-filter", e.target);
    if (e.target.id === "new-tag-form") handle("create-tag", e.target);
  });
  root.addEventListener("click", (e) => {
    if (consumeGesture(e)) {
      e.preventDefault();
      return;
    }
    const front = e.target.closest(".swipe-front"),
      wrap = front?.closest(".swipe-open");
    if (wrap) {
      settleCard(wrap, false);
      return;
    }
    eventTarget = e.target;
    const el = e.target.closest("[data-a]");
    if (el && root.contains(el) && !el.matches("input,select"))
      handle(el.dataset.a, el);
  });
  root.addEventListener("change", (e) => {
    const el = e.target.closest("[data-a]");
    if (el?.dataset.a.startsWith("dev-")) handle(el.dataset.a, el);
  });
  root.addEventListener("keydown", (e) => {
    if (
      (e.key === "Enter" || e.key === " ") &&
      e.target.matches('article[role="button"],div.todo-card[role="button"]')
    ) {
      e.preventDefault();
      handle(e.target.dataset.a, e.target);
    }
  });
  setInterval(() => {
    if (!ui.playing) return;
    const n = data.notes.find((n) => n.id === ui.playing);
    if (!n) return;
    ui.progress++;
    if (ui.progress >= n.duration) {
      ui.playing = null;
      ui.progress = 0;
      render(true);
      return;
    }
    const time = root.querySelector(`[data-time="${n.id}"]`);
    if (time)
      time.textContent = `${String(Math.floor(ui.progress / 60)).padStart(2, "0")}:${String(ui.progress % 60).padStart(2, "0")}`;
    const bars = root.querySelectorAll(`[data-wave="${n.id}"] i`);
    bars.forEach((b, i) =>
      b.classList.toggle("played", i / bars.length < ui.progress / n.duration),
    );
  }, 1000);
  window.go = (page, id) => go(page, id);
  window.resetDemo = () => {
    data = seed();
    hydrateLabels();
    ui = initialUI();
    window.MH_DEVICE?.reset();
    save();
    render();
    showToast("已恢复初始演示数据");
  };
  window.MH_DEMO = {
    get data() {
      return data;
    },
    get ui() {
      return ui;
    },
    handle,
    go,
    back,
    save,
    render,
    showToast,
    openCount,
    listFilter,
    fmtPace,
    range,
    labelsFor,
  };
  window.MH_DEVICE?.init({
    go,
    back,
    render,
    showToast,
    btn,
    icon,
    nav,
    escape,
    metric,
    data: () => data,
    ui: () => ui,
  });
  window.MH_MAP?.init({
    go,
    back,
    render,
    showToast,
    btn,
    icon,
    nav,
    data: () => data,
    ui: () => ui,
  });
  render();
})();
