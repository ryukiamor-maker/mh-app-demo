window.MH_DOCS = {
  device: {
    title: "设备",
    path: ["设备"],
    level: "设备",
    purpose: "从耳机状态进入常用功能，声音模式横向滑动切换。",
    features: [
      {
        title: "设备状态",
        desc: "查看连接、电量和当前设备。电量可用 Shokz AI 查询。",
        pri: "基础",
      },
      {
        title: "音效快捷切换",
        desc: "横滑选择六种预设或进入两组自定义音效，杜比单独开关。",
        pri: "P0",
      },
      {
        title: "随心记状态卡",
        desc: "主区域打开列表，角标直达新增详情，查看后角标消失。卡片显示待联网、同步中、解析中或已完成。",
        pri: "P1",
      },
      {
        title: "功能卡片",
        desc: "通过卡片状态判断哪些功能在运行，点按进入设置。",
        pri: "待确认",
      },
    ],
    expectations: ["看见同步进展，有新增时一步打开，没有新增时仍能进入列表。"],
    rules: [],
    pending: "新录音用一条样例演示。多条同时完成时建议先看本次新增列表。",
    next: [
      { label: "消息", page: "messages" },
      { label: "选择设备", page: "devicePicker" },
      { label: "设备信息", page: "deviceInfo" },
      { label: "音效模式", page: "eq" },
      { label: "Shokz AI", page: "aiVoice" },
      { label: "第三方绑定", page: "platforms" },
      { label: "节拍器", page: "metronome" },
      { label: "双设备连接", page: "dualDevice" },
      { label: "按键自定义", page: "buttonSettings" },
      { label: "更多设置", page: "deviceSettings" },
      { label: "随心记", page: "notes" },
      { label: "随心记详情", page: "noteDetail" },
    ],
  },
  messages: {
    title: "消息",
    path: ["设备", "消息"],
    level: "设备",
    purpose: "查看设备和服务提醒。",
    features: [
      {
        title: "消息列表",
        desc: "保留原有消息入口与消息内容展示。",
        pri: "待确认",
      },
    ],
    expectations: ["不离开设备管理就能读到相关提醒。"],
    rules: [],
    pending: null,
    next: [],
  },
  devicePicker: {
    title: "选择设备",
    path: ["设备", "选择设备"],
    level: "设备",
    purpose: "切换当前耳机或重新添加已解绑的耳机。",
    features: [
      {
        title: "设备列表",
        desc: "查看设备名和连接状态，选择设备返回首页。",
        pri: "待确认",
      },
    ],
    expectations: ["能分清已绑定但未连接和已解绑两种状态。"],
    rules: [],
    pending: null,
    next: [],
  },
  deviceInfo: {
    title: "设备信息",
    path: ["设备", "设备信息"],
    level: "设备",
    purpose: "查看耳机信息并修改设备名称。",
    features: [
      {
        title: "型号与版本",
        desc: "显示产品型号、固件版本和设备地址。",
        pri: "基础",
      },
      { title: "设备名称", desc: "编辑并保存设备名称。", pri: "基础" },
      {
        title: "电量",
        desc: "按十个百分点显示剩余电量，支持语音查询。",
        pri: "P1",
      },
      {
        title: "自动关机",
        desc: "选择闲置后多久关机，具体时长选项待确认。",
        pri: "基础",
      },
    ],
    expectations: ["名称修改后在设备列表里也能看到，断开时不显示错误的电量。"],
    rules: [],
    pending: null,
    next: [],
  },
  eq: {
    title: "音效模式",
    path: ["设备", "音效模式"],
    level: "设备",
    purpose: "选择适合当前场景的声音。",
    features: [
      {
        title: "杜比音效",
        desc: "开启前提示续航影响，遇到不兼容的音效时先确认切换。",
        pri: "P0",
      },
      {
        title: "六种预设",
        desc: "标准、听书、低音增强、大音量、纯骨导和隐私保护。支持 Shokz AI 语音切换。",
        pri: "P0",
      },
      {
        title: "自适应音量",
        desc: "单独开启或关闭自动调节。自适应音量和杜比开关也支持 Shokz AI 语音控制。",
        pri: "P1",
      },
    ],
    expectations: ["切换音效前了解它对杜比和续航的影响。"],
    rules: [],
    pending: null,
    next: [{ label: "自定义音效", page: "customEq" }],
  },
  customEq: {
    title: "自定义音效",
    path: ["设备", "音效模式", "自定义音效"],
    level: "设备",
    purpose: "在一屏内调完五个频段，无需上下滚动。",
    features: [
      {
        title: "频段调节",
        desc: "纵向拖动，实时显示增益，支持一键归零。",
        pri: "P0",
      },
      {
        title: "两组音效",
        desc: "命名、保存并使用或清空一组，未保存退出前提醒。",
        pri: "P0",
      },
    ],
    expectations: ["拖动时只改变当前频段，数值实时更新，不带动页面滚动。"],
    rules: [],
    pending: null,
    next: [],
  },
  aiVoice: {
    title: "Shokz AI",
    path: ["设备", "Shokz AI"],
    level: "设备",
    purpose: "集中管理语音唤醒、识别和播报偏好。",
    features: [
      {
        title: "语音总开关",
        desc: "首次使用说明唤醒方式，开关控制耳机语音交互。",
        pri: "P0",
      },
      { title: "唤醒词", desc: "按地区和语言选择唤醒词。", pri: "P0" },
      {
        title: "播报语言",
        desc: "更换语音回复和运动数据播报使用的语言。",
        pri: "P0",
      },
    ],
    expectations: [
      "唤醒和播报偏好集中管理，支持语音控制的设备功能仍放在原有位置。",
    ],
    rules: [],
    pending: null,
    next: [
      { label: "自定义热词", page: "words" },
      { label: "运动数据播报", page: "voiceSettings" },
    ],
  },
  words: {
    title: "自定义热词",
    path: ["设备", "Shokz AI", "自定义热词"],
    level: "设备",
    purpose: "录入常用人名或术语，让后续转写和总结更准确。",
    features: [
      {
        title: "词库开关",
        desc: "关闭后保留词表，仍可新增、修改和删除。软件包第49项标P2，第87项标P1。",
        pri: "待确认",
      },
      {
        title: "个人词表",
        desc: "输入后直接添加，支持编辑与删除，下一次处理录音时生效。",
        pri: "待确认",
      },
      {
        title: "账号保留",
        desc: "同账号换手机或耳机后保留个人热词。",
        pri: "P1",
      },
    ],
    expectations: ["停用后词表不丢失，修改不影响已经生成的转写。"],
    rules: [],
    pending: "软件包第 49 项与第 87 项分别为 P2 和 P1，需统一优先级。",
    next: [],
  },
  voiceSettings: {
    title: "运动数据播报",
    path: ["设备", "Shokz AI", "运动数据播报"],
    level: "设备",
    purpose: "按平台和运动分别设置，语音询问时只听所选数据。",
    features: [
      {
        title: "平台与运动",
        desc: "先选数据来源，再选该平台支持的运动。可提前配置，绑定后使用。",
        pri: "P1",
      },
      {
        title: "播报项目",
        desc: "按可用项目多选，至少保留一项才能保存。不同组合独立记忆。",
        pri: "P1",
      },
      {
        title: "语音查询",
        desc: "用户询问当前数据时，耳机按保存的项目、单位和语言播报。",
        pri: "P0",
      },
    ],
    expectations: ["不同运动的播报偏好互不覆盖，不会保存空的播报清单。"],
    rules: [],
    pending:
      "依赖需求写默认全选，新稿举例五选四。此处按五选四演示，各平台实时字段和默认项待核实。",
    next: [],
  },
  platforms: {
    title: "第三方绑定",
    path: ["设备", "第三方绑定"],
    level: "设备",
    purpose: "所有可绑定平台集中展示，点击单个平台查看授权范围。",
    features: [
      {
        title: "运动平台",
        desc: "一次只启用一个来源，切换前提示。解绑后保留历史记录。",
        pri: "P1",
      },
      {
        title: "音乐平台",
        desc: "显示授权状态，绑定后可通过 Shokz AI 搜歌和控制播放。",
        pri: "P0",
      },
      {
        title: "AI平台",
        desc: "单独授权每个外部助手，随时修改或撤回。",
        pri: "P2",
      },
    ],
    expectations: ["用户从同一处检查授权，并能辨认持续授权与单次导出的区别。"],
    rules: [],
    pending: null,
    next: [{ label: "绑定与权限", page: "platformDetail" }],
  },
  platformDetail: {
    title: "绑定与权限",
    path: ["设备", "第三方绑定", "绑定与权限"],
    level: "设备",
    purpose: "各个平台独立授权，只开放用户同意的内容。",
    features: [
      {
        title: "Garmin",
        desc: "授权同步运动记录，连接后引导在手表开始运动。",
        pri: "P0",
      },
      {
        title: "Apple健康",
        desc: "查看并勾选允许读取的健康数据，再确认授权。",
        pri: "P0",
      },
      {
        title: "Google Health",
        desc: "连接健康数据来源，具体字段待平台核实。",
        pri: "P1",
      },
      {
        title: "Strava、华为运动健康、三星健康",
        desc: "分平台确认记录同步与实时数据能力。",
        pri: "P2",
      },
      {
        title: "QQ音乐、Spotify、Amazon Music",
        desc: "确认账号授权后返回查看绑定状态。",
        pri: "P0",
      },
      {
        title: "网易云音乐、Apple Music、YouTube Music",
        desc: "后续候选音乐平台，支持授权和解绑。",
        pri: "P1",
      },
      {
        title: "外部AI授权范围",
        desc: "WorkBuddy、豆包、Claude、ChatGPT分别设置可读内容。至少选择一项才可授权，通过MCP提供访问。",
        pri: "P2",
      },
    ],
    expectations: ["用户知道谁能访问哪些数据，也能主动停止授权。"],
    rules: [],
    pending:
      "各平台可用地区、实时字段和授权范围需逐家确认。此处不代表平台已接入。",
    next: [],
  },
  metronome: {
    title: "节拍器",
    path: ["设备", "节拍器"],
    level: "设备",
    purpose: "训练中按目标步频打拍，主页显示运行状态。",
    features: [
      {
        title: "开关与步频",
        desc: "设置目标频率并开始或停止，耳机端变化同步显示。",
        pri: "P1",
      },
      { title: "独立音量", desc: "单独调节节拍器音量。", pri: "P1" },
      { title: "预设音色", desc: "选择三种预设音色。", pri: "P2" },
      { title: "语音控制", desc: "可通过 Shokz AI 控制节拍器。", pri: "P0" },
    ],
    expectations: ["回到首页仍能判断节拍器是否运行和当前频率。"],
    rules: [],
    pending: null,
    next: [],
  },
  dualDevice: {
    title: "双设备连接",
    path: ["设备", "双设备连接"],
    level: "设备",
    purpose: "管理同时连接的两台设备。",
    features: [
      { title: "连接开关", desc: "打开或关闭双设备连接。", pri: "基础" },
      {
        title: "配对记录",
        desc: "连接、断开或移除第二台设备，保护当前手机连接。",
        pri: "基础",
      },
      {
        title: "语音操作",
        desc: "支持 Shokz AI 控制，按实际连接结果更新状态。",
        pri: "待确认",
      },
    ],
    expectations: ["切换第二台设备时，当前手机的连接不会被误断开。"],
    rules: [],
    pending: null,
    next: [],
  },
  buttonSettings: {
    title: "按键自定义",
    path: ["设备", "按键自定义"],
    level: "设备",
    purpose: "选择耳机按键动作对应的功能。",
    features: [
      {
        title: "按键分配",
        desc: "查看按键手势并选择播放、切歌等操作。",
        pri: "基础",
      },
      {
        title: "快捷功能",
        desc: "可分配随心记、Shokz AI、节拍器和 Spotify Tap。",
        pri: "P0",
      },
      { title: "系统语音助手", desc: "按支持范围分配系统助手。", pri: "P2" },
    ],
    expectations: ["用户能明确知道下次按下耳机按键会触发什么。"],
    rules: [],
    pending: null,
    next: [],
  },
  deviceSettings: {
    title: "更多设置",
    path: ["设备", "更多设置"],
    level: "设备",
    purpose: "管理耳机提示、维护和使用帮助。",
    features: [
      {
        title: "自动关机",
        desc: "查看当前时长，进入设备信息修改。",
        pri: "基础",
      },
    ],
    expectations: ["低频设置集中展示，恢复出厂和解绑前都要再次确认。"],
    rules: [],
    pending: null,
    next: [
      { label: "提示音设置", page: "promptV" },
      { label: "查找耳机", page: "findDevice" },
      { label: "固件升级", page: "firmware" },
      { label: "随心记使用指南", page: "tutorialV" },
      { label: "恢复出厂设置", page: "formatDevice" },
      { label: "解除绑定", page: "unbindDevice" },
    ],
  },
  promptV: {
    title: "提示音设置",
    path: ["设备", "更多设置", "提示音设置"],
    level: "设备",
    purpose: "更改耳机本地提示音。",
    features: [
      {
        title: "提示音量与语言",
        desc: "调整提示音音量，选择耳机语言，与 AI 播报语言分开。",
        pri: "基础",
      },
    ],
    expectations: ["调整耳机本地提示时不改变 AI 回复使用的语言。"],
    rules: [],
    pending: "软件包第 24 项列七种，第 35 项列四种。暂展示七种。",
    next: [],
  },
  findDevice: {
    title: "查找耳机",
    path: ["设备", "更多设置", "查找耳机"],
    level: "设备",
    purpose: "通过响铃找回附近耳机。",
    features: [
      {
        title: "响铃与停止",
        desc: "已连接时提示先取下耳机，确认后开始，可随时停止。",
        pri: "基础",
      },
    ],
    expectations: ["开始前先提醒取下耳机，找到后能立即停止响铃。"],
    rules: [],
    pending: null,
    next: [],
  },
  firmware: {
    title: "固件升级",
    path: ["设备", "更多设置", "固件升级"],
    level: "设备",
    purpose: "检查版本并引导完成耳机更新。",
    features: [
      { title: "版本检查", desc: "显示当前版本和可用更新。", pri: "基础" },
      {
        title: "升级限制",
        desc: "语音交互、正在录音或有未同步录音时说明处理方式。",
        pri: "基础",
      },
    ],
    expectations: [
      "不能升级时，用户能知道要先结束语音、保存录音还是恢复网络。",
    ],
    rules: [],
    pending: null,
    next: [],
  },
  tutorialV: {
    title: "随心记使用指南",
    path: ["设备", "更多设置", "随心记使用指南"],
    level: "设备",
    purpose: "了解如何用耳机录音并在手机查看。",
    features: [
      {
        title: "按键记录",
        desc: "示范开始和结束录音，告知被打断后的处理方式。",
        pri: "P0",
      },
      {
        title: "重连与离线",
        desc: "重连后同步，等待网络时先保留录音，恢复网络后再整理。",
        pri: "P0",
      },
      {
        title: "查看新增",
        desc: "在设备页查看同步阶段，点击新增气泡直达详情。",
        pri: "P1",
      },
    ],
    expectations: ["首次录音后，用户知道在哪里查看原声和整理进度。"],
    rules: [],
    pending: null,
    next: [],
  },
  formatDevice: {
    title: "恢复出厂设置",
    path: ["设备", "更多设置", "恢复出厂设置"],
    level: "设备",
    purpose: "清空耳机设置前告知影响。",
    features: [
      {
        title: "二次确认",
        desc: "提示未同步录音、配对和个性化设置的变化，已同步内容保留。",
        pri: "基础",
      },
    ],
    expectations: ["重置前说清楚哪些资料会清空，哪些仍会保留。"],
    rules: [],
    pending: null,
    next: [],
  },
  unbindDevice: {
    title: "解除绑定",
    path: ["设备", "更多设置", "解除绑定"],
    level: "设备",
    purpose: "从当前账号移除耳机。",
    features: [
      {
        title: "解除与重连",
        desc: "确认解除，保留历史记录，可重新添加。",
        pri: "待确认",
      },
    ],
    expectations: ["解除绑定后可以重新添加设备，并找回账号中的原有记录。"],
    rules: [],
    pending: null,
    next: [],
  },
  records: {
    title: "记录",
    path: ["记录"],
    level: "记录",
    purpose: "运动、会议、随心记三个页签共用右上角的待办入口。",
    features: [
      {
        title: "未完成数",
        desc: "只统计已确认且未完成的待办，未确认建议不计入。",
        pri: "待确认",
      },
      {
        title: "页签切换",
        desc: "三类记录分别展示，合集不占用页签。",
        pri: "待确认",
      },
    ],
    expectations: ["在任何一个记录页签都能处理待办，不必切换到随心记。"],
    rules: [],
    pending: null,
    next: [
      { label: "全部待办", page: "todos" },
      { label: "运动记录", page: "sports6" },
      { label: "会议记录", page: "meetings" },
      { label: "随心记", page: "notes" },
    ],
  },
  todos: {
    title: "全部待办",
    path: ["记录", "全部待办"],
    level: "记录",
    purpose: "统一处理会议与随心记中已确认的待办。",
    features: [
      {
        title: "来源与筛选",
        desc: "按日期范围、标签、状态和来源筛选。点来源回到具体会议或随心记。",
        pri: "待确认",
      },
      {
        title: "单条管理",
        desc: "勾选完成或恢复，左滑或点更多可编辑内容、标签、时间和删除。",
        pri: "P0",
      },
      {
        title: "多选",
        desc: "长按自动选中当前项，也可点多选。支持全选、同步日历和确认删除，左上角退出。",
        pri: "待确认",
      },
      {
        title: "系统日历",
        desc: "首次引导授权，同意后默认自动同步。关闭后仍可单条或批量同步有时间的已确认待办。",
        pri: "P0",
      },
    ],
    expectations: ["待办数与已确认的未完成项一致。查看来源不会丢失原记录。"],
    rules: [],
    pending:
      "暂保留可见的多选入口。授权后同步已有的定时待办，未设置时间的暂不写入日历。",
    next: [
      { label: "会议详情", page: "meetingDetail" },
      { label: "随心记详情", page: "noteDetail" },
    ],
  },
  sports6: {
    title: "运动记录",
    path: ["记录", "运动记录"],
    level: "记录",
    purpose: "查看第三方平台同步的历史运动。",
    features: [
      {
        title: "运动卡片",
        desc: "按时间倒序展示来源、运动数据、收藏与关联内容数量。未绑定时提供引导。",
        pri: "待确认",
      },
      {
        title: "记录筛选",
        desc: "起止日都包括，可按运动类型、收藏和是否有关联随心记筛选。运动本身没有标签。",
        pri: "待确认",
      },
    ],
    expectations: ["不进入详情，也能看出本次运动是否有值得回顾的语音记录。"],
    rules: [],
    pending: null,
    next: [
      { label: "运动总览", page: "overview" },
      { label: "运动详情", page: "sportDetail" },
      { label: "全部待办", page: "todos" },
    ],
  },
  overview: {
    title: "运动总览",
    path: ["记录", "运动记录", "运动总览"],
    level: "记录",
    purpose: "从顶部切换运动类型，分时段回顾表现。",
    features: [
      {
        title: "类型与周期",
        desc: "全部、跑步、骑行、游泳，支持日、周、月、年、总。",
        pri: "待确认",
      },
      {
        title: "趋势与最佳记录",
        desc: "查看统计、柱形图和各次运动。累计视图查看最佳记录。",
        pri: "待确认",
      },
    ],
    expectations: ["同一运动类型下切换日期，统计、趋势和明细始终一致。"],
    rules: [],
    pending: null,
    next: [],
  },
  sportDetail: {
    title: "运动详情",
    path: ["记录", "运动记录", "运动详情"],
    level: "记录",
    purpose: "将运动数据、路线和本次录下的多条随心记放在一起。",
    features: [
      {
        title: "运动指标",
        desc: "按类型展示距离、配速或速度、时长、心率等可用指标。",
        pri: "待确认",
      },
      {
        title: "运动与录音关联",
        desc: "按原录制时间关联多条随心记，离线补传后归回原运动。无可靠路线时只展示记录。",
        pri: "P0",
      },
      {
        title: "本次AI整理",
        desc: "汇总本次所有随心记的待办与随想，确认、编辑和删除与原记录同步。",
        pri: "P0",
      },
      {
        title: "录音和转写",
        desc: "点播放回听，点转写打开对应随心记，查看记录时的数据。",
        pri: "P0",
      },
      {
        title: "加入合集",
        desc: "点文件夹图标选合集。可在同一弹窗新建并返回选择，默认同时加入关联随心记。",
        pri: "P2",
      },
    ],
    expectations: ["既能回顾整次运动，也能从路线或转写找到某一条原始录音。"],
    rules: [],
    pending:
      "按修改稿取消运动标签，保留随心记和子项标签。与软件包第 47 项中运动事件展示标签的要求有差异。",
    next: [
      { label: "运动路线", page: "mapView" },
      { label: "随心记详情", page: "noteDetail" },
    ],
  },
  mapView: {
    title: "运动路线",
    path: ["记录", "运动记录", "运动详情", "运动路线"],
    level: "记录",
    purpose: "由路线上的位置回看当时说的话。",
    features: [
      {
        title: "路线与标记",
        desc: "可拖动缩放。点击地图标记或下方列表，直接进入对应随心记详情。",
        pri: "P0",
      },
    ],
    expectations: ["一次点击即可从运动位置找到对应录音，返回后仍在原路线。"],
    rules: [],
    pending: null,
    next: [{ label: "随心记详情", page: "noteDetail" }],
  },
  meetings: {
    title: "会议记录",
    path: ["记录", "会议记录"],
    level: "记录",
    purpose: "保留已有会议入口，会议不加入合集。",
    features: [
      {
        title: "会议列表",
        desc: "复用现有会议产品，查看时间、摘要、收藏和待办。",
        pri: "待确认",
      },
    ],
    expectations: ["继续使用既有会议体验，会议待办与随心记待办一起管理。"],
    rules: [],
    pending: null,
    next: [
      { label: "会议详情", page: "meetingDetail" },
      { label: "全部待办", page: "todos" },
    ],
  },
  meetingDetail: {
    title: "会议详情",
    path: ["记录", "会议记录", "会议详情"],
    level: "记录",
    purpose: "从会议回看会议总结和转写。",
    features: [
      {
        title: "会议待办",
        desc: "会议待办进入全局汇总，支持从待办回到会议。",
        pri: "待确认",
      },
    ],
    expectations: ["可以从待办追溯当时的讨论内容，会议不参与合集。"],
    rules: [],
    pending: null,
    next: [],
  },
  notes: {
    title: "随心记",
    path: ["记录", "随心记"],
    level: "记录",
    purpose: "浏览耳机录下的内容，从这里查看随想和合集。",
    features: [
      {
        title: "记录卡片",
        desc: "录音时间、时长、标题、摘要和标签。运动中记录显示当时的距离、配速和用时。",
        pri: "P0",
      },
      {
        title: "按条件筛选",
        desc: "起止日期、多个标签、收藏和是否在运动中。标签按任一命中，筛选内不管理标签。",
        pri: "P0",
      },
      {
        title: "更多操作",
        desc: "仅保留加入合集、编辑标签、删除。不提供左滑和整条同步日历。",
        pri: "待确认",
      },
    ],
    expectations: [
      "先判断记录发生在什么场景，再选择查看原话、随想或主题合集。",
    ],
    rules: [],
    pending:
      "按本次修改稿移除关键词搜索，与软件包第 46 项有差异。多标签暂按匹配任一项处理。删除随心记暂按同时删除子项演示，需确认已确认待办是否保留。",
    next: [
      { label: "随心记详情", page: "noteDetail" },
      { label: "全部随想", page: "ideas" },
      { label: "我的合集", page: "books" },
      { label: "全部待办", page: "todos" },
    ],
  },
  noteDetail: {
    title: "随心记详情",
    path: ["记录", "随心记", "随心记详情"],
    level: "记录",
    purpose: "先看摘要，再核对原话和 AI 整理结果。",
    features: [
      {
        title: "标题与原声",
        desc: "可改标题、回听、复制原始转写、反馈转写质量并查看关联运动。",
        pri: "P0",
      },
      {
        title: "未完成整理",
        desc: "正在同步或解析时显示当前进度，已有原声可以回听。",
        pri: "P1",
      },
      {
        title: "无有效内容",
        desc: "录音没有可整理的信息时不生成摘要、待办或随想。",
        pri: "P0",
      },
      {
        title: "待办确认",
        desc: "所有建议展开，点加号或全部确认。已确认的按确认时间从早到晚置顶，再勾选完成。",
        pri: "待确认",
      },
      {
        title: "待办与随想",
        desc: "左滑和更多提供相同操作，内容和标签一起编辑。仅已确认待办可同步日历。",
        pri: "P0",
      },
      {
        title: "标签初始生成",
        desc: "汇总待办和随想的标签并去重。生成后各自独立，修改子项不重写原记录。",
        pri: "P0",
      },
      {
        title: "标签编辑",
        desc: "在编辑弹窗新建并选中标签，供后续新录音匹配。预设不能删除，自建可改名，删除需确认对所有内容的影响。",
        pri: "P0",
      },
      {
        title: "加入合集",
        desc: "将单条随心记加入已有或新建合集。",
        pri: "P2",
      },
    ],
    expectations: [
      "确认任务与同步日历分开。整理结果可以修正，原话始终可回听。",
    ],
    rules: [],
    pending: "建议完成后保持原位置，避免勾选时列表跳动。",
    next: [
      { label: "外部导出", page: "exportV" },
      { label: "运动详情", page: "sportDetail" },
    ],
  },
  exportV: {
    title: "外部导出",
    path: ["记录", "随心记", "随心记详情", "外部导出"],
    level: "记录",
    purpose: "一次性导出单条随心记或合集中的随心记。",
    features: [
      {
        title: "内容与预览",
        desc: "选择支持的转写、摘要或音频，预览后确认，记住上次选择并可恢复默认。",
        pri: "P2",
      },
      {
        title: "笔记应用",
        desc: "Notion、Google Keep、Apple Notes。按前次 App 要求暂列 P2，软件包第91项与依赖需求均将 Notion 列为 P0。",
        pri: "P2",
      },
      {
        title: "待办与日历",
        desc: "Todoist、Google Tasks、Google Calendar，仅导出符合条件的待办。",
        pri: "P2",
      },
      {
        title: "外部AI工具",
        desc: "向 ChatGPT、Claude 或 WorkBuddy 导出所选内容，不授予持续访问权限。软件包第95项为 P2，依赖需求为 P1。",
        pri: "P2",
      },
    ],
    expectations: ["发送前核实内容、目标和数量，一次导出不代表长期授权。"],
    rules: [],
    pending:
      "本项目此前把外部导出统一列为 P2。软件包将 Notion 定为 P0，依赖需求将外部 AI 导出列为 P1，需统一。",
    next: [],
  },
  ideas: {
    title: "全部随想",
    path: ["记录", "随心记", "全部随想"],
    level: "记录",
    purpose: "汇总来自随心记的想法。",
    features: [
      {
        title: "随想列表",
        desc: "独立按日期和标签筛选，可回到原记录。",
        pri: "待确认",
      },
      {
        title: "编辑与删除",
        desc: "左滑或点更多，修改内容与标签，删除不影响原录音。",
        pri: "P0",
      },
    ],
    expectations: ["集中回顾不同时间的想法，无需逐条翻找随心记。"],
    rules: [],
    pending: null,
    next: [{ label: "随心记详情", page: "noteDetail" }],
  },
  books: {
    title: "我的合集",
    path: ["记录", "随心记", "我的合集"],
    level: "记录",
    purpose: "用主题收纳运动记录和随心记。",
    features: [
      {
        title: "合集列表",
        desc: "按名称、描述及运动和随心记数量区分合集，从这里新建或查看。",
        pri: "P2",
      },
    ],
    expectations: ["一个主题只需一个入口，运动和随心记可以分别管理。"],
    rules: [],
    pending: null,
    next: [
      { label: "新建与编辑合集", page: "bookEdit" },
      { label: "合集详情", page: "book" },
    ],
  },
  bookEdit: {
    title: "新建与编辑合集",
    path: ["记录", "随心记", "我的合集", "新建与编辑合集"],
    level: "记录",
    purpose: "可先建空合集，也可以一次选择多条内容。",
    features: [
      {
        title: "名称与描述",
        desc: "填写名称和最多50字的整理目标，描述影响概要重点。",
        pri: "P2",
      },
      {
        title: "跨页签选择",
        desc: "选整次运动默认带入关联随心记，取消任一条后联动取消全选，重新勾选补齐，不重复添加。",
        pri: "P2",
      },
    ],
    expectations: ["一次加入多条记录之后，仍能逐条决定保留哪些内容。"],
    rules: [],
    pending: null,
    next: [{ label: "合集详情", page: "book" }],
  },
  book: {
    title: "合集详情",
    path: ["记录", "随心记", "我的合集", "合集详情"],
    level: "记录",
    purpose: "分开管理运动与随心记，按目标生成概要。",
    features: [
      {
        title: "内容管理",
        desc: "运动与随心记分别移除，不连带删除另一方。支持编辑或删除合集，原记录保留。",
        pri: "P2",
      },
      {
        title: "手动生成概要",
        desc: "根据描述和转写整理心得，运动统计单独展示。空合集不能生成，内容更新后提示重新生成。",
        pri: "P2",
      },
      {
        title: "导出随心记",
        desc: "复用外部导出，仅处理合集里的随心记内容。",
        pri: "P2",
      },
    ],
    expectations: [
      "移除运动后保留心得，移除随心记后保留运动，重复添加只计一次。",
    ],
    rules: [],
    pending:
      "软件包第 82 项限制将第三方运动数据交给模型。这里由 App 展示运动统计，AI 只整理文字。仅有运动时是否允许生成待定。",
    next: [
      { label: "新建与编辑合集", page: "bookEdit" },
      { label: "运动详情", page: "sportDetail" },
      { label: "随心记详情", page: "noteDetail" },
      { label: "外部导出", page: "exportV" },
    ],
  },
  my: {
    title: "我的",
    path: ["我的"],
    level: "我的",
    purpose: "保留原账号、服务和设置结构。",
    features: [
      {
        title: "个人与服务",
        desc: "查看账号、产品及帮助入口。后台运行指引在 App 设置里。",
        pri: "待确认",
      },
    ],
    expectations: [
      "保持熟悉的账号和服务布局，引导用户在 App 设置里找到后台运行说明。",
    ],
    rules: [],
    pending: null,
    next: [
      { label: "个人资料", page: "profile" },
      { label: "绑定产品", page: "register" },
      { label: "App设置", page: "appSet" },
      { label: "常见问题", page: "faq" },
      { label: "用户手册", page: "manual" },
      { label: "关于韶音", page: "about" },
      { label: "有奖调研", page: "survey" },
      { label: "韶音会员", page: "vip" },
      { label: "法律声明", page: "law" },
      { label: "活动与版本", page: "banner" },
    ],
  },
  profile: {
    title: "个人资料",
    path: ["我的", "个人资料"],
    level: "我的",
    purpose: "管理账号信息。",
    features: [
      {
        title: "资料与登录",
        desc: "沿用头像、昵称、联系方式和登录状态等入口。",
        pri: "待确认",
      },
    ],
    expectations: ["区分账号资料和耳机信息，用户能确认当前登录身份。"],
    rules: [],
    pending: null,
    next: [],
  },
  register: {
    title: "绑定产品",
    path: ["我的", "绑定产品"],
    level: "我的",
    purpose: "管理已注册产品。",
    features: [
      {
        title: "注册与查看",
        desc: "保留产品注册和已绑定产品入口。",
        pri: "待确认",
      },
    ],
    expectations: ["区分产品注册和当前蓝牙连接状态。"],
    rules: [],
    pending: null,
    next: [],
  },
  appSet: {
    title: "App设置",
    path: ["我的", "App设置"],
    level: "我的",
    purpose: "集中管理手机上的应用偏好。",
    features: [
      {
        title: "通知与后台",
        desc: "将通知开关与后台运行指引分开。",
        pri: "待确认",
      },
    ],
    expectations: ["能分别找到界面偏好、消息通知与后台运行帮助。"],
    rules: [],
    pending: null,
    next: [
      { label: "App语言", page: "language" },
      { label: "深色模式", page: "theme" },
      { label: "系统通知设置", page: "notify" },
      { label: "后台运行设置", page: "backgroundV" },
    ],
  },
  language: {
    title: "App语言",
    path: ["我的", "App设置", "App语言"],
    level: "我的",
    purpose: "选择界面语言。",
    features: [
      {
        title: "语言列表",
        desc: "沿用已有语言选择，独立于耳机提示音。",
        pri: "待确认",
      },
    ],
    expectations: ["更换界面语言时，不会误改耳机本地提示音。"],
    rules: [],
    pending: null,
    next: [],
  },
  theme: {
    title: "深色模式",
    path: ["我的", "App设置", "深色模式"],
    level: "我的",
    purpose: "管理应用显示偏好。",
    features: [
      { title: "外观", desc: "跟随系统或手动选择浅色、深色。", pri: "待确认" },
    ],
    expectations: ["能明确知道当前是否跟随系统外观。"],
    rules: [],
    pending: null,
    next: [],
  },
  notify: {
    title: "系统通知设置",
    path: ["我的", "App设置", "系统通知设置"],
    level: "我的",
    purpose: "接收服务提醒。",
    features: [
      {
        title: "通知开关",
        desc: "开关系统通知，单独设置运营消息。",
        pri: "待确认",
      },
    ],
    expectations: ["运营消息可以单独关闭，避免用户为此关闭所有提醒。"],
    rules: [],
    pending: null,
    next: [],
  },
  backgroundV: {
    title: "后台运行设置",
    path: ["我的", "App设置", "后台运行设置"],
    level: "我的",
    purpose: "帮助用户减少后台中断。",
    features: [
      {
        title: "分系统指引",
        desc: "按 Android、iOS、鸿蒙展示蓝牙、后台运行和启动管理步骤，实际路径按机型确认。",
        pri: "基础",
      },
    ],
    expectations: ["按手机类型看到具体操作步骤，不承诺系统一定允许持续运行。"],
    rules: [],
    pending: "仅演示引导步骤。各系统和机型的实际路径待验证。",
    next: [],
  },
  faq: {
    title: "常见问题",
    path: ["我的", "常见问题"],
    level: "我的",
    purpose: "查看产品帮助和支持。",
    features: [
      {
        title: "帮助分类",
        desc: "沿用搜索帮助、产品、订单、保修和联系支持入口。",
        pri: "待确认",
      },
    ],
    expectations: ["按问题找到产品帮助或进一步联系支持。"],
    rules: [],
    pending: null,
    next: [],
  },
  manual: {
    title: "用户手册",
    path: ["我的", "用户手册"],
    level: "我的",
    purpose: "查看不同产品的使用手册。",
    features: [
      { title: "型号列表", desc: "从产品型号进入手册。", pri: "待确认" },
    ],
    expectations: ["用户可先确认型号再查找对应说明。"],
    rules: [],
    pending: null,
    next: [],
  },
  about: {
    title: "关于韶音",
    path: ["我的", "关于韶音"],
    level: "我的",
    purpose: "查看品牌和售后信息。",
    features: [
      {
        title: "品牌服务",
        desc: "保留官网、品牌故事、售后和反馈。",
        pri: "待确认",
      },
    ],
    expectations: ["从品牌信息进入售后和反馈渠道。"],
    rules: [],
    pending: null,
    next: [],
  },
  survey: {
    title: "有奖调研",
    path: ["我的", "有奖调研"],
    level: "我的",
    purpose: "查看参与中的问卷。",
    features: [
      { title: "调研活动", desc: "沿用活动与无问卷时的提示。", pri: "待确认" },
    ],
    expectations: ["没有问卷时也能清楚了解当前状态。"],
    rules: [],
    pending: null,
    next: [],
  },
  vip: {
    title: "韶音会员",
    path: ["我的", "韶音会员"],
    level: "我的",
    purpose: "查看会员服务。",
    features: [
      { title: "会员中心", desc: "保留会员和推荐计划入口。", pri: "待确认" },
    ],
    expectations: ["能识别会员服务及推荐计划的入口。"],
    rules: [],
    pending: null,
    next: [],
  },
  law: {
    title: "法律声明",
    path: ["我的", "法律声明"],
    level: "我的",
    purpose: "查看用户协议和隐私政策。",
    features: [
      { title: "协议与政策", desc: "保留版本和协议入口。", pri: "待确认" },
    ],
    expectations: ["在同一处找到协议、政策及隐私偏好。"],
    rules: [],
    pending: null,
    next: [{ label: "隐私偏好", page: "privacy" }],
  },
  privacy: {
    title: "隐私偏好",
    path: ["我的", "法律声明", "隐私偏好"],
    level: "我的",
    purpose: "管理个人数据使用偏好。",
    features: [
      { title: "偏好开关", desc: "沿用现有营销偏好设置。", pri: "待确认" },
    ],
    expectations: ["用户可以随时查看或撤回营销相关偏好。"],
    rules: [],
    pending: null,
    next: [],
  },
  banner: {
    title: "活动与版本",
    path: ["我的", "活动与版本"],
    level: "我的",
    purpose: "查看当前活动和版本信息。",
    features: [
      {
        title: "活动入口",
        desc: "沿用现有活动链接和版本展示。",
        pri: "待确认",
      },
    ],
    expectations: ["用户能查看当前活动和已安装的版本。"],
    rules: [],
    pending: null,
    next: [],
  },
};
window.MH_TREE = [
  {
    id: "device-root",
    page: "device",
    label: "设备",
    children: [
      {
        id: "device0",
        label: "设备状态",
        description: "查看连接、电量和当前设备。电量可用 Shokz AI 查询。",
      },
      {
        id: "device1",
        label: "音效快捷切换",
        description: "横滑选择六种预设或进入两组自定义音效，杜比单独开关。",
      },
      {
        id: "device2",
        label: "随心记状态卡",
        description:
          "主区域打开列表，角标直达新增详情，查看后角标消失。卡片显示待联网、同步中、解析中或已完成。",
      },
      {
        id: "device3",
        label: "功能卡片",
        description: "通过卡片状态判断哪些功能在运行，点按进入设置。",
      },
      {
        id: "messages",
        page: "messages",
        label: "消息",
        children: [
          {
            id: "messages0",
            label: "消息列表",
            description: "保留原有消息入口与消息内容展示。",
          },
        ],
      },
      {
        id: "devicePicker",
        page: "devicePicker",
        label: "选择设备",
        children: [
          {
            id: "devicePicker0",
            label: "设备列表",
            description: "查看设备名和连接状态，选择设备返回首页。",
          },
        ],
      },
      {
        id: "deviceInfo",
        page: "deviceInfo",
        label: "设备信息",
        children: [
          {
            id: "deviceInfo0",
            label: "型号与版本",
            description: "显示产品型号、固件版本和设备地址。",
          },
          {
            id: "deviceInfo1",
            label: "设备名称",
            description: "编辑并保存设备名称。",
          },
          {
            id: "deviceInfo2",
            label: "电量",
            description: "按十个百分点显示剩余电量，支持语音查询。",
          },
          {
            id: "deviceInfo3",
            label: "自动关机",
            description: "选择闲置后多久关机，具体时长选项待确认。",
          },
        ],
      },
      {
        id: "eq",
        page: "eq",
        label: "音效模式",
        children: [
          {
            id: "eq0",
            label: "杜比音效",
            description: "开启前提示续航影响，遇到不兼容的音效时先确认切换。",
          },
          {
            id: "eq1",
            label: "六种预设",
            description:
              "标准、听书、低音增强、大音量、纯骨导和隐私保护。支持 Shokz AI 语音切换。",
          },
          {
            id: "eq2",
            label: "自适应音量",
            description:
              "单独开启或关闭自动调节。自适应音量和杜比开关也支持 Shokz AI 语音控制。",
          },
          {
            id: "customEq",
            page: "customEq",
            label: "自定义音效",
            children: [
              {
                id: "customEq0",
                label: "频段调节",
                description: "纵向拖动，实时显示增益，支持一键归零。",
              },
              {
                id: "customEq1",
                label: "两组音效",
                description: "命名、保存并使用或清空一组，未保存退出前提醒。",
              },
            ],
          },
        ],
      },
      {
        id: "aiVoice",
        page: "aiVoice",
        label: "Shokz AI",
        children: [
          {
            id: "aiVoice0",
            label: "语音总开关",
            description: "首次使用说明唤醒方式，开关控制耳机语音交互。",
          },
          {
            id: "aiVoice1",
            label: "唤醒词",
            description: "按地区和语言选择唤醒词。",
          },
          {
            id: "aiVoice2",
            label: "播报语言",
            description: "更换语音回复和运动数据播报使用的语言。",
          },
          {
            id: "words",
            page: "words",
            label: "自定义热词",
            children: [
              {
                id: "words0",
                label: "词库开关",
                description:
                  "关闭后保留词表，仍可新增、修改和删除。软件包第49项标P2，第87项标P1。",
              },
              {
                id: "words1",
                label: "个人词表",
                description:
                  "输入后直接添加，支持编辑与删除，下一次处理录音时生效。",
              },
              {
                id: "words2",
                label: "账号保留",
                description: "同账号换手机或耳机后保留个人热词。",
              },
            ],
          },
          {
            id: "voiceSettings",
            page: "voiceSettings",
            label: "运动数据播报",
            children: [
              {
                id: "voiceSettings0",
                label: "平台与运动",
                description:
                  "先选数据来源，再选该平台支持的运动。可提前配置，绑定后使用。",
              },
              {
                id: "voiceSettings1",
                label: "播报项目",
                description:
                  "按可用项目多选，至少保留一项才能保存。不同组合独立记忆。",
              },
              {
                id: "voiceSettings2",
                label: "语音查询",
                description:
                  "用户询问当前数据时，耳机按保存的项目、单位和语言播报。",
              },
            ],
          },
        ],
      },
      {
        id: "platforms",
        page: "platforms",
        label: "第三方绑定",
        children: [
          {
            id: "platforms0",
            label: "运动平台",
            description: "一次只启用一个来源，切换前提示。解绑后保留历史记录。",
          },
          {
            id: "platforms1",
            label: "音乐平台",
            description: "显示授权状态，绑定后可通过 Shokz AI 搜歌和控制播放。",
          },
          {
            id: "platforms2",
            label: "AI平台",
            description: "单独授权每个外部助手，随时修改或撤回。",
          },
          {
            id: "platformDetail",
            page: "platformDetail",
            label: "绑定与权限",
            children: [
              {
                id: "platformDetail0",
                label: "Garmin",
                description: "授权同步运动记录，连接后引导在手表开始运动。",
              },
              {
                id: "platformDetail1",
                label: "Apple健康",
                description: "查看并勾选允许读取的健康数据，再确认授权。",
              },
              {
                id: "platformDetail2",
                label: "Google Health",
                description: "连接健康数据来源，具体字段待平台核实。",
              },
              {
                id: "platformDetail3",
                label: "Strava、华为运动健康、三星健康",
                description: "分平台确认记录同步与实时数据能力。",
              },
              {
                id: "platformDetail4",
                label: "QQ音乐、Spotify、Amazon Music",
                description: "确认账号授权后返回查看绑定状态。",
              },
              {
                id: "platformDetail5",
                label: "网易云音乐、Apple Music、YouTube Music",
                description: "后续候选音乐平台，支持授权和解绑。",
              },
              {
                id: "platformDetail6",
                label: "外部AI授权范围",
                description:
                  "WorkBuddy、豆包、Claude、ChatGPT分别设置可读内容。至少选择一项才可授权，通过MCP提供访问。",
              },
            ],
          },
        ],
      },
      {
        id: "metronome",
        page: "metronome",
        label: "节拍器",
        children: [
          {
            id: "metronome0",
            label: "开关与步频",
            description: "设置目标频率并开始或停止，耳机端变化同步显示。",
          },
          {
            id: "metronome1",
            label: "独立音量",
            description: "单独调节节拍器音量。",
          },
          {
            id: "metronome2",
            label: "预设音色",
            description: "选择三种预设音色。",
          },
          {
            id: "metronome3",
            label: "语音控制",
            description: "可通过 Shokz AI 控制节拍器。",
          },
        ],
      },
      {
        id: "dualDevice",
        page: "dualDevice",
        label: "双设备连接",
        children: [
          {
            id: "dualDevice0",
            label: "连接开关",
            description: "打开或关闭双设备连接。",
          },
          {
            id: "dualDevice1",
            label: "配对记录",
            description: "连接、断开或移除第二台设备，保护当前手机连接。",
          },
          {
            id: "dualDevice2",
            label: "语音操作",
            description: "支持 Shokz AI 控制，按实际连接结果更新状态。",
          },
        ],
      },
      {
        id: "buttonSettings",
        page: "buttonSettings",
        label: "按键自定义",
        children: [
          {
            id: "buttonSettings0",
            label: "按键分配",
            description: "查看按键手势并选择播放、切歌等操作。",
          },
          {
            id: "buttonSettings1",
            label: "快捷功能",
            description: "可分配随心记、Shokz AI、节拍器和 Spotify Tap。",
          },
          {
            id: "buttonSettings2",
            label: "系统语音助手",
            description: "按支持范围分配系统助手。",
          },
        ],
      },
      {
        id: "deviceSettings",
        page: "deviceSettings",
        label: "更多设置",
        children: [
          {
            id: "deviceSettings0",
            label: "自动关机",
            description: "查看当前时长，进入设备信息修改。",
          },
          {
            id: "promptV",
            page: "promptV",
            label: "提示音设置",
            children: [
              {
                id: "promptV0",
                label: "提示音量与语言",
                description:
                  "调整提示音音量，选择耳机语言，与 AI 播报语言分开。",
              },
            ],
          },
          {
            id: "findDevice",
            page: "findDevice",
            label: "查找耳机",
            children: [
              {
                id: "findDevice0",
                label: "响铃与停止",
                description: "已连接时提示先取下耳机，确认后开始，可随时停止。",
              },
            ],
          },
          {
            id: "firmware",
            page: "firmware",
            label: "固件升级",
            children: [
              {
                id: "firmware0",
                label: "版本检查",
                description: "显示当前版本和可用更新。",
              },
              {
                id: "firmware1",
                label: "升级限制",
                description: "语音交互、正在录音或有未同步录音时说明处理方式。",
              },
            ],
          },
          {
            id: "tutorialV",
            page: "tutorialV",
            label: "随心记使用指南",
            children: [
              {
                id: "tutorialV0",
                label: "按键记录",
                description: "示范开始和结束录音，告知被打断后的处理方式。",
              },
              {
                id: "tutorialV1",
                label: "重连与离线",
                description:
                  "重连后同步，等待网络时先保留录音，恢复网络后再整理。",
              },
              {
                id: "tutorialV2",
                label: "查看新增",
                description: "在设备页查看同步阶段，点击新增气泡直达详情。",
              },
            ],
          },
          {
            id: "formatDevice",
            page: "formatDevice",
            label: "恢复出厂设置",
            children: [
              {
                id: "formatDevice0",
                label: "二次确认",
                description:
                  "提示未同步录音、配对和个性化设置的变化，已同步内容保留。",
              },
            ],
          },
          {
            id: "unbindDevice",
            page: "unbindDevice",
            label: "解除绑定",
            children: [
              {
                id: "unbindDevice0",
                label: "解除与重连",
                description: "确认解除，保留历史记录，可重新添加。",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "records-root",
    page: "records",
    label: "记录",
    children: [
      {
        id: "records0",
        label: "未完成数",
        description: "只统计已确认且未完成的待办，未确认建议不计入。",
      },
      {
        id: "records1",
        label: "页签切换",
        description: "三类记录分别展示，合集不占用页签。",
      },
      {
        id: "todos",
        page: "todos",
        label: "全部待办",
        children: [
          {
            id: "todos0",
            label: "来源与筛选",
            description:
              "按日期范围、标签、状态和来源筛选。点来源回到具体会议或随心记。",
          },
          {
            id: "todos1",
            label: "单条管理",
            description:
              "勾选完成或恢复，左滑或点更多可编辑内容、标签、时间和删除。",
          },
          {
            id: "todos2",
            label: "多选",
            description:
              "长按自动选中当前项，也可点多选。支持全选、同步日历和确认删除，左上角退出。",
          },
          {
            id: "todos3",
            label: "系统日历",
            description:
              "首次引导授权，同意后默认自动同步。关闭后仍可单条或批量同步有时间的已确认待办。",
          },
        ],
      },
      {
        id: "sports6",
        page: "sports6",
        label: "运动记录",
        children: [
          {
            id: "sports60",
            label: "运动卡片",
            description:
              "按时间倒序展示来源、运动数据、收藏与关联内容数量。未绑定时提供引导。",
          },
          {
            id: "sports61",
            label: "记录筛选",
            description:
              "起止日都包括，可按运动类型、收藏和是否有关联随心记筛选。运动本身没有标签。",
          },
          {
            id: "overview",
            page: "overview",
            label: "运动总览",
            children: [
              {
                id: "overview0",
                label: "类型与周期",
                description: "全部、跑步、骑行、游泳，支持日、周、月、年、总。",
              },
              {
                id: "overview1",
                label: "趋势与最佳记录",
                description:
                  "查看统计、柱形图和各次运动。累计视图查看最佳记录。",
              },
            ],
          },
          {
            id: "sportDetail",
            page: "sportDetail",
            label: "运动详情",
            children: [
              {
                id: "sportDetail0",
                label: "运动指标",
                description:
                  "按类型展示距离、配速或速度、时长、心率等可用指标。",
              },
              {
                id: "sportDetail1",
                label: "运动与录音关联",
                description:
                  "按原录制时间关联多条随心记，离线补传后归回原运动。无可靠路线时只展示记录。",
              },
              {
                id: "sportDetail2",
                label: "本次AI整理",
                description:
                  "汇总本次所有随心记的待办与随想，确认、编辑和删除与原记录同步。",
              },
              {
                id: "sportDetail3",
                label: "录音和转写",
                description:
                  "点播放回听，点转写打开对应随心记，查看记录时的数据。",
              },
              {
                id: "sportDetail4",
                label: "加入合集",
                description:
                  "点文件夹图标选合集。可在同一弹窗新建并返回选择，默认同时加入关联随心记。",
              },
              {
                id: "mapView",
                page: "mapView",
                label: "运动路线",
                children: [
                  {
                    id: "mapView0",
                    label: "路线与标记",
                    description:
                      "可拖动缩放。点击地图标记或下方列表，直接进入对应随心记详情。",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "meetings",
        page: "meetings",
        label: "会议记录",
        children: [
          {
            id: "meetings0",
            label: "会议列表",
            description: "复用现有会议产品，查看时间、摘要、收藏和待办。",
          },
          {
            id: "meetingDetail",
            page: "meetingDetail",
            label: "会议详情",
            children: [
              {
                id: "meetingDetail0",
                label: "会议待办",
                description: "会议待办进入全局汇总，支持从待办回到会议。",
              },
            ],
          },
        ],
      },
      {
        id: "notes",
        page: "notes",
        label: "随心记",
        children: [
          {
            id: "notes0",
            label: "记录卡片",
            description:
              "录音时间、时长、标题、摘要和标签。运动中记录显示当时的距离、配速和用时。",
          },
          {
            id: "notes1",
            label: "按条件筛选",
            description:
              "起止日期、多个标签、收藏和是否在运动中。标签按任一命中，筛选内不管理标签。",
          },
          {
            id: "notes2",
            label: "更多操作",
            description:
              "仅保留加入合集、编辑标签、删除。不提供左滑和整条同步日历。",
          },
          {
            id: "noteDetail",
            page: "noteDetail",
            label: "随心记详情",
            children: [
              {
                id: "noteDetail0",
                label: "标题与原声",
                description:
                  "可改标题、回听、复制原始转写、反馈转写质量并查看关联运动。",
              },
              {
                id: "noteDetail1",
                label: "未完成整理",
                description: "正在同步或解析时显示当前进度，已有原声可以回听。",
              },
              {
                id: "noteDetail2",
                label: "无有效内容",
                description: "录音没有可整理的信息时不生成摘要、待办或随想。",
              },
              {
                id: "noteDetail3",
                label: "待办确认",
                description:
                  "所有建议展开，点加号或全部确认。已确认的按确认时间从早到晚置顶，再勾选完成。",
              },
              {
                id: "noteDetail4",
                label: "待办与随想",
                description:
                  "左滑和更多提供相同操作，内容和标签一起编辑。仅已确认待办可同步日历。",
              },
              {
                id: "noteDetail5",
                label: "标签初始生成",
                description:
                  "汇总待办和随想的标签并去重。生成后各自独立，修改子项不重写原记录。",
              },
              {
                id: "noteDetail6",
                label: "标签编辑",
                description:
                  "在编辑弹窗新建并选中标签，供后续新录音匹配。预设不能删除，自建可改名，删除需确认对所有内容的影响。",
              },
              {
                id: "noteDetail7",
                label: "加入合集",
                description: "将单条随心记加入已有或新建合集。",
              },
              {
                id: "exportV",
                page: "exportV",
                label: "外部导出",
                children: [
                  {
                    id: "exportV0",
                    label: "内容与预览",
                    description:
                      "选择支持的转写、摘要或音频，预览后确认，记住上次选择并可恢复默认。",
                  },
                  {
                    id: "exportV1",
                    label: "笔记应用",
                    description:
                      "Notion、Google Keep、Apple Notes。按前次 App 要求暂列 P2，软件包第91项与依赖需求均将 Notion 列为 P0。",
                  },
                  {
                    id: "exportV2",
                    label: "待办与日历",
                    description:
                      "Todoist、Google Tasks、Google Calendar，仅导出符合条件的待办。",
                  },
                  {
                    id: "exportV3",
                    label: "外部AI工具",
                    description:
                      "向 ChatGPT、Claude 或 WorkBuddy 导出所选内容，不授予持续访问权限。软件包第95项为 P2，依赖需求为 P1。",
                  },
                ],
              },
            ],
          },
          {
            id: "ideas",
            page: "ideas",
            label: "全部随想",
            children: [
              {
                id: "ideas0",
                label: "随想列表",
                description: "独立按日期和标签筛选，可回到原记录。",
              },
              {
                id: "ideas1",
                label: "编辑与删除",
                description: "左滑或点更多，修改内容与标签，删除不影响原录音。",
              },
            ],
          },
          {
            id: "books",
            page: "books",
            label: "我的合集",
            children: [
              {
                id: "books0",
                label: "合集列表",
                description:
                  "按名称、描述及运动和随心记数量区分合集，从这里新建或查看。",
              },
              {
                id: "bookEdit",
                page: "bookEdit",
                label: "新建与编辑合集",
                children: [
                  {
                    id: "bookEdit0",
                    label: "名称与描述",
                    description:
                      "填写名称和最多50字的整理目标，描述影响概要重点。",
                  },
                  {
                    id: "bookEdit1",
                    label: "跨页签选择",
                    description:
                      "选整次运动默认带入关联随心记，取消任一条后联动取消全选，重新勾选补齐，不重复添加。",
                  },
                ],
              },
              {
                id: "book",
                page: "book",
                label: "合集详情",
                children: [
                  {
                    id: "book0",
                    label: "内容管理",
                    description:
                      "运动与随心记分别移除，不连带删除另一方。支持编辑或删除合集，原记录保留。",
                  },
                  {
                    id: "book1",
                    label: "手动生成概要",
                    description:
                      "根据描述和转写整理心得，运动统计单独展示。空合集不能生成，内容更新后提示重新生成。",
                  },
                  {
                    id: "book2",
                    label: "导出随心记",
                    description: "复用外部导出，仅处理合集里的随心记内容。",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "my-root",
    page: "my",
    label: "我的",
    children: [
      {
        id: "my0",
        label: "个人与服务",
        description: "查看账号、产品及帮助入口。后台运行指引在 App 设置里。",
      },
      {
        id: "profile",
        page: "profile",
        label: "个人资料",
        children: [
          {
            id: "profile0",
            label: "资料与登录",
            description: "沿用头像、昵称、联系方式和登录状态等入口。",
          },
        ],
      },
      {
        id: "register",
        page: "register",
        label: "绑定产品",
        children: [
          {
            id: "register0",
            label: "注册与查看",
            description: "保留产品注册和已绑定产品入口。",
          },
        ],
      },
      {
        id: "appSet",
        page: "appSet",
        label: "App设置",
        children: [
          {
            id: "appSet0",
            label: "通知与后台",
            description: "将通知开关与后台运行指引分开。",
          },
          {
            id: "language",
            page: "language",
            label: "App语言",
            children: [
              {
                id: "language0",
                label: "语言列表",
                description: "沿用已有语言选择，独立于耳机提示音。",
              },
            ],
          },
          {
            id: "theme",
            page: "theme",
            label: "深色模式",
            children: [
              {
                id: "theme0",
                label: "外观",
                description: "跟随系统或手动选择浅色、深色。",
              },
            ],
          },
          {
            id: "notify",
            page: "notify",
            label: "系统通知设置",
            children: [
              {
                id: "notify0",
                label: "通知开关",
                description: "开关系统通知，单独设置运营消息。",
              },
            ],
          },
          {
            id: "backgroundV",
            page: "backgroundV",
            label: "后台运行设置",
            children: [
              {
                id: "backgroundV0",
                label: "分系统指引",
                description:
                  "按 Android、iOS、鸿蒙展示蓝牙、后台运行和启动管理步骤，实际路径按机型确认。",
              },
            ],
          },
        ],
      },
      {
        id: "faq",
        page: "faq",
        label: "常见问题",
        children: [
          {
            id: "faq0",
            label: "帮助分类",
            description: "沿用搜索帮助、产品、订单、保修和联系支持入口。",
          },
        ],
      },
      {
        id: "manual",
        page: "manual",
        label: "用户手册",
        children: [
          {
            id: "manual0",
            label: "型号列表",
            description: "从产品型号进入手册。",
          },
        ],
      },
      {
        id: "about",
        page: "about",
        label: "关于韶音",
        children: [
          {
            id: "about0",
            label: "品牌服务",
            description: "保留官网、品牌故事、售后和反馈。",
          },
        ],
      },
      {
        id: "survey",
        page: "survey",
        label: "有奖调研",
        children: [
          {
            id: "survey0",
            label: "调研活动",
            description: "沿用活动与无问卷时的提示。",
          },
        ],
      },
      {
        id: "vip",
        page: "vip",
        label: "韶音会员",
        children: [
          {
            id: "vip0",
            label: "会员中心",
            description: "保留会员和推荐计划入口。",
          },
        ],
      },
      {
        id: "law",
        page: "law",
        label: "法律声明",
        children: [
          {
            id: "law0",
            label: "协议与政策",
            description: "保留版本和协议入口。",
          },
          {
            id: "privacy",
            page: "privacy",
            label: "隐私偏好",
            children: [
              {
                id: "privacy0",
                label: "偏好开关",
                description: "沿用现有营销偏好设置。",
              },
            ],
          },
        ],
      },
      {
        id: "banner",
        page: "banner",
        label: "活动与版本",
        children: [
          {
            id: "banner0",
            label: "活动入口",
            description: "沿用现有活动链接和版本展示。",
          },
        ],
      },
    ],
  },
];
window.rows4 = [];
