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
  const defaults = () => ({
    bound: true,
    connection: "connected",
    login: true,
    network: true,
    battery: 82,
    dolby: false,
    eq: "标准",
    bands: [0, 0, 0, 0, 0],
    customName: "我的音效",
    metro: { enabled: false, bpm: 180, volume: 50, tone: "音色一" },
    voice: {
      volume: "中",
      language: "简体中文",
      items: ["累计距离", "累计时长", "实时心率"],
    },
    buttons: { 双击: "下一首", 三击: "上一首", 长按: "语音助手" },
    dual: false,
    ringing: false,
    firmware: "1.0.0",
    firmwareStatus: "idle",
    summary: "success",
    summaryAttempt: 0,
    platformGroup: "sport",
    platform: "Garmin",
    region: "海外",
    bindings: {
      Garmin: false,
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
  let state,
    eqDraft = null;
  try {
    state =
      JSON.parse(localStorage.getItem("mh-device-studio-v3")) || defaults();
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
  const modes = ["标准", "听书", "低音增强", "大音量", "纯骨导", "自定义"];
  const tracks = ["示例歌曲 A", "示例歌曲 B", "示例歌曲 C"];
  const tones = ["音色一", "音色二", "音色三", "音色四", "音色五"];
  const speechItems = [
    "累计距离",
    "累计时长",
    "实时配速",
    "卡路里消耗",
    "实时海拔",
    "实时心率",
    "实时步频",
  ];
  const languages = [
    "简体中文",
    "English",
    "한국어",
    "日本語",
    "Français",
    "Deutsch",
    "Español",
    "العربية",
  ];
  function save() {
    const copy = { ...state, overlay: null, ringing: false };
    try {
      localStorage.setItem("mh-device-studio-v3", JSON.stringify(copy));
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
    api.showToast("请先连接耳机。可在「设备设置 → 演示条件」切换状态。");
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
  const eqIcons = [
    "AudioLines",
    "BookOpen",
    "Disc3",
    "Volume2",
    "Vibrate",
    "SlidersVertical",
  ];
  function home() {
    const ready = canControl();
    let summary =
      state.summary === "working"
        ? "总结中"
        : state.summary === "failed"
          ? "总结失败，点击重试"
          : "总结成功，查看新记录";
    if (!state.login) summary = "登录后查看记录";
    else if (!state.network) summary = "当前无网络";
    const actions = modes
      .map((m, k) => {
        const active = state.eq === m && !state.dolby;
        return b(
          "eq-select",
          `<span>${glyph(eqIcons[k], active ? "fill" : "outline")}</span><small>${m}</small>`,
          active ? "selected" : "",
          `data-value="${m}" aria-pressed="${active}"`,
        );
      })
      .join("");
    const link = (page, label, icon, extra = "", value = "") =>
      row(glyph(icon, "outline") + label, value, "go", goto(page, extra));
    const soundLabel = state.dolby ? "杜比音效已开启" : state.eq + "模式";
    const tempo = state.metro.enabled
      ? state.metro.bpm + " 次/分钟 · 已开启"
      : "去设置";
    const shortcut = (action, label, caption, symbol, attrs = "") =>
      b(
        action,
        `<b>${label}</b><span>${caption}${i("next")}</span>
        <div class="shortcut-art" aria-hidden="true"><i></i>${glyph(symbol, "fill")}</div>`,
        "dev-shortcut",
        attrs,
      );
    const player = `<div class="dev-player"><div><b>${tracks[state.track]}</b><small>播放器操作示例 · 不出声</small></div><div>${b("volume", glyph("Volume2", "outline"), "dev-player-button", 'aria-label="播放器音量"')}${b("previous", glyph("SkipBack", "fill"), "dev-player-button", 'aria-label="上一首示例歌曲"')}${b("music", glyph(state.musicPlaying ? "Pause" : "Play", "fill"), "dev-player-button", `aria-label="${state.musicPlaying ? "暂停" : "播放"}示例歌曲"`)}${b("next", glyph("SkipForward", "fill"), "dev-player-button", 'aria-label="下一首示例歌曲"')}</div></div>`;
    return {
      header: api.nav(
        b(
          "go",
          "MH" + glyph("ChevronDown", "outline"),
          "dev-title-link",
          goto("devicePicker"),
        ),
        b(
          "go",
          glyph("Mail", "outline"),
          "icon-btn",
          goto("messages") + ' aria-label="消息"',
        ),
        b(
          "go",
          glyph("Settings", "outline"),
          "icon-btn",
          goto("deviceSettings") + ' aria-label="设备设置"',
        ),
      ),
      body: `<div class="device-page dashboard">
      <div class="hero">
        <div class="product-view"><img class="product" draggable="false" data-art="device" alt="MH 耳机产品图"></div>
        <div class="device-meta">
          <span class="charge-level"><span class="battery-meter"><i style="width:${state.bound ? state.battery : 0}%"></i></span>${state.bound ? state.battery + "%" : "—"}</span>
          ${b("connection", `<i></i>${connectionLabels[state.connection]}`, "status-pill " + (ready ? "connected" : state.connection))}
        </div>
      </div>
      ${state.bound ? "" : hint("当前耳机已解除绑定。可在设备选择页重新模拟添加。")}
      <div class="dev-shortcuts">
        ${shortcut("summary", "随心记", summary, "Mic")}
        ${shortcut("go", "节拍器", tempo, "Metronome", goto("metronome"))}
      </div>
      <section class="dev-card dolby"><div class="dev-setting-line"><div class="dolby-symbol"></div><div><b>杜比音效</b><p>丰富声音层次与空间感</p></div>${switchButton("杜比音效", state.dolby, "dolby")}</div></section>
      <section class="dev-card tuning"><div class="dev-setting-line"><b>音效模式</b><small>${soundLabel}</small></div><div class="dev-modes">${actions}</div></section>
      ${card(link("voiceSettings", "运动数据播报设置", "Volume2") + link("platforms", "绑定运动平台", "Activity", 'data-group="sport"') + link("platforms", "绑定音乐平台", "Music2", 'data-group="music"') + link("dualDevice", "双设备连接", "Bluetooth", "", state.dual ? "已开启" : "已关闭"))}
      ${player}</div>`,
      bottom: "device",
      floating: overlay(),
    };
  }
  function deviceSettings() {
    return page(
      "设备设置",
      `${card(row("设备信息", "", "go", goto("deviceInfo")) + row("固件升级", state.firmware, "go", goto("firmware")) + row("查找耳机", "", "go", goto("findDevice")) + row("提示音设置", state.voice.volume + " · " + state.voice.language, "go", goto("voiceSettings")) + row("按键自定义", "设计稿补充", "go", goto("buttonSettings")) + row("节拍器使用指引", "设计稿补充", "go", goto("wearGuide")))}${card(row("新手引导", "4 项", "go", goto("onboarding")) + row("格式化耳机", "", "go", goto("formatDevice")) + row("解除绑定", "", "go", goto("unbindDevice")))}${title("演示条件")}${hint("这里用于评审不同情况。切换不会操作真实耳机或账号。")}${card(`<div class="dev-setting-line"><b>耳机连接状态</b></div>${options(Object.values(connectionLabels), connectionLabels[state.connection], "set-connection")}<div class="dev-setting-line"><b>账号登录</b>${switchButton("账号登录", state.login, "login")}</div><div class="dev-setting-line"><b>手机网络</b>${switchButton("手机网络", state.network, "network")}</div><div class="dev-setting-line"><b>随心记总结状态</b></div>${options(["总结中", "总结成功", "总结失败"], { working: "总结中", success: "总结成功", failed: "总结失败" }[state.summary], "set-summary")}<div class="dev-setting-line"><b>音乐服务地区</b></div>${options(["国内", "海外"], state.region, "region")}`)}`,
    );
  }
  function devicePicker() {
    return page(
      "选择设备",
      `${card(`<div class="dev-device-mini"><img data-art="device" alt="MH 耳机"><div><b>MH</b><p>${state.bound ? connectionLabels[state.connection] : "未绑定"}</p></div>${state.bound ? b("go", "进入", "dev-secondary", goto("device")) : b("bind", "模拟添加", "dev-secondary")}</div>`)}${hint("设备选择中新增 MH 卡片。这里只演示选择与添加，不搜索真实蓝牙设备。")}${primary("go", "查看当前设备", goto("device"))}`,
    );
  }
  function deviceInfo() {
    return page(
      "设备信息",
      `${card(`<dl class="dev-facts"><div><dt>设备名称</dt><dd>MH</dd></div><div><dt>连接状态</dt><dd>${connectionLabels[state.connection]}</dd></div><div><dt>电量</dt><dd>${state.bound ? state.battery + "%" : "—"}</dd></div><div><dt>固件版本</dt><dd>${state.firmware}</dd></div></dl>`)}${hint("需求表注明：设备信息弹窗的具体内容待明确。这里先汇总本演示已使用的信息，不代表最终字段。", "dev-pending")}`,
    );
  }
  function messages() {
    return page(
      "消息",
      `${card(`<b>MH 功能体验</b><p class="dev-copy">你可以在设备首页管理声音、节拍器和平台连接，也可以到记录页回看语音与待办。</p>`)}${hint("消息页复用已有功能。当前仅保留示例消息，不模拟真实推送。")}${secondary("go", "返回设备首页", goto("device"))}`,
    );
  }
  function onboarding() {
    const steps = {
      耳机操作: [
        "佩戴好耳机，确认当前设备已连接。",
        "通过按键控制播放，或按自己的习惯设置按键。",
        "回到首页查看电量与声音设置。",
      ],
      第三方运动数据绑定: [
        "进入「绑定运动平台」。",
        "选择佳明或 Apple Health。",
        "查看拟连接的数据范围，再模拟确认连接。",
      ],
      音乐平台绑定: [
        "在演示条件中选择国内或海外。",
        "国内展示 QQ 音乐，海外展示 Spotify。",
        "选择平台后模拟确认连接。",
      ],
      随心记: [
        "通过耳机记录语音后，首页会展示总结状态。",
        "总结成功后进入随心记录列表。",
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
      `${card(`<div class="dev-setting-line"><b>当前频率</b><small>次/分钟</small></div><div class="dev-tempo">${b("tempo-down", glyph("Minus"), "dev-tempo-step", 'aria-label="降低节拍频率"')}<strong>${state.metro.bpm}</strong>${b("tempo-up", glyph("Plus"), "dev-tempo-step", 'aria-label="提高节拍频率"')}</div>${slider("调节频率", state.metro.bpm, "metro.bpm", 40, 240, "")}${options([70, 90, 180, 190], state.metro.bpm, "tempo", "bpm")}`)}${card(`${slider("节拍器音量", state.metro.volume, "metro.volume")}${hint("节拍器音量独立于系统音量。演示中不出声。")}`)}${card(`<b>节拍器音色</b>${options([...tones, "自定义"], state.metro.tone, "tone")}`)}<div class="dev-beat ${state.metro.enabled ? "running" : ""}" style="--dev-beat-period:${240 / state.metro.bpm}s"><i></i><i></i><i></i><i></i></div>${primary("metronome", state.metro.enabled ? "停止节拍器" : "开始节拍器")}${hint(state.metro.enabled ? `正在按 ${state.metro.bpm} 次/分钟演示节拍状态，不播放声音。` : "点击开始后，设备首页会同步显示频率与开启状态。")}`,
    );
  }
  function voiceSettings() {
    return page(
      "运动数据播报",
      `${card(`<b>提示音音量</b>${options(["低", "中", "高"], state.voice.volume, "voice-volume")}`)}${card(`<b>播报内容</b><p class="dev-copy">可同时选择多项</p><div class="dev-options">${speechItems.map((x) => b("speech-item", esc(x), state.voice.items.includes(x) ? "selected" : "", `data-value="${x}" aria-pressed="${state.voice.items.includes(x)}"`)).join("")}</div>`)}${card(`<b>提示音语言</b>${options(languages, state.voice.language, "language")}`)}${hint("修改后自动保存为演示设置。数据由运动平台提供；本演示不获取实时运动数据。")}`,
    );
  }
  function buttonSettings() {
    const acts = [
      "播放 / 暂停",
      "下一首",
      "上一首",
      "语音助手",
      "随心记",
      "节拍器开关",
    ];
    return page(
      "按键自定义",
      `<div class="dev-key-diagram"><span>● ●</span><b>耳机功能键</b><small>此处为按键位置示意</small></div>${card(
        Object.entries(state.buttons)
          .map(
            ([gesture, action]) =>
              `<label class="dev-select-row"><span>${gesture}</span><span class="key-action"><select data-dev-button="${gesture}" aria-label="${gesture}对应功能">${acts.map((a) => `<option ${action === a ? "selected" : ""}>${a}</option>`).join("")}</select>${glyph("ChevronsUpDown")}</span></label>`,
          )
          .join(""),
      )}${hint("双击、三击、长按来自更新后的设计稿。修改仅保存为演示设置，不发送到真实耳机。")}`,
    );
  }
  function platforms() {
    const sports = ["Garmin", "Apple Health"],
      music = state.region === "国内" ? ["QQ音乐"] : ["Spotify"];
    const list = state.platformGroup === "music" ? music : sports;
    return page(
      state.platformGroup === "music" ? "绑定音乐平台" : "绑定运动平台",
      `${state.platformGroup === "music" ? hint(`当前地区：${state.region}。${state.region === "国内" ? "QQ 音乐仅国内展示。" : "Spotify 仅海外展示。"}可在设备设置的演示条件中切换。`) : hint("连接后用于关联运动记录。具体授权与数据获取路径仍待调研。", "dev-pending")}${card(list.map((p) => row(p === "Garmin" ? "佳明 Garmin" : p, state.bindings[p] ? "已连接" : "未连接", "platform", `data-platform="${p}"`)).join(""))}${state.platformGroup === "sport" ? hint("Apple Health 仅在支持的 Apple 设备上使用；此处只展示连接流程。") : hint("这里只演示平台绑定，不包含导入歌曲、会员购买或实际账号登录。")}`,
    );
  }
  function platformDetail() {
    const p = state.platform;
    const music = ["Spotify", "QQ音乐"].includes(p);
    const bound = state.bindings[p];
    return page(
      p === "Garmin" ? "佳明 Garmin" : p,
      `${card(`<div class="dev-platform-logo">${p === "Apple Health" ? glyph("Heart", "fill") : esc(p === "Garmin" ? "G" : p === "Spotify" ? "S" : "Q")}</div><h3 style="text-align:center">${p === "Garmin" ? "佳明 Garmin" : p}</h3><p class="dev-copy" style="text-align:center">${bound ? "已连接（模拟）" : "尚未连接"}</p>`)}${card(`<b>${music ? "音乐平台连接" : "运动数据连接"}</b><p class="dev-copy">${music ? "连接后可识别当前绑定的音乐服务。账号、会员与播放能力以平台实际支持为准。" : "连接后可将平台中的运动记录用于 App 展示，并与随心记关联。"}</p>`)}${hint("具体授权步骤与支持范围仍待明确。下面只模拟用户确认，不会打开外部授权页面或读取账号数据。", "dev-pending")}${primary(bound ? "platform-disconnect" : "platform-connect", bound ? "断开模拟连接" : "模拟确认连接")}`,
    );
  }
  function eq() {
    return page(
      "音效模式",
      `${card(`<div class="dev-setting-line"><b>杜比音效</b>${switchButton("杜比音效", state.dolby, "dolby")}</div>${hint("开启杜比后，再选择基础音效会先询问是否关闭杜比。")}`)}${card(`<b>基础音效</b>${options(modes, state.dolby ? "" : state.eq, "eq-select")}`)}${hint("音效名称按本次需求表统一；设计稿中的人声／高音模式占位不直接沿用。")}${state.eq === "自定义" && !state.dolby ? secondary("go", "编辑自定义音效", goto("customEq")) : ""}`,
    );
  }
  function customEq() {
    if (!eqDraft)
      eqDraft = { name: state.customName, bands: state.bands.slice() };
    const freqs = ["64 Hz", "100 Hz", "1 kHz", "4 kHz", "8 kHz"];
    return page(
      "自定义音效",
      `${card(`<label class="dev-input-label">音效名称<input id="dev-eq-name" data-dev-eq-name value="${esc(eqDraft.name)}" maxlength="12" placeholder="为音效命名"></label><div class="eq-bank">${freqs.map((f, k) => slider(f, eqDraft.bands[k], `band.${k}`, -5, 5, " dB")).join("")}</div>`)}${hint("频段和调节范围在需求表中待明确。这里按现有设计稿，以五段、±5 dB 演示，最终参数仍需确认。", "dev-pending")}${primary("save-eq", "保存并使用")}${secondary("reset-eq", "恢复频段默认值")}${hint("修改暂未保存；离开时可选择放弃修改或继续编辑。")}`,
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
      `${card(`<div class="dev-setting-line"><b>同时连接两台设备</b>${switchButton("双设备连接", state.dual, "dual")}</div><p class="dev-copy">开启后，可以在两台已连接设备之间切换使用。</p>`)}${card(`<div class="dev-setting-line"><span>我的手机</span><small>${canControl() ? "已连接" : "未连接"}</small></div><div class="dev-setting-line"><span>我的电脑</span><small>${state.dual && canControl() ? "已连接（模拟）" : "未连接"}</small></div>`)}${hint("此功能复用已有方案。当前展示连接状态，不建立真实蓝牙连接。")}`,
    );
  }
  function findDevice() {
    return page(
      "查找耳机",
      `<div class="dev-product dev-product-small${state.ringing ? " ringing" : ""}"><img data-art="device" alt="MH 耳机"></div>${card(`<b>让耳机响铃</b><p class="dev-copy">请先取下耳机，再通过声音查找附近已连接的设备。</p><p class="dev-copy">${state.ringing ? "正在演示响铃状态；此 Demo 不出声。" : "需要耳机处于已连接状态。"}</p>`)}${primary("ring", state.ringing ? "停止响铃演示" : "开始响铃演示")}${hint("不会播放声音或发送真实响铃指令。")}`,
    );
  }
  function wearGuide() {
    return page(
      "节拍器使用指引",
      `${card('<ol class="dev-steps"><li>先设置希望保持的步频，或选择常用频率。</li><li>按自己的需要设置独立音量和音色。</li><li>点击开始，用节拍提醒帮助保持运动节奏。</li><li>可在按键自定义中选择适合自己的快捷操作。</li></ol>')}${hint("原稿画板名为“佩戴指引”，实际内容是节拍器入门与快捷键。本演示按实际内容命名，具体引导仍待确认。", "dev-pending")}${secondary("go", "去设置节拍器", goto("metronome"))}${secondary("go", "查看按键自定义", goto("buttonSettings"))}`,
    );
  }

  function firmware() {
    return page(
      "固件升级",
      `${card(`<dl class="dev-facts"><div><dt>当前版本</dt><dd>${state.firmware}</dd></div><div><dt>演示版本</dt><dd>1.1.0</dd></div><div><dt>状态</dt><dd>${{ idle: "尚未检查", available: "发现演示新版本", updating: "模拟升级中", done: "已完成模拟升级" }[state.firmwareStatus]}</dd></div></dl>`)}${hint("固件升级复用已有功能。这里只演示检查与完成，不下载固件，不操作耳机。")}${state.firmwareStatus === "updating" ? primary("firmware-complete", "模拟升级完成") : state.firmwareStatus === "available" ? primary("firmware-update", "开始模拟升级") : primary("firmware-check", state.firmwareStatus === "done" ? "重新检查" : "检查演示版本")}`,
    );
  }
  function formatDevice() {
    return page(
      "格式化耳机",
      `${card(`<b>格式化前请确认</b><p class="dev-copy">正式产品的清除范围、备份提示和具体流程需要按已有方案确认。本 Demo 只展示确认与结果，不会删除真实内容，也不会删除 App 中的记录。</p>`)}${state.formatDone ? hint("格式化结果已模拟完成。App 中的运动、随心记和待办仍保留。") : ""}${primary("format", "模拟格式化")}`,
    );
  }
  function unbindDevice() {
    return page(
      "解除绑定",
      `${card(`<b>解除 MH 绑定</b><p class="dev-copy">模拟解除后，耳机状态变为未连接，设备选择页可重新添加。App 记录保持保留。</p>`)}${primary("unbind", state.bound ? "模拟解除绑定" : "已解除，可重新添加")}${!state.bound ? secondary("go", "去设备选择页", goto("devicePicker")) : ""}`,
    );
  }
  function my() {
    return {
      header: api.nav("我的", ""),
      body: `<div class="device-page">${card(`<div class="dev-profile-placeholder">${glyph("UserRound", "fill")}</div><h3 style="text-align:center">${state.login ? "演示账号已登录" : "当前未登录"}</h3><p class="dev-copy" style="text-align:center">不使用真实账号信息</p>`)}${primary("login", state.login ? "切换为未登录演示" : "模拟登录")}${hint("本次需求包未展开「我的」页面，当前仅保留底部入口与登录状态示例。")}</div>`,
      bottom: "my",
      floating: overlay(),
    };
  }
  function deviceSummary() {
    if (!state.login)
      return page(
        "随心记",
        `${card(`<b>请先登录</b><p class="dev-copy">登录后可查看已保存的随心记与总结结果。这里不要求输入真实账号。</p>`)}${primary("login-summary", "模拟登录并继续")}`,
      );
    if (!state.network)
      return page(
        "随心记",
        `${card(`<b>当前没有网络</b><p class="dev-copy">语音记录保留，总结需要联网后再试。</p>`)}${primary("network-summary", "模拟恢复网络")}${secondary("open-notes", "查看已有随心记")}`,
      );
    if (state.summary === "working")
      return page(
        "随心记总结",
        `${card(`<div class="dev-summary-symbol working">${glyph("Sparkles", "fill")}</div><h3 style="text-align:center">正在总结这条记录</h3><p class="dev-copy">已收到一段运动中的语音，正在整理摘要、待办和灵感。</p>`)}${hint("为方便评审，可手动选择下面的演示结果。")}${primary("summary-success", "模拟总结成功")}${secondary("summary-fail", "模拟总结失败")}`,
      );
    if (state.summary === "failed")
      return page(
        "随心记总结",
        `${card(`<div class="dev-summary-symbol">${glyph("CircleAlert", "fill")}</div><h3 style="text-align:center">这次总结没有完成</h3><p class="dev-copy">原始记录仍保留，可以重试或先查看已有记录。</p>`)}${primary("retry-summary", "重试总结")}${secondary("open-notes", "查看随心记列表")}`,
      );
    return page(
      "随心记总结",
      `${card(`<div class="dev-summary-symbol">${glyph("CircleCheck", "fill")}</div><h3 style="text-align:center">总结成功</h3><p class="dev-copy">新增随心记：跑步时想到的两件事</p><p class="dev-copy">进入列表后，新记录会突出显示，便于找到刚刚完成的内容。</p>`)}${primary("new-note", "查看新增随心记")}${secondary("open-notes", "查看全部随心记")}`,
    );
  }
  function overlay() {
    const o = state.overlay;
    if (!o) return "";
    let title = "",
      copy = "",
      confirm = "";
    if (o.type === "volume") {
      title = "播放器音量";
      copy =
        slider("播放音量", state.musicVolume ?? 50, "musicVolume") +
        '<p class="dev-copy">仅演示音量设置，不调整电脑或耳机的真实音量。</p>';
    }
    if (o.type === "ring") {
      title = "请先取下耳机";
      copy =
        '<p class="dev-copy">请勿在佩戴时使用响铃功能。本演示不会出声，仅展示确认与响铃状态。</p>';
      confirm = primary("confirm-ring", "已取下，开始响铃演示");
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
        '<p class="dev-copy">设计稿保留了自定义入口，但导入方式与音色范围尚未明确。当前演示先使用预置音色，不模拟上传。</p>';
    }
    if (o.type === "connection") {
      title = "选择连接演示状态";
      copy = `${options(Object.values(connectionLabels), connectionLabels[state.connection], "set-connection")}<p class="dev-copy">这里仅切换演示条件，不搜索或连接真实蓝牙设备。</p>`;
    }
    if (o.type === "eq") {
      title = "切换为基础音效？";
      copy =
        '<p class="dev-copy">当前已开启杜比音效。使用基础音效将关闭杜比，避免两种处理方式同时开启。</p>';
      confirm = primary("confirm-eq", "继续切换");
    }
    if (o.type === "format") {
      title = "确认模拟格式化？";
      copy =
        '<p class="dev-copy">仅展示格式化结果，不删除 App 记录或任何真实文件。</p>';
      confirm = primary("confirm-format", "确认模拟格式化");
    }
    if (o.type === "unbind") {
      title = "确认解除绑定？";
      copy =
        '<p class="dev-copy">当前演示设备将变为未连接。你可以在设备选择页重新添加。</p>';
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
      api.showToast("按键设置已保存（演示）");
    }
  }
  function chooseEq(value) {
    if (!requireConnected()) return;
    if (state.dolby) {
      state.overlay = { type: "eq", value };
      render();
      return;
    }
    if (value === "自定义") api.go("customEq");
    else {
      state.eq = value;
      render();
      api.showToast("已选择" + value + "模式（演示）");
    }
  }
  function handle(a, el) {
    const action = a.replace(/^dev-/, ""),
      d = el.dataset;
    switch (action) {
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
        api.showToast(
          "已切换为" + connectionLabels[state.connection] + "（演示）",
        );
        break;
      case "bind":
        state.bound = true;
        state.connection = "connected";
        render();
        api.showToast("MH 已模拟添加");
        break;
      case "login":
        state.login = !state.login;
        render();
        break;
      case "network":
        state.network = !state.network;
        render();
        break;
      case "region":
        state.region = d.value;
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
        state.dolby = !state.dolby;
        render();
        api.showToast(
          state.dolby ? "杜比音效已开启（演示）" : "杜比音效已关闭（演示）",
        );
        break;
      case "eq-select":
        chooseEq(d.value);
        break;
      case "confirm-eq": {
        const value = state.overlay.value;
        state.overlay = null;
        if (value === "自定义") api.go("customEq");
        else {
          state.dolby = false;
          state.eq = value;
          render();
        }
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
        state.eq = "自定义";
        state.dolby = false;
        eqDraft = null;
        save();
        api.back();
        api.showToast("已保存并使用「" + name + "」（演示）");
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
        api.showToast(
          state.metro.enabled
            ? "节拍器已开始（进度模拟，不出声）"
            : "节拍器已停止",
        );
        break;
      case "tempo-down":
        state.metro.bpm = Math.max(40, state.metro.bpm - 1);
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
          api.showToast("请先在演示条件中切换为已登录");
          return;
        }
        if (!state.network) {
          api.showToast("当前无网络，请先恢复网络演示状态");
          return;
        }
        state.bindings[state.platform] = true;
        render();
        api.showToast("已模拟连接 " + state.platform);
        break;
      case "platform-disconnect":
        state.bindings[state.platform] = false;
        render();
        api.showToast("已断开模拟连接");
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
          api.showToast("响铃演示已停止");
        } else {
          state.overlay = { type: "ring" };
          render();
        }
        break;
      case "confirm-ring":
        state.ringing = true;
        state.overlay = null;
        render();
        api.showToast("正在演示响铃，不播放声音");
        break;
      case "firmware-check":
        state.firmwareStatus =
          state.firmware === "1.1.0" ? "done" : "available";
        render();
        api.showToast(
          state.firmware === "1.1.0" ? "演示版本已是最新" : "已发现演示新版本",
        );
        break;
      case "firmware-update":
        if (!requireConnected()) return;
        if (!state.network) {
          api.showToast("请先恢复网络演示状态");
          return;
        }
        state.firmwareStatus = "updating";
        render();
        break;
      case "firmware-complete":
        state.firmware = "1.1.0";
        state.firmwareStatus = "done";
        render();
        api.showToast("已模拟升级完成");
        break;
      case "format":
        state.overlay = { type: "format" };
        render();
        break;
      case "confirm-format":
        state.formatDone = true;
        state.overlay = null;
        render();
        api.showToast("格式化结果已模拟完成，App 记录保留");
        break;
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
        api.showToast("已模拟解除绑定");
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
          state.musicPlaying
            ? "正在演示播放状态，不出声"
            : "播放已暂停（演示）",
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
        api.showToast("此操作为界面演示");
    }
  }
  const pages = {
    device: home,
    deviceSettings,
    devicePicker,
    deviceInfo,
    messages,
    onboarding,
    metronome,
    voiceSettings,
    buttonSettings,
    platforms,
    platformDetail,
    eq,
    customEq,
    dualDevice,
    findDevice,
    wearGuide,
    firmware,
    formatDevice,
    unbindDevice,
    my,
    deviceSummary,
  };
  window.MH_DEVICE = {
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
