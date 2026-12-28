window.MH_DOCS = {
  records: {
    title: "运动记录",
    level: "一级页面 · 记录 / 运动记录",
    purpose:
      "集中查看每次运动的结果，并进入对应的路线、语音记录与 AI 整理内容。",
    path: ["记录", "运动记录"],
    features: [
      {
        title: "三个场景入口",
        desc: "在运动记录、会议记录和随心记录之间切换；右上角进入跨场景的待办事项。",
      },
      {
        title: "运动卡片",
        desc: "按日期查看运动，展示类型、距离、配速、时长和关联内容数量；点击卡片进入详情。",
      },
      {
        title: "筛选与收藏",
        desc: "按日期、运动类型或收藏状态缩小范围；点击星标收藏或取消收藏。",
      },
      {
        title: "运动总览",
        desc: "进入一段时间的运动统计，比较累计表现和最佳记录。",
      },
    ],
    next: [
      { label: "查看运动总览", page: "overview" },
      { label: "进入运动详情", page: "sportDetail" },
      { label: "切换随心记录", page: "notes" },
      { label: "管理全部待办", page: "todos" },
    ],
    rules: [
      "跑步配速使用“分 / 公里”，游泳配速使用“分 / 100 米”；不同运动的配速不直接混算。",
      "待办入口只统计已确认、尚未完成且未删除的事项；AI 建议不计入。",
    ],
  },
  overview: {
    title: "运动总览",
    level: "二级页面 · 运动记录 / 运动总览",
    purpose: "把单次运动汇总成一段时间的趋势，帮助用户了解运动量和个人表现。",
    path: ["记录", "运动记录", "运动总览"],
    features: [
      {
        title: "运动类型切换",
        desc: "选择全部、跑步或游泳；统计卡片和图表随选择更新。",
      },
      {
        title: "时间范围切换",
        desc: "选择日、周、月、年或总，查看对应时间范围的数据。",
      },
      {
        title: "汇总与最佳记录",
        desc: "查看距离、消耗、时长和次数；跑步、游泳还展示当前时间范围内的最佳表现。",
      },
      {
        title: "趋势图",
        desc: "用图表比较各时段运动量，点击数据点查看对应数值。",
      },
    ],
    next: [
      { label: "返回运动记录", page: "records" },
      { label: "查看一次运动", page: "sportDetail" },
    ],
    rules: [
      "“全部”汇总通用指标；跑步和游泳分别展示配速，避免混用单位。",
      "统计与图表使用演示数据，展示产品交互方式。",
    ],
  },
  sportDetail: {
    title: "运动详情",
    level: "二级页面 · 运动记录 / 单次运动",
    purpose:
      "在同一页面回顾一次运动的表现，以及运动过程中记下的语音、待办和灵感。",
    path: ["记录", "运动记录", "运动详情"],
    features: [
      {
        title: "路线与记录点",
        desc: "室外跑展示路线及语音标记；点击标记先查看摘要，再打开对应随心记。室内跑不展示路线。",
      },
      {
        title: "运动数据",
        desc: "集中展示距离、配速、时长、爬升、下降、步频、心率、消耗与步数。",
      },
      {
        title: "AI 待办建议",
        desc: "单条添加或全部添加 AI 提取的待办；已确认的事项可以标记完成。",
      },
      {
        title: "灵感分类",
        desc: "切换至灵感，查看本次运动中记录的想法及其分类标签。",
      },
      {
        title: "随心记录",
        desc: "查看记录时间、转写和关联运动数据，模拟播放进度；点击入口进入记录详情继续处理。",
      },
    ],
    next: [
      { label: "查看随心记详情", page: "noteDetail" },
      { label: "返回运动记录", page: "records" },
    ],
    rules: [
      "AI 建议先确认再进入全局待办；未确认建议超过两条时收起，可展开查看。",
      "同一待办在运动详情、随心记详情和全局待办中共享完成状态。",
      "音频仅模拟进度，不出声；AI 结果与运动数据为演示内容，不连接真实耳机或健康服务。",
    ],
  },
  notes: {
    title: "随心记录",
    level: "一级页面 · 记录 / 随心记录",
    purpose:
      "集中回顾随时记录的语音内容，快速找到一条想法、原始录音或后续事项。",
    path: ["记录", "随心记录"],
    features: [
      {
        title: "摘要卡片",
        desc: "按日期展示摘要标题、开始时间、音频时长，以及未完成待办与灵感数量。",
      },
      {
        title: "查找记录",
        desc: "按日期、分类标签和收藏状态筛选，减少查找范围。",
      },
      {
        title: "收藏与查看",
        desc: "星标保存重要记录；点击卡片进入音频、转写和 AI 整理结果。",
      },
      {
        title: "跨场景切换",
        desc: "切换至运动或会议记录，或从右上角进入全部待办。",
      },
    ],
    next: [
      { label: "进入随心记详情", page: "noteDetail" },
      { label: "切换运动记录", page: "records" },
      { label: "切换会议记录", page: "meetings" },
      { label: "管理全部待办", page: "todos" },
    ],
    rules: [
      "列表日期按记录产生时间分组，与待办的到期时间分开。",
      "运动中的语音可以从运动详情回溯；同一条记录的收藏状态保持一致。",
    ],
  },
  noteDetail: {
    title: "随心记详情",
    level: "二级页面 · 随心记录 / 单条记录",
    purpose:
      "从原始语音回溯上下文，再把 AI 整理出的内容转化为可以执行的待办或保留的灵感。",
    path: ["记录", "随心记录", "随心记详情"],
    features: [
      {
        title: "记录上下文",
        desc: "查看记录时间、来源及 AI 摘要，判断这条内容发生在什么场景。",
      },
      {
        title: "音频进度与语音转写",
        desc: "操作播放按钮查看进度模拟（不出声），阅读示例转写，核对 AI 整理的上下文。",
      },
      {
        title: "待办处理",
        desc: "确认 AI 建议，把事项加入待办；对已确认事项标记完成。",
      },
      { title: "灵感与收藏", desc: "切换查看灵感分类，收藏值得保留的记录。" },
    ],
    next: [
      { label: "返回随心记录", page: "notes" },
      { label: "查看关联运动", page: "sportDetail" },
    ],
    rules: [
      "来自运动的记录保留关联运动信息；独立随心记不强制关联运动。",
      "待办的确认、完成和删除结果同步到其他展示该事项的页面。",
    ],
  },
  meetings: {
    title: "会议记录",
    level: "一级页面 · 记录 / 会议记录",
    purpose: "在统一记录入口查看会议内容，并把会议产生的行动项纳入全局待办。",
    path: ["记录", "会议记录"],
    features: [
      { title: "会议列表", desc: "按日期查看会议标题、时间、时长和内容摘要。" },
      {
        title: "会议详情入口",
        desc: "点击卡片，查看示例会议摘要、转写和待办。",
      },
      {
        title: "跨场景待办",
        desc: "会议待办与随心记待办集中管理，并保留来源便于回溯。",
      },
    ],
    next: [
      { label: "进入会议详情", page: "meetingDetail" },
      { label: "切换运动记录", page: "records" },
      { label: "切换随心记录", page: "notes" },
      { label: "管理全部待办", page: "todos" },
    ],
    rules: [
      "需求注明复用 UAS；当前演示补充基础流程，不代表已完整复刻既有 UAS 能力。",
    ],
  },
  meetingDetail: {
    title: "会议详情",
    level: "二级页面 · 会议记录 / 单次会议",
    purpose: "回顾会议结论与原始内容，确认会后需要执行的事项。",
    path: ["记录", "会议记录", "会议详情"],
    features: [
      { title: "会议摘要", desc: "查看示例议题和关键结论，快速掌握会议内容。" },
      {
        title: "会议转写节选",
        desc: "阅读示例会议转写，回溯结论依据。本示例不提供会议录音播放器。",
      },
      {
        title: "会议待办",
        desc: "查看并完成已确认的会议行动项；同一事项在全局待办中同步更新。",
      },
    ],
    next: [{ label: "返回会议记录", page: "meetings" }],
    rules: [
      "本页为补充的基础演示，既有 UAS 的详细规则仍需后续对齐。",
      "会议待办沿用统一的确认、完成与计数规则。",
    ],
  },
  todos: {
    title: "待办事项",
    level: "二级页面 · 记录 / 全局待办",
    purpose:
      "集中管理运动、随心记和会议产生的已确认事项，让记录最终形成可执行的行动。",
    path: ["记录", "待办事项"],
    features: [
      {
        title: "统一事项列表",
        desc: "按产生日期分组，显示内容、时间、来源及完成状态；点击来源回到对应记录。",
      },
      {
        title: "筛选与完成",
        desc: "按日期、来源和状态查找事项；点击完成圈更新状态和未完成数量。",
      },
      {
        title: "编辑待办",
        desc: "点击事项卡片，修改内容和到期时间，也可以查看来源记录。",
      },
      {
        title: "批量处理",
        desc: "进入选择模式，可多选或全选，统一完成、模拟同步日历或删除。",
      },
      {
        title: "日历同步演示",
        desc: "模拟单条、批量和自动同步；有到期时间的事项才能同步，已同步事项显示日历标记。",
      },
    ],
    next: [
      { label: "查看随心记来源", page: "noteDetail" },
      { label: "查看会议来源", page: "meetingDetail" },
      { label: "返回运动记录", page: "records" },
    ],
    rules: [
      "未完成数量只包含已确认、未完成且未删除的待办；未确认的 AI 建议不进入此列表。",
      "完成状态跨页面联动；产生时间与待办到期时间分别展示。",
      "自动同步只作用于之后确认且有到期时间的事项；现有事项需单条或批量同步。仅模拟状态，不写入真实日历。",
    ],
  },
};

