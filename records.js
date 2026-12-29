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
          text: "明天上午十点记得把测试样机寄出去。还有一个想法，跑步时按一下耳机就能记下随想，回到 App 后可以直接在路线图上找到这段语音。周五再和设计师过一遍这个流程。",
          inspiration: "运动中的随想可以通过耳机快速记录，并在路线图上回溯。",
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
    data = JSON.parse(localStorage.getItem("mh-prototype-v6")) || seed();
  } catch {
    data = seed();
  }
  function hydrateLabels() {
    if (!Array.isArray(data.tags)) data.tags = builtins.slice();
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

  const builtins = [
    "待办",
    "身体感受",
    "运动训练",
    "补给装备",
    "路线环境",
    "心情",
    "工作",
    "学习",
    "生活",
  ];
  const byNote = (id) => data.notes.find((n) => n.id === id),
    bySport = (id) => data.sports.find((s) => s.id === id);
  function prepareV3() {
    if (data.books) return;
    data.books = [
      {
        id: "b1",
        name: "马拉松备赛",
        desc: "为明年六月的比赛整理跑感、补给与节奏。",
        sports: ["s1"],
        notes: ["n2", "n4"],
      },
    ];
    data.nextBook = 2;
    data.words = ["南山半马", "周子珩", "乳酸阈"];
    data.useWords = true;
    data.tags = [...builtins, "马拉松备赛"];
    data.sports.splice(2, 0, {
      id: "s6",
      name: "公路骑行",
      type: "bike",
      date: "2026-11-11",
      time: "20:05",
      minutes: 48,
      km: 19.2,
      cal: 396,
      hr: 140,
      up: 100,
      down: 100,
      notes: [],
      fav: false,
    });
    data.sports[0].notes = ["n2", "n1"];
    Object.assign(byNote("n1"), {
      title: "长距离训练的补给计划",
      tag: "补给装备",
      tags: ["运动训练", "补给装备", "马拉松备赛"],
      text: "今天在深圳湾试了新的能量胶，口味有点甜。明天十点买两包柠檬味的，下午三点跟子珩确认周末长跑路线。再整理一下补给清单，记得带上腰包。",
      summary: "试过的能量胶偏甜，计划换口味，和跑友确认周末路线并检查装备。",
      inspiration: "长跑前先在短距离训练里试不同口味。",
    });
    [
      "购买两包柠檬味能量胶",
      "与子珩确认周末长跑路线",
      "整理补给清单",
      "准备跑步腰包",
    ].forEach((v, j) => (data.tasks[j].title = v));
    Object.assign(byNote("n2"), {
      tags: ["运动训练", "身体感受"],
      tag: "运动训练",
    });
    byNote("n3").summary = "下周访谈三位用户，周五前准备提纲。";
    byNote("n4").tags = ["生活", "补给装备"];
    data.notes.push({
      id: "n5",
      date: "2026-11-09",
      time: "09:10:10",
      duration: 12,
      title: "沿海绿道的清晨",
      tag: "心情",
      tags: ["心情", "路线环境"],
      fav: false,
      text: "早上沿海边慢慢跑，风很轻，心情特别好。",
      summary: "晨跑时感到轻松自在。",
      inspiration: "晨跑时的海风让人放松。",
    });
    data.notes.forEach((n) => {
      n.ideas =
        n.id === "n3"
          ? []
          : [{ text: n.inspiration, tags: [n.tags?.[0] || n.tag] }];
    });
    byNote("n1").ideas.push({
      text: "和跑友提前约好集合点。",
      tags: ["路线环境"],
    });
    data.tasks.forEach((t) => {
      t.tags = ["待办", byNote(t.note)?.tag || "工作"];
    });
    data.books[0].notes.unshift("n1");
    data.auth = {};
    data.prefs = {};
    data.seq = 0;
    data.tasks.forEach((t) => {
      t.synced = false;
      if (t.note) t.status = "suggested";
    });
    data.tasks[2].tags.push("马拉松备赛");
    data.tasks[1].tags.push("运动训练");
    data.notes.forEach((n) => {
      n.tags = [
        ...new Set(
          [...data.tasks.filter((t) => t.note === n.id), ...n.ideas].flatMap(
            (t) => t.tags,
          ),
        ),
      ];
    });
    data.sent = [];
    data.scopes = [];
    data.syncStep = 3;
    data.taught = true;
  }
  const vbtn = (a, title, id = "", cls = "vb", extra = "") =>
    btn("v-" + a, title, cls, `data-id="${escape(id)}" ${extra}`);
  const vgo = (page, t, cls = "vb") =>
    btn("nav", t, cls, `data-page="${page}"`);
  const bar = (...x) => `<div class="vbar">${x.join("")}</div>`,
    small = (t) => `<p class="vsmall">${t}</p>`,
    box = (t) => `<section class="vbox">${t}</section>`,
    vtitle = (t) => `<h3 class="vh">${t}</h3>`;
  const disk = (t, keep = true) => {
    save();
    render(keep);
    if (t) showToast(t);
  };
  const pageV = (title, body, right = "") => ({
    header: nav(title, undefined, right),
    bottom: "",
    body: `<div class="vbody">${body}</div>`,
  });
  const vs = (a, t, v, on, extra = "") =>
    vbtn(
      a,
      (on ? "✓ " : "") + escape(t),
      v,
      "vb" + (on ? " on" : ""),
      `aria-pressed="${!!on}" ${extra}`,
    );
  const yes = (a, t, id = "", disable = false) =>
    vbtn(a, t, id, "vb main", disable ? "disabled" : "");
  const flip = (arr, id) =>
    arr.includes(id) ? arr.filter((v) => v !== id) : [...arr, id];
  const tasksOf = (n) =>
    data.tasks.filter((t) => t.note === n.id && t.status !== "deleted");
  const book = () =>
    data.books.find((x) => x.id === ui.bookId) || data.books[0];
  const resolve = (b) => {
    let ns = data.notes.filter((n) => b.notes.includes(n.id)),
      valid = ns.filter((n) => n.text);
    return {
      ns,
      valid,
      key: JSON.stringify([
        b.name,
        b.desc,
        b.sports,
        valid.map((n) => [n.text, n.ideas, tasksOf(n)]),
      ]),
    };
  };
  const stamp = (s) => s.date.slice(5) + " " + s.time.slice(0, 5);
  function vBooks() {
    return pageV(
      "我的合集",
      vtitle("我的合集") +
        bar(yes("new", "＋ 创建合集")) +
        small("把多次运动和随心记放在一起，按主题回顾。") +
        (data.books
          .map((b) => {
            const { ns, key } = resolve(b);
            return vbtn(
              "open",
              `<span class="vmark">${icon("all")}</span><span><b>${escape(b.name)}</b>${small(`${b.sports.length} 次运动 · ${ns.length} 条随心记 · ${!b.result ? "未生成概要" : key === b.key ? "已有概要" : "概要待更新"}`)}</span>${icon("next")}`,
              b.id,
              "vrow",
            );
          })
          .join("") || empty("还没有合集", "创建一个主题，或从运动详情加入。")),
    );
  }
  function vBook() {
    const b = book();
    if (!b) {
      ui.page = "books";
      return vBooks();
    }
    const { ns, valid, overlap, key } = resolve(b);
    return pageV(
      "合集详情",
      `<h2 class="vname">${escape(b.name)}</h2>${small(escape(b.desc) || "暂未填写描述")}` +
        bar(
          vbtn("editbook", "编辑合集"),
          vbtn("export", "导出", "book"),
          vbtn("delbook", "删除合集", "", "vb danger"),
        ) +
        box(
          `<b>AI 合集概要</b>` +
            small(
              `${valid.length} 条有效转写${ns.length > valid.length ? "，跳过 " + (ns.length - valid.length) + " 条" : ""} · 仅在点击后生成`,
            ) +
            (b.result
              ? `<div class="vtext">${key !== b.key ? "<b>内容已变更，请更新概要</b><br>" : ""}${escape(b.result)}</div>`
              : "") +
            yes(
              "generate",
              b.result ? "重新生成概要" : "生成概要",
              "",
              !valid.length,
            ) +
            (!valid.length
              ? small("需至少一条有效转写，空合集无法生成。")
              : ""),
        ) +
        bar(vtitle("合集内容"), vbtn("editbook", "＋ 添加或移除")) +
        small(
          `${b.sports.length} 次运动 · ${ns.length} 条随心记${overlap ? " · 已合并 " + overlap + " 条重复引用" : ""}`,
        ) +
        b.sports
          .map((id) => {
            let s = bySport(id);
            return bar(
              vbtn(
                "gs",
                `${stamp(s)} ${s.name} · 带入 ${s.notes.length} 条`,
                id,
                "vb grow",
              ),
              vbtn("unref", "移除运动", id),
            );
          })
          .join("") +
        ns
          .map((n) => {
            let from = b.sports.includes(n.sport),
              manual = b.notes.includes(n.id);
            return box(
              vbtn(
                "gn",
                `<span><b>${escape(n.title)}</b>${small(stamp(n) + " · " + [from ? "随运动加入" : "", manual ? "单独加入" : ""].filter(Boolean).join(" + "))}</span>${icon("next")}`,
                n.id,
                "vrow",
              ) +
                (manual
                  ? vbtn("unref", from ? "取消单独加入" : "移出合集", n.id)
                  : ""),
            );
          })
          .join("") +
        small("移除运动会保留单独加入的随心记。原始记录不受影响。"),
    );
  }
  function vEditor() {
    let d = (ui.draft ??= { name: "", desc: "", sports: [], notes: [] }),
      { ns, overlap } = resolve(d);
    const sel = (v, k) =>
      vbtn(
        "pick",
        `<span>${k === "sports" ? v.name + " · " + v.km + " 公里" : escape(v.title)}${small(stamp(v) + (k === "sports" ? ` · ${v.notes.length} 条随心记` : d.sports.includes(v.sport) ? " · 已随运动带入" : ""))}</span><b>${d[k].includes(v.id) ? "✓" : "＋"}</b>`,
        v.id,
        "vrow " + (d[k].includes(v.id) ? "chosen" : ""),
      );
    return pageV(
      d.id ? "编辑合集" : "创建合集",
      field(
        "合集名称",
        `<input id="bn" placeholder="如 马拉松备赛" value="${escape(d.name)}">`,
      ) +
        field(
          "目标描述（选填，最多 50 字）",
          `<textarea rows="2" id="bd" maxlength="50" placeholder="你希望重点回顾什么？">${escape(d.desc)}</textarea>`,
        ) +
        box(
          `<b>${d.sports.length} 次运动 · ${ns.length} 条随心记</b>` +
            small(
              overlap
                ? `已合并 ${overlap} 条重复引用，移除运动后仍保留单独加入的内容。`
                : "同一条录音仅计算一次。",
            ),
        ) +
        bar(
          vs("scope", "整次运动", "sports", ui.pick === "sports"),
          vs("scope", "单条随心记", "notes", ui.pick !== "sports"),
        ) +
        (ui.pick === "sports"
          ? data.sports.map((s) => sel(s, "sports"))
          : data.notes
              .filter((n) => !n.hiddenFromList || d.notes.includes(n.id))
              .map((n) => sel(n, "notes"))
        ).join("") +
        yes("savebook", "保存合集"),
      vbtn("savebook", "保存"),
    );
  }
  function vNoteList() {
    const q = ui.q || "",
      k = ui.kind || "all",
      list = listFilter(data.notes.filter((n) => !n.hiddenFromList)).filter(
        (n) =>
          [
            n.title,
            n.text,
            n.summary,
            ...n.ideas.map((i) => i.text),
            ...tasksOf(n).map((t) => t.title),
            ...n.tags,
          ]
            .join(" ")
            .toLowerCase()
            .includes(q.toLowerCase()) &&
          (k === "all" || (k === "todo" ? tasksOf(n).length : n.ideas.length)),
      );
    return {
      header: listHeader(),
      body:
        bar(
          vgo("books", "我的合集"),
          vgo("words", "自定义热词"),
          vgo("tags", "标签"),
          filterButton(),
        ) +
        `<form id="vsrch" class="vbar"><input id="vq" type="search" aria-label="关键词" value="${escape(q)}" placeholder="搜索标题、转写、待办或随想">${vbtn("search", "搜索")}${q ? vbtn("clear", "清除") : ""}</form>` +
        bar(
          ...[
            ["all", "全部"],
            ["todo", "仅含待办"],
            ["idea", "仅含随想"],
          ].map(([v, t]) => vs("kind", t, v, v === k)),
        ) +
        chips() +
        small(`${list.length} 条随心记 · 左滑、长按或点 ··· 管理`) +
        groupByDate(list, noteCard),
      bottom: bottom(),
    };
  }
  function vWords() {
    return pageV(
      "自定义热词",
      box(
        bar(
          '<b class="grow">使用个人词库</b>',
          vbtn(
            "enable",
            data.useWords ? "已开启" : "已关闭",
            "",
            data.useWords ? "vb on" : "vb",
          ),
        ) +
          small(
            "把人名、地名或术语加入个人词库，帮助识别同音词。下一次转写生效，不会改写旧记录。",
          ),
      ) +
        bar(
          vtitle(`我的词库 · ${data.words.length}`),
          vbtn("word", "＋ 添加热词"),
        ) +
        data.words
          .map((w, i) =>
            bar(
              `<span class="grow">${escape(w)}</span>`,
              vbtn("word", "编辑", i),
              vbtn("rmword", "删除", i, "vb danger"),
            ),
          )
          .join("") +
        small(
          "演示仅保存在本机。正式方案按账号保留，个人词与系统词冲突时优先个人词。",
        ) +
        vgo("tags", "管理分类标签"),
    );
  }
  const platformsV = [
    "Notion",
    "Google Keep",
    "Apple Notes",
    "Todoist",
    "Google Tasks",
    "Google Calendar",
    "ChatGPT",
    "Claude",
    "WorkBuddy",
  ];
  const initExp = (kind) => ({
    kind,
    id: kind === "book" ? book()?.id : ui.note,
    ...structuredClone(data.pref || { to: "ChatGPT", fields: ["转写稿"] }),
  });
  function exportMeta() {
    const x = (ui.ex ??= initExp("note")),
      b = x.kind === "book" && data.books.find((a) => a.id === x.id),
      ns = b ? resolve(b).ns : [byNote(x.id)].filter(Boolean),
      i = platformsV.indexOf(x.to);
    const task = i >= 3 && i < 6,
      ts = ns
        .flatMap(tasksOf)
        .filter((t) => t.status === "open" && (i !== 5 || t.due));
    const fields = [
      ["转写稿", ns.every((n) => n.text)],
      ["AI 摘要", b ? b.result && b.key === resolve(b).key : ns[0]?.summary],
      ["原音频", i >= 6 && ns.every((n) => n.duration)],
    ];
    const chosen = task
      ? ts.filter((t) => !x.skip?.includes(t.id)).map((t) => t.id)
      : fields
          .filter(([v, y]) => x.fields.includes(v) && y && ns.length)
          .map((f) => f[0]);
    return {
      x,
      b,
      ns,
      task,
      ts,
      fields,
      chosen,
      title: b?.name || ns[0]?.title || "无可导出内容",
      valid: chosen.length > 0,
    };
  }
  function vExport() {
    const { x, b, ns, task, ts, fields, chosen, title, valid } = exportMeta();
    return pageV(
      "外部导出",
      box(
        `<b>${escape(title)}</b>` +
          small(
            `${b ? "合集" : "单条随心记"} · ${ns.length} 条记录 · 不含第三方运动数据`,
          ),
      ) +
        field(
          "目标应用",
          `<select id="vtarget">${platformsV.map((p) => `<option ${x.to === p ? "selected" : ""}>${p}</option>`).join("")}</select>`,
        ) +
        (task
          ? vtitle(
              x.to === "Google Calendar"
                ? "有到期时间的未完成待办"
                : "已确认的未完成待办",
            ) +
            (ts
              .map((t) => bar(vs("skip", t.title, t.id, chosen.includes(t.id))))
              .join("") ||
              small("没有符合条件的待办，请先确认事项并补充日期。"))
          : vtitle("导出内容") +
            fields
              .map(([v, y]) =>
                bar(
                  vbtn(
                    "field",
                    (chosen.includes(v) ? "✓ " : "") + v,
                    v,
                    chosen.includes(v) ? "vb on" : "vb",
                    y && ns.length ? "" : "disabled",
                  ),
                  small(
                    !ns.length
                      ? "暂无记录"
                      : y
                        ? ""
                        : v === "原音频"
                          ? "目标不支持或原声缺失"
                          : v === "AI 摘要"
                            ? "需先生成或更新摘要"
                            : "转写尚未完成",
                  ),
                ),
              )
              .join("")) +
        bar(vbtn("default", "恢复默认")) +
        small(
          task
            ? "仅处理选中的待办。确认后记住目标应用。"
            : "默认导出转写。确认后记住平台与内容偏好。",
        ) +
        yes("preview", "预览导出", "", !valid) +
        (data.sent.length
          ? vtitle("最近的导出") +
            data.sent
              .slice(0, 3)
              .map((r) => small(escape(r.label)))
              .join("")
          : ""),
    );
  }
  function vAccess() {
    return pageV(
      "外部 AI 访问",
      box(
        "<b>授权查询 · MCP</b>" +
          small(
            "允许示例助手 WorkBuddy 查询你选择的记录。仅返回标题和未完成待办，不含原声、路线和运动数据。",
          ),
      ) +
        data.notes
          .filter((n) => !n.hiddenFromList)
          .map((n) =>
            bar(vs("grant", n.title, n.id, data.scopes.includes(n.id))),
          )
          .join("") +
        yes("ask", "模拟查询最近的待办", "", !data.scopes.length) +
        bar(vbtn("revoke", "撤销全部授权")) +
        (ui.answer ? box("<b>查询结果</b>" + ui.answer) : ""),
    );
  }
  function vOverlay(o) {
    const id = o.id,
      ask = (name, body, a, title) =>
        actionSheet(
          name,
          body + bar(btn("close-overlay", "取消", "vb"), yes(a, title, id)),
        );
    if (o.type === "vjoin")
      return actionSheet(
        "加入合集",
        small(
          o.id.startsWith("s")
            ? "整次运动及关联的随心记一起加入。"
            : "单独保留这条随心记。",
        ) +
          data.books
            .map((b) =>
              bar(
                vbtn(
                  "join",
                  escape(b.name) +
                    (b.notes.includes(id) || b.sports.includes(id)
                      ? " · 已加入"
                      : ""),
                  b.id,
                  "vb grow",
                ),
              ),
            )
            .join("") +
          yes("new", "＋ 新建合集", id),
      );
    if (o.type === "vdelbook")
      return ask(
        "删除合集？",
        small("将删除合集及概要，原始运动和随心记不受影响。"),
        "removebook",
        "删除合集",
      );
    if (o.type === "vrmword")
      return ask(
        "删除个人热词？",
        small(escape(data.words[id])),
        "drop",
        "确认删除",
      );
    if (o.type === "vwrite")
      return ask(
        o.title,
        `<textarea id="vinput" rows="3" aria-label="${o.title}">${escape(o.value)}</textarea>`,
        "commit",
        "保存",
      );
    if (o.type === "vpreview") {
      const { x, b, ns, task, ts, chosen, title } = exportMeta();
      return ask(
        "确认导出",
        `<b>${escape(title)} → ${x.to}</b>` +
          small(
            task
              ? `共 ${chosen.length} 项`
              : `共 ${ns.length} 条 · ${chosen.join("、")}`,
          ) +
          (task
            ? ts
                .filter((t) => chosen.includes(t.id))
                .map((t) =>
                  box(escape(t.title) + " " + (t.due || "").replace("T", " ")),
                )
                .join("")
            : box(
                escape(
                  [
                    chosen.includes("AI 摘要")
                      ? b
                        ? b.result
                        : ns[0].summary
                      : "",
                    ...ns.map(
                      (n) =>
                        n.title +
                        " " +
                        (chosen.includes("转写稿") ? n.text : "") +
                        (chosen.includes("原音频")
                          ? " · 原声 " + n.duration + " 秒"
                          : ""),
                    ),
                  ]
                    .filter(Boolean)
                    .join("\n"),
                ),
              )) +
          small("确认后将导出所选内容。"),
        "send",
        "授权并导出",
      );
    }
    if (o.type === "vresult")
      return actionSheet(
        "导出完成",
        box(escape(o.label)) +
          small("") +
          btn("close-overlay", "完成", "vb main"),
      );
  }

  const vpages = {
    books: vBooks,
    book: vBook,
    bookEdit: vEditor,
    words: vWords,
    exportV: vExport,
    access: vAccess,
  };
  function vAction(a, el) {
    const id = el.dataset.id,
      b = book(),
      o = ui.overlay,
      x = ui.ex;
    const edit = (title, value, kind) =>
      setOverlay("vwrite", { title, value, kind, id });
    switch (a) {
      case "gs":
        return go("sportDetail", id);
      case "gn":
        return go("noteDetail", id);
      case "open":
        ui.prevBook = book()?.id;
        ui.bookId = id;
        return go("book");
      case "editbook":
      case "new": {
        ui.draft =
          a === "new"
            ? { name: "", desc: "", sports: [], notes: [] }
            : structuredClone(b);
        if (a === "new" && id)
          ui.draft[id.startsWith("s") ? "sports" : "notes"].push(id);
        ui.pick = id.startsWith("s") ? "sports" : "notes";
        return go("bookEdit");
      }
      case "scope":
        ui.pick = id;
        break;
      case "pick": {
        let k = id.startsWith("s") ? "sports" : "notes";
        ui.draft[k] = flip(ui.draft[k], id);
        break;
      }
      case "savebook": {
        const d = ui.draft;
        d.name = $("#bn").value.trim();
        d.desc = $("#bd").value.trim();
        if (!d.name) return showToast("请填写合集名称");
        if (data.books.some((b) => b.id !== d.id && b.name === d.name))
          return showToast("已有同名合集");
        const create = !d.id;
        if (create) {
          d.id = "b" + data.nextBook++;
          data.books.unshift(structuredClone(d));
        } else
          data.books[data.books.findIndex((b) => b.id === d.id)] =
            structuredClone(d);
        ui.bookId = d.id;
        save();
        if (!create && ui.history.at(-1)?.page === "book") back();
        else go("book", null, true);
        return showToast("合集已保存");
      }
      case "delbook":
        return setOverlay("vdelbook");
      case "removebook":
        data.books = data.books.filter((v) => v.id !== b.id);
        ui.bookId = null;
        ui.history = ui.history.filter(
          (v) => !["book", "bookEdit", "exportV"].includes(v.page),
        );
        save();
        return go("books", null, true);
      case "unref": {
        let k = id.startsWith("s") ? "sports" : "notes";
        b[k] = b[k].filter((v) => v !== id);
        return disk("已移除引用，原件保留");
      }
      case "add":
        return setOverlay("vjoin", { id });
      case "join": {
        const z = data.books.find((b) => b.id === id),
          k = o.id.startsWith("s") ? "sports" : "notes";
        if (!z[k].includes(o.id)) z[k].push(o.id);
        ui.prevBook = book()?.id;
        ui.bookId = z.id;
        save();
        go("book");
        return showToast("已加入，同一录音只计一次");
      }
      case "generate": {
        let { key, valid } = resolve(b);
        if (!valid.length) return;
        const snippets = {
          n1: "新能量胶口味偏甜，下次换柠檬味，并提前约好周末跑步路线。",
          n2: "今天跑感轻松，希望配速偏离目标时再提醒。",
          n3: "下周访谈三位用户，先准备跑步操作问题。",
          n4: "晚跑后注意补水，下次出门带小瓶水。",
          n5: "海边晨跑让人感到放松。",
        };
        let themes = [
          ["补给与装备", /胶|水|腰包/],
          ["节奏与跑感", /配速|轻松|心情/],
          ["工作安排", /访谈/],
        ]
          .filter(([, re]) => valid.some((n) => re.test(n.text)))
          .map((a) => a[0]);
        b.result =
          `${b.name} · ${valid.length} 条转写\n本次主要涉及${themes.join("、")}。\n${b.desc ? "回顾目标：" + b.desc + "\n" : ""}` +
          valid.map((n) => "· " + (snippets[n.id] || n.text)).join("\n");
        b.key = key;
        return disk("已根据去重转写模拟生成概要");
      }
      case "enable":
        data.useWords = !data.useWords;
        break;
      case "word":
        return edit(
          id === "" ? "添加热词" : "编辑热词",
          data.words[id] || "",
          "word",
        );
      case "rmword":
        return setOverlay("vrmword", { id });
      case "drop":
        data.words.splice(+id, 1);
        ui.overlay = null;
        break;
      case "title":
        return edit("编辑标题", note().title, "title");
      case "idea":
        return edit(
          "编辑随想",
          byNote(id.split(":")[0]).ideas[+id.split(":")[1]].text,
          "idea",
        );
      case "ideaTags":
        return setOverlay("edit-labels", {
          kind: "idea",
          id,
          selection: ideaBy(id).tags.slice(),
        });
      case "commit": {
        const v = $("#vinput").value.trim();
        if (!v) return showToast("请输入内容");
        if (o.kind === "word") {
          if (
            data.words.some(
              (w, j) => String(j) !== id && w.toLowerCase() === v.toLowerCase(),
            )
          )
            return showToast("已有这个热词");
          if (id === "") data.words.unshift(v);
          else data.words[+id] = v;
        }
        if (o.kind === "title") note().title = v;
        if (o.kind === "idea") ideaBy(id).text = v;
        ui.overlay = null;
        return disk("修改已保存");
      }
      case "kind":
        ui.kind = id;
        break;
      case "search":
        ui.q = $("#vq").value.trim();
        break;
      case "clear":
        ui.q = "";
        ui.kind = "all";
        ui.filter.notes = {};
        break;
      case "copy": {
        const txt = note().text,
          ta = document.createElement("textarea");
        ta.value = txt;
        root.appendChild(ta);
        ta.select();
        let ok = false;
        try {
          ok = document.execCommand("copy");
        } catch {}
        ta.remove();
        if (ok) return showToast("转写已复制");
        if (navigator.clipboard)
          return navigator.clipboard.writeText(txt).then(
            () => showToast("转写已复制"),
            () => showToast("浏览器未允许复制，请手动选择转写内容"),
          );
        return showToast("请手动选择转写内容");
      }
      case "export":
        ui.ex = initExp(id);
        return go("exportV");
      case "skip":
        x.skip = flip(x.skip || [], id);
        break;
      case "field":
        x.fields = flip(x.fields, id);
        break;
      case "default":
        delete data.pref;
        ui.ex = { ...x, to: "ChatGPT", fields: ["转写稿"], skip: [] };
        return disk("已恢复默认导出设置");
      case "preview":
        if (exportMeta().valid) return setOverlay("vpreview");
        return;
      case "send": {
        let { chosen, title, valid, task, ns } = exportMeta();
        if (!valid) return;
        let key = JSON.stringify([
            x.to,
            ns.map((n) => n.id),
            [...chosen].sort(),
          ]),
          label = `${x.to} · ${title} · ${task ? chosen.length + " 项任务" : chosen.join("、")}`;
        data.pref = { to: x.to, fields: task ? ["转写稿"] : x.fields };
        if (data.sent.some((r) => r.key === key))
          label += " · 已更新，未重复创建";
        data.sent = [{ key, label }, ...data.sent.filter((r) => r.key !== key)];
        save();
        return setOverlay("vresult", { label });
      }
      case "grant":
        data.scopes = flip(data.scopes, id);
        ui.answer = "";
        break;
      case "ask":
        ui.answer =
          data.notes
            .filter((n) => data.scopes.includes(n.id) && !n.hiddenFromList)
            .flatMap((n) =>
              tasksOf(n)
                .filter((t) => t.status === "open")
                .map((t) => small(escape(n.title) + " · " + escape(t.title))),
            )
            .join("") || small("授权范围内没有未完成待办");
        break;
      case "revoke":
        ui.answer = "";
        data.scopes = [];
        return disk("已撤销授权");
    }
    disk();
  }
  function ideaBy(id) {
    let [n, i] = id.split(":");
    return byNote(n).ideas[+i];
  }
  function ideasHTML(ns) {
    const result = ns.flatMap((n) =>
      n.ideas
        ? n.ideas.map((v, i) =>
            box(
              `<div class="vtext">${escape(v.text)}</div>${labelsFor(v)}` +
                bar(
                  vbtn("idea", "编辑随想", n.id + ":" + i),
                  vbtn("ideaTags", "标签", n.id + ":" + i),
                  ui.page === "sportDetail" ? vbtn("gn", "回到原文", n.id) : "",
                ),
            ),
          )
        : [box(escape(n.inspiration))],
    );
    return small(result.length + " 条随想") + result.join("");
  }
  root.addEventListener("input", (e) => {
    const { id, value } = e.target;
    if (id === "bn") ui.draft.name = value;
    if (id === "bd") ui.draft.desc = value;
    if (id === "vq") ui.q = value;
  });
  root.addEventListener("change", (e) => {
    if (e.target.id === "vtarget") {
      ui.ex.to = e.target.value;
      ui.ex.skip = [];
      render(true);
    }
  });
  root.addEventListener("submit", (e) => {
    if (e.target.id === "vsrch") vAction("search", { dataset: {} });
  });

  prepareV3();
  hydrateLabels();
  const initialUI = () => ({
    page: "device",
    sport: "s1",
    note: "n1",
    meeting: "m1",
    history: [],
    tabScroll: {},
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
      localStorage.setItem("mh-prototype-v6", JSON.stringify(data));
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
    bike: "骑行",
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
      ["notes", "随心记"],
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
  const bottom = (active = "records") => active;
  const listHeader = () =>
    nav(
      "记录",
      "",
      btn(
        "nav",
        `待办 ${openCount()}`,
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
      "···",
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
    return `<article class="sport-card" data-a="sport" data-id="${s.id}" tabindex="0" role="button" aria-label="查看${s.name}详情"><div class="card-heading"><div><b>${s.name}</b><div class="card-time">${s.time} — ${endTime(s)} · ${s.type === "swim" ? "Apple Health" : "Garmin"}</div></div>${favorite("sports", s)}</div><div class="sport-main"><div class="three-stats">${metric("距离", `${s.type === "swim" ? s.km * 1000 : s.km}<small>${s.type === "swim" ? "米" : "公里"}</small>`)}${s.type === "bike" ? metric("平均速度", ((s.km * 60) / s.minutes).toFixed(1)) : metric("平均配速", fmtPace(s))}${metric("时长", `${s.minutes}<small>分</small>`)}</div><div class="mini-route">${s.type === "run" && s.name === "室外跑" ? '<img data-art="map" alt="路线缩略图">' : icon(s.type === "swim" ? "swim" : s.type === "bike" ? "clock" : "run")}</div></div><div class="card-tags"><span class="tag">${icon(s.type === "bike" ? "clock" : s.type === "run" ? "run" : "swim")}${s.type === "bike" ? "骑行" : s.type === "run" ? "跑步" : "游泳"}</span><span>${icon("bulb")} ${s.notes.reduce((a, id) => a + byNote(id).ideas.length, 0)} 随想</span><span>${icon("list")} ${tasks} 待办事项</span><span style="margin-left:auto">${s.type === "bike" ? "公里/小时" : s.type === "run" ? "分/公里" : "分/100米"}</span></div></article>`;
  }
  function noteCard(n) {
    const tasks = data.tasks.filter(
      (t) => t.note === n.id && t.status !== "deleted",
    ).length;
    const html = `<article class="note-card" data-a="note" data-id="${n.id}" role="button" tabindex="0"><div class="note-title">${ui.newNote === n.id ? '<span class="new-note">新增</span>' : ""}${escape(n.title)}</div>${favorite("notes", n)}${menuButton("note", n.id)}<div class="note-excerpt">${escape(n.summary)}</div><div class="note-meta"><span>${icon("clock")} ${n.time.slice(0, 5)}</span><span>${n.duration} 秒</span><span>${tasks} 已确认待办 · ${n.ideas.length} 随想</span></div><div class="card-tags"><span class="tag">${n.sport ? "跑步记录" : "独立记录"}</span><span>${labelsFor(n)}</span></div></article>`;
    return swipeWrap("note", n.id, html);
  }
  function records() {
    return {
      header: listHeader(),
      body:
        bar(
          vgo("books", "我的合集"),
          btn(
            "dev-go",
            "运动设备",
            "vb",
            'data-page="motion" data-group="sport"',
          ),
          vgo("deviceSummary", "同步状态"),
        ) +
        btn(
          "nav",
          `<span>${icon("chart")}运动总览</span>${icon("next")}`,
          "overview-entry",
          'data-page="overview"',
        ) +
        `<div class="date-row"><span>运动记录</span>${filterButton()}</div>` +
        chips() +
        groupByDate(listFilter(data.sports), sportCard),
      bottom: bottom(),
    };
  }
  function meetings() {
    return {
      header: listHeader(),
      body:
        `<div class="date-row"><span>会议记录</span>${filterButton()}</div>` +
        chips() +
        groupByDate(
          listFilter(data.meetings),
          (m) =>
            `<article class="note-card" data-a="meeting" data-id="${m.id}" tabindex="0" role="button"><div class="note-title">${m.title}</div>${favorite("meetings", m)}<div class="note-meta"><span>${m.time} 开始</span><span>30 分钟</span><span>${data.tasks.filter((t) => t.meeting === m.id && t.status === "open").length} 待办</span></div><div class="note-excerpt">${m.summary}</div></article>`,
        ),
      bottom: bottom(),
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
    const html = `<div class="todo-card ${ui.batch && selected ? "batch-active" : ""}" ${!isSuggested ? `data-a="${ui.batch ? "select-task" : "task-detail"}" data-id="${t.id}" role="button" tabindex="0"` : ""}>${ui.batch && selected ? '<span class="batch-tick">✓</span>' : ""}${btn(isSuggested ? "add-task" : "toggle-task", isSuggested ? icon("plus") : t.status === "done" ? icon("check") : "", `check-circle ${isSuggested ? "add" : t.status === "done" ? "done" : ""}`, `data-id="${t.id}" aria-label="${isSuggested ? "添加待办" : t.status === "done" ? "设为未完成" : "完成待办"}"`)}<div class="todo-content"><div class="todo-title ${t.status === "done" ? "completed" : ""}">${escape(t.title)}</div><div class="todo-sub"><span>${t.time} 产生</span>${global || ui.page === "sportDetail" ? btn("source", source(t), "todo-source", `data-id="${t.id}"`) : ""}${t.synced ? `<span class="calendar-mark" title="已模拟同步日历">${icon("calendar")} 已同步</span>` : ""}</div>${t.due ? `<div class="todo-sub">到期 ${t.due.replace("T", " ").slice(5)}</div>` : ""}<div class="content-labels">${labelsFor(t)}</div></div>${!ui.batch ? menuButton("task", t.id) : ""}</div>`;
    return global && !ui.batch ? swipeWrap("task", t.id, html) : html;
  }
  function aiBlock() {
    return ai6block();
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
    return `<section class="ai-card"><div class="section-label"><span>AI 整理</span><span class="phone-badge">${ui.page === "sportDetail" ? "本次运动" : "当前记录"}</span></div><div class="segmented">${btn("ai-tab", "待办", ui.aiTab === "todo" ? "active" : "", 'data-tab="todo"')}${btn("ai-tab", "随想", ui.aiTab === "idea" ? "active" : "", 'data-tab="idea"')}</div>${
      ui.aiTab === "todo"
        ? `${suggestions.length ? `<div class="ai-intro"><span>${suggestions.length} 条 AI 建议待确认</span>${btn("add-all", "全部添加", "pill-btn")}</div>${shown.map((t) => todoCard(t)).join("")}${suggestions.length > 2 ? btn("expand", ui.expanded ? "收起" : "展开剩余建议", "expand-btn") : ""}` : '<div class="ai-intro">AI 建议已处理，以下为已确认事项</div>'}${ts
            .filter((t) => t.status !== "suggested")
            .map((t) => todoCard(t))
            .join("")}${!ts.length ? '<p class="tiny">暂无待办建议</p>' : ""}`
        : ideasHTML(inspirations)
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
    return `<div class="audio-card" ${full ? "" : 'data-a="note" data-id="' + id + '" style="cursor:pointer"'} id="audio-${id}"><div class="audio-header"><span>${n.time} · ${n.duration} 秒</span><span>原始录音</span></div><div class="audio-player">${btn("play", icon(playing ? "pause" : "play"), "play-btn", `data-id="${id}" aria-label="${playing ? "暂停" : "播放"}录音"`)}<div class="waveform" data-wave="${id}">${waves}</div><span class="audio-time" data-time="${id}">${String(Math.floor(p / 60)).padStart(2, "0")}:${String(p % 60).padStart(2, "0")}</span></div><div class="${full ? "demo-small" : "transcript"}">${full ? "" : escape(n.text.length > 70 ? n.text.slice(0, 70) + "…" : n.text)}</div>${n.km ? `<div class="card-tags"><span>${n.km} 公里</span><span>${n.elapsed}</span><span>${n.pace}/公里</span></div>` : ""}${!full ? btn("note", "查看语音与 AI 整理 →", "audio-link", `data-id="${id}"`) : ""}</div>`;
  }
  function sportDetail() {
    const s = sport(),
      bike = s.type === "bike",
      swim = s.type === "swim",
      m = ui.metricModes;
    const switchMetric = (key, label, value, altLabel, altValue) =>
      `<div class="switch-metric"><div class="metric-label">${m[key] ? altLabel : label} ${btn("metric-mode", "⇄", "metric-switch", `data-metric="${key}" aria-label="切换${label}与${altLabel}"`)}</div><div class="metric-value">${m[key] ? altValue : value}</div></div>`;
    const avgPace = fmtPace(s),
      fastPace = fmtPace({ ...s, minutes: s.minutes * 0.87 });
    let details =
      metric(
        "距离",
        `${swim ? s.km * 1000 : s.km}<small>${swim ? "米" : "公里"}</small>`,
      ) +
      switchMetric("pace", "平均配速", avgPace, "最快配速", fastPace) +
      metric("时长", `${s.minutes}<small>分</small>`);
    if (!swim && !bike)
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
    if (!swim && !bike)
      details += `<div>${metric("总步数", `${s.steps}<small>步</small>`)}${btn("metric-mode", `${m.steps ? "最高" : "平均"} ${m.steps ? s.cadence + 16 : s.cadence} 步/分 ⇄`, "steps-switch", 'data-metric="steps"')}<div class="demo-small">每分钟步数</div></div>`;
    if (bike)
      details =
        metric("距离", s.km + " 公里") +
        metric("平均速度", ((s.km * 60) / s.minutes).toFixed(1) + " km/h") +
        metric("时长", s.minutes + " 分") +
        metric("爬升", s.up + " 米") +
        metric("平均心率", s.hr + " bpm") +
        metric("消耗", s.cal + " 千卡");
    return {
      header: nav(
        s.name,
        undefined,
        X(
          "join",
          '<svg viewBox="0 0 24 24"><path d="M3 6h7l2 2h9v12H3z M12 11v6 M9 14h6"/></svg>',
          s.id,
          "icon-btn",
          'aria-label="加入合集"',
        ) + favorite("sports", s),
      ),
      body: `${!swim && s.name === "室外跑" ? `<div class="route-map"><img data-art="map" alt="原设计稿中的运动路线地图">${btn("map-open", "展开地图", "map-open", 'aria-label="展开地图"')}${s.notes[0] ? btn("map-note", icon("mic"), "map-pin one", `data-id="${s.notes[0]}" aria-label="定位第一个音频"`) : ""}${s.notes[1] ? btn("map-note", icon("mic"), "map-pin two", `data-id="${s.notes[1]}" aria-label="定位第二个音频"`) : ""}<span class="map-hint">点击标记查看随心记</span></div>` : `<div class="info-card" style="text-align:center;padding:25px">${icon(swim ? "swim" : "run")}<div class="tiny">${swim ? "泳池游泳不展示 GPS 路线" : bike ? "未获取可靠轨迹" : "室内跑不展示 GPS 路线"}</div></div>`}<div class="detail-datetime"><b>${s.date}</b><span>${s.time} — ${endTime(s)} · ${s.type === "swim" ? "Apple Health" : "Garmin"}</span></div><div class="detail-stats">${details}</div>${!swim ? aiBlock() : ""}<div class="section-label"><span>随心记</span><span class="tiny">${s.notes.length} 段语音</span></div>${s.notes.length ? s.notes.map((id) => player(data.notes.find((n) => n.id === id))).join("") : empty("本次运动没有语音记录", "有语音记录时，会在这里关联展示。")}`,
    };
  }
  function noteDetail() {
    const n = note();
    if (n?.id === "n1" && data.syncStep < 3)
      return pageV(
        "随心记详情",
        box(
          head(
            "录音 · " + n.time,
            ["待联网", "同步中", "解析中"][data.syncStep],
          ) + small("整理完成后可在这里查看转写和 AI 摘要。"),
        ) + player(n, true),
      );
    if (ui.empty6 === n?.id && n)
      return pageV(
        "随心记详情",
        player(n, true) +
          box(
            head("无有效内容") +
              small("这段录音没有足够的语音内容，未生成摘要和待办。"),
          ),
      );
    if (!n) return pageV("随心记详情", small("暂无记录"));
    return {
      header: nav("随心记详情", undefined, favorite("notes", n)),
      body: `<h3 class="detail-title note-real-title">${escape(n.title)}</h3><div class="detail-source"><span>${n.date} ${n.time}</span><span>｜ ${n.sport ? "跑步记录" : "独立随心记"}</span>${n.sport ? btn("sport", "查看运动", "source-return", `data-id="${n.sport}"`) : ""}</div><div class="note-label-row"><div class="content-labels">${labelsFor(n) || '<span class="tiny">尚未添加标签</span>'}</div>${X("edit", "编辑标签", n.id)}</div>${bar(vbtn("title", "改标题"), X("join", "加入合集", n.id), vbtn("export", "导出", "note"))}<div class="summary-box"><b>AI 摘要</b>${n.summary}</div>${player(n, true)}<div class="section-label" style="margin-top:18px"><span>原始转写</span>${vbtn("copy", "复制转写")}</div><div class="transcript" style="font-size:14px;color:#4b594e">${n.text}</div><div class="divider"></div>${aiBlock()}<div class="end-note">AI 整理结果供参考，可自行确认与修改</div><div class="tiny" style="text-align:center">转写的效果怎么样？</div><div class="feedback">${btn("feedback", "赞", data.feedback[n.id] === "up" ? "active" : "", 'data-value="up"')}${btn("feedback", "踩", data.feedback[n.id] === "down" ? "active" : "", 'data-value="down"')}</div>`,
    };
  }
  function meetingDetail() {
    const m = meeting();
    return {
      header: nav("会议详情", undefined, favorite("meetings", m)),
      body: `<h3 style="font-size:21px;margin:5px 0 8px">${m.title}</h3><div class="detail-source">${m.date} · ${m.time} · 30 分钟</div><div class="summary-box"><b>AI 会议总结</b>${m.summary}<br>1. 三种场景统一进入记录页。<br>2. AI 待办经用户确认后加入全局列表。<br>3. 下一步评审运动与语音的关联体验。</div>${
        vtitle("会议待办") +
        arr(
          data.tasks.filter(
            (t) => t.meeting === m.id && t.status !== "deleted",
          ),
          (t) => row6(t),
        )
      }<div class="section-label">会议转写 · 节选</div><div class="transcript">我们先把记录入口和待办闭环走通，重点看用户能否在跑完步后找回当时记下的随想。请把这轮预研中还没有定下来的问题整理出来，明天一起评审。</div>`,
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
    const bike = ui.overviewType === "bike",
      swim = ui.overviewType === "swim",
      km = sum("km"),
      minutes = sum("minutes"),
      title = {
        all: "全部运动",
        run: "跑步运动",
        bike: "骑行运动",
        swim: "游泳运动",
      }[ui.overviewType];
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
      header: nav(btn("overview-type", `${title} ▾`, "")),
      body: `<div class="segmented">${["日", "周", "月", "年", "总"].map((p) => btn("period", p, ui.period === p ? "active" : "", `data-period="${p}"`)).join("")}</div><div class="period-line">${ui.period !== "总" ? btn("prev-period", icon("back"), "icon-btn", 'aria-label="上一时间范围"') : "<span></span>"}${btn("overview-date", r.label, "")}${ui.period !== "总" ? btn("next-period", icon("next"), "icon-btn", 'aria-label="下一时间范围"') : "<span></span>"}</div>${ui.overviewType !== "all" && ui.period === "总" && ss.length ? `<div class="info-card"><div class="section-label">最佳记录 <span class="tiny">全部历史记录</span></div><div class="best-records"><div>最远距离<b>${Math.max(...ss.map((s) => s.km))}${swim ? " km" : " km"}</b></div><div>最长时长<b>${Math.max(...ss.map((s) => s.minutes))} 分</b></div><div>最多消耗<b>${Math.max(...ss.map((s) => s.cal))} 千卡</b></div><div>${bike ? "最佳平均速度" : "最佳平均配速"}<b>${bike ? Math.max(...ss.map((v) => (v.km * 60) / v.minutes)).toFixed(1) + " km/h" : fmtPace(ss.reduce((a, s) => (a.minutes / a.km < s.minutes / s.km ? a : s)))}</b></div><div>累计次数<b>${ss.length} 次</b></div></div></div>` : ""}<div class="info-card">${ui.overviewType === "all" ? `<div class="metric-label">累计运动时长</div><div class="summary-big">${minutes}<small> 分钟</small></div><div class="summary-grid"><div><div class="metric-label">运动次数</div><b>${ss.length}</b> <small>次</small></div><div><div class="metric-label">累计消耗</div><b>${sum("cal")}</b> <small>千卡</small></div></div>` : `<div class="metric-label">累计距离</div><div class="summary-big">${swim ? Math.round(km * 1000) : km.toFixed(1)} <small>${swim ? "米" : "公里"}</small></div><div class="summary-grid"><div><div class="metric-label">${bike ? "平均速度" : "平均配速"}</div><b>${bike ? (minutes ? ((km * 60) / minutes).toFixed(1) : "—") : pace}</b> <small>${bike ? "公里/小时" : swim ? "/100米" : "/公里"}</small></div><div><div class="metric-label">总时长</div><b>${fmtDuration(minutes)}</b></div><div><div class="metric-label">累计消耗</div><b>${sum("cal")}</b> <small>千卡</small></div><div><div class="metric-label">累计次数</div><b>${ss.length}</b> <small>次</small></div>${!swim && !bike ? `<div><div class="metric-label">平均步频</div><b>${minutes ? Math.round(ss.reduce((a, s) => a + s.cadence * s.minutes, 0) / minutes) : "—"}</b> <small>步/分</small></div><div><div class="metric-label">平均心率</div><b>${minutes ? Math.round(ss.reduce((a, s) => a + s.hr * s.minutes, 0) / minutes) : "—"}</b> <small>bpm</small></div><div><div class="metric-label">总步数</div><b>${sum("steps")}</b> <small>步</small></div>` : ""}</div>`}</div><div class="info-card chart-card"><div class="section-label">${ui.overviewType === "all" ? "时长趋势" : "里程趋势"} <span class="tiny">${ui.overviewType === "all" ? "分钟" : swim ? "米" : "公里"} · 点击柱形查看</span></div><div class="chart">${labels.map((l, i) => `<div class="chart-col ${ci === i ? "selected" : ""}">${ci === i ? `<span class="chart-tip">${ui.overviewType === "all" ? vals[i] : swim ? Math.round(vals[i] * 1000) : vals[i].toFixed(1)} ${ui.overviewType === "all" ? "分钟" : swim ? "米" : "公里"}</span>` : ""}${btn("chart", "", "chart-bar", `data-index="${i}" aria-label="${l} ${vals[i]}${ui.overviewType === "all" ? "分钟" : "公里"}" style="height:${Math.max(3, (vals[i] / max) * 114)}px"`)}<label>${l}</label></div>`).join("")}</div></div>${!ss.length ? empty("这个时间范围还没有运动", "可以切换时间，或查看全部历史记录。") : `<div class="section-label">本期运动 <span class="tiny">${ss.length} 次</span></div>${ss.map(sportCard).join("")}`}`,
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
    ...vpages,
    records,
    notes: vNoteList,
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
      pages6[name] ||
      pages[name] ||
      window.MH_DEVICE?.pages[name] ||
      window.MH_MAP?.pages[name]
    );
  }
  function pageMarkup(p) {
    const bar = p.bottom && p.bottom.startsWith("<") ? p.bottom : "";
    return (
      p.header + `<div class="app-scroll" tabindex="-1">${p.body}</div>` + bar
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
    syncDock(p.bottom?.startsWith("<") ? null : p.bottom);
    const horizontal = screen.querySelector(".dev-modes")?.scrollLeft || 0;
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
    const strip = screen.querySelector(".dev-modes");
    if (strip) strip.scrollLeft = changed ? ui.modeScroll || 0 : horizontal;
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
    lab6();
    window.updatePanel?.(ui.page === "records" ? "sports6" : ui.page, {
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
    if (page === "sports6") page = "records";
    if (page === "platformDetail" && !ui.platform) ui.platform = "Garmin";
    if (window.MH_DEVICE?.beforeNavigate?.(page) === false) return;
    if (window.MH_DEVICE?.state) window.MH_DEVICE.state.overlay = null;
    if (!replace) {
      const entry = {
        page: ui.page,
        bookId: ui.prevBook ?? ui.bookId,
        ex: ui.ex ? structuredClone(ui.ex) : null,
        sport: ui.sport,
        note: ui.note,
        meeting: ui.meeting,
        scroll: screen.querySelector(".app-scroll")?.scrollTop || 0,
        modes: screen.querySelector(".dev-modes")?.scrollLeft || 0,
      };
      swipe.remember(
        entry,
        ["device", "notes", "records", "meetings", "eq", "my"].includes(
          entry.page,
        )
          ? null
          : renderedHTML,
      );
      ui.history.push(entry);
    }
    if (ui.page === "device")
      ui.modeScroll = screen.querySelector(".dev-modes")?.scrollLeft || 0;
    delete ui.prevBook;
    ui.page = page;
    ui.empty6 = null;
    if (page === "access") ui.answer = "";
    if (page === "exportV" && !ui.ex) ui.ex = initExp("note");
    if (page === "bookEdit" && !ui.draft)
      ui.draft = { name: "", desc: "", sports: [], notes: [] };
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
    if (page === "noteDetail" && ui.note === "n1" && data.syncStep === 3) {
      ui.newNote = null;
      data.readNew = true;
      save();
    }
    if (page === "notes" && ui.newNote) {
      ui.q = "";
      ui.kind = "all";
      ui.filter.notes = {};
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
      if (old.page === "book" && !data.books.some((b) => b.id === old.bookId))
        old.page = "books";
      Object.assign(ui, {
        page: old.page,
        bookId: old.bookId,
        ex: old.ex,
        sport: old.sport,
        note: old.note,
        meeting: old.meeting,
      });
      ui.batch = false;
      ui.overlay = null;
      ui.playing = null;
      ui.answer = "";
      render();
      $(".app-scroll").scrollTop = old.scroll;
    } else go("records", null, true);
  }
  function addTasks(ts) {
    let n = 0;
    ts.forEach((t) => {
      if (t.status === "suggested") {
        t.status = "open";
        t.order = ++data.seq;
        if (data.autoSync && t.due) t.synced = true;
        n++;
      }
    });
    save();
    render(true);
    showToast(`${n} 条待办已确认${data.autoSync ? "，定时事项已同步" : ""}`);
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
      body: `<p class="info-hint">九类内置标签不可删除。个人标签可标注随心记、待办及随想。删除标签只移除分类，不会删除记录。</p><form id="new-tag-form" class="new-tag-form"><label class="field"><strong>新标签名称</strong><input id="new-tag-name" name="name" maxlength="12" placeholder="例如：产品想法"></label>${btn("create-tag", "创建标签", "label-create")}</form><div class="tag-manager-list">${
        data.tags.length
          ? data.tags
              .slice()
              .reverse()
              .map(
                (t) =>
                  `<div class="tag-manager-row"><div><b>${escape(t)}</b><small>${data.notes.filter((n) => !n.hiddenFromList && (n.tags || []).includes(t)).length} 条随心记 · ${data.tasks.filter((x) => x.status !== "deleted" && (x.tags || []).includes(t)).length} 条待办</small></div><div>${builtins.includes(t) ? "<small>内置</small>" : btn("rename-tag", "改名", "label-text-button", `data-tag="${escape(t)}"`) + btn("delete-tag", "删除", "label-text-button danger", `data-tag="${escape(t)}"`)}</div></div>`,
              )
              .join("")
          : empty("还没有自定义标签", "创建一个标签，再为记录或待办选择。")
      }</div>`,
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
      `<form id="filter-form">${field("产生日期", `<input type="date" name="date" value="${escape(f.date || "")}">`)}${ui.page === "records" ? field("运动类型", `<select name="type"><option value="">全部运动</option><option value="run" ${f.type === "run" ? "selected" : ""}>跑步</option><option value="bike" ${f.type === "bike" ? "selected" : ""}>骑行</option><option value="swim"  ${f.type === "swim" ? "selected" : ""}>游泳</option></select>`) : ""}${ui.page === "notes" || ui.page === "todos" ? tagField : ""}${ui.page === "todos" ? field("完成状态", `<select name="status"><option value="">全部状态</option><option value="open" ${f.status === "open" ? "selected" : ""}>未完成</option><option value="done" ${f.status === "done" ? "selected" : ""}>已完成</option></select>`) + field("内容来源", `<select name="source"><option value="">全部来源</option><option value="note" ${f.source === "note" ? "selected" : ""}>随心记（含运动中记录）</option><option value="meeting" ${f.source === "meeting" ? "selected" : ""}>会议</option></select>`) : field("收藏状态", `<select name="fav"><option value="">全部记录</option><option value="1" ${f.fav ? "selected" : ""}>仅已收藏</option></select>`)}</form>${ui.page === "notes" || ui.page === "todos" ? btn("manage-tags", "管理自定义标签 →", "label-edit-button") : ""}<div class="sheet-actions">${btn("clear-filter", "清除筛选", "")}${btn("apply-filter", "应用筛选", "primary")}</div>`,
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
        o.kind === "idea"
          ? ideaBy(o.id)
          : o.kind === "note"
            ? data.notes.find((n) => n.id === o.id)
            : taskById(o.id);
      return actionSheet(
        "更多操作",
        `<div class="menu-item-title">${escape(item?.title || "")}</div><div class="item-action-menu">${o.kind === "note" ? vbtn("add", "加入合集", o.id, "menu-action") : ""}${btn("item-sync", icon("calendar") + "同步日历", "menu-action", `data-kind="${o.kind}" data-id="${o.id}"`)}${btn("edit-labels", icon("edit") + "编辑标签", "menu-action", `data-kind="${o.kind}" data-id="${o.id}"`)}${btn("item-delete", icon("trash") + "删除", "menu-action danger", `data-kind="${o.kind}" data-id="${o.id}"`)}</div><p class="sheet-copy">左滑卡片也可以打开这些操作。</p>`,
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
        `${field("标签名称", `<input id="rename-tag-input" maxlength="12" value="${escape(o.tag)}">`)}<p class="sheet-copy">修改名称会同时更新所有随心记、待办和随想中的这个标签。</p><div class="sheet-actions">${btn("close-overlay", "取消", "")}${btn("confirm-rename-tag", "保存名称", "primary")}</div>`,
      );
    if (o.type === "delete-tag")
      return actionSheet(
        "删除标签？",
        `<p class="sheet-copy">删除「${escape(o.tag)}」后，会从随心记和待办中移除这个标签。记录、待办内容和完成状态都保留。</p><div class="sheet-actions">${btn("close-overlay", "取消", "")}${btn("confirm-delete-tag", "删除标签", "primary")}</div>`,
      );
    if (o.type === "remove-note")
      return actionSheet(
        "删除这条随心记？",
        `<p class="sheet-copy">本演示仅把「${escape(data.notes.find((n) => n.id === o.id)?.title || "")}」从随心记列表移除。<br><br>关联运动中的原始录音、转写和已有待办仍保留，待办仍可回看来源。顶部「重置演示」可以恢复列表。</p><div class="sheet-actions">${btn("close-overlay", "取消", "")}${btn("confirm-remove-note", "确认移出列表", "primary")}</div>`,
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
    if (o.type.startsWith("x") || o.type === "todo-intro") return overlay6(o);
    if (o.type.startsWith("v")) return vOverlay(o);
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
    if (o.type === "filter") {
      const f = currentFilter();
      title = "筛选记录";
      body = `<form id="filter-form">${field("产生日期", `<input type="date" name="date" value="${f.date || ""}">`)}${ui.page === "records" ? field("运动类型", `<select name="type"><option value="">全部运动</option><option value="run" ${f.type === "run" ? "selected" : ""}>跑步</option><option value="bike" ${f.type === "bike" ? "selected" : ""}>骑行</option><option value="swim"  ${f.type === "swim" ? "selected" : ""}>游泳</option></select>`) : ""}${
        ui.page === "notes"
          ? field(
              "标签类型",
              `<select name="tag"><option value="">全部标签</option>${builtins
                .slice()
                .map(
                  (x) =>
                    `<option ${f.tag === x ? "selected" : ""}>${x}</option>`,
                )
                .join("")}</select>`,
            )
          : ""
      }${ui.page === "todos" ? field("完成状态", `<select name="status"><option value="">全部状态</option><option value="open" ${f.status === "open" ? "selected" : ""}>未完成</option><option value="done" ${f.status === "done" ? "selected" : ""}>已完成</option></select>`) + field("内容来源", `<select name="source"><option value="">全部来源</option><option value="note" ${f.source === "note" ? "selected" : ""}>随心记（含运动中记录）</option><option value="meeting" ${f.source === "meeting" ? "selected" : ""}>会议</option></select>`) : field("收藏状态", `<select name="fav"><option value="">全部记录</option><option value="1" ${f.fav ? "selected" : ""}>仅已收藏</option></select>`)}</form><div class="sheet-actions">${btn("clear-filter", "清除筛选", "")}${btn("apply-filter", "应用筛选", "primary")}</div>`;
    }
    if (o.type === "overview-type") {
      title = "选择运动类型";
      body = `<div class="option-row">${[
        ["all", "全部"],
        ["run", "跑步"],
        ["bike", "骑行"],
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
      body = `<p class="sheet-copy">将移除 ${o.ids.length} 项待办，来源录音和转写保持不变。<br>已添加到手机日历的日程请在日历中管理。</p>${actions("confirm-delete", "删除待办")}`;
    }
    if (o.type === "map-note") {
      const n = data.notes.find((n) => n.id === o.id);
      title = "路线上的语音记录";
      body = `<div class="phone-badge" style="display:inline-block;margin-bottom:8px">${n.time} · ${n.km} 公里处</div><h3 style="font-size:17px">${escape(n.title)}</h3><p class="sheet-copy">${n.summary}</p>${btn("note", "打开这条随心记 →", "source-return", `data-id="${n.id}"`)}`;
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
    if (
      a === "dev-toggleV" &&
      el.dataset.key === "ai" &&
      !D().intro6 &&
      !D().ai
    )
      return ask6(
        "开启 Shokz AI？",
        "通过唤醒词或长按音量减键发起提问。可以查询运动数据、控制耳机和播放音乐。可在按键自定义里更改手势。",
        "firstAi",
        "",
        "开启",
      );
    if (a.startsWith("x-")) return act6(a.slice(2), el);
    if (a === "nav" && el.dataset.page === "platforms")
      window.MH_DEVICE.state.platformGroup = "sport";
    if (a.startsWith("v-")) return vAction(a.slice(2), el);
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
            o.kind === "idea"
              ? ideaBy(o.id)
              : o.kind === "note"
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
        for (const item of [
          ...data.notes,
          ...data.tasks,
          ...data.notes.flatMap((n) => n.ideas),
        ]) {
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
        for (const item of [
          ...data.notes,
          ...data.tasks,
          ...data.notes.flatMap((n) => n.ideas),
        ]) {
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
        if (n) {
          n.hiddenFromList = true;
          data.scopes = data.scopes.filter((id) => id !== n.id);
        }
        save();
        ui.overlay = null;
        render(true);
        showToast("已移出随心记列表；运动录音与待办保留");
        break;
      }
      case "nav":
        if (el.closest(".bottom-nav") && ui.page === el.dataset.page) {
          screen
            .querySelector(".app-scroll")
            .scrollTo({
              top: 0,
              behavior: reduced.matches ? "instant" : "smooth",
            });
          break;
        }
        go(el.dataset.page);
        break;
      case "tab":
        go(el.dataset.page, null, true);
        ui.history = [];
        break;
      case "sport":
        go("sportDetail", id);
        break;
      case "note":
        if (ui.newNote === id) ui.newNote = null;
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
      case "sync-single":
        itemSync("task", id);
        break;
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
        go("noteDetail", id);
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
  const D = () => MH_DEVICE.state,
    E = escape,
    X = (a, t, id = "", cls = "vb", more = "") =>
      btn("x-" + a, t, cls, `data-id="${E(id)}" ${more}`),
    OK = (a, t, dis = false, id = "") =>
      X(a, t, id, "vb main wide6", dis ? "disabled" : ""),
    line = (...a) => `<div class="line6">${a.join("")}</div>`,
    wrap = (...a) => `<div class="wrap6">${a.join("")}</div>`,
    pill = (a, t, id, on) =>
      X(a, (on ? "✓ " : "") + E(t), id, "vb" + (on ? " on" : "")),
    sw = (a, on) =>
      X(
        a,
        `<span class="dev-switch ${on ? "on" : ""}"><i></i></span>`,
        "",
        "dev-switch-button",
        `role="switch" aria-checked="${!!on}"`,
      ),
    jump = (a, t, id, sub = "") =>
      X(
        a,
        `<span>${E(t)}${sub ? small(E(sub)) : ""}</span>${icon("next")}`,
        id,
        "jump6",
      ),
    head = (t, r = "") => line(`<b>${t}</b>`, r),
    arr = (ls, f) => ls.map(f).join(""),
    sheet = (title, s) => actionSheet(title, `<div class="inner6">${s}</div>`),
    cancel = btn("close-overlay", "取消", "vb"),
    close6 = (t) => {
      ui.overlay = null;
      MH_DEVICE.save();
      disk(t);
    },
    ask6 = (title, desc, a, id = "", label = "确认") =>
      setOverlay("xask", { title, desc, a, id, label }),
    obj = (id) =>
      id.includes(":")
        ? ideaBy(id)
        : id.startsWith("n")
          ? byNote(id)
          : taskById(id),
    kind6 = (id) =>
      id.includes(":") ? "随想" : id.startsWith("n") ? "随心记" : "待办",
    ideas6 = (ns = data.notes) =>
      ns.flatMap((n) =>
        n.ideas.map((v, i) => ({
          ...v,
          id: n.id + ":" + i,
          note: n.id,
          date: n.date,
          time: n.time,
        })),
      ),
    all6 = () => [
      ...data.tasks,
      ...data.notes,
      ...data.notes.flatMap((n) => n.ideas),
    ];
  const sp6 = [
      "Garmin",
      "Apple Health",
      "Google Health",
      "Strava",
      "华为运动健康",
      "Samsung Health",
    ],
    mu6 = [
      "QQ 音乐",
      "网易云音乐",
      "Spotify",
      "Amazon Music",
      "Apple Music",
      "YouTube Music",
    ],
    ai6 = ["WorkBuddy", "豆包", "Claude", "ChatGPT"],
    bound6 = () => sp6.find((v) => D().bindings[v]),
    scope6 = ["随心记摘要", "随想", "已确认待办", "转写原文"],
    health6 = ["体能训练", "步行与跑步距离", "心率", "骑车距离", "活动能量"],
    isHealth = (p) => p === "Apple Health";
  function platforms6() {
    return pageV(
      "第三方绑定",
      arr(
        [sp6, mu6, ai6],
        (ls, j) =>
          vtitle(["运动平台", "音乐平台", "AI 平台"][j]) +
          box(
            small(
              [
                "同时只使用一个运动数据来源。",
                "绑定后可用 Shokz AI 点歌。",
                "只允许读取你选择的内容，可随时撤销。",
              ][j],
            ) +
              arr(ls, (p) =>
                X(
                  "platform",
                  `<b>${p}</b><small>${D().bindings[p] ? "已绑定" : "去绑定"} ${icon("next")}</small>`,
                  p,
                  "jump6",
                ),
              ),
          ),
      ),
    );
  }
  function platform6() {
    let p = ui.platform || "Garmin",
      on = D().bindings[p],
      ai = ai6.includes(p),
      health = isHealth(p),
      sp = sp6.includes(p),
      choices = ai ? scope6 : health6,
      v = (ui.auth ??= [...(data.auth[p] || [])]),
      old = bound6();
    return pageV(
      p,
      box(
        head(
          on ? "已绑定" : "未绑定",
          sp ? "运动平台" : ai ? "AI 平台" : "音乐平台",
        ) +
          small(
            ai
              ? "授权后，此助手可通过 MCP 读取下方勾选的内容。不会提供录音或第三方运动数据。"
              : health
                ? "在 iPhone 上允许 Shokz 读取所选健康数据，以查看 Apple Watch 的运动。"
                : sp
                  ? "允许 Shokz 读取运动记录，将运动中的随心记与路线和运动数据对应。"
                  : "允许 Shokz 使用你的音乐账号搜索和播放歌曲，不会修改你的会员订阅。",
          ),
      ) +
        (ai || health
          ? box(
              head(
                ai ? "允许读取的内容" : "健康数据读取权限",
                X("allAuth", v.length === choices.length ? "取消全选" : "全选"),
              ) +
                arr(choices, (t) =>
                  X(
                    "auth",
                    `<span>${t}</span>${v.includes(t) ? "☑" : "☐"}`,
                    t,
                    "jump6",
                  ),
                ) +
                small("至少选择一项"),
            )
          : "") +
        (!on && sp && old
          ? small("绑定后将替换 " + old + "，已同步的记录不受影响。")
          : "") +
        (on && sp
          ? box(
              head("如何同步") +
                small(
                  "在设备上开始运动，结束后将记录同步至 " +
                    p +
                    "，再回到「记录」查看。",
                ),
            )
          : "") +
        (on && !ai && !health
          ? ""
          : OK(
              "consent",
              on
                ? "保存权限"
                : health
                  ? "继续授权"
                  : ai
                    ? "绑定并授权"
                    : "前往授权",
              (ai || health) && !v.length,
              p,
            )) +
        (on ? X("revoke", "解除绑定", p, "vb danger wide6") : ""),
    );
  }
  const pairs6 = {
      Garmin: ["骑行", "跑步"],
      "Apple Health": ["跑步", "骑行"],
      "Google Health": ["跑步"],
      Strava: ["骑行", "跑步"],
      华为运动健康: ["跑步", "骑行"],
      "Samsung Health": ["跑步"],
    },
    fields6 = (t) => [
      "累计距离",
      "运动时长",
      t === "跑步" ? "实时配速" : "实时速度",
      "心率",
      t === "跑步" ? "步频" : "海拔",
    ];
  function speech6() {
    let p = (ui.sp6 ??= bound6() || "Garmin"),
      t = (ui.tp6 ??= pairs6[p][0]),
      k = p + t,
      ls = fields6(t),
      v = (ui.prefs ??= [
        ...(data.prefs[k] ||
          ls.slice(t === "跑步" ? 0 : 1, t === "跑步" ? 4 : 5)),
      ]);
    return pageV(
      "运动数据播报",
      box(
        field(
          "运动平台",
          `<select id="platform6">${arr(sp6, (q) => `<option ${q === p ? "selected" : ""} value="${q}">${q}${D().bindings[q] ? " · 已绑定" : ""}</option>`)}</select>`,
        ) +
          wrap(arr(pairs6[p], (q) => pill("sportType", q, q, q === t))) +
          small(
            D().bindings[p]
              ? "使用当前运动的数据。"
              : "可先保存偏好，绑定此平台后使用。",
          ),
      ) +
        box(
          head("播报内容", v.length + " / " + ls.length) +
            arr(ls, (q) =>
              X(
                "pref",
                `<span>${q}</span>${v.includes(q) ? "☑" : "☐"}`,
                q,
                "jump6",
              ),
            ) +
            small(
              v.length
                ? "开启 AI 语音后，说“报一下当前数据”。"
                : "请至少选择一项。",
            ),
        ) +
        OK("savePref", "保存", !v.length, k) +
        box(
          head("播报单位") +
            wrap(
              ["公制", "英制"]
                .map((q) => pill("unit", q, q, D().units === q))
                .join(""),
            ),
        ),
    );
  }
  function words6() {
    return pageV(
      "自定义热词",
      box(
        head("启用个人热词", sw("wordSwitch", data.useWords)) +
          small("开启后，新录音的转写和总结会参考这些词语。关闭后仍能编辑。"),
      ) +
        box(
          line(
            `<input id="new6" maxlength="30" placeholder="人名、地名、专业术语" value="${E(data.words[ui.wedit] || "")}">`,
            X("wordSave", ui.wedit != null ? "保存" : "＋"),
          ) +
            (ui.wedit != null ? X("cancelWord", "取消编辑") : "") +
            arr(data.words, (q, i) =>
              line(
                `<b class="grow">${E(q)}</b>`,
                X("wordEdit", "编辑", i),
                X("wordDel", "删除", i, "vb danger"),
              ),
            ),
        ),
    );
  }
  const filters6 = () => ui.filter[ui.page] || {},
    match6 = (x) => {
      let f = filters6();
      return (
        (!f.start || x.date >= f.start) &&
        (!f.end || x.date <= f.end) &&
        (!f.tags?.length || x.tags?.some((q) => f.tags.includes(q))) &&
        (!f.fav || x.fav) &&
        (!f.status || x.status === f.status) &&
        (!f.type || x.type === f.type) &&
        (!f.source || (x.meeting ? "会议" : "随心记") === f.source) &&
        (!f.link ||
          (ui.page === "records" ? !!x.notes.length : !!x.sport) ===
            (f.link === "yes"))
      );
    },
    toolbar6 = (t) =>
      head(
        t,
        wrap(
          Object.values(filters6()).some((x) =>
            Array.isArray(x) ? x.length : x,
          )
            ? btn("clear-filter", "清除筛选", "vb")
            : "",
          X("filter", icon("filter") + " 筛选"),
        ),
      ),
    tab6 = (body) => ({ header: listHeader(), body, bottom: bottom() });
  function filter6(o) {
    let f = o.f,
      p = ui.page,
      rs = p === "records",
      ns = p === "notes",
      td = p === "todos",
      choose = (k, l, pairs) =>
        vtitle(l) +
        wrap(
          arr([["", "全部"], ...pairs], ([v, t]) =>
            pill("cond", t, k + "|" + v, (f[k] || "") === v),
          ),
        );
    return sheet(
      "筛选",
      line(
        ...["start", "end"].map((k, i) =>
          field(
            i ? "结束日期" : "开始日期",
            `<input data-filter6="${k}" type="date" value="${f[k] || ""}">`,
          ),
        ),
      ) +
        (rs
          ? choose("type", "运动类型", [
              ["run", "跑步"],
              ["bike", "骑行"],
              ["swim", "游泳"],
            ])
          : vtitle("标签 · 可多选") +
            wrap(
              arr(data.tags, (t) => pill("ftag", t, t, f.tags.includes(t))),
            )) +
        (td
          ? choose("source", "来源", [
              ["会议", "会议"],
              ["随心记", "随心记"],
            ]) +
            choose("status", "状态", [
              ["open", "未完成"],
              ["done", "已完成"],
            ])
          : "") +
        (ns || rs
          ? choose("link", rs ? "关联随心记" : "记录场景", [
              ["yes", rs ? "有关联" : "运动中"],
              ["no", rs ? "无关联" : "非运动"],
            ]) + head("只看收藏", sw("ffav", f.fav))
          : "") +
        line(X("resetFilter", "重置"), OK("apply", "应用筛选")),
    );
  }
  function records6() {
    return tab6(
      box(jump("go", "运动总览", "overview")) +
        (!bound6()
          ? box(jump("go", "绑定运动平台", "platforms", "查看设备上的运动记录"))
          : "") +
        toolbar6("运动记录") +
        groupByDate(data.sports.filter(match6), sportCard),
    );
  }
  function notes6() {
    return tab6(
      `<div class="pair6">${jump("go", "全部随想", "ideas", ideas6().length + " 条")}${jump("go", "我的合集", "books", data.books.length + " 个")}</div>` +
        toolbar6("随心记") +
        groupByDate(data.notes.filter(match6), (n) =>
          n.id === "n1" && data.syncStep < 3
            ? box(
                jump(
                  "detail",
                  "录音 · " + n.time,
                  n.id,
                  ["待联网", "同步中", "解析中"][data.syncStep],
                ),
              )
            : `<article class="sixNote" data-a="note" data-id="${n.id}">${line(`<strong class="grow">${E(n.title)}</strong>`, favorite("notes", n), X("menu", "•••", n.id, "more6"))}${small(n.time + "　·　" + n.duration + " 秒　·　" + (n.sport ? "运动中" : "非运动"))}<p>${E(n.summary)}</p>${n.sport ? `<div class="snap6">跑步　${n.km} 公里　${n.pace}/公里　${n.elapsed}</div>` : ""}${wrap(labelsFor(n))}${small(tasksOf(n).filter((t) => t.status === "suggested").length + " 条待确认　·　" + tasksOf(n).filter((t) => t.status !== "suggested").length + " 条已确认　·　" + n.ideas.length + " 条随想")}</article>`,
        ),
    );
  }
  const aiActions6 = (id) =>
    (kind6(id) === "随心记"
      ? [
          ["join", "加入合集"],
          ["edit", "编辑标签"],
        ]
      : [
          ...(kind6(id) === "待办" && obj(id).status !== "suggested"
            ? [["sync", "同步日历"]]
            : []),
          ["edit", "编辑"],
        ]
    ).concat([["remove", "删除"]]);
  function row6(t, global = false) {
    let id = t.id,
      idea = id.includes(":"),
      pending = t.status === "suggested",
      done = t.status === "done",
      multi = ui.batch,
      on = ui.selected.includes(id),
      lead = multi
        ? btn("select-task", on ? "☑" : "☐", "dot6", `data-id="${id}"`)
        : idea
          ? ""
          : btn(
              pending ? "add-task" : "toggle-task",
              pending ? "＋" : done ? "✓" : "",
              "dot6" + (done ? " done" : ""),
              `data-id="${id}" aria-label="${pending ? "确认待办" : done ? "标为未完成" : "标为完成"}"`,
            );
    return `<div class="sw6" data-row6="${id}"><div class="rail6">${multi ? "" : arr(aiActions6(id), ([a, l]) => X(a, l, id, ""))}</div><div class="front6" ${multi ? `data-a="select-task" data-id="${id}"` : ""}>${lead}<div class="grow"><div style="${done ? "text-decoration:line-through;color:gray" : ""}">${E(idea ? t.text : t.title)}</div>${t.due ? small(t.due.replace("T", " ") + (t.synced ? " · 已同步日历" : "")) : ""}${wrap(labelsFor(t))}${global && !multi ? X("src", (t.meeting ? "会议" : "随心记") + " · " + E(t.meeting ? meeting().title : byNote(t.note).title) + " ›", id, "src6") : ""}</div>${multi ? "" : X("menu", "•••", id, "more6")}</div></div>`;
  }
  function ai6block() {
    let ns =
        ui.page === "sportDetail"
          ? sport()
              .notes.map(byNote)
              .filter((n) => n.id !== "n1" || data.syncStep === 3)
          : [note()],
      tasks = ns.flatMap(tasksOf),
      ideas = ideas6(ns),
      pending = tasks.filter((t) => t.status === "suggested"),
      confirmed = tasks
        .filter((t) => t.status !== "suggested")
        .sort((a, b) => a.order - b.order);
    if (!ns.length) return "";
    return (
      vtitle("AI 整理") +
      `<div class="segmented">${arr(
        [
          ["todo", "待办", tasks],
          ["idea", "随想", ideas],
        ],
        ([q, l, x]) =>
          btn(
            "ai-tab",
            l + " " + x.length,
            ui.aiTab === q ? "active" : "",
            `data-tab="${q}"`,
          ),
      )}</div>` +
      (ui.aiTab === "todo"
        ? tasks.length
          ? arr(confirmed, (t) => row6(t)) +
            (pending.length
              ? head("待确认 · " + pending.length, X("all", "全部确认")) +
                arr(pending, (t) => row6(t))
              : "")
          : small("暂无待办")
        : arr(ideas, (t) => row6(t)) || small("暂无随想"))
    );
  }
  function todos6() {
    let m = ui.batch,
      ls = data.tasks
        .filter((t) => ["done", "open"].includes(t.status) && match6(t))
        .sort((a, b) => b.time.localeCompare(a.time));
    return {
      header: m
        ? nav(
            "已选 " + ui.selected.length,
            btn("exit-batch", icon("close")),
            X("allBatch", "全选"),
          )
        : nav("全部待办", undefined, btn("batch", "多选", "vb")),
      body:
        (m
          ? ""
          : box(
              head("自动同步到系统日历", sw("auto", data.autoSync)) +
                small("仅同步已确认且设有时间的待办。"),
            ) + toolbar6("待办事项")) + groupByDate(ls, (t) => row6(t, true)),
      bottom: m
        ? `<div class="batch6">${OK("sync", "同步日历", !ui.selected.length)}${OK("remove", "删除", !ui.selected.length)}</div>`
        : "",
    };
  }
  function edit6(o) {
    let v = o.v,
      k = kind6(o.id),
      n = k === "随心记";
    return sheet(
      n ? "编辑标签" : "编辑" + k,
      (n
        ? ""
        : field(
            k + "内容",
            `<textarea data-edit6="${k === "待办" ? "title" : "text"}" maxlength="300">${E(k === "待办" ? v.title : v.text)}</textarea>`,
          )) +
        (k === "待办"
          ? field(
              "提醒时间",
              `<input type="datetime-local" data-edit6="due" value="${v.due}">`,
            )
          : "") +
        vtitle("选择标签") +
        wrap(arr(data.tags, (t) => pill("tag", t, t, v.tags.includes(t)))) +
        line(
          '<input id="tag6" maxlength="12" placeholder="新标签名称">',
          X("newtag", "新建"),
        ) +
        arr(data.tags.slice(builtins.length), (t) =>
          line(
            `<span class="grow">${E(t)}</span>`,
            X("renameTag", "改名", t),
            X("drop", "删除", t, "vb danger"),
          ),
        ) +
        line(X("menu", "取消", o.id), OK("saveEdit", "保存")),
    );
  }

  const bookInputs = (d) =>
      field(
        "合集名称",
        `<input data-book6="name" maxlength="24" placeholder="如 马拉松备赛" value="${E(d.name)}">`,
      ) +
      field(
        "描述 · 最多 50 字",
        `<textarea data-book6="desc" maxlength="50" placeholder="希望 AI 重点整理什么？">${E(d.desc)}</textarea>`,
      ),
    bookLabel = (b) => `${b.sports.length} 次运动 · ${b.notes.length} 条随心记`,
    linkLabel = "同时添加本次运动关联的随心记",
    newDraft = () => ({ name: "", desc: "", sports: [], notes: [] });
  function bookEdit6() {
    let d = (ui.draft ??= newDraft()),
      ss = ui.pick6 !== "note";
    return pageV(
      d.id ? "编辑合集" : "新建合集",
      box(bookInputs(d)) +
        head("选择内容", small(bookLabel(d))) +
        wrap(
          pill("pickTab", "整次运动", "sport", ss),
          pill("pickTab", "单条随心记", "note", !ss),
        ) +
        box(
          arr(ss ? data.sports : data.notes, (x) => {
            let on = (ss ? d.sports : d.notes).includes(x.id);
            return (
              X(
                "pick",
                `<span>${E(ss ? x.name + " · " + x.km + " 公里" : x.title)}${small(stamp(x) + (ss ? " · " + x.notes.length + " 条随心记" : x.sport ? " · " + bySport(x.sport).name : ""))}</span><strong>${on ? "✓" : "＋"}</strong>`,
                x.id,
                "jump6" + (on ? " picked6" : ""),
              ) +
              (ss && on && x.notes.length
                ? X(
                    "together",
                    (x.notes.every((id) => d.notes.includes(id))
                      ? "☑ "
                      : "☐ ") + linkLabel,
                    x.id,
                    "link6",
                  )
                : "")
            );
          }),
        ) +
        OK("saveBook", "保存合集"),
      X("saveBook", "保存"),
    );
  }
  function book6() {
    let b = book();
    if (!b) return pageV("我的合集", OK("create", "新建合集"));
    let { ns, valid, key } = resolve(b),
      ss = b.sports.map(bySport);
    return pageV(
      "合集详情",
      box(
        head(E(b.name), X("modify", "编辑", b.id)) +
          small(E(b.desc)) +
          small(bookLabel(b)),
      ) +
        box(
          head(
            "AI 概要",
            X(
              "summarize",
              b.result ? "重新生成" : "生成概要",
              "",
              "vb",
              !valid.length && !ss.length ? "disabled" : "",
            ),
          ) +
            (b.result
              ? (b.key !== key ? small("内容有更新，请重新生成。") : "") +
                `<p class="sixResult">${E(b.result)}</p>`
              : small("根据合集描述整理随心记，运动统计单独展示。")) +
            (ss.length
              ? `<div class="snap6">运动统计　${ss.length} 次　${ss.reduce((s, x) => s + x.km, 0).toFixed(1)} 公里　${ss.reduce((s, x) => s + x.minutes, 0)} 分钟</div>`
              : "") +
            (valid.length ? vbtn("export", "导出随心记", "book") : ""),
        ) +
        arr(
          [ss, ns],
          (ls, j) =>
            vtitle((j ? "随心记" : "运动记录") + " · " + ls.length) +
            (ls.length
              ? box(
                  arr(ls, (x) =>
                    line(
                      jump(
                        "detail",
                        j ? x.title : x.name + " · " + x.km + " 公里",
                        x.id,
                        stamp(x),
                      ),
                      X("detach", "移除", x.id),
                    ),
                  ),
                )
              : small("还没有内容")),
        ) +
        X("destroy", "删除合集", b.id, "vb danger wide6"),
    );
  }
  function summarize6(b) {
    let { valid, key } = resolve(b),
      topic = b.desc || b.name,
      parts = [];
    if (!valid.length) {
      b.result = "暂无可整理的随心记，仅显示运动统计。";
      b.key = key;
      return;
    }
    let hints = [
        "补给",
        "配速",
        "训练",
        "心情",
        "装备",
        "跑步",
        "工作",
        "访谈",
        "路线",
        "计划",
        "身体",
        "运动",
      ].filter((w) => topic.includes(w)),
      score = (n) =>
        hints.filter((w) => (n.text + n.title + n.tags.join("")).includes(w))
          .length;
    valid.sort((a, b) => score(b) - score(a));
    let ideas = valid.flatMap((n) => n.ideas.map((i) => i.text)),
      tasks = valid.flatMap(tasksOf).filter((t) => t.status !== "done");
    parts.push("围绕「" + topic + "」整理了 " + valid.length + " 条记录。");
    if (/待办|任务|安排/.test(topic) && tasks.length)
      parts.push(
        "行动清单\n" +
          tasks
            .map(
              (t) =>
                "· " + t.title + (t.status === "suggested" ? "（待确认）" : ""),
            )
            .join("\n"),
      );
    if (/心得|随想|感受|备战|跑感/.test(topic) && ideas.length)
      parts.push("训练心得\n" + ideas.join(" "));
    parts.push("记录回顾\n" + valid.map((n) => n.summary).join(" "));
    if (tasks.length && !/待办|任务|安排/.test(topic))
      parts.push(
        "下一步可关注" +
          tasks
            .slice(0, 2)
            .map((t) => t.title)
            .join("、") +
          "。",
      );
    b.key = key;
    b.result = parts.join("\n\n");
  }
  function overlay6(o) {
    let id = o.id;
    if (o.type === "xask")
      return sheet(
        o.title,
        small(E(o.desc)) + line(cancel, OK(o.a, o.label, false, id)),
      );
    if (o.type === "xfilter") return filter6(o);
    if (o.type === "xmenu")
      return sheet(
        "更多操作",
        arr(aiActions6(id), ([a, l]) => jump(a, l, id)),
      );
    if (o.type === "xedit") return edit6(o);
    if (o.type === "xrename")
      return sheet(
        "重命名自建标签",
        `<input id="rename6" value="${E(id)}" maxlength="12">` +
          small("所有已使用这个标签的内容将一起更新。") +
          line(X("returnEdit", "返回"), OK("doRename", "保存")),
      );
    if (o.type === "xdrop")
      return sheet(
        "删除「" + id + "」？",
        small("所有随心记、待办和随想都会移除这个标签。内容本身会保留。") +
          line(X("returnEdit", "取消"), OK("doDrop", "确认删除")),
      );
    if (o.type === "xjoin" || o.type === "xcreate") {
      let s = bySport(id);
      return sheet(
        o.type === "xjoin" ? "加入合集" : "新建合集",
        `<div class="quick6">${o.type === "xjoin" ? (s?.notes.length ? X("include", (o.include ? "☑ " : "☐ ") + linkLabel, id, "link6") : "") + arr(data.books, (b) => jump("append", b.name, b.id, (b.sports.includes(id) || b.notes.includes(id) ? "已加入 · " : "") + bookLabel(b))) + OK("quickNew", "＋ 新建合集") : X("quickBack", "‹ 返回选择") + bookInputs(o.d) + OK("quickSave", "保存")}</div>`,
      );
    }
    if (o.type === "xcal" || o.type === "todo-intro")
      return sheet(
        "允许访问系统日历？",
        small(
          "授权后，将自动同步有提醒时间的已确认待办。你可以随时关闭自动同步，改为手动添加。",
        ) +
          line(
            btn("close-overlay", "暂不允许", "vb"),
            OK("allow", "允许并开启"),
          ),
      );
    if (o.type === "xsync")
      return sheet(
        "同步到系统日历",
        small(
          "已选 " +
            o.ids.length +
            " 条，可同步 " +
            o.ids.filter((q) => taskById(q).due).length +
            " 条。未设置提醒时间的将跳过。",
        ) + line(cancel, OK("doSync", "确认同步")),
      );
  }
  function act6(a, el) {
    const id = el.dataset.id,
      o = ui.overlay,
      d = ui.draft,
      b = book(),
      q = D(),
      val = (k) => $(k)?.value.trim(),
      dedup = (a) => [...new Set(a)],
      warn = showToast;
    switch (a) {
      case "go":
        return go(id);
      case "taught":
        data.taught = true;
        save();
        return go("notes");
      case "platform":
        ui.platform = id;
        ui.auth = null;
        return go("platformDetail");
      case "auth":
        ui.auth = flip(ui.auth, id);
        break;
      case "allAuth": {
        let ls = isHealth(ui.platform) ? health6 : scope6;
        ui.auth = ui.auth.length === ls.length ? [] : ls.slice();
        break;
      }
      case "consent":
        if (!q.login || !q.network) return warn("请先登录并连接网络");
        return ask6(
          isHealth(id) ? "健康数据访问" : id + " 授权",
          isHealth(id) || ai6.includes(id)
            ? "允许读取 " +
                ui.auth.join("、") +
                "？" +
                (isHealth(id) && bound6() && bound6() !== id
                  ? "将替换 " + bound6()
                  : "")
            : sp6.includes(id)
              ? "同意将运动记录同步至 Shokz" +
                (bound6() ? "，替换 " + bound6() : "") +
                "？"
              : "允许 Shokz 使用当前账号搜索歌曲和控制播放？",
          "grant",
          id,
          "允许",
        );
      case "grant":
        if (sp6.includes(id)) sp6.forEach((p) => (q.bindings[p] = false));
        q.bindings[id] = true;
        data.auth[id] = ui.auth.slice();
        ui.sp6 = ui.tp6 = ui.prefs = null;
        return close6("授权已保存");
      case "revoke":
        return ask6(
          "解除与 " + id + " 的绑定？",
          "停止后续访问，保留已同步到 App 的记录。",
          "revoked",
          id,
          "解除绑定",
        );
      case "revoked":
        q.bindings[id] = false;
        delete data.auth[id];
        ui.auth = [];
        return close6("已解除绑定");
      case "sportType":
        ui.tp6 = id;
        ui.prefs = null;
        break;
      case "pref":
        ui.prefs = flip(ui.prefs, id);
        break;
      case "savePref":
        data.prefs[id] = [...ui.prefs];
        return disk("已保存 " + ui.sp6 + " 的" + ui.tp6 + "播报");
      case "unit":
        q.units = id;
        break;
      case "firstAi":
        D().ai = true;
        D().intro6 = true;
        return close6("已开启 AI 语音");
      case "wordSwitch":
        data.useWords = !data.useWords;
        break;
      case "wordSave": {
        let t = val("#new6");
        if (
          !t ||
          data.words.some(
            (v, i) => i !== ui.wedit && v.toLowerCase() === t.toLowerCase(),
          )
        )
          return warn("请输入不重复的词语");
        data.words[ui.wedit ?? data.words.length] = t;
        ui.wedit = null;
        return disk("已保存，下次处理录音时生效");
      }
      case "wordEdit":
        ui.wedit = +id;
        render(true);
        $("#new6").focus();
        return;
      case "cancelWord":
        ui.wedit = null;
        break;
      case "wordDel":
        return ask6("删除热词？", data.words[id], "delWord", id, "删除");
      case "delWord":
        data.words.splice(+id, 1);
        ui.wedit = null;
        return close6("热词已删除");
      case "filter":
        return setOverlay("xfilter", {
          f: { tags: [], ...structuredClone(filters6()) },
        });
      case "resetFilter":
        o.f = { tags: [] };
        break;
      case "ftag":
        o.f.tags = flip(o.f.tags, id);
        break;
      case "ffav":
        o.f.fav = !o.f.fav;
        break;
      case "cond": {
        let [k, v] = id.split("|");
        o.f[k] = v;
        break;
      }
      case "apply":
        if (o.f.start && o.f.end && o.f.start > o.f.end)
          return warn("结束日期不能早于开始日期");
        ui.filter[ui.page] = o.f;
        ui.overlay = null;
        return render();
      case "all":
        return addTasks(
          (ui.page === "sportDetail"
            ? sport()
                .notes.map(byNote)
                .filter((n) => n.id !== "n1" || data.syncStep === 3)
            : [note()]
          ).flatMap(tasksOf),
        );
      case "menu":
        return setOverlay("xmenu", { id });
      case "src": {
        let t = obj(id);
        return t.meeting
          ? go("meetingDetail", t.meeting)
          : go("noteDetail", t.note || id.split(":")[0]);
      }
      case "edit":
        return setOverlay("xedit", { id, v: structuredClone(obj(id)) });
      case "tag":
        o.v.tags = flip(o.v.tags, id);
        break;
      case "newtag": {
        let v = val("#tag6");
        if (!uniqueLabel(v)) return warn("请填写不重复的标签");
        data.tags.push(v);
        o.v.tags.push(v);
        break;
      }
      case "drop":
      case "renameTag":
        return setOverlay(a === "drop" ? "xdrop" : "xrename", { id, prev: o });
      case "returnEdit":
        ui.overlay = o.prev;
        break;
      case "doRename":
      case "doDrop": {
        let v = a === "doDrop" ? "" : val("#rename6");
        if (builtins.includes(o.id)) return;
        if (a === "doRename" && !uniqueLabel(v, o.id))
          return warn("请填写不重复的标签");
        for (let x of [...all6(), data, o.prev.v, ...Object.values(ui.filter)])
          if (x.tags)
            x.tags = x.tags.map((t) => (t === o.id ? v : t)).filter(Boolean);
        ui.overlay = o.prev;
        break;
      }
      case "saveEdit": {
        let t = obj(o.id),
          v = o.v,
          k = kind6(o.id);
        if (k === "待办") {
          if (!v.title.trim()) return warn("请输入待办内容");
          if (t.title !== v.title || t.due !== v.due)
            v.synced = !!(data.autoSync && v.due && v.status !== "suggested");
        }
        if (k === "随想" && !v.text.trim()) return warn("请输入随想内容");
        Object.assign(t, v);
        return close6("已保存");
      }
      case "auto":
        if (!data.calendar) return setOverlay("xcal");
        data.autoSync = !data.autoSync;
        break;
      case "sync": {
        let ids = id ? [id] : ui.selected.slice();
        if (!ids.some((q) => taskById(q).due))
          return warn("请先编辑待办，设置提醒时间");
        return setOverlay(data.calendar ? "xsync" : "xcal", { ids });
      }
      case "allow":
        data.calendar = data.autoSync = true;
        data.tasks
          .filter((t) => t.status === "open" && t.due)
          .forEach((t) => (t.synced = true));
        if (!o.ids) return close6("已开启自动同步");
      case "doSync":
        o.ids
          .map(taskById)
          .filter((t) => t.due)
          .forEach((t) => (t.synced = true));
        ui.batch = false;
        ui.selected = [];
        return close6("已同步有时间的待办");
      case "allBatch": {
        let ls = data.tasks
          .filter((t) => ["done", "open"].includes(t.status) && match6(t))
          .map((t) => t.id);
        ui.selected = ui.selected.length === ls.length ? [] : ls;
        break;
      }
      case "remove":
        if (!id || kind6(id) === "待办")
          return setOverlay("delete", { ids: id ? [id] : ui.selected.slice() });
        return ask6(
          "删除这条" + kind6(id) + "？",
          id.includes(":")
            ? "原始转写和随心记标签不变。"
            : "录音、随想及待办将一并删除，并从相关运动和合集中移除。",
          "deleteItem",
          id,
          "删除",
        );
      case "deleteItem":
        if (id.includes(":")) {
          let [n, i] = id.split(":");
          byNote(n).ideas.splice(+i, 1);
        } else {
          data.notes = data.notes.filter((n) => n.id !== id);
          data.tasks = data.tasks.filter((t) => t.note !== id);
          for (let x of [...data.sports, ...data.books])
            x.notes = x.notes.filter((v) => v !== id);
          ui.note = data.notes[0]?.id;
          ui.ex = null;
        }
        return close6("已删除");
      case "join":
        return setOverlay("xjoin", { id, include: true });
      case "include":
        o.include = !o.include;
        break;
      case "quickNew":
        o.type = "xcreate";
        o.d = newDraft();
        break;
      case "quickBack":
        o.type = "xjoin";
        break;
      case "quickSave":
      case "saveBook": {
        let t = a === "quickSave" ? o.d : d;
        t.name = t.name.trim();
        if (
          !t.name ||
          data.books.some((x) => x.id !== t.id && x.name === t.name)
        )
          return warn("请填写不重复的合集名称");
        let fresh = !t.id;
        if (fresh) {
          t.id = "b" + data.nextBook++;
          data.books.unshift(t);
        } else
          Object.assign(
            data.books.find((x) => x.id === t.id),
            t,
          );
        if (a === "quickSave") {
          o.type = "xjoin";
          return disk("已创建，请选择要加入的合集");
        }
        ui.bookId = t.id;
        ui.draft = null;
        save();
        if (fresh) return go("book", null, true);
        return back();
      }
      case "append": {
        let t = data.books.find((x) => x.id === id),
          s = bySport(o.id);
        if (s) {
          t.sports = dedup([...t.sports, o.id]);
          if (o.include) t.notes = dedup([...t.notes, ...s.notes]);
        } else t.notes = dedup([...t.notes, o.id]);
        return close6("已加入「" + t.name + "」");
      }
      case "book":
        ui.bookId = id;
        return go("book");
      case "create":
      case "modify":
        ui.pick6 = "sport";
        ui.draft = id ? structuredClone(b) : newDraft();
        return go("bookEdit");
      case "pickTab":
        ui.pick6 = id;
        break;
      case "pick":
        if (bySport(id)) {
          d.sports = flip(d.sports, id);
          if (d.sports.includes(id))
            d.notes = dedup([...d.notes, ...bySport(id).notes]);
        } else d.notes = flip(d.notes, id);
        break;
      case "together": {
        let ns = bySport(id).notes;
        d.notes = ns.every((v) => d.notes.includes(v))
          ? d.notes.filter((v) => !ns.includes(v))
          : dedup([...d.notes, ...ns]);
        break;
      }
      case "detail":
        return go(bySport(id) ? "sportDetail" : "noteDetail", id);
      case "detach":
        return ask6(
          "从合集移除？",
          "仅移除所选内容，其他记录和原始内容均保留。",
          "detached",
          id,
          "移除",
        );
      case "detached":
        b.notes = b.notes.filter((v) => v !== id);
        b.sports = b.sports.filter((v) => v !== id);
        return close6("已移除");
      case "summarize":
        summarize6(b);
        return disk("概要已更新");
      case "destroy":
        return ask6(
          "删除合集？",
          "其中的运动记录及随心记会保留。",
          "destroyed",
          id,
          "删除",
        );
      case "destroyed":
        data.books = data.books.filter((x) => x.id !== id);
        save();
        return go("books", null, true);
    }
    let sc = $(".app-sheet")?.scrollTop;
    MH_DEVICE.save();
    disk();
    if (sc && $(".app-sheet")) $(".app-sheet").scrollTop = sc;
  }
  root.addEventListener("input", (e) => {
    let v = e.target,
      k = v.dataset,
      o = ui.overlay;
    if (k.edit6) o.v[k.edit6] = v.value;
    if (k.book6) (o?.d || ui.draft)[k.book6] = v.value;
    if (k.filter6) o.f[k.filter6] = v.value;
  });
  root.addEventListener("change", (e) => {
    if (e.target.id === "platform6") {
      ui.sp6 = e.target.value;
      ui.tp6 = ui.prefs = null;
      render(true);
    }
  });
  const pages6 = {
    notes: notes6,
    records: records6,
    platforms: platforms6,
    platformDetail: platform6,
    words: words6,
    voiceSettings: speech6,
    ideas: () =>
      pageV(
        "全部随想",
        toolbar6("随想") +
          groupByDate(ideas6().filter(match6), (t) => row6(t, true)),
      ),
    todos: todos6,
    book: book6,
    bookEdit: bookEdit6,
    books: () =>
      pageV(
        "我的合集",
        OK("create", "＋ 新建合集") +
          arr(data.books, (b) =>
            box(jump("book", b.name, b.id, bookLabel(b)) + small(E(b.desc))),
          ),
      ),
  };
  let eventTarget,
    gesture,
    pressTimer,
    suppressClickUntil = 0;
  root.addEventListener("pointerdown", (e) => {
    clearTimeout(pressTimer);
    suppressClickUntil = 0;
    let r = e.target.closest(".sw6");
    root.querySelectorAll(".sw6.open6").forEach((x) => {
      if (r !== x) x.classList.remove("open6");
    });
    if (!r || ui.batch || e.target.closest(".rail6")) return;
    const face = r.querySelector(".front6");
    gesture = {
      r,
      face,
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      open: r.classList.contains("open6"),
      width: r.querySelector(".rail6")?.offsetWidth || 0,
      scale: r.getBoundingClientRect().width / r.offsetWidth,
    };
    if (e.target.closest(".front6")) e.target.setPointerCapture?.(e.pointerId);
    if (ui.page === "todos")
      pressTimer = setTimeout(() => {
        ui.batch = true;
        ui.selected = [r.dataset.row6];
        gesture = null;
        suppressClickUntil = Date.now() + 700;
        render(true);
      }, 520);
  });
  document.addEventListener("pointermove", (e) => {
    const g = gesture;
    if (!g || e.pointerId !== g.id) return;
    const dx = (e.clientX - g.x) / g.scale,
      dy = (e.clientY - g.y) / g.scale;
    if (Math.abs(dx) + Math.abs(dy) <= 6 && !g.tracking) return;
    clearTimeout(pressTimer);
    if (!g.tracking && Math.abs(dy) > Math.abs(dx)) {
      gesture = null;
      return;
    }
    g.tracking = true;
    g.dx = dx;
    const x = (g.open ? -g.width : 0) + dx;
    g.face.style.transition = "none";
    g.face.style.transform =
      "translate3d(" + Math.min(0, Math.max(-g.width, x)) + "px,0,0)";
  });
  for (const ev of ["pointerup", "pointercancel"])
    document.addEventListener(ev, (e) => {
      const g = gesture;
      if (!g || e.pointerId !== g.id) return;
      clearTimeout(pressTimer);
      gesture = null;
      if (!g.tracking) return;
      if (ev === "pointerup" && Math.abs(g.dx) > 34)
        g.r.classList.toggle("open6", g.dx < 0);
      g.face.style.transition = "";
      g.face.style.transform = "";
      suppressClickUntil = Date.now() + 400;
    });
  root.addEventListener("contextmenu", (e) => {
    if (e.target.closest(".sw6")) e.preventDefault();
  });

  function lab6() {
    let q = D(),
      g = $("#lab6"),
      sel = (k, v, ls) =>
        `<select id="${k}" aria-label="${{ sync6: "随心记同步状态", connection6: "设备连接状态", region6: "地区", quality6: "录音状态", test6: "固件升级条件" }[k]}">${arr(ls, (t, j) => `<option value="${j}" ${j === v ? "selected" : ""}>${t}</option>`)}</select>`;
    g.innerHTML =
      "<i>演示状态</i>" +
      sel("sync6", data.syncStep === 3 && data.readNew ? 4 : data.syncStep, [
        "待联网",
        "同步中",
        "解析中",
        "新增 1 条",
        "已读",
      ]) +
      sel("connection6", q.connection === "connected" ? 0 : 1, [
        "已连接",
        "未连接",
      ]) +
      (ui.page === "firmware"
        ? sel(
            "test6",
            ["正常", "AI 交互中", "录制中", "未同步录音"].indexOf(q.test),
            ["正常", "AI 交互中", "录制中", "未同步录音"],
          )
        : sel("region6", q.region === "国内" ? 0 : 1, ["国内", "海外"]));
    if (ui.page === "noteDetail")
      g.innerHTML =
        g.innerHTML.split('<select id="region6"')[0] +
        sel("quality6", ui.empty6 === note()?.id ? 1 : 0, [
          "有效录音",
          "无有效内容",
        ]);
    g.onchange = (e) => {
      let n = +e.target.value;
      switch (e.target.id) {
        case "quality6":
          ui.empty6 = n ? note()?.id : null;
          break;
        case "sync6":
          data.syncStep = Math.min(3, n);
          q.network = n !== 0;
          data.readNew = n === 4;
          break;
        case "connection6":
          q.connection = n ? "disconnected" : "connected";
          if (!n) q.bound = true;
          break;
        case "test6":
          q.test = e.target.selectedOptions[0].text;
          break;
        case "region6":
          q.region = n ? "海外" : "国内";
          q.wake = n ? "Hello Shokz" : "嘿韶音";
          break;
      }
      MH_DEVICE.save();
      disk();
    };
  }

  root.addEventListener("submit", (e) => {
    e.preventDefault();
    if (e.target.id === "task-form") handle("save-task", e.target);
    if (e.target.id === "filter-form") handle("apply-filter", e.target);
    if (e.target.id === "new-tag-form") handle("create-tag", e.target);
  });
  root.addEventListener("click", (e) => {
    if (consumeGesture(e) || Date.now() < suppressClickUntil) {
      e.preventDefault();
      return;
    }
    const front = e.target.closest(".swipe-front"),
      wrap = front?.closest(".swipe-open");
    if (wrap && !e.target.closest("button")) {
      wrap.classList.remove("swipe-open");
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
    prepareV3();
    hydrateLabels();
    ui = initialUI();
    const strip = screen.querySelector(".dev-modes");
    if (strip) strip.scrollLeft = 0;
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
    bottom,
    escape,
    metric,
    data: () => data,
    ui: () => ui,
  });
  window.MH_MAP?.init({
    escape,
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
