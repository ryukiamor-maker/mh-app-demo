/* Device-side UX prototype. Read from the 1113 requirement workbook and updated Figma.
   No hardware, account authorisation, real calendar, sound or cloud request is made. */
(() => {
  "use strict";
  let api;
  const esc = (x) =>
    String(x ?? "").replace(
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
  const speechItems = [
    "累计距离",
    "累计时长",
    "实时配速",
    "卡路里消耗",
    "实时海拔",
    "实时心率",
    "实时步频",
  ];
  const defaults = () => ({
    systemMsg: true,
    operationMsg: true,
    bound: true,
    connection: "connected",
    login: true,
    network: true,
    ...initDevice(),
    battery: 80,
    dolby: false,
    eq: "标准",
    bands: [0, 0, 0, 0, 0],
    customName: "我的音效 1",
    metro: { enabled: false, bpm: 180, volume: 7, tone: "音色一" },
    voice: {
      volume: "中",
      language: "简体中文",
      items: ["累计距离", "累计时长", "实时心率"],
    },
    buttons: {
      双击: "下一首",
      三击: "上一首",
      长按: "随心记",
      "短按＋长按": "节拍器开关",
      音量减键长按: "Shokz AI",
    },
    dual: true,
    ringing: false,
    firmware: "1.0.0",
    firmwareStatus: "idle",
    summary: "success",
    summaryAttempt: 0,
    platformGroup: "sport",
    platform: "Garmin",
    region: "国内",
    bindings: {
      Garmin: true,
      "Apple Health": false,
      Spotify: false,
      QQ音乐: false,
    },
    musicPlaying: false,
    musicVolume: 50,
    track: 0,
    guide: "耳机操作",
    overlay: null,
    formatDone: false,
  });

  const sportsV = [
    "Garmin",
    "Apple Health",
    "Google Health",
    "Strava",
    "华为运动健康",
    "Samsung Health",
  ];
  const phases = ["待联网", "同步中", "解析中", "已完成"];
  function initDevice() {
    return {
      deviceName: "OpenRun Pro 3 by Shokz",
      power: "1 小时",
      adaptive: false,
      ai: false,
      wake: "嘿韶音",
      lang: "简体中文",
      sportV: "跑步",
      units: "公制",
      os: "Android",
      test: "正常",
      slot: 0,
      sets: [
        { name: "我的音效 1", bands: [0, 0, 0, 0, 0] },
        { name: "我的音效 2", bands: [0, 0, 0, 0, 0] },
      ],
      history: ["我的电脑", "平板"],
      second: "我的电脑",
      fields: {
        跑步: speechItems.slice(),
        骑行: [
          "累计距离",
          "累计时长",
          "实时速度",
          "卡路里消耗",
          "实时海拔",
          "实时心率",
        ],
      },
    };
  }
  function opt(k, arr) {
    return `<div class="dev-options">${arr.map((v) => b("assign", esc(v), state[k] === v ? "selected" : "", `data-key="${k}" data-value="${esc(v)}"`)).join("")}</div>`;
  }
  const lineV = (label, k) =>
    `<div class="dev-setting-line"><b>${label}</b>${switchButton(label, state[k], "toggleV", `data-key="${k}"`)}</div>`;
  const sportBound = () => sportsV.find((p) => state.bindings[p]);
  function aiVoice() {
    return page(
      "Shokz AI",
      card(
        lineV("AI 语音", "ai") +
          hint(
            state.ai
              ? "长按音量减键或使用唤醒词。按键可自定义。"
              : "开启后可通过耳机查询运动数据、控制设备和点歌。",
          ),
      ) +
        card(
          title("唤醒词 · " + state.region) +
            opt(
              "wake",
              state.region === "国内"
                ? ["嘿韶音", "Hey Shokz", "Hello Shokz"]
                : ["Hey Shokz", "Hello Shokz"],
            ) +
            title("播报语言") +
            opt("lang", languages),
        ) +
        card(
          row(
            "运动数据播报",
            sportBound() || "尚未连接",
            "go",
            goto("voiceSettings"),
          ) +
            row(
              "音乐平台",
              "按地区选择",
              "go",
              goto("platforms", 'data-group="music"'),
            ) +
            row("按键自定义", "", "go", goto("buttonSettings")) +
            row("App 保护权限引导", "", "go", goto("backgroundV")),
        ) +
        hint("可在按键自定义中更改唤醒方式。此不会启动麦克风。"),
    );
  }
  function backgroundV() {
    return page(
      "App 保护权限引导",
      card(
        opt("os", ["Android", "iOS", "鸿蒙"]) +
          title("保持语音功能可用") +
          hint(
            {
              Android: "在系统应用设置中查看电池优化和自启动限制。",
              iOS: "检查蓝牙权限和后台刷新设置，避免主动结束应用。",
              鸿蒙: "检查应用启动管理及后台运行权限。",
            }[state.os],
          ) +
          hint("各系统与机型的设置可能不同。此处只指引，不修改系统设置。"),
      ),
    );
  }
  function promptV() {
    return page(
      "耳机提示音",
      card(
        title("提示音音量") +
          options(["低", "中", "高"], state.voice.volume, "voice-volume") +
          title("耳机内置语言") +
          options(languages, state.voice.language, "language") +
          hint("更换后只保留新语言。"),
      ),
    );
  }
  function voiceV() {
    let sp = state.sportV,
      arr = state.fields[sp],
      all =
        sp === "跑步"
          ? speechItems
          : [
              "累计距离",
              "累计时长",
              "实时速度",
              "卡路里消耗",
              "实时海拔",
              "实时心率",
            ];
    return page(
      "运动数据播报",
      card(
        row(
          "数据来源",
          sportBound() || "去绑定",
          "go",
          goto("platforms", 'data-group="sport"'),
        ) +
          row("AI 播报语言", state.lang, "go", goto("aiVoice")) +
          hint(
            !sportBound()
              ? "尚未绑定，实时播报不可用。"
              : !state.ai
                ? "请先开启 Shokz AI。可提前配置内容。"
                : "仅播报平台返回的有效指标。",
          ),
      ) +
        card(
          opt("units", ["公制", "英制"]) +
            opt("sportV", ["跑步", "骑行"]) +
            title("综合播报顺序") +
            hint("点击指标切换是否播报，用箭头调整顺序。") +
            [...arr, ...all.filter((v) => !arr.includes(v))]
              .map(
                (v, j) =>
                  `<div class="vbar">${b("fieldV", (arr.includes(v) ? j + 1 + "  " : "＋ ") + v, arr.includes(v) ? "vb on grow" : "vb grow", `data-value="${v}"`)}${j < arr.length ? b("order", "↑", "vb", `data-value="${j}" data-d="-1" ${j ? "" : "disabled"}`) + b("order", "↓", "vb", `data-value="${j}" data-d="1" ${j === arr.length - 1 ? "disabled" : ""}`) : ""}</div>`,
              )
              .join(""),
        ),
    );
  }
  function devInfoV() {
    return page(
      "设备信息",
      card(
        `<label class="dev-input-label">设备名称<input id="nameV" value="${esc(state.deviceName)}"></label>` +
          secondary("renameV", "保存名称") +
          `<dl class="dev-facts"><div><dt>产品型号</dt><dd>OpenRun Pro 3</dd></div><div><dt>电量</dt><dd>${canControl() ? state.battery + "%" : "未知"}</dd></div><div><dt>固件</dt><dd>${state.firmware}</dd></div><div><dt>MAC 地址</dt><dd>02:00:00:00:00:03</dd></div></dl>`,
      ) +
        card(
          title("自动关机") +
            opt("power", ["关闭", "0.5 小时", "1 小时", "2 小时"]),
        ),
    );
  }
  function dualV() {
    return page(
      "双设备连接",
      card(
        `<div class="dev-setting-line"><b>同时连接两台设备</b>${switchButton("双设备连接", state.dual, "dual")}</div>` +
          hint("我的手机 · 主设备，无法在此断开。"),
      ) +
        card(
          title("配对记录") +
            state.history
              .map(
                (v) =>
                  `<div class="vbar"><b class="grow">${v}</b>${b("second", state.second === v && state.dual ? "断开" : "连接", "vb", `data-value="${v}"`)}${state.second !== v || !state.dual ? b("forget", "删除", "vb danger", `data-value="${v}"`) : ""}</div>`,
              )
              .join(""),
        ),
    );
  }
  function statusV() {
    let d = api.data(),
      k = state.network ? d.syncStep : 0;
    if (!state.login)
      return page("随心记", primary("login-summary", "登录后查看"));
    return page(
      "随心记同步",
      card(
        title(phases[k]) +
          hint(
            [
              "已暂存可读原声，恢复网络后自动提交。",
              "正从耳机接收原声。中断后按原编号续传。",
              "正在转写并整理，处理延迟时会自动重试。",
              d.readNew
                ? "同步完成，可查看随心记列表。"
                : "新增 1 条随心记，查看完整内容和待确认事项。",
            ][k],
          ) +
          (k === 3
            ? d.readNew
              ? primary("open-notes", "查看全部随心记")
              : primary("new-note", "查看新增随心记")
            : k === 0
              ? primary("onlineV", "恢复网络")
              : primary("nextV", "进入下一阶段")),
      ) +
        card(
          row(
            "随心记教学",
            d.taught ? "已完成" : "未完成",
            "go",
            goto("tutorialV"),
          ) +
            row(
              "自定义热词",
              d.useWords ? "开启" : "关闭",
              "go",
              goto("words"),
            ),
        ) +
        title("同步阶段") +
        options(phases, phases[k], "phaseV") +
        hint("仅切换示例的处理阶段，不会新增重复记录。"),
    );
  }
  function tutorialV() {
    return page(
      "随心记教学",
      card(
        title("用耳机记录") +
          hint(
            "完成教学后，长按已配置的随心记按键开始，再按一次结束并保存。脱机也能按键录音。",
          ) +
          title("连接后回顾") +
          hint(
            "重连手机后自动同步。没网时先保存原声，联网后再整理。点击新记录回听和核对待办。",
          ),
      ) +
        primary(
          "teachV",
          api.data().taught ? "重新体验首次教学" : "完成教学并保存录音",
        ) +
        secondary("go", "查看同步进度", goto("deviceSummary")),
    );
  }
  function handleV(action, d) {
    const dat = api.data(),
      arr = state.fields[state.sportV];
    switch (action) {
      case "assign":
        state[d.key] = d.value;
        break;
      case "toggleV":
        state[d.key] = !state[d.key];
        break;
      case "renameV": {
        let v = document.querySelector("#nameV").value.trim();
        if (!v) return api.showToast("请填写设备名称");
        state.deviceName = v;
        break;
      }
      case "second":
        if (!requireConnected()) return;
        if (!state.dual) return api.showToast("请先开启双设备连接");
        state.second = state.second === d.value ? "" : d.value;
        break;
      case "forget":
        state.history = state.history.filter((v) => v !== d.value);
        if (state.second === d.value) state.second = "";
        break;
      case "fieldV":
        if (arr.includes(d.value)) {
          if (arr.length === 1) return api.showToast("至少保留一项");
          arr.splice(arr.indexOf(d.value), 1);
        } else arr.push(d.value);
        break;
      case "order": {
        let k = +d.value,
          j = k + +d.d;
        [arr[k], arr[j]] = [arr[j], arr[k]];
        break;
      }
      case "teachV":
        dat.taught = !dat.taught;
        if (dat.taught) {
          dat.readNew = false;
          dat.syncStep = state.network ? 1 : 0;
          window.MH_DEMO.save();
          return api.go("deviceSummary");
        }
        break;
      case "phaseV":
        dat.readNew = false;
        dat.syncStep = phases.indexOf(d.value);
        state.network = !!dat.syncStep;
        break;
      case "nextV":
        dat.syncStep = Math.min(3, dat.syncStep + 1);
        break;
      case "onlineV":
        state.network = true;
        dat.syncStep = 2;
        break;
      case "slotV":
        state.slot = +d.value;
        state.customName = state.sets[state.slot].name;
        state.bands = state.sets[state.slot].bands.slice();
        save();
        return api.go("customEq");
      case "allowDolby":
        state.dolby = true;
        if (!modes.slice(0, 4).includes(state.eq)) state.eq = "标准";
        state.overlay = null;
        break;
      default:
        return api.showToast("当前为操作");
    }
    window.MH_DEMO.save();
    render();
  }

  let state,
    eqDraft = null;
  try {
    state = JSON.parse(localStorage.getItem("mh-device-demo-v6")) || defaults();
  } catch {
    state = defaults();
  }
  state.overlay = null;
  const connectionLabels = {
    connected: "已连接",
    disconnected: "未连接",
    connecting: "连接中",
    failed: "连接失败",
  };
  const modes = [
    "标准",
    "听书",
    "低音增强",
    "大音量",
    "纯骨导",
    "隐私保护",
    "自定义",
  ];
  const tracks = ["示例歌曲 A", "示例歌曲 B", "示例歌曲 C"];
  const tones = ["音色一", "音色二", "音色三"];
  const languages = [
    "简体中文",
    "English",
    "한국어",
    "日本語",
    "Français",
    "Deutsch",
    "Español",
  ];
  function save() {
    const copy = { ...state, overlay: null, ringing: false };
    try {
      localStorage.setItem("mh-device-demo-v6", JSON.stringify(copy));
    } catch {}
  }
  const b = (a, html, cls = "", attrs = "") =>
    api.btn("dev-" + a, html, cls, attrs);
  const i = (n) => api.icon(n);
  const goto = (page, attrs = "") => `data-page="${page}" ${attrs}`;
  const primary = (a, text, attrs = "") => b(a, text, "dev-primary", attrs);
  const secondary = (a, text, attrs = "") => b(a, text, "dev-secondary", attrs);
  const hint = (text, cls = "") => `<p class="dev-hint ${cls}">${text}</p>`;
  const title = (text) => `<h3 class="dev-section-title">${text}</h3>`;
  const card = (html) => `<section class="dev-card">${html}</section>`;
  const row = (label, value, action = "go", attrs = "") =>
    b(
      action,
      `<span>${label}</span><span class="dev-row-value">${value ? `<small>${value}</small>` : ""}${i("next")}</span>`,
      "dev-row",
      attrs,
    );
  const switchButton = (name, on, action, attrs = "") =>
    b(
      action,
      `<span class="dev-switch ${on ? "on" : ""}" aria-hidden="true"><i></i></span>`,
      "dev-switch-button",
      `aria-label="${name}" role="switch" aria-checked="${on}" ${attrs}`,
    );
  const options = (items, current, action, key = "value") =>
    `<div class="dev-options">${items.map((x) => b(action, esc(x), x === current ? "selected" : "", `data-${key}="${esc(x)}" aria-pressed="${x === current}"`)).join("")}</div>`;
  const slider = (label, value, field, min = 0, max = 100, unit = "%") =>
    `<label class="dev-slider"><span>${label}<b>${value}${unit}</b></span><input type="range" min="${min}" max="${max}" value="${value}" data-dev-field="${field}" aria-label="${label}"><small>${min}${unit}<span>${max}${unit}</span></small></label>`;
  const canControl = () => state.bound && state.connection === "connected";
  function requireConnected() {
    if (canControl()) return true;
    api.showToast("请先连接耳机。");
    return false;
  }
  function render(keep = true) {
    save();
    api.render(keep);
  }
  function page(name, body, extra = {}) {
    return {
      header: api.nav(name),
      body: `<div class="device-page">${body}</div>`,
      ...extra,
      floating: overlay(),
    };
  }
  function home() {
    const ready = canControl();
    let summaryNote = !state.login
      ? "请登录"
      : !state.network
        ? "待联网"
        : api.data().syncStep === 3
          ? api.data().readNew
            ? "已完成，查看记录"
            : "新增 1 条，点击查看"
          : phases[api.data().syncStep];
    const soundLabel =
      (state.dolby ? "杜比 + " : "") +
      (state.eq === "自定义"
        ? esc(state.sets[state.activeSlot || 0].name)
        : state.eq);
    return {
      header: api.nav(
        b(
          "go",
          (state.deviceName === "OpenRun Pro 3 by Shokz"
            ? "MH"
            : esc(state.deviceName.slice(0, 10))) + " ▾",
          "dev-title-link",
          goto("devicePicker"),
        ),
        b(
          "go",
          glyph("Mail"),
          "icon-btn",
          goto("messages") + ' aria-label="消息"',
        ),
        b(
          "go",
          "⚙",
          "icon-btn",
          goto("deviceSettings") + ' aria-label="设备设置"',
        ),
      ),
      body: `<div class="device-page"><div class="dev-product"><img data-art="device" alt="MH 耳机产品图"><div class="dev-product-meta"><span class="dev-battery"><i class="battery-meter" aria-hidden="true"><i style="width:${ready ? state.battery : 0}%"></i></i> ${ready ? state.battery + "%" : "—"}</span>${b("connection", connectionLabels[state.connection], "dev-connection " + (ready ? "connected" : ""))}</div></div>${!state.bound ? hint("当前耳机已解除绑定。可在设备选择页重新添加。") : ""}<div class="dev-shortcuts">${b("summary", `<b>随心记</b><span>${summaryNote} ${i("next")}</span>`, "dev-shortcut")}${b("go", `<b>节拍器</b><span>${state.metro.enabled ? state.metro.bpm + " 次/分钟 · 已开启" : "去设置"} ${i("next")}</span>`, "dev-shortcut", goto("metronome"))}</div>${card(`<div class="dev-setting-line"><div><b>杜比音效</b><p>开启后会缩短续航</p></div>${switchButton("杜比音效", state.dolby, "dolby")}</div>`)}${card(`<div class="dev-setting-line"><b>音效模式</b><small>${soundLabel}</small></div><div class="dev-modes">${modes.map((m) => b("eq-select", `<span>${m === "自定义" ? i("edit") : i("chart")}</span><small>${m}</small>`, state.eq === m ? "selected" : "", `data-value="${m}"`)).join("")}</div>`)}${card(row("Shokz AI", state.ai ? "开启" : "关闭", "go", goto("aiVoice")) + row("声音设置与自适应音量", "", "go", goto("eq")) + row("运动数据播报设置", "", "go", goto("voiceSettings")) + row("绑定运动平台", "", "go", goto("platforms", 'data-group="sport"')) + row("绑定音乐平台", "", "go", goto("platforms", 'data-group="music"')) + row("双设备连接", state.dual ? "已开启" : "已关闭", "go", goto("dualDevice")))}<div class="dev-player"><div><b>${tracks[state.track]}</b><small>播放器操作示例 · 不出声</small></div><div>${b("volume", i("info"), "dev-player-button", 'aria-label="播放器音量"')}${b("previous", "◀", "dev-player-button", 'aria-label="上一首示例歌曲"')}${b("music", state.musicPlaying ? "Ⅱ" : "▶", "dev-player-button", `aria-label="${state.musicPlaying ? "暂停" : "播放"}示例歌曲"`)}${b("next", "▶", "dev-player-button", 'aria-label="下一首示例歌曲"')}</div></div></div>`,
      bottom: api.bottom("device"),
      floating: overlay(),
    };
  }
  function deviceSettings() {
    return page(
      "设备设置",
      `${card(row("设备信息", "", "go", goto("deviceInfo")) + row("固件升级", state.firmware, "go", goto("firmware")) + row("查找耳机", "", "go", goto("findDevice")) + row("提示音设置", state.voice.volume + " · " + state.voice.language, "go", goto("promptV")) + row("按键自定义", "", "go", goto("buttonSettings")) + row("节拍器使用指引", "", "go", goto("wearGuide")))}${card(row("随心记教学", "", "go", goto("tutorialV")) + row("新手引导", "", "go", goto("onboarding")) + row("恢复出厂设置", "", "go", goto("formatDevice")) + row("解除绑定", "", "go", goto("unbindDevice")))}${title("条件")}${hint("这里用于评审不同情况。切换不会操作真实耳机或账号。")}${card(`<div class="dev-setting-line"><b>耳机连接状态</b></div>${options(Object.values(connectionLabels), connectionLabels[state.connection], "set-connection")}<div class="dev-setting-line"><b>账号登录</b>${switchButton("账号登录", state.login, "login")}</div><div class="dev-setting-line"><b>手机网络</b>${switchButton("手机网络", state.network, "network")}</div>${row("同步进度", phases[api.data().syncStep], "go", goto("deviceSummary"))}<div class="dev-setting-line"><b>音乐服务地区</b></div>${options(["国内", "海外"], state.region, "region")}`)}`,
    );
  }
  function devicePicker() {
    return page(
      "选择设备",
      `${card(`<div class="dev-device-mini"><img data-art="device" alt="MH 耳机"><div><b>${esc(state.deviceName)}</b><p>${state.bound ? connectionLabels[state.connection] : "未绑定"}</p></div>${state.bound ? b("go", "进入", "dev-secondary", goto("device")) : b("bind", "添加", "dev-secondary")}</div>`)}${hint("")}${primary("go", "查看当前设备", goto("device"))}`,
    );
  }
  function deviceInfo() {
    return page(
      "设备信息",
      `${card(`<dl class="dev-facts"><div><dt>设备名称</dt><dd>MH</dd></div><div><dt>连接状态</dt><dd>${connectionLabels[state.connection]}</dd></div><div><dt>电量</dt><dd>${ready ? state.battery + "%" : "—"}</dd></div><div><dt>固件版本</dt><dd>${state.firmware}</dd></div></dl>`)}${hint("需求表注明：设备信息弹窗的具体内容待明确。这里先汇总本已使用的信息，不代表最终字段。", "dev-pending")}`,
    );
  }
  function messages() {
    return page(
      "消息",
      `${card(`<b>MH 功能体验</b><p class="dev-copy">你可以在设备首页管理声音、节拍器和平台连接，也可以到记录页回看语音与待办。</p>`)}${hint("")}${secondary("go", "返回设备首页", goto("device"))}`,
    );
  }
  function onboarding() {
    const steps = {
      耳机操作: [
        "佩戴好耳机，确认当前设备已连接。",
        "进入 Shokz AI 开启功能，选择唤醒词或长按音量减键。",
        "回到首页查看电量与声音设置。",
      ],
      第三方运动数据绑定: [
        "进入「绑定运动平台」。",
        "选择一个运动数据来源，连接后开始运动。",
        "查看拟连接的数据范围，再确认连接。",
      ],
      音乐平台绑定: [
        "在条件中选择国内或海外。",
        "国内可选 QQ 音乐等，海外可选 Spotify 等。",
        "选择平台后确认连接。",
      ],
      随心记: [
        "先在设备设置中完成随心记教学，用耳机按键录音。",
        "总结成功后进入随心记列表。",
        "查看摘要、语音转写，并确认 AI 待办。",
      ],
    };
    return page(
      "新手引导",
      `${options(Object.keys(steps), state.guide, "guide")}${card(`<h3>${state.guide}</h3><ol class="dev-steps">${steps[state.guide].map((s) => `<li>${s}</li>`).join("")}</ol>`)}${hint("需求表中的四类新手引导内容均待明确；这里是便于串联操作的示例说明。", "dev-pending")}${secondary("go", "去体验相关功能", goto(state.guide === "耳机操作" ? "buttonSettings" : state.guide === "第三方运动数据绑定" || state.guide === "音乐平台绑定" ? "platforms" : "deviceSummary", `data-group="${state.guide === "音乐平台绑定" ? "music" : "sport"}"`))}`,
    );
  }
  function metronome() {
    return page(
      "节拍器",
      `${card(`<div class="dev-setting-line"><b>当前频率</b><small>次/分钟</small></div><div class="dev-tempo">${b("tempo-down", "−", "dev-tempo-step", 'aria-label="降低节拍频率"')}<strong>${state.metro.bpm}</strong>${b("tempo-up", "＋", "dev-tempo-step", 'aria-label="提高节拍频率"')}</div>${slider("调节频率", state.metro.bpm, "metro.bpm", 50, 240, "")}${options([70, 90, 180, 220], state.metro.bpm, "tempo", "bpm")}`)}${card(`${slider("节拍器音量", state.metro.volume, "metro.volume", 1, 8, " 档")}${hint("节拍器音量独立于系统音量。")}`)}${card(`<b>节拍器音色</b>${options(tones, state.metro.tone, "tone")}`)}<div class="dev-beat ${state.metro.enabled ? "running" : ""}" style="--dev-beat-period:${240 / state.metro.bpm}s"><i></i><i></i><i></i><i></i></div>${primary("metronome", state.metro.enabled ? "停止节拍器" : "开始节拍器")}${hint(state.metro.enabled ? `正在按 ${state.metro.bpm} 次/分钟打拍。` : "点击开始后，设备首页会同步显示频率与开启状态。")}`,
    );
  }
  function voiceSettings() {
    return page(
      "运动数据播报",
      `${card(`<b>提示音音量</b>${options(["低", "中", "高"], state.voice.volume, "voice-volume")}`)}${card(`<b>播报内容</b><p class="dev-copy">可同时选择多项</p><div class="dev-options">${speechItems.map((x) => b("speech-item", esc(x), state.voice.items.includes(x) ? "selected" : "", `data-value="${x}" aria-pressed="${state.voice.items.includes(x)}"`)).join("")}</div>`)}${card(`<b>提示音语言</b>${options(languages, state.voice.language, "language")}`)}${hint("修改后自动保存为设置。数据由运动平台提供；本不获取实时运动数据。")}`,
    );
  }
  function buttonSettings() {
    const acts = [
      "播放 / 暂停",
      "下一首",
      "上一首",
      "Shokz AI",
      "系统语音助手",
      "Spotify Tap",
      "随心记",
      "节拍器开关",
    ];
    return page(
      "按键自定义",
      `<div class="dev-key-diagram"><span>● ●</span><b>耳机功能键</b><small></small></div>${card(
        Object.entries(state.buttons)
          .map(
            ([gesture, action]) =>
              `<label class="dev-select-row"><span>${gesture}</span><select data-dev-button="${gesture}" aria-label="${gesture}对应功能">${acts.map((a) => `<option ${action === a ? "selected" : ""}>${a}</option>`).join("")}</select></label>`,
          )
          .join(""),
      )}${hint("Spotify Tap 需先安装并登录 Spotify。")}`,
    );
  }
  function platforms() {
    const sports = sportsV,
      music =
        state.region === "国内"
          ? ["QQ音乐", "网易云音乐"]
          : ["Spotify", "Amazon Music", "Apple Music", "YouTube Music"];
    const list = state.platformGroup === "music" ? music : sports;
    return page(
      state.platformGroup === "music" ? "绑定音乐平台" : "绑定运动平台",
      `${state.platformGroup === "music" ? hint(`当前地区：${state.region}。${state.region === "国内" ? "QQ 音乐、网易云音乐。" : "Spotify 等海外候选。"}可在设备设置的条件中切换。`) : hint("仅可连接一个来源。连接后在手表开始运动，结束后同步并查看记录。", "dev-pending")}${card(list.map((p) => row(p === "Garmin" ? "佳明 Garmin" : p, state.bindings[p] ? "已连接" : "未连接", "platform", `data-platform="${p}"`)).join(""))}${state.platformGroup === "sport" ? hint("Apple Health 仅在支持的 Apple 设备上使用；此处只展示连接流程。") : hint("这里只平台绑定，不包含导入歌曲、会员购买或实际账号登录。")}`,
    );
  }
  function platformDetail() {
    const p = state.platform;
    const music = !sportsV.includes(p);
    const bound = state.bindings[p];
    return page(
      p === "Garmin" ? "佳明 Garmin" : p,
      `${card(`<div class="dev-platform-logo">${esc(p === "Apple Health" ? "♥" : p === "Garmin" ? "G" : p === "Spotify" ? "S" : "Q")}</div><h3 style="text-align:center">${p === "Garmin" ? "佳明 Garmin" : p}</h3><p class="dev-copy" style="text-align:center">${bound ? "已连接（）" : "尚未连接"}</p>`)}${card(`<b>${music ? "音乐平台连接" : "运动数据连接"}</b><p class="dev-copy">${music ? "连接后可识别当前绑定的音乐服务。账号、会员与播放能力以平台实际支持为准。" : "连接后可将平台中的运动记录用于 App 展示，并与随心记关联。"}</p>`)}${hint("具体授权步骤与支持范围仍待明确。更换运动来源会断开旧来源，已导入记录保留。下面只用户确认，不会打开外部授权页面或读取账号数据。", "dev-pending")}${primary(bound ? "platform-disconnect" : "platform-connect", bound ? "断开连接" : "确认连接")}`,
    );
  }
  function eq() {
    return page(
      "声音设置",
      card(
        lineV("自适应音量", "adaptive") +
          lineV("杜比音效", "dolby").replace("dev-toggleV", "dev-dolby") +
          hint("杜比支持标准、听书、低音增强及大音量。开启后会缩短续航。"),
      ) +
        card(
          title("预设音效") + options(modes.slice(0, 6), state.eq, "eq-select"),
        ) +
        card(
          title("自定义音效") +
            state.sets
              .map((v, j) =>
                row(
                  esc(v.name),
                  state.eq === "自定义" && state.activeSlot === j
                    ? "使用中"
                    : "编辑",
                  "slotV",
                  `data-value="${j}"`,
                ),
              )
              .join(""),
        ),
    );
  }
  function customEq() {
    if (!eqDraft)
      eqDraft = { name: state.customName, bands: state.bands.slice() };
    const freqs = ["64 Hz", "100 Hz", "1 kHz", "4 kHz", "8 kHz"];
    return page(
      "自定义音效",
      `${card(`<label class="dev-input-label">音效名称<input id="dev-eq-name" data-dev-eq-name value="${esc(eqDraft.name)}" maxlength="12" placeholder="为音效命名"></label>${freqs.map((f, k) => slider(f, eqDraft.bands[k], `band.${k}`, -5, 5, " dB")).join("")}`)}${hint("五段调节，±5 dB 为参数。保存时将关闭杜比。", "dev-pending")}${primary("save-eq", "保存并使用")}${secondary("reset-eq", "恢复频段默认值") + secondary("remove4", "删除此组音效")}${hint("修改暂未保存；离开时可选择放弃修改或继续编辑。")}`,
      {
        header: api.nav(
          "自定义音效",
          b("leave-eq", i("back"), "icon-btn", 'aria-label="返回上一页"'),
        ),
      },
    );
  }
  function eqDirty() {
    return (
      !!eqDraft &&
      (eqDraft.name !== state.customName ||
        JSON.stringify(eqDraft.bands) !== JSON.stringify(state.bands))
    );
  }
  function beforeNavigate(nextPage) {
    if (api.ui().page === "customEq" && nextPage !== "customEq" && eqDirty()) {
      state.overlay = { type: "discard-eq", nextPage };
      render(true);
      return false;
    }
    if (nextPage !== "customEq") eqDraft = null;
    state.overlay = null;
    return true;
  }

  function dualDevice() {
    return page(
      "双设备连接",
      `${card(`<div class="dev-setting-line"><b>同时连接两台设备</b>${switchButton("双设备连接", state.dual, "dual")}</div><p class="dev-copy">开启后，可以在两台已连接设备之间切换使用。</p>`)}${card(`<div class="dev-setting-line"><span>我的手机</span><small>${canControl() ? "已连接" : "未连接"}</small></div><div class="dev-setting-line"><span>我的电脑</span><small>${state.dual && canControl() ? "已连接（）" : "未连接"}</small></div>`)}${hint("此功能复用已有方案。当前展示连接状态，不建立真实蓝牙连接。")}`,
    );
  }
  function findDevice() {
    return page(
      "查找耳机",
      `<div class="dev-product dev-product-small"><img data-art="device" alt="MH 耳机"></div>${card(`<b>让耳机响铃</b><p class="dev-copy">请先取下耳机，再通过声音查找附近已连接的设备。</p><p class="dev-copy">${state.ringing ? "正在响铃" : "需要耳机处于已连接状态。"}</p>`)}${primary("ring", state.ringing ? "停止响铃" : "开始响铃")}${hint("不会播放声音或发送真实响铃指令。")}`,
    );
  }
  function wearGuide() {
    return page(
      "节拍器使用指引",
      `${card('<ol class="dev-steps"><li>先设置希望保持的步频，或选择常用频率。</li><li>按自己的需要设置独立音量和音色。</li><li>点击开始，用节拍提醒帮助保持运动节奏。</li><li>可在按键自定义中选择适合自己的快捷操作。</li></ol>')}${hint("原稿画板名为“佩戴指引”，实际内容是节拍器入门与快捷键。本按实际内容命名，具体引导仍待确认。", "dev-pending")}${secondary("go", "去设置节拍器", goto("metronome"))}${secondary("go", "查看按键自定义", goto("buttonSettings"))}`,
    );
  }

  function firmware() {
    return page(
      "固件升级",
      `${card(`<dl class="dev-facts"><div><dt>当前版本</dt><dd>${state.firmware}</dd></div><div><dt>版本</dt><dd>1.1.0</dd></div><div><dt>状态</dt><dd>${{ idle: "尚未检查", available: "发现新版本", updating: "升级中", done: "已完成升级" }[state.firmwareStatus]}</dd></div></dl>`)}${hint("升级期间暂停 AI 和随心记录音。升级后核对回连与未同步录音。")}${state.firmwareStatus === "updating" ? hint("正在升级，请保持耳机连接。") : state.firmwareStatus === "available" ? primary("firmware-update", "开始升级") : primary("firmware-check", state.firmwareStatus === "done" ? "重新检查" : "检查版本")}`,
    );
  }
  function formatDevice() {
    return page(
      "恢复出厂设置",
      card(
        title("未同步录音将被清空") +
          hint(
            "耳机名称及设置恢复默认，清空蓝牙配对并进入配对状态。固件版本不回退，App 中已同步的记录保留。",
          ),
      ) + primary("format", "恢复出厂设置"),
    );
  }
  function unbindDevice() {
    return page(
      "解除绑定",
      `${card(`<b>解除 MH 绑定</b><p class="dev-copy">解除后，耳机状态变为未连接，设备选择页可重新添加。App 记录保持保留。</p>`)}${primary("unbind", state.bound ? "解除绑定" : "已解除，可重新添加")}${!state.bound ? secondary("go", "去设备选择页", goto("devicePicker")) : ""}`,
    );
  }
  function my() {
    return {
      header: api.nav("我的", ""),
      body: `<div class="device-page">${card(`<div class="dev-profile-placeholder">${i("user")}</div><h3 style="text-align:center">${state.login ? "Andy已登录" : "当前未登录"}</h3><p class="dev-copy" style="text-align:center">不使用真实账号信息</p>`)}${primary("login", state.login ? "切换为未登录" : "登录")}${hint("以下为当前账号的应用设置。")}${card(row("自定义热词", "", "go", goto("words")) + row("App 保护权限引导", "", "go", goto("backgroundV")) + row("外部 AI 访问", "", "go", goto("access")))}</div>`,
      bottom: api.bottom("my"),
      floating: overlay(),
    };
  }
  function overlay() {
    const o = state.overlay;
    if (!o) return "";
    let title = "",
      copy = "",
      confirm = "";
    if (o.type === "askDolby") {
      title = "开启杜比音效？";
      copy = hint(
        "开启将缩短耳机续航。" +
          (!modes.slice(0, 4).includes(state.eq)
            ? "当前音效不支持叠加，将切换为标准模式。"
            : "当前预设将保持开启。"),
      );
      confirm = primary("allowDolby", "开启杜比");
    }
    if (o.type === "view4") {
      title = esc(o.value);
      copy = hint("当前内容暂不可用，请稍后再试。");
    }
    if (o.type === "volume") {
      title = "播放器音量";
      copy =
        slider("播放音量", state.musicVolume ?? 50, "musicVolume") +
        '<p class="dev-copy">仅音量设置，不调整电脑或耳机的真实音量。</p>';
    }
    if (o.type === "ring") {
      title = "请先取下耳机";
      copy = '<p class="dev-copy">请勿在佩戴时使用响铃功能。</p>';
      confirm = primary("confirm-ring", "已取下，开始响铃");
    }
    if (o.type === "discard-eq") {
      title = "当前音效未保存";
      copy =
        '<p class="dev-copy">自定义音效的修改尚未保存，是否放弃修改并退出？</p>';
      confirm = primary("discard-eq", "放弃修改并退出");
    }
    if (o.type === "tone-custom") {
      title = "自定义音色";
      copy =
        '<p class="dev-copy">设计稿保留了自定义入口，但导入方式与音色范围尚未明确。当前先使用预置音色，不上传。</p>';
    }
    if (o.type === "connection") {
      title = "选择连接状态";
      copy = `${options(Object.values(connectionLabels), connectionLabels[state.connection], "set-connection")}<p class="dev-copy">这里仅切换条件，不搜索或连接真实蓝牙设备。</p>`;
    }
    if (o.type === "eq") {
      title = "关闭杜比并切换？";
      copy =
        '<p class="dev-copy">当前已开启杜比音效。所选模式不支持叠加，确认后将关闭杜比。</p>';
      confirm = primary("confirm-eq", "继续切换");
    }
    if (o.type === "format") {
      title = "确定恢复出厂设置？";
      copy = '<p class="dev-copy">将清空耳机录音与配对。</p>';
      confirm = primary("confirm-format", "确认格式化");
    }
    if (o.type === "unbind") {
      title = "确认解除绑定？";
      copy =
        '<p class="dev-copy">当前设备将变为未连接。你可以在设备选择页重新添加。</p>';
      confirm = primary("confirm-unbind", "确认解除");
    }
    return `<div class="dev-overlay"><section class="dev-dialog" role="dialog" aria-modal="true" aria-label="${title}"><div class="sheet-handle"></div><div class="dev-setting-line"><b>${title}</b>${b("close-overlay", i("close"), "dev-dialog-close", 'aria-label="关闭弹层"')}</div>${copy}${confirm}${secondary("close-overlay", "取消")}</section></div>`;
  }
  function change(e) {
    const el = e.target;
    if (el.dataset.devField) {
      const field = el.dataset.devField,
        parts = field.split(".");
      const value = +el.value;
      if (parts[0] === "band") {
        if (!eqDraft)
          eqDraft = { name: state.customName, bands: state.bands.slice() };
        eqDraft.bands[+parts[1]] = value;
      } else if (parts[0] === "metro") state.metro[parts[1]] = value;
      else if (field === "musicVolume") state.musicVolume = value;
      render(true);
    }
    if (el.hasAttribute("data-dev-eq-name") && eqDraft) eqDraft.name = el.value;
    if (el.dataset.devButton) {
      state.buttons[el.dataset.devButton] = el.value;
      render(true);
      api.showToast("按键设置已保存");
    }
  }
  function chooseEq(value) {
    if (!requireConnected()) return;
    if (value === "自定义") {
      api.go("eq");
      return;
    }
    if (state.dolby && !modes.slice(0, 4).includes(value)) {
      state.overlay = { type: "eq", value };
      render();
      return;
    }
    state.eq = value;
    if (value === "自定义") api.go("customEq");
    else {
      render();
      api.showToast("已选择" + value + "模式");
    }
  }
  function handle(a, el) {
    const action = a.replace(/^dev-/, ""),
      d = el.dataset;
    switch (action) {
      case "remove4":
        state.sets[state.slot] = {
          name: "我的音效 " + (state.slot + 1),
          bands: [0, 0, 0, 0, 0],
        };
        state.customName = state.sets[state.slot].name;
        state.bands = [0, 0, 0, 0, 0];
        if (state.activeSlot === state.slot) state.eq = "标准";
        eqDraft = null;
        save();
        api.go("eq", null, true);
        api.showToast("已清空该组自定义音效");
        break;
      case "preview4":
        state.overlay = { type: "view4", value: d.value };
        render();
        break;
      case "back4":
        api.back();
        break;
      case "go":
        if (d.group) state.platformGroup = d.group;
        state.overlay = null;
        save();
        api.go(d.page);
        break;
      case "connection":
        state.overlay = { type: "connection" };
        render();
        break;
      case "set-connection":
        state.connection =
          Object.keys(connectionLabels).find(
            (k) => connectionLabels[k] === d.value,
          ) || "connected";
        if (state.connection === "connected") state.bound = true;
        if (state.connection !== "connected") {
          state.ringing = false;
          state.metro.enabled = false;
          state.musicPlaying = false;
        }
        state.overlay = null;
        render();
        api.showToast("已切换为" + connectionLabels[state.connection] + "");
        break;
      case "bind":
        state.bound = true;
        state.connection = "connected";
        render();
        api.showToast("MH 已添加");
        break;
      case "login":
        state.login = !state.login;
        render();
        break;
      case "network":
        state.network = !state.network;
        if (state.network && !api.data().syncStep) api.data().syncStep = 2;
        window.MH_DEMO.save();
        render();
        break;
      case "region":
        state.region = d.value;
        if (state.region === "海外" && state.wake === "嘿韶音")
          state.wake = "Hello Shokz";
        render();
        break;
      case "set-summary":
        state.summary = {
          总结中: "working",
          总结成功: "success",
          总结失败: "failed",
        }[d.value];
        render();
        break;
      case "summary":
        api.go("deviceSummary");
        break;
      case "login-summary":
        state.login = true;
        render();
        break;
      case "network-summary":
        state.network = true;
        render();
        break;
      case "summary-success":
        state.summary = "success";
        render();
        break;
      case "summary-fail":
        state.summary = "failed";
        render();
        break;
      case "retry-summary":
        state.summary = "working";
        state.summaryAttempt++;
        render();
        break;
      case "new-note":
        api.ui().newNote = "n1";
        state.summary = "success";
        save();
        api.go("notes");
        api.showToast("已新增 1 条随心记，已在列表中标出");
        break;
      case "open-notes":
        api.go("notes");
        break;
      case "dolby":
        if (!requireConnected()) return;
        if (!state.dolby) state.overlay = { type: "askDolby" };
        else state.dolby = false;
        render();
        break;
      case "eq-select":
        chooseEq(d.value);
        break;
      case "confirm-eq": {
        const value = state.overlay.value;
        state.dolby = false;
        state.eq = value;
        state.overlay = null;
        save();
        if (value === "自定义") api.go("customEq");
        else render();
        break;
      }
      case "save-eq": {
        if (!requireConnected()) return;
        const input = document.getElementById("dev-eq-name");
        const name = (input?.value ?? eqDraft?.name ?? "").trim();
        if (!name) {
          api.showToast("请先填写音效名称");
          return;
        }
        state.customName = name;
        state.bands = (eqDraft?.bands || state.bands).slice();
        state.sets[state.slot] = { name, bands: state.bands.slice() };
        state.activeSlot = state.slot;
        state.eq = "自定义";
        state.dolby = false;
        eqDraft = null;
        save();
        api.go("eq", null, true);
        api.showToast("已保存并使用「" + name + "」");
        break;
      }
      case "reset-eq":
        if (!eqDraft)
          eqDraft = { name: state.customName, bands: state.bands.slice() };
        eqDraft.bands = [0, 0, 0, 0, 0];
        render();
        break;
      case "leave-eq":
        if (beforeNavigate("$back")) api.back();
        break;
      case "discard-eq": {
        const nextPage = state.overlay.nextPage;
        state.overlay = null;
        eqDraft = null;
        save();
        nextPage === "$back" ? api.back() : api.go(nextPage);
        break;
      }
      case "volume":
        state.overlay = { type: "volume" };
        render();
        break;
      case "metronome":
        if (!requireConnected()) return;
        state.metro.enabled = !state.metro.enabled;
        render();
        api.showToast(state.metro.enabled ? "节拍器已开始" : "节拍器已停止");
        break;
      case "tempo-down":
        state.metro.bpm = Math.max(50, state.metro.bpm - 1);
        render();
        break;
      case "tempo-up":
        state.metro.bpm = Math.min(240, state.metro.bpm + 1);
        render();
        break;
      case "tempo":
        state.metro.bpm = +d.bpm;
        render();
        break;
      case "tone":
        if (d.value === "自定义") state.overlay = { type: "tone-custom" };
        else state.metro.tone = d.value;
        render();
        break;
      case "voice-volume":
        state.voice.volume = d.value;
        render();
        break;
      case "language":
        state.voice.language = d.value;
        render();
        break;
      case "speech-item":
        state.voice.items = state.voice.items.includes(d.value)
          ? state.voice.items.filter((x) => x !== d.value)
          : [...state.voice.items, d.value];
        render();
        break;
      case "platform":
        state.platform = d.platform;
        save();
        api.go("platformDetail");
        break;
      case "platform-connect":
        if (!state.login) {
          api.showToast("请先在条件中切换为已登录");
          return;
        }
        if (!state.network) {
          api.showToast("当前无网络，请先恢复网络状态");
          return;
        }
        if (sportsV.includes(state.platform))
          sportsV.forEach((p) => (state.bindings[p] = false));
        state.bindings[state.platform] = true;
        render();
        api.showToast("已连接 " + state.platform);
        break;
      case "platform-disconnect":
        state.bindings[state.platform] = false;
        render();
        api.showToast("已断开连接");
        break;
      case "dual":
        if (!requireConnected()) return;
        state.dual = !state.dual;
        render();
        break;
      case "ring":
        if (!requireConnected()) return;
        if (state.ringing) {
          state.ringing = false;
          render();
          api.showToast("响铃已停止");
        } else {
          state.overlay = { type: "ring" };
          render();
        }
        break;
      case "confirm-ring":
        state.ringing = true;
        state.overlay = null;
        render();
        api.showToast("正在响铃");
        break;
      case "firmware-check":
        state.firmwareStatus =
          state.firmware === "1.1.0" ? "done" : "available";
        render();
        api.showToast(
          state.firmware === "1.1.0" ? "版本已是最新" : "已发现新版本",
        );
        break;
      case "firmware-update":
        if (state.test !== "正常") {
          api.showToast(
            {
              "AI 交互中": "AI 对话结束后再升级",
              录制中: "请先结束并保存随心记",
              未同步录音: "此版本无法保留录音，请先同步",
            }[state.test],
          );
          return;
        }
        if (!requireConnected()) return;
        if (!state.network) {
          api.showToast("请先恢复网络状态");
          return;
        }
        state.firmwareStatus = "updating";
        render();
        setTimeout(() => {
          if (state.firmwareStatus === "updating")
            handle("dev-firmware-complete", { dataset: {} });
        }, 1600);
        break;
      case "firmware-complete":
        state.firmware = "1.1.0";
        state.firmwareStatus = "done";
        render();
        api.showToast("已升级完成");
        break;
      case "format":
        state.overlay = { type: "format" };
        render();
        break;
      case "confirm-format": {
        let old = state;
        state = {
          ...defaults(),
          bound: false,
          connection: "disconnected",
          firmware: old.firmware,
          history: [],
          second: "",
          bindings: old.bindings,
        };
        render();
        api.showToast("已恢复，请重新配对");
        break;
      }
      case "unbind":
        if (!state.bound) {
          api.go("devicePicker");
          return;
        }
        state.overlay = { type: "unbind" };
        render();
        break;
      case "confirm-unbind":
        state.bound = false;
        state.connection = "disconnected";
        state.ringing = false;
        state.metro.enabled = false;
        state.musicPlaying = false;
        state.overlay = null;
        render();
        api.showToast("已解除绑定");
        break;
      case "guide":
        state.guide = d.value;
        render();
        break;
      case "music":
        if (!requireConnected()) return;
        state.musicPlaying = !state.musicPlaying;
        render();
        api.showToast(
          state.musicPlaying ? "正在播放状态，不出声" : "播放已暂停",
        );
        break;
      case "previous":
        if (!requireConnected()) return;
        state.track = (state.track + tracks.length - 1) % tracks.length;
        render();
        break;
      case "next":
        if (!requireConnected()) return;
        state.track = (state.track + 1) % tracks.length;
        render();
        break;
      case "close-overlay":
        state.overlay = null;
        render();
        break;
      default:
        return handleV(action, d);
    }
  }
  const pages = {
    device: home,
    deviceSettings,
    devicePicker,
    messages,
    onboarding,
    metronome,
    buttonSettings,
    platforms,
    platformDetail,
    eq,
    customEq,
    findDevice,
    wearGuide,
    firmware,
    formatDevice,
    unbindDevice,
    my,
    deviceSummary: statusV,
    aiVoice,
    promptV,
    voiceSettings: voiceV,
    deviceInfo: devInfoV,
    dualDevice: dualV,
    backgroundV,
    tutorialV,
  };

  const to = (t, p, val = "") => row(t, val, "go", goto(p));
  function my4() {
    return {
      header: api.nav("我的", ""),
      body: `<div class="device-page">${card(to(state.login ? "Andy" : "点击登录", "profile", "个人资料") + to("绑定产品", "register"))}${card(to("App 设置", "appSet"))}${card(to("常见问题", "faq") + to("用户手册", "manual") + to("关于韶音", "about") + to("有奖调研", "survey") + to("韶音会员", "vip") + to("法律声明", "law"))}${card(to("活动与版本", "banner", "查看活动"))}</div>`,
      bottom: api.bottom("my"),
    };
  }
  function basic4(k) {
    const r = rows4.find((x) => x[9] === k);
    let t = window.MH_DOCS[k]?.title || "App 设置";
    const list = (items) =>
      card(
        items.map((v) => row(v, "", "preview4", `data-value="${v}"`)).join(""),
      );
    const content = {
      appSet: () =>
        card(
          to("App 语言", "language", state.appLang || "简体中文") +
            to("深色模式", "theme", state.theme || "跟随系统") +
            to("系统通知设置", "notify") +
            to("后台运行设置", "backgroundV"),
        ),
      profile: () =>
        card(
          hint("Andy") +
            list([
              "昵称",
              "性别",
              "生日",
              "邮箱",
              "手机号码",
              "地区",
              "修改密码",
            ]),
        ) + primary("login", state.login ? "退出登录" : "登录"),
      language: () =>
        card(
          opt("appLang", [
            "简体中文",
            "繁體中文",
            ...languages.slice(1),
            "Русский",
            "Português",
            "Italiano",
          ]) + hint(""),
        ) + primary("back4", "完成"),
      theme: () =>
        card(opt("theme", ["跟随系统", "浅色模式", "深色模式"]) + hint("")),
      notify: () =>
        card(
          lineV("系统通知", "systemMsg") +
            (state.systemMsg ? lineV("运营消息", "operationMsg") : "") +
            hint("系统通知关闭后将不再收到 App 通知。"),
        ),
      faq: () =>
        list(["搜索帮助", "产品帮助", "订单帮助", "保修服务", "联系支持"]),
      manual: () =>
        list([
          "OpenRun Pro 3",
          "OpenRun Pro 2S",
          "OpenRun",
          "OpenMove",
          "OpenSwim",
          "OpenComm",
        ]),
      about: () => list(["韶音官方网站", "品牌故事", "售后服务", "用户反馈"]),
      vip: () => list(["会员中心", "推荐计划"]),
      law: () =>
        card(
          hint("应用版本 · 4.0.0") +
            list(["用户协议", "隐私政策"]) +
            to("隐私偏好", "privacy"),
        ),
      privacy: () => card(lineV("同意数据用于营销", "marketing")),
      survey: () => card("暂无可用问卷"),
      register: () => list(["注册产品", "查看已绑定产品"]),
      banner: () => list(["查看当前活动"]) + hint("当前版本 · 4.0.0"),
    };
    return page(k === "privacy" ? "隐私偏好" : t, content[k]() + hint(""));
  }
  function home4() {
    let old = home(),
      s = old.body.split('<div class="dev-shortcuts">')[0];
    let mid = old.body.slice(
      old.body.indexOf('<div class="dev-shortcuts">'),
      old.body.indexOf('<div class="dev-player">'),
    );
    let more = [
      ["节拍器", "metronome"],
      ["双设备连接", "dualDevice"],
      ["按键自定义", "buttonSettings"],
      ["更多设置", "deviceSettings"],
      ["Shokz AI", "aiVoice"],
      ["运动设备", "motion"],
      ["音乐平台", "musicV"],
      ["运动数据播报", "voiceSettings"],
    ];
    old.header = api.nav(
      b("go", "OpenRun Pro 3 ›", "dev-title-link", goto("devicePicker")),
      b("go", glyph("Mail"), "icon-btn", goto("messages")),
      "",
    );
    old.body =
      s +
      card(to("设备信息", "deviceInfo", esc(state.deviceName))) +
      title("声音") +
      card(
        lineV("杜比音效", "dolby").replace("dev-toggleV", "dev-dolby") +
          to("音效模式", "eq", state.eq) +
          options(modes, state.eq, "eq-select") +
          lineV("自适应音量", "adaptive"),
      ) +
      title("随心记") +
      card(
        to(
          "同步与新增提醒",
          "deviceSummary",
          !state.network
            ? "待联网"
            : api.data().syncStep === 3
              ? api.data().readNew
                ? "查看记录"
                : "新增 1 条"
              : phases[api.data().syncStep],
        ) + to("首次教学与记录", "tutorialV"),
      ) +
      title("更多") +
      '<div class="tiles4">' +
      more.map(([t, p]) => b("go", t, "tile4", goto(p))).join("") +
      "</div></div>";
    return old;
  }
  function settings4() {
    let orig = deviceSettings();
    return page(
      "更多设置",
      card(
        to("提示音设置", "promptV") +
          to("查找耳机", "findDevice") +
          to("固件升级", "firmware", state.firmware),
      ) +
        card(
          to("自动关机", "deviceInfo", "待确认") +
            to("恢复出厂设置", "formatDevice") +
            to("解除绑定", "unbindDevice"),
        ) +
        title("条件") +
        orig.body.split("条件</h3>").pop(),
    );
  }
  const rows4 = window.rows4;
  for (let k of [
    "appSet",
    "profile",
    "language",
    "theme",
    "notify",
    "faq",
    "manual",
    "about",
    "vip",
    "law",
    "privacy",
    "survey",
    "register",
    "banner",
  ])
    pages[k] = () => basic4(k);
  Object.assign(pages, {
    device: home4,
    my: my4,
    deviceSettings: settings4,
    motion: () => {
      state.platformGroup = "sport";
      return platforms();
    },
    musicV: () => {
      state.platformGroup = "music";
      return platforms();
    },
  });

  const modeIcons = [
    "AudioLines",
    "BookOpen",
    "Disc3",
    "Volume2",
    "Vibrate",
    "Headphones",
    "SlidersVertical",
    "SlidersHorizontal",
  ];
  const featureIcons = {
    aiVoice: "Lightbulb",
    platforms: "Layers",
    metronome: "Metronome",
    dualDevice: "Bluetooth",
    buttonSettings: "MousePointerClick",
    deviceSettings: "Settings",
  };
  function home6() {
    let d = api.data(),
      h = home(),
      s = h.body
        .split('<div class="dev-shortcuts">')[0]
        .replace(
          'data-a="dev-connection"',
          'data-a="dev-go" data-page="devicePicker"',
        ),
      k = !state.network ? 0 : d.syncStep;
    const tile = (t, p, l, ic) =>
      b(
        "go",
        `<span>${glyph(featureIcons[p] || "CircleDot")} ${i("next")}</span><b>${t}</b><small>${esc(l)}</small>`,
        "sixTile",
        goto(p),
      );
    h.header = api.nav(
      b(
        "go",
        "OpenRun Pro 3" + glyph("ChevronDown"),
        "dev-title-link",
        goto("devicePicker"),
      ),
      b(
        "go",
        glyph("Mail"),
        "icon-btn",
        goto("messages") + ' aria-label="消息"',
      ),
      b(
        "go",
        i("info"),
        "icon-btn",
        goto("deviceInfo") + ' aria-label="设备信息"',
      ),
    );
    h.body =
      s +
      card(
        lineV("杜比音效", "dolby").replace("dev-toggleV", "dev-dolby") +
          to(
            "音效模式",
            "eq",
            state.eq === "自定义"
              ? esc(state.sets[state.activeSlot || 0].name)
              : state.eq,
          ) +
          `<div class="dev-modes">${[...modes.slice(0, 6), ...state.sets.map((v) => v.name)].map((m, j) => b(j < 6 ? "eq-select" : "slotV", `<span>${glyph(modeIcons[j])}</span><small>${esc(m)}</small>`, (j < 6 ? state.eq === m : state.eq === "自定义" && state.activeSlot === j - 6) ? "selected" : "", `data-value="${j < 6 ? m : j - 6}" aria-pressed="${j < 6 ? state.eq === m : state.eq === "自定义" && state.activeSlot === j - 6}"`)).join("")}</div>`,
      ) +
      `<div class="sixGrid"><div class="sixMemo">${b("go", `<b>${i("mic")} 随心记</b><small>${!state.login ? "请先登录" : phases[k] + (k === 3 ? " · 查看全部" : "")}</small>`, "", goto(!state.login ? "profile" : d.taught ? "notes" : "tutorialV"))}${state.login && k === 3 && !d.readNew && d.notes.some((n) => n.id === "n1") ? api.btn("note", "新增 1 条 ›", "sixBubble", 'data-id="n1"') : i("next")}</div>` +
      tile("Shokz AI", "aiVoice", state.ai ? state.wake : "未开启", "bulb") +
      tile(
        "第三方绑定",
        "platforms",
        Object.values(state.bindings).filter(Boolean).length + " 个已绑定",
        "all",
      ) +
      tile(
        "节拍器",
        "metronome",
        state.metro.enabled ? state.metro.bpm + " 次/分钟" : "已关闭",
        "clock",
      ) +
      tile(
        "双设备连接",
        "dualDevice",
        state.dual ? state.second || "已开启" : "已关闭",
        "home",
      ) +
      tile(
        "按键自定义",
        "buttonSettings",
        "长按 · " + state.buttons["长按"],
        "edit",
      ) +
      tile("更多设置", "deviceSettings", "提示音、固件等", "list") +
      "</div></div>";
    return h;
  }
  function eq6() {
    eqDraft ??= {
      name: state.sets[state.slot].name,
      bands: state.sets[state.slot].bands.slice(),
    };
    return page(
      "自定义音效",
      card(
        `<div class="dev-setting-line"><b>频段增益 · dB</b>${b("reset-eq", "重置", "vb")}</div><div class="sixEq">${["125 Hz", "400 Hz", "1.2 kHz", "3 kHz", "10 kHz"].map((f, j) => `<label><b>${eqDraft.bands[j]}</b><input type="range" min="-5" max="5" value="${eqDraft.bands[j]}" data-dev-field="band.${j}" aria-label="${f}">${f}</label>`).join("")}</div>`,
      ) +
        card(
          `<label class="dev-input-label">音效名称<input id="dev-eq-name" data-dev-eq-name value="${esc(eqDraft.name)}" maxlength="12"></label>` +
            hint("使用自定义音效时将关闭杜比音效。"),
        ) +
        primary("save-eq", "保存并使用") +
        secondary("remove4", "清空此组音效"),
    );
  }
  document.addEventListener("input", (e) => {
    let el = e.target;
    if (el.closest(".sixEq")) {
      el.previousElementSibling.textContent =
        (el.value > 0 ? "+" : "") + el.value;
      eqDraft.bands[+el.dataset.devField.split(".")[1]] = +el.value;
    }
  });
  Object.assign(pages, {
    device: home6,
    customEq: eq6,
    deviceSettings: () =>
      page(
        "更多设置",
        card(
          to("提示音设置", "promptV") +
            to("查找耳机", "findDevice") +
            to("固件升级", "firmware", state.firmware) +
            to("自动关机", "deviceInfo", state.power),
        ) +
          card(
            to("随心记使用指南", "tutorialV") +
              to("恢复出厂设置", "formatDevice") +
              to("解除绑定", "unbindDevice"),
          ),
      ),
    tutorialV: () =>
      page(
        "随心记使用指南",
        card(
          title("01　按键记录") +
            hint(
              "长按分配给随心记的耳机按键开始录音，再按一次保存。通话打断时请在通话后检查已保存的录音。",
            ) +
            to("查看按键分配", "buttonSettings"),
        ) +
          card(
            title("02　回到设备页") +
              hint(
                "连接手机后同步录音。等待联网时先保留原声，解析结束后点新增提醒查看结果。",
              ) +
              title("03　确认待办") +
              hint("在随心记详情里点加号确认待办，随后可在记录页右上角查看。"),
          ) +
          api.btn("x-taught", "我知道了", "dev-primary"),
      ),
    aiVoice: () =>
      page(
        "Shokz AI",
        title("基础设置") +
          card(
            lineV("AI 语音", "ai") +
              title("唤醒词") +
              opt(
                "wake",
                state.region === "国内"
                  ? ["嘿韶音", "Hey Shokz", "Hello Shokz"]
                  : ["Hey Shokz", "Hello Shokz"],
              ) +
              title("播报语言") +
              opt("lang", languages),
          ) +
          title("更多功能") +
          card(
            to(
              "自定义热词",
              "words",
              api.data().useWords ? "已启用" : "已关闭",
            ) + to("运动数据播报", "voiceSettings", sportBound() || "未绑定"),
          ),
      ),
    backgroundV: () =>
      page(
        "后台运行设置",
        card(
          opt("os", ["Android", "iOS", "鸿蒙"]) +
            hint("保持 App 在后台运行，方便耳机唤醒语音助手和同步随心记。"),
        ) +
          {
            Android: [
              "打开手机设置，进入应用管理，找到 Shokz。",
              "在电池或耗电管理中允许后台运行。",
              "在启动管理中允许自启动，并在最近任务中锁定 Shokz。",
            ],
            iOS: [
              "打开设置，进入蓝牙，确认耳机已连接。",
              "进入设置中的通用，查看后台 App 刷新是否可用。",
              "为 Shokz 打开蓝牙权限，并保留后台应用。",
            ],
            鸿蒙: [
              "打开设置，进入应用启动管理。",
              "找到 Shokz，关闭自动管理。",
              "打开允许自启动、关联启动和后台活动。",
            ],
          }[state.os]
            .map((v, j) => card("<b>第 " + (j + 1) + " 步</b>" + hint(v)))
            .join("") +
          hint("不同机型的菜单名称可能略有差异。"),
      ),
  });

  window.MH_DEVICE = {
    save,
    init(a) {
      api = a;
      document.getElementById("phone-app").addEventListener("change", change);
      document.getElementById("phone-app").addEventListener("input", (e) => {
        if (e.target.hasAttribute("data-dev-eq-name") && eqDraft)
          eqDraft.name = e.target.value;
      });
    },
    pages,
    handle,
    beforeNavigate,
    eqDirty,
    reset() {
      state = defaults();
      eqDraft = null;
      save();
    },
    get state() {
      return state;
    },
  };
})();