// 11/13 需求版：产品预期、补充文件及设备模块。
(() => {
  const docs = window.MH_DOCS;
  const create = (
    title,
    path,
    purpose,
    features,
    expectations,
    next = [],
    rules = [],
    pending = "",
  ) => ({
    title,
    level:
      path.length <= 1
        ? "一级页面"
        : path.length === 2
          ? "二级页面"
          : "三级页面",
    path,
    purpose,
    features: features.map(([title, desc]) => ({ title, desc })),
    expectations,
    next: next.map(([label, page]) => ({ label, page })),
    rules,
    pending,
  });
  Object.assign(docs, {
    device: create(
      "设备首页",
      ["设备页"],
      "查看耳机状态，进入声音、运动、随心记与平台连接等设置。",
      [
        ["顶部入口", "消息、设备选择与设备设置分别打开对应页面。"],
        [
          "设备状态",
          "展示耳机图、电量和已连接、未连接、连接中、连接失败四种状态。",
        ],
        [
          "声音与运动",
          "进入音效模式、节拍器、运动数据播报；杜比开关与基础音效选择联动。",
        ],
        [
          "记录与平台",
          "随心记状态提示处理进度，成功后跳转随心记录并提示新增内容；运动及音乐平台分别绑定。",
        ],
        [
          "双设备与播放器",
          "切换双设备连接；播放器演示播放、切歌和音量，不出声。",
        ],
      ],
      [
        "用户能先确认耳机是否可用，再快速找到常用功能。",
        "设备状态、设置结果与记录处理状态应有明确反馈。",
      ],
      [
        ["设备设置", "deviceSettings"],
        ["运动数据播报", "voiceSettings"],
        ["随心记总结状态", "deviceSummary"],
        ["查看记录", "records"],
      ],
      [
        "连接、登录、网络、总结状态与地区可在“设备设置 → 演示条件”中切换。",
        "耳机图为占位素材，不代表最终外观。",
      ],
    ),
    deviceSettings: create(
      "设备设置",
      ["设备页", "设备设置"],
      "集中管理耳机的通用设置、重置操作和演示条件。",
      [
        ["通用设置", "进入设备信息、固件升级、查找耳机、提示音与按键自定义。"],
        ["新手指引", "查看四类待明确指引与节拍器使用指引示例。"],
        ["重置与绑定", "格式化和解除绑定均先确认，再展示模拟结果。"],
        [
          "演示条件",
          "切换耳机连接、账号登录、网络、总结状态和国内／海外地区。",
        ],
      ],
      [
        "同类设置集中呈现，用户能预判每个入口的作用。",
        "有清除或解除关系含义的操作，需先说明影响再确认。",
      ],
      [
        ["设备信息", "deviceInfo"],
        ["新手引导", "onboarding"],
        ["查找耳机", "findDevice"],
        ["固件升级", "firmware"],
      ],
      ["演示条件只用于评审，不操作真实耳机或账号。"],
    ),
    devicePicker: create(
      "选择设备",
      ["设备页", "选择设备"],
      "在设备列表中识别并进入 MH。",
      [
        ["MH 设备卡片", "展示设备名称及连接／绑定状态。"],
        ["选择与添加", "已绑定时进入设备首页；解除绑定后可模拟重新添加。"],
      ],
      ["用户能确认当前操作的是哪一台耳机。"],
      [["设备首页", "device"]],
      ["不扫描或连接真实蓝牙设备。"],
    ),
    deviceInfo: create(
      "设备信息",
      ["设备页", "设备设置", "设备信息"],
      "查看本演示已使用的基础设备信息。",
      [
        ["基础信息", "展示名称、连接状态、电量和固件版本的示例。"],
        ["范围说明", "需求表注明设备信息弹窗内容待定，这些字段用于演示。"],
      ],
      ["用户能快速识别设备，并向服务人员提供必要的基础信息。"],
      [["设备设置", "deviceSettings"]],
      [],
      "最终字段、弹窗形式及信息来源仍需确认。",
    ),
    messages: create(
      "消息",
      ["设备页", "消息"],
      "查看站内消息的基础示例。",
      [
        ["站内信", "呈现示例消息内容；需求要求复用已有逻辑。"],
        ["返回设备", "从消息页回到设备首页。"],
      ],
      ["用户能找到与设备或功能有关的通知。"],
      [["设备首页", "device"]],
      ["当前不模拟真实推送或未读消息体系。"],
    ),
    onboarding: create(
      "新手引导",
      ["设备页", "新手引导"],
      "按使用场景说明耳机操作、平台绑定与随心记的入门路径。",
      [
        ["四类引导", "覆盖耳机操作、第三方运动数据、音乐平台和随心记。"],
        ["后续入口", "从示例说明进入对应设置或记录页面。"],
      ],
      ["首次使用者知道功能在哪里，以及下一步如何开始。"],
      [
        ["运动平台", "platforms"],
        ["随心记录", "notes"],
      ],
      [],
      "四类引导的最终文案、触发时机与步骤均未定稿。",
    ),
    voiceSettings: create(
      "运动数据播报",
      ["设备页", "运动数据播报"],
      "选择运动过程中希望听到的提示内容、音量与语言。",
      [
        ["播报音量", "低、中、高三个档位。"],
        [
          "播报内容",
          "累计距离、累计时长、实时配速、卡路里、实时海拔、实时心率、实时步频可多选。",
        ],
        [
          "播报语言",
          "中文、英文、日文、韩文、法文、德文、西班牙文、阿拉伯文。",
        ],
      ],
      ["用户可以保留关心的数据提示，减少不需要的打断。"],
      [["设备首页", "device"]],
      ["选项仅保存演示状态，不产生真实播报。"],
    ),
    metronome: create(
      "节拍器",
      ["设备页", "节拍器"],
      "设置节拍频率、音量与音色，帮助保持运动节奏。",
      [
        ["开始与停止", "运行状态与首页同步显示。"],
        ["频率设置", "通过加减、滑杆和预设频率调整次／分钟。"],
        ["独立音量", "音量独立于系统音量，按需调节。"],
        ["音色选择", "选择预设音色，或查看自定义的演示反馈。"],
      ],
      ["用户能明确设置目标节奏，并方便地启停。"],
      [
        ["节拍器使用指引", "wearGuide"],
        ["按键自定义", "buttonSettings"],
      ],
      ["节奏动画与声音均为演示，不播放实际声音。"],
    ),
    buttonSettings: create(
      "按键自定义",
      ["设备页", "设备设置", "按键自定义"],
      "为耳机不同按键动作选择对应功能。",
      [
        [
          "动作配置",
          "为双击、三击和长按分配播放、切歌、语音助手、随心记或节拍器等动作。",
        ],
        ["保存反馈", "选择后保存本地演示配置，并显示操作结果。"],
      ],
      ["用户能按自己的习惯安排快捷操作。"],
      [["设备设置", "deviceSettings"]],
      ["本页来自更新设计稿的补充，不向真实设备发送配置。"],
    ),
    platforms: create(
      "平台连接",
      ["设备页", "平台连接"],
      "分别管理运动数据平台与地区对应的音乐平台。",
      [
        ["运动平台", "提供佳明 Garmin 与 Apple Health 的连接入口。"],
        [
          "音乐平台",
          "国内展示 QQ 音乐，海外展示 Spotify；地区在演示条件中切换。",
        ],
        ["连接结果", "进入单个平台后模拟确认连接或断开。"],
      ],
      ["用户能理解正在绑定哪个平台，以及当前连接状态。"],
      [
        ["平台详情示例", "platformDetail"],
        ["设备首页", "device"],
      ],
      [
        "不进行真实账号登录或读取平台数据。",
        "XMind 仅参考组织方式，不增加 Spotify 导歌流程。",
      ],
      "授权路径、支持范围与平台数据获取机制仍待调研。",
    ),
    platformDetail: create(
      "平台连接详情",
      ["设备页", "平台连接", "平台详情"],
      "查看所选平台的连接说明，并模拟确认或断开。",
      [
        ["平台与状态", "显示当前平台名称和连接状态。"],
        ["授权说明", "区分运动数据连接与音乐服务连接的用途。"],
        ["确认与断开", "操作后更新平台列表状态。"],
      ],
      ["用户在确认前知道连接对象和用途，操作后能看到结果。"],
      [["返回平台列表", "platforms"]],
      ["不打开真实授权页、不读取账号、不购买会员或下载歌曲。"],
      "各平台实际授权步骤与支持范围尚未明确。",
    ),
    eq: create(
      "音效模式",
      ["设备页", "音效模式"],
      "选择基础音效或杜比音效。",
      [
        ["基础模式", "标准、听书、低音增强、大音量、纯骨导和自定义。"],
        ["杜比开关", "开启杜比后选择基础音效，会先询问是否关闭杜比。"],
        ["自定义入口", "选择自定义后进入调节页面。"],
      ],
      ["用户能清楚知道当前生效的是哪种声音模式，避免相互覆盖而无提示。"],
      [
        ["自定义音效", "customEq"],
        ["设备首页", "device"],
      ],
      ["音效仅演示选择状态，不改变真实声音。"],
    ),
    customEq: create(
      "自定义音效",
      ["设备页", "音效模式", "自定义音效"],
      "调整示例频段并保存自定义名称与设置。",
      [
        ["频段调整", "64、100、1k、4k、8k 五档频段，当前用 ±5 dB 演示。"],
        ["保存或放弃", "编辑为草稿；保存后生效，未保存退出时询问处理方式。"],
      ],
      ["用户能看出哪些修改尚未保存，并自主决定保留或放弃。"],
      [["音效模式", "eq"]],
      ["频段与范围沿用设计稿作示例，不当作最终参数。"],
      "可调范围和最终频段需要声学与产品共同确认。",
    ),
    dualDevice: create(
      "双设备连接",
      ["设备页", "双设备连接"],
      "查看与切换两台设备同时连接的示例状态。",
      [
        ["双设备开关", "开启或关闭同时连接两台设备的演示。"],
        ["已连接设备", "显示手机与电脑的示例连接状态。"],
      ],
      ["用户能理解是否启用多设备，以及当前连接对象。"],
      [["设备首页", "device"]],
      ["复用已有方案，仅展示状态，不建立真实连接。"],
    ),
    findDevice: create(
      "查找耳机",
      ["设备页", "设备设置", "查找耳机"],
      "通过响铃状态模拟查找附近已连接耳机的流程。",
      [
        ["使用前提示", "先取下耳机并确认，再开始响铃演示。"],
        ["开始与停止", "展示响铃中的状态，可停止；未连接时给出提示。"],
      ],
      ["用户在明确使用条件后开始查找，并能随时停止。"],
      [["设备设置", "deviceSettings"]],
      ["不播放声音，不向耳机发送指令。"],
    ),
    wearGuide: create(
      "节拍器使用指引",
      ["设备页", "设备设置", "节拍器使用指引"],
      "说明节拍器频率、音量和快捷操作的入门方法。",
      [
        ["设置步骤", "先选频率，再设置音量与音色，最后开始。"],
        ["关联入口", "可以进入节拍器或按键自定义继续操作。"],
      ],
      ["用户理解如何开始使用节拍器，而不只看到参数设置。"],
      [
        ["节拍器", "metronome"],
        ["按键自定义", "buttonSettings"],
      ],
      [
        "原稿画板名为“佩戴指引”，实际内容是节拍器入门与快捷键，因此按内容命名。",
      ],
      "最终引导文案与步骤仍待确认。",
    ),
    firmware: create(
      "固件升级",
      ["设备页", "设备设置", "固件升级"],
      "演示检查版本、发现更新、升级中和完成的状态。",
      [
        ["检查版本", "查看当前和演示新版本。"],
        ["升级过程", "开始模拟升级，再切换到完成结果。"],
      ],
      ["用户知道当前版本与升级进行到哪一步。"],
      [["设备设置", "deviceSettings"]],
      ["不下载固件、不执行真实升级。"],
    ),
    formatDevice: create(
      "格式化耳机",
      ["设备页", "设备设置", "格式化耳机"],
      "先说明影响，再演示确认与格式化结果。",
      [
        ["确认影响", "说明演示的清除范围与限制。"],
        ["结果反馈", "确认后呈现完成状态，App 记录保持保留。"],
      ],
      ["用户能在执行前判断后果，并明确是否完成。"],
      [["设备设置", "deviceSettings"]],
      ["不删除真实内容。正式产品的清除范围需按已有方案对齐。"],
    ),
    unbindDevice: create(
      "解除绑定",
      ["设备页", "设备设置", "解除绑定"],
      "演示解除耳机与当前账号的绑定，并允许重新添加。",
      [
        ["解除确认", "先询问，再更新绑定与连接状态。"],
        ["重新添加", "解除后可进入设备选择页重新模拟添加；App 记录保留。"],
      ],
      ["用户理解解除关系的结果，并知道如何恢复使用。"],
      [["选择设备", "devicePicker"]],
      ["不操作真实绑定关系。"],
    ),
    my: create(
      "我的",
      ["我的"],
      "保留底部入口和账号登录状态的基础示例。",
      [
        ["登录状态", "显示演示账号已登录或当前未登录。"],
        ["状态切换", "可以在演示登录与未登录之间切换。"],
      ],
      ["底部导航有完整去向，登录条件便于评审。"],
      [
        ["设备首页", "device"],
        ["记录页", "records"],
      ],
      ["本次需求未展开“我的”的完整功能。"],
    ),
    deviceSummary: create(
      "随心记总结状态",
      ["设备页", "随心记总结状态"],
      "向用户说明语音整理是否完成，以及下一步可以做什么。",
      [
        ["总结中", "展示处理中的状态。"],
        ["成功与新增提示", "总结成功后进入随心记录，并提示新增内容。"],
        ["失败与重试", "失败后可模拟重试，区分登录与网络等演示条件。"],
      ],
      ["用户不会因等待或失败失去方向，成功后能找到新内容。"],
      [
        ["随心记录", "notes"],
        ["设备设置", "deviceSettings"],
      ],
      ["总结过程和结果为预设演示，不调用 AI 服务。"],
    ),
    mapView: create(
      "运动地图",
      ["记录页", "运动健康", "运动详情", "展开地图"],
      "展开路线地图，查看运动路径和关联录音位置。",
      [
        ["展开与查看", "从运动详情进入较大的地图视图。"],
        ["拖拽与缩放", "离线原型以原稿图片模拟地图的平移和缩放。"],
        ["语音位置", "标记关联同一条随心记，回看时保持内容对应。"],
      ],
      ["用户能看清路线与录音发生的位置，并准确找到对应内容。"],
      [["运动详情", "sportDetail"]],
      ["正式产品应接地图服务；当前不提供真实地图、定位或导航。"],
    ),
    tags: create(
      "自定义标签",
      ["记录页", "分类管理", "自定义标签"],
      "管理用户自己的分类，供记录和待办使用与筛选。",
      [
        ["创建与改名", "新增标签，或调整已有标签名称。"],
        ["删除标签", "删除分类关系，保留原记录和待办内容。"],
        ["分类与筛选", "为记录和待办选择标签，并按标签筛选。"],
      ],
      ["用户能用自己的方式整理内容，标签变更在分类和筛选中保持一致。"],
      [
        ["随心记录", "notes"],
        ["待办事项", "todos"],
      ],
      ["标签保存在本次演示数据中；删除标签不等于删除内容。"],
    ),
  });
  docs.records.path = ["记录页", "运动健康"];
  docs.records.expectations = [
    "用户能迅速识别一次运动、看到关键结果，并继续回看当时记录的内容。",
  ];
  docs.records.features[1].desc =
    "按日期展示运动起止时间（24 小时制）、名称、路线缩略图和主要数据；点击卡片查看详情。";
  docs.records.rules.push(
    "卡片“待办总结”统计全部未删除的 AI 待办总结；右上角只统计已确认未完成事项，二者用途不同。",
  );
  docs.overview.path = ["记录页", "运动健康", "运动总览"];
  docs.overview.expectations = [
    "用户能按运动类型和时间范围理解运动量变化，不被不可比较的指标误导。",
  ];
  docs.overview.features = [
    {
      title: "运动与时间切换",
      desc: "选择全部、跑步或游泳，以及日、周、月、年、总。",
    },
    {
      title: "全部运动",
      desc: "仅汇总总时长、运动次数和累计消耗，趋势按时长呈现，不混合里程或配速。",
    },
    {
      title: "具体运动数据",
      desc: "跑步展示距离、配速、时长、步频、心率、消耗和总步数；游泳使用对应指标与单位。",
    },
    {
      title: "最佳记录",
      desc: "只在具体运动类型的“总”维度展示最佳记录，最佳平均配速与详情最快配速分开。",
    },
  ];
  docs.overview.rules = [
    "全部运动仅汇总通用指标；跑步按分／公里，游泳按分／100 米。",
    "最佳记录仅在具体运动类型＋总维度展示；图表和数据为示例。",
  ];
  docs.sportDetail.path = ["记录页", "运动健康", "运动详情"];
  docs.sportDetail.expectations = [
    "运动数据、路线标记与语音内容能对应起来，用户可从当时的位置回到同一条记录。",
    "AI 建议与已确认事项分开呈现，完成状态跨页面一致。",
  ];
  docs.sportDetail.features = [
    {
      title: "路线与录音标记",
      desc: "室外跑展示路线。点击标记后，页面滚动定位到对应音频；可展开地图拖拽缩放。",
    },
    {
      title: "运动指标切换",
      desc: "配速、心率支持平均／最高切换；总步数保留，另用每分钟平均／最高步数模拟原表切换。",
    },
    {
      title: "AI 待办与灵感",
      desc: "待办分为未确认建议、已确认未完成、已完成；未确认建议超过两条时折叠。",
    },
    {
      title: "回看同一条语音",
      desc: "展示记录时间、转写与关联运动数据；回看入口打开这条随心记，标题和内容保持对应。",
    },
  ];
  docs.sportDetail.next = [
    { label: "展开运动地图", page: "mapView" },
    { label: "回看关联随心记", page: "noteDetail" },
    { label: "返回运动记录", page: "records" },
  ];
  docs.sportDetail.rules = [
    "AI 建议确认后进入全局待办；同一事项的状态在相关页面共享。",
    "原表“平均／最大步数”的统计时段待明确，本演示补齐为每分钟口径。",
    "音频只模拟播放进度，不出声；配速／心率最高值使用示例数据。",
  ];
  docs.notes.path = ["记录页", "随心记"];
  docs.notes.expectations = [
    "用户能凭摘要和时间找到想回看的记录，并用收藏与标签持续整理。",
  ];
  docs.notes.features[0].desc =
    "按日期展示记录时间、音频时长、摘要标题与内容，以及待办／灵感总结数量。";
  docs.notes.features.push({
    title: "更多操作与标签",
    desc: "左滑、长按或桌面“···”打开菜单，处理单条记录并编辑标签；标签可自定义管理。",
  });
  docs.notes.next.push({ label: "管理自定义标签", page: "tags" });
  docs.notes.rules.push(
    "卡片展示全部未删除待办总结的数量，不等同于全局未完成待办数。",
  );
  docs.noteDetail.path = ["记录页", "随心记", "随心记详情"];
  docs.noteDetail.expectations = [
    "用户回看的是刚刚选中的同一条语音，可核对转写并处理对应的 AI 结果。",
  ];
  docs.noteDetail.features.push({
    title: "分类管理",
    desc: "查看与调整当前记录的标签，关联到自定义标签与筛选。",
  });
  docs.meetings.path = ["记录页", "会议记录"];
  docs.meetings.expectations = [
    "用户可以沿用已有会议记录习惯，同时把行动项纳入统一待办。",
  ];
  docs.meetingDetail.path = ["记录页", "会议记录", "会议详情"];
  docs.meetingDetail.expectations = [
    "用户能回顾结论、找到行动项，并从待办回溯这场会议。",
  ];
  docs.todos.path = ["记录页", "待办事项"];
  docs.todos.expectations = [
    "用户能集中处理各来源的行动项，清楚区分建议、已确认与已完成。",
    "同步、删除和标签操作有明确入口与结果，不影响源录音。",
  ];
  docs.todos.features = [
    {
      title: "按日期集中查看",
      desc: "按产生日期降序聚合会议与随心记的已确认事项；来源入口回到对应记录。",
    },
    {
      title: "完成与编辑",
      desc: "点击完成圈切换状态；点击卡片修改内容和到期时间。",
    },
    {
      title: "卡片更多操作",
      desc: "左滑、长按或桌面“···”进入单条删除、模拟日历同步和标签编辑。",
    },
    { title: "批量处理", desc: "多选或全选后完成、模拟同步日历或删除。" },
    {
      title: "自动同步",
      desc: "右上固定开关；首次进入给出一次说明。开启后，新确认且有到期时间的事项自动标记同步。",
    },
  ];
  docs.todos.next.push({ label: "管理自定义标签", page: "tags" });
  docs.todos.rules = [
    "全局入口只统计已确认、未完成且未删除的事项；卡片上的“待办总结数量”可以包含未确认和已完成。",
    "自动同步只处理之后确认且有到期时间的事项；已有事项通过单条或批量同步。",
    "标签用于分类；日历仅模拟，不申请真实系统权限。",
  ];
})();

// 全部 117 条需求按原表层级归类；灰色叶子为字段或状态，不代表额外页面。
window.MH_TREE = [
  {
    id: "device-root",
    label: "设备页",
    page: "device",
    children: [
      {
        id: "req-1",
        label: "设备信息",
        children: [
          {
            id: "req-2",
            label: "设备信息弹窗",
            children: [],
            requirementRows: [3],
            description: "内容待定",
            pending: true,
            page: "deviceInfo",
          },
        ],
        requirementRows: [3],
        page: "deviceInfo",
      },
      {
        id: "req-3",
        label: "APP整体导航",
        children: [
          {
            id: "req-4",
            label: "底部导航栏",
            children: [
              {
                id: "req-5",
                label: "首页",
                children: [],
                requirementRows: [4],
                page: "device",
              },
              {
                id: "req-6",
                label: "记录",
                children: [],
                requirementRows: [5],
                page: "records",
              },
              {
                id: "req-7",
                label: "我的",
                children: [],
                requirementRows: [6],
                page: "my",
              },
            ],
            requirementRows: [4, 5, 6],
          },
        ],
        requirementRows: [4, 5, 6],
      },
      {
        id: "req-8",
        label: "新手引导",
        children: [
          {
            id: "req-9",
            label: "耳机操作新手引导",
            children: [],
            requirementRows: [7],
            description: "待定",
            pending: true,
            page: "onboarding",
          },
          {
            id: "req-10",
            label: "第三方运动数据绑定新手引导",
            children: [],
            requirementRows: [8],
            description: "待定",
            pending: true,
            page: "onboarding",
          },
          {
            id: "req-11",
            label: "音乐平台绑定新手引导",
            children: [],
            requirementRows: [9],
            description: "待定",
            pending: true,
            page: "onboarding",
          },
          {
            id: "req-12",
            label: "随心记新手引导",
            children: [],
            requirementRows: [10],
            description: "待定",
            pending: true,
            page: "onboarding",
          },
        ],
        requirementRows: [7, 8, 9, 10],
        page: "onboarding",
      },
      {
        id: "req-13",
        label: "顶部功能栏",
        children: [
          {
            id: "req-14",
            label: "消息入口",
            children: [
              {
                id: "req-15",
                label: "站内信",
                children: [],
                requirementRows: [11],
                description: "复用原有逻辑",
                page: "messages",
              },
            ],
            requirementRows: [11],
            page: "messages",
          },
          {
            id: "req-16",
            label: "设备名称",
            children: [
              {
                id: "req-17",
                label: "设备选择页",
                children: [],
                requirementRows: [12],
                description: "新增MH卡片",
                page: "devicePicker",
              },
            ],
            requirementRows: [12],
            page: "devicePicker",
          },
          {
            id: "req-18",
            label: "设置入口",
            children: [
              {
                id: "req-19",
                label: "通用 - 固件升级",
                children: [],
                requirementRows: [13],
                description: "复用原有逻辑",
                page: "firmware",
              },
              {
                id: "req-20",
                label: "通用 - 查找耳机",
                children: [],
                requirementRows: [14],
                description: "新增MH二级页面",
                page: "findDevice",
              },
              {
                id: "req-21",
                label: "通用 - 提示音设置",
                children: [],
                requirementRows: [15],
                description: "复用原有逻辑",
                page: "voiceSettings",
              },
              {
                id: "req-22",
                label: "重置与格式化 - 格式化设备",
                children: [],
                requirementRows: [16],
                description: "复用原有逻辑",
                page: "formatDevice",
              },
              {
                id: "req-23",
                label: "重置与格式化 - 解除绑定",
                children: [],
                requirementRows: [17],
                description: "复用原有逻辑",
                page: "unbindDevice",
              },
              {
                id: "button-supplement",
                label: "按键自定义",
                page: "buttonSettings",
                supplement: true,
                children: [
                  {
                    id: "button-actions",
                    label: "双击 / 三击 / 长按对应动作",
                  },
                ],
              },
              {
                id: "guide-supplement",
                label: "节拍器使用指引",
                page: "wearGuide",
                supplement: true,
              },
              {
                id: "demo-conditions",
                label: "演示条件",
                page: "deviceSettings",
                children: [
                  {
                    id: "condition-0",
                    label: "连接四态",
                  },
                  {
                    id: "condition-1",
                    label: "登录 / 网络",
                  },
                  {
                    id: "condition-2",
                    label: "总结结果",
                  },
                  {
                    id: "condition-3",
                    label: "国内 / 海外",
                  },
                ],
              },
            ],
            requirementRows: [13, 14, 15, 16, 17],
            page: "deviceSettings",
          },
        ],
        requirementRows: [11, 12, 13, 14, 15, 16, 17],
      },
      {
        id: "req-24",
        label: "设备状态区",
        children: [
          {
            id: "req-25",
            label: "电量",
            children: [],
            requirementRows: [18],
            description: "参考BOS+",
          },
          {
            id: "req-26",
            label: "设备图",
            children: [],
            requirementRows: [19],
            description: "原型先用BOS/BOS+的图占位",
          },
          {
            id: "req-27",
            label: "连接状态",
            children: [
              {
                id: "req-28",
                label: "已连接",
                children: [],
                requirementRows: [20],
                description: "复用原有逻辑",
              },
              {
                id: "req-29",
                label: "未连接",
                children: [],
                requirementRows: [21],
                description: "复用原有逻辑",
              },
              {
                id: "req-30",
                label: "连接中",
                children: [],
                requirementRows: [22],
                description: "复用原有逻辑",
              },
              {
                id: "req-31",
                label: "连接失败",
                children: [],
                requirementRows: [23],
                description: "复用原有逻辑",
              },
            ],
            requirementRows: [20, 21, 22, 23],
          },
        ],
        requirementRows: [18, 19, 20, 21, 22, 23],
      },
      {
        id: "req-32",
        label: "杜比音效",
        children: [
          {
            id: "req-33",
            label: "开关状态",
            children: [],
            requirementRows: [24],
            description: "参考UCS+",
          },
        ],
        requirementRows: [24],
        page: "eq",
      },
      {
        id: "req-34",
        label: "音效模式",
        children: [
          {
            id: "req-35",
            label: "标准模式",
            children: [],
            requirementRows: [25],
          },
          {
            id: "req-36",
            label: "听书模式",
            children: [],
            requirementRows: [26],
          },
          {
            id: "req-37",
            label: "低音增强",
            children: [],
            requirementRows: [27],
          },
          {
            id: "req-38",
            label: "大音量",
            children: [],
            requirementRows: [28],
          },
          {
            id: "req-39",
            label: "纯骨导",
            children: [],
            requirementRows: [29],
          },
          {
            id: "req-40",
            label: "自定义",
            children: [
              {
                id: "req-41",
                label: "音效调节器",
                children: [],
                requirementRows: [30],
                description: "可调范围待定",
                pending: true,
              },
            ],
            requirementRows: [30],
            page: "customEq",
            pending: true,
          },
        ],
        requirementRows: [25, 26, 27, 28, 29, 30],
        page: "eq",
      },
      {
        id: "req-42",
        label: "节拍器",
        children: [
          {
            id: "req-43",
            label: "开关状态",
            children: [],
            requirementRows: [31],
            description: "参考BOS+",
          },
          {
            id: "req-44",
            label: "步频设置",
            children: [],
            requirementRows: [32],
            description: "参考BOS+",
          },
          {
            id: "req-45",
            label: "音量设置",
            children: [],
            requirementRows: [33],
            description: "参考BOS+",
          },
          {
            id: "req-46",
            label: "音色设置",
            children: [
              {
                id: "req-47",
                label: "不同音色选择",
                children: [],
                requirementRows: [34],
              },
            ],
            requirementRows: [34],
          },
        ],
        requirementRows: [31, 32, 33, 34],
        page: "metronome",
      },
      {
        id: "req-48",
        label: "随心记入口与总结状态",
        children: [
          {
            id: "req-49",
            label: "状态提示",
            children: [
              {
                id: "req-50",
                label: "总结中",
                children: [],
                requirementRows: [35],
              },
              {
                id: "req-51",
                label: "总结成功",
                children: [],
                requirementRows: [36],
              },
              {
                id: "req-52",
                label: "总结失败",
                children: [],
                requirementRows: [37],
              },
            ],
            requirementRows: [35, 36, 37],
          },
          {
            id: "req-53",
            label: "功能入口",
            children: [
              {
                id: "req-54",
                label: "跳转：记录页面 - 随心记",
                children: [],
                requirementRows: [38],
                description: "总结成功跳转需要有新增提示",
              },
            ],
            requirementRows: [38],
          },
        ],
        requirementRows: [35, 36, 37, 38],
        page: "deviceSummary",
      },
      {
        id: "req-55",
        label: "运动数据播报设置",
        children: [
          {
            id: "req-56",
            label: "播报音量",
            children: [],
            requirementRows: [39],
            description: "低、中、高",
          },
          {
            id: "req-57",
            label: "播报语言",
            children: [],
            requirementRows: [40],
            description: "中、英、日、韩、法、德、西、阿拉伯",
          },
          {
            id: "req-58",
            label: "播报内容",
            children: [
              {
                id: "req-59",
                label: "累计距离",
                children: [],
                requirementRows: [41],
                description: "参考ORCA界面",
              },
              {
                id: "req-60",
                label: "累计时长",
                children: [],
                requirementRows: [42],
              },
              {
                id: "req-61",
                label: "实时配速",
                children: [],
                requirementRows: [43],
              },
              {
                id: "req-62",
                label: "卡路里消耗",
                children: [],
                requirementRows: [44],
              },
              {
                id: "req-63",
                label: "实时海拔",
                children: [],
                requirementRows: [45],
              },
              {
                id: "req-64",
                label: "实时心率",
                children: [],
                requirementRows: [46],
              },
              {
                id: "req-65",
                label: "实时步频",
                children: [],
                requirementRows: [47],
              },
            ],
            requirementRows: [41, 42, 43, 44, 45, 46, 47],
          },
        ],
        requirementRows: [39, 40, 41, 42, 43, 44, 45, 46, 47],
        page: "voiceSettings",
      },
      {
        id: "req-66",
        label: "绑定运动数据平台",
        children: [
          {
            id: "req-67",
            label: "绑定选择",
            children: [],
            requirementRows: [48],
            description: "连接佳明、APPLE HEALTH（调研一下页面交互路径）",
            pending: true,
          },
        ],
        requirementRows: [48],
        page: "platforms",
        group: "sport",
      },
      {
        id: "req-68",
        label: "音乐平台绑定",
        children: [
          {
            id: "req-69",
            label: "绑定选择",
            children: [],
            requirementRows: [49],
            description: "连接Spotify（仅海外）和QQ音乐（仅国内）",
          },
        ],
        requirementRows: [49],
        page: "platforms",
        group: "music",
      },
      {
        id: "req-70",
        label: "双设备连接",
        children: [],
        requirementRows: [50],
        description: "复用原有逻辑",
        page: "dualDevice",
      },
      {
        id: "req-71",
        label: "播放器",
        children: [],
        requirementRows: [51],
        description: "复用原有逻辑",
        page: "device",
      },
    ],
  },
  {
    id: "records-root",
    label: "记录页",
    page: "records",
    children: [
      {
        id: "req-72",
        label: "待办入口",
        children: [
          {
            id: "req-73",
            label: "待办剩余总览",
            children: [],
            requirementRows: [3],
            description: "显示未完成待办条数",
          },
          {
            id: "req-74",
            label: "详情页",
            children: [
              {
                id: "req-75",
                label: "待办列表（会议+随心记）",
                children: [],
                requirementRows: [4],
                description: "按日期降序",
              },
              {
                id: "req-76",
                label: "编辑",
                children: [],
                requirementRows: [5],
                description:
                  "1、批量选择\n2、批量同步日历\n3、自动同步日历\n4、批量删除",
              },
              {
                id: "req-77",
                label: "待办卡片",
                children: [],
                requirementRows: [6, 7, 8, 9, 10],
                description:
                  "完成选项；待办内容；产生时间；来源（会议记录、随心记录）；入口（跳转具体随心记页）",
              },
            ],
            requirementRows: [4, 5, 6, 7, 8, 9, 10],
            page: "todos",
          },
        ],
        requirementRows: [3, 4, 5, 6, 7, 8, 9, 10],
        page: "todos",
      },
      {
        id: "req-78",
        label: "场景切换",
        children: [
          {
            id: "req-79",
            label: "运动健康",
            children: [],
            requirementRows: [11],
            page: "records",
          },
          {
            id: "req-80",
            label: "会议记录",
            children: [],
            requirementRows: [12],
            description: "复用UAS",
            page: "meetings",
          },
          {
            id: "req-81",
            label: "随心记录",
            children: [],
            requirementRows: [13],
            description: "新增",
            page: "notes",
          },
        ],
        requirementRows: [11, 12, 13],
      },
      {
        id: "req-82",
        label: "运动健康",
        children: [
          {
            id: "req-83",
            label: "运动总览",
            children: [
              {
                id: "req-84",
                label: "运动类型切换",
                children: [
                  {
                    id: "req-85",
                    label: "全部",
                    children: [],
                    requirementRows: [14],
                    page: "overview",
                    overviewType: "all",
                  },
                  {
                    id: "req-86",
                    label: "跑步",
                    children: [],
                    requirementRows: [15],
                    page: "overview",
                    overviewType: "run",
                  },
                  {
                    id: "req-87",
                    label: "游泳",
                    children: [],
                    requirementRows: [16],
                    page: "overview",
                    overviewType: "swim",
                  },
                ],
                requirementRows: [14, 15, 16],
              },
              {
                id: "req-88",
                label: "时间范围选择器",
                children: [
                  {
                    id: "req-89",
                    label: "日、周、月、年、总",
                    children: [],
                    requirementRows: [17],
                    description: "复用已有",
                  },
                ],
                requirementRows: [17],
              },
              {
                id: "req-90",
                label: "全部",
                children: [
                  {
                    id: "req-91",
                    label: "时间范围",
                    children: [],
                    requirementRows: [18],
                  },
                  {
                    id: "req-92",
                    label: "数据：总时长、运动次数、累计消耗",
                    children: [],
                    requirementRows: [19],
                  },
                  {
                    id: "req-93",
                    label: "图表",
                    children: [],
                    requirementRows: [20],
                    description: "参考ORCA已有",
                  },
                ],
                requirementRows: [18, 19, 20],
                page: "overview",
                overviewType: "all",
              },
              {
                id: "req-94",
                label: "跑步",
                children: [
                  {
                    id: "req-95",
                    label: "时间范围",
                    children: [],
                    requirementRows: [21],
                  },
                  {
                    id: "req-96",
                    label: "最佳记录：里程、消耗、配速、时长、次数",
                    children: [],
                    requirementRows: [22],
                  },
                  {
                    id: "req-97",
                    label:
                      "数据：总距离、平均配速、总时长、平均步频、平均心率、累计消耗、总步数",
                    children: [],
                    requirementRows: [23],
                  },
                  {
                    id: "req-98",
                    label: "图表",
                    children: [],
                    requirementRows: [24],
                    description: "参考ORCA已有",
                  },
                ],
                requirementRows: [21, 22, 23, 24],
                page: "overview",
                overviewType: "run",
              },
              {
                id: "req-99",
                label: "游泳",
                children: [
                  {
                    id: "req-100",
                    label: "时间范围",
                    children: [],
                    requirementRows: [25],
                  },
                  {
                    id: "req-101",
                    label: "最佳记录",
                    children: [],
                    requirementRows: [26],
                    description: "复用ORCA",
                  },
                  {
                    id: "req-102",
                    label: "数据：总距离、累计消耗、平均配速、总时长、累计次数",
                    children: [],
                    requirementRows: [27],
                    description: "复用ORCA",
                  },
                  {
                    id: "req-103",
                    label: "图表",
                    children: [],
                    requirementRows: [28],
                    description: "复用ORCA",
                  },
                ],
                requirementRows: [25, 26, 27, 28],
                page: "overview",
                overviewType: "swim",
              },
            ],
            requirementRows: [
              14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
            ],
            page: "overview",
          },
          {
            id: "req-104",
            label: "筛选器",
            children: [
              {
                id: "req-105",
                label: "日期",
                children: [],
                requirementRows: [29],
                description: "日月年选择器",
              },
              {
                id: "req-106",
                label: "收藏",
                children: [],
                requirementRows: [30],
              },
              {
                id: "req-107",
                label: "运动类型（跑步、游泳）",
                children: [],
                requirementRows: [31],
              },
            ],
            requirementRows: [29, 30, 31],
            page: "records",
            action: "filter",
          },
          {
            id: "req-108",
            label: "跑步入口卡",
            children: [
              {
                id: "req-109",
                label: "运动时间范围（24小时制）",
                children: [],
                requirementRows: [32],
              },
              {
                id: "req-110",
                label: "运动名称",
                children: [
                  {
                    id: "req-111",
                    label:
                      "可能存在类型：步行、跑步、公路骑行、跑步机、越野跑、室内跑、室内跑道、操场跑步、室内步行、超级跑、虚拟跑步、跑步机步行",
                    children: [],
                    requirementRows: [33],
                  },
                ],
                requirementRows: [33],
              },
              {
                id: "req-112",
                label: "路径图",
                children: [
                  {
                    id: "req-113",
                    label: "缩略图即可",
                    children: [],
                    requirementRows: [34],
                  },
                ],
                requirementRows: [34],
              },
              {
                id: "req-114",
                label: "运动数据（Top3 or Top4，取决于UI）",
                children: [
                  {
                    id: "req-115",
                    label: "距离>配速>时间>爬升",
                    children: [],
                    requirementRows: [35],
                  },
                ],
                requirementRows: [35],
              },
              {
                id: "req-116",
                label: "随心记总结数量展示",
                children: [
                  {
                    id: "req-117",
                    label: "、待办总结\n2、灵感总结",
                    children: [],
                    requirementRows: [36],
                  },
                ],
                requirementRows: [36],
              },
              {
                id: "req-118",
                label: "收藏 icon",
                children: [],
                requirementRows: [37],
              },
            ],
            requirementRows: [32, 33, 34, 35, 36, 37],
            page: "records",
          },
          {
            id: "req-119",
            label: "游泳入口卡",
            children: [
              {
                id: "req-120",
                label: "收藏icon",
                children: [
                  {
                    id: "req-121",
                    label: "新增，其余功能复用ORCA卡片",
                    children: [],
                    requirementRows: [38],
                  },
                ],
                requirementRows: [38],
              },
            ],
            requirementRows: [38],
            page: "sportDetail",
            record: "s3",
          },
          {
            id: "req-122",
            label: "跑步详情页",
            children: [
              {
                id: "req-123",
                label: "运动名称",
                children: [],
                requirementRows: [39],
              },
              {
                id: "req-124",
                label: "地图",
                children: [
                  {
                    id: "req-125",
                    label: "运动路径",
                    children: [],
                    requirementRows: [40],
                  },
                  {
                    id: "req-126",
                    label: "随心记录标记点",
                    children: [],
                    requirementRows: [41],
                    description: "可点击标记点，点击页面定位到对应音频",
                  },
                ],
                requirementRows: [40, 41],
                page: "mapView",
              },
              {
                id: "req-127",
                label: "运动数据（优先级从上至下）",
                children: [
                  {
                    id: "req-128",
                    label: "距离",
                    children: [],
                    requirementRows: [42],
                  },
                  {
                    id: "req-129",
                    label: "配速",
                    children: [],
                    requirementRows: [43],
                    description: "可切换平均和最大显示",
                  },
                  {
                    id: "req-130",
                    label: "时间",
                    children: [],
                    requirementRows: [44],
                  },
                  {
                    id: "req-131",
                    label: "爬升",
                    children: [],
                    requirementRows: [45],
                  },
                  {
                    id: "req-132",
                    label: "下降",
                    children: [],
                    requirementRows: [46],
                  },
                  {
                    id: "req-133",
                    label: "步频",
                    children: [],
                    requirementRows: [47],
                  },
                  {
                    id: "req-134",
                    label: "心率",
                    children: [],
                    requirementRows: [48],
                    description: "可切换平均和最大显示",
                  },
                  {
                    id: "req-135",
                    label: "卡路里",
                    children: [],
                    requirementRows: [49],
                  },
                  {
                    id: "req-136",
                    label: "步数",
                    children: [],
                    requirementRows: [50],
                    description: "可切换平均和最大显示",
                  },
                ],
                requirementRows: [42, 43, 44, 45, 46, 47, 48, 49, 50],
              },
              {
                id: "req-137",
                label: "随心记AI总结",
                children: [
                  {
                    id: "req-138",
                    label: "待办",
                    children: [],
                    requirementRows: [51],
                    description:
                      "1、未确认待办，超过2条自动收起\n2、已确认未完成待办\n3、已完成待办",
                  },
                  {
                    id: "req-139",
                    label: "灵感",
                    children: [],
                    requirementRows: [52],
                  },
                ],
                requirementRows: [51, 52],
              },
              {
                id: "req-140",
                label: "随心记列表",
                children: [
                  {
                    id: "req-141",
                    label: "记录时间",
                    children: [],
                    requirementRows: [53],
                  },
                  {
                    id: "req-142",
                    label: "音频",
                    children: [],
                    requirementRows: [54],
                  },
                  {
                    id: "req-143",
                    label: "ASR转写内容",
                    children: [],
                    requirementRows: [55],
                  },
                  {
                    id: "req-144",
                    label: "关联运动数据",
                    children: [],
                    requirementRows: [56],
                  },
                ],
                requirementRows: [53, 54, 55, 56],
              },
            ],
            requirementRows: [
              39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54,
              55, 56,
            ],
            page: "sportDetail",
            record: "s1",
          },
        ],
        requirementRows: [
          14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
          31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
          48, 49, 50, 51, 52, 53, 54, 55, 56,
        ],
        page: "records",
      },
      {
        id: "req-145",
        label: "会议记录",
        children: [],
        requirementRows: [57],
        description: "复用UAS",
        page: "meetings",
      },
      {
        id: "req-146",
        label: "随心记",
        children: [
          {
            id: "req-147",
            label: "筛选器",
            children: [
              {
                id: "req-148",
                label: "日期",
                children: [],
                requirementRows: [58],
              },
              {
                id: "req-149",
                label: "标签类型",
                children: [],
                requirementRows: [59],
              },
              {
                id: "req-150",
                label: "收藏",
                children: [],
                requirementRows: [60],
              },
            ],
            requirementRows: [58, 59, 60],
            page: "notes",
            action: "filter",
          },
          {
            id: "req-151",
            label: "入口卡",
            children: [
              {
                id: "req-152",
                label: "记录开始时间",
                children: [],
                requirementRows: [61],
              },
              {
                id: "req-153",
                label: "音频时长",
                children: [],
                requirementRows: [62],
              },
              {
                id: "req-154",
                label: "内容总结",
                children: [],
                requirementRows: [63],
              },
              {
                id: "req-155",
                label: "随心记总结数量展示",
                children: [],
                requirementRows: [64],
              },
              {
                id: "req-156",
                label: "收藏icon",
                children: [],
                requirementRows: [65],
              },
            ],
            requirementRows: [61, 62, 63, 64, 65],
          },
          {
            id: "req-157",
            label: "详情页",
            children: [
              {
                id: "req-158",
                label: "AI总结",
                children: [
                  {
                    id: "req-159",
                    label: "AI总结",
                    children: [],
                    requirementRows: [66],
                  },
                ],
                requirementRows: [66],
              },
              {
                id: "req-160",
                label: "AI分类",
                children: [
                  {
                    id: "req-161",
                    label: "待办",
                    children: [],
                    requirementRows: [67],
                  },
                  {
                    id: "req-162",
                    label: "灵感",
                    children: [],
                    requirementRows: [68],
                  },
                ],
                requirementRows: [67, 68],
              },
              {
                id: "req-163",
                label: "音频列表",
                children: [
                  {
                    id: "req-164",
                    label: "音频",
                    children: [],
                    requirementRows: [69],
                  },
                  {
                    id: "req-165",
                    label: "ASR转写内容",
                    children: [],
                    requirementRows: [70],
                  },
                ],
                requirementRows: [69, 70],
              },
            ],
            requirementRows: [66, 67, 68, 69, 70],
            page: "noteDetail",
          },
        ],
        requirementRows: [58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70],
        page: "notes",
      },
    ],
  },
  {
    id: "tags-root",
    label: "自定义标签",
    page: "tags",
    supplement: true,
    children: [
      {
        id: "tags-leaf-0",
        label: "创建 / 重命名 / 删除",
      },
      {
        id: "tags-leaf-1",
        label: "记录与待办分类",
      },
      {
        id: "tags-leaf-2",
        label: "按标签筛选",
      },
    ],
  },
  {
    id: "my-root",
    label: "我的",
    page: "my",
    supplement: true,
  },
];
