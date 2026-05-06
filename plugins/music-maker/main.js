const timeline = [
  {
    day: 1,
    title: "环境搭建 + 第一个 loop",
    promise: "今天必须听到一段属于你的音乐。",
    goals: ["选定 Ableton Live 或 FL Studio，不再来回换工具。", "建立 4 条轨道：Drums / Bass / Chords / Melody。", "导出第一个 8 小节 loop，哪怕很粗糙。"],
    tools: ["DAW 新建工程", "BPM", "小节", "导出 wav/mp3"],
    steps: ["打开 DAW，设置 BPM 为 80-100。", "放入一个 drum loop 或用自带鼓做 kick + snare。", "加一个最简单的 bass 根音。", "用 2 个和弦铺底，不要纠结乐理。", "导出 20-30 秒音频，命名为 day01_loop_v1。"],
    deliverables: ["day01_loop_v1.wav/mp3", "记录 BPM、风格、最喜欢的 1 秒声音。"],
    review: ["我是否真的导出了音频？", "哪一个声音让我觉得有一点像歌？"],
    resources: [
      ["Ableton Learning Music", "从浏览器里直接学习 beats、bass、melody，适合第一天快速理解。", "https://learningmusic.ableton.com/"],
      ["Ableton Live Manual: Exporting Audio", "如果使用 Ableton，查导出音频和基础工程操作。", "https://www.ableton.com/en/live-manual/"],
      ["FL Studio Manual", "如果使用 FL Studio，查 Channel Rack、Piano Roll、Playlist。", "https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/"],
      ["BandLab Music Production Basics", "轻量入门文章，适合建立制作流程感。", "https://blog.bandlab.com/music-production-basics/"]
    ]
  },
  {
    day: 2,
    title: "鼓组：先让节奏站起来",
    promise: "今天只练鼓，不碰复杂旋律。",
    goals: ["做 3 个不同鼓点。", "理解 kick、snare/clap、hi-hat 的分工。", "导出最好听的 20-30 秒节奏。"],
    tools: ["Drum Rack / Channel Rack", "Quantize", "Velocity", "Loop"],
    steps: ["先做四拍 kick，snare 放在第 2 和第 4 拍。", "加 1/8 或 1/16 hi-hat。", "复制两版：一版更稀疏，一版更密。", "调 velocity，让 hi-hat 不像机器敲。", "选最有律动的一版导出。"],
    deliverables: ["3 个鼓点截图或工程版本", "day02_drums_best.wav/mp3"],
    review: ["闭眼听，身体会不会跟着点头？", "鼓点是太空、太满，还是刚好？"],
    resources: [
      ["Ableton Learning Music: Beats", "互动式学习 kick、snare、hat 的基础组合。", "https://learningmusic.ableton.com/make-beats/make-beats.html"],
      ["Ableton Live Manual: Drum Rack", "Ableton 鼓组工具的官方说明。", "https://www.ableton.com/en/live-manual/"],
      ["FL Studio Manual: Channel Rack", "FL Studio 鼓组和 pattern 工作流入口。", "https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/"],
      ["Freesound", "找 one-shot、鼓声、环境采样，注意许可证。", "https://freesound.org/"]
    ]
  },
  {
    day: 3,
    title: "Bass：让低频贴住鼓",
    promise: "只要 bass 和 kick 不打架，作品就会立刻更完整。",
    goals: ["给昨天的鼓加 bass。", "用根音写 1 条 bassline。", "导出 30 秒 drum + bass。"],
    tools: ["Bass preset", "Piano Roll", "Root note", "Sidechain 概念"],
    steps: ["选一个干净 bass 音色，不要太花。", "让 bass 主要跟 kick 的节奏走。", "先只用和弦根音，不做复杂旋律。", "把 bass 音量调到听得到但不盖住 kick。", "导出 day03_drum_bass_v1。"],
    deliverables: ["day03_drum_bass_v1.wav/mp3", "记录 bass 是否太糊、太小或太抢。"],
    review: ["bass 和 kick 是互相支撑还是互相抢？", "只听鼓和 bass 是否已经有律动？"],
    resources: [
      ["Ableton Learning Music: Basslines", "快速理解 bassline 如何服务节奏。", "https://learningmusic.ableton.com/basslines/basslines.html"],
      ["Ableton Live Manual: MIDI Clips", "学习如何编辑 MIDI bass。", "https://www.ableton.com/en/live-manual/"],
      ["FL Studio Manual: Piano Roll", "FL Studio 写 bass 和旋律的核心工具。", "https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/"],
      ["Looperman", "找 bass loop 或鼓循环做参考，注意使用条款。", "https://www.looperman.com/"]
    ]
  },
  {
    day: 4,
    title: "和弦：给 loop 加情绪",
    promise: "今天只需要 2-4 个和弦，不需要系统学完乐理。",
    goals: ["给 drum + bass 加一组和弦。", "至少尝试 3 个和弦进行。", "选最有情绪的一版导出。"],
    tools: ["Piano Roll", "Chord progression", "Pad / Piano preset"],
    steps: ["尝试 Am-F-C-G。", "再尝试 C-G-Am-F。", "最后尝试 Dm-Bb-F-C。", "选一个 pad 或 piano 音色，音量不要太大。", "导出 30-45 秒。"],
    deliverables: ["3 个和弦版本", "day04_chords_best.wav/mp3"],
    review: ["哪个和弦进行最有画面感？", "和弦是否抢了 bass 的位置？"],
    resources: [
      ["Ableton Learning Music: Chords", "用互动方式理解和弦和情绪。", "https://learningmusic.ableton.com/chords/chords.html"],
      ["Ableton Learning Music: Major and Minor", "快速理解大小调情绪差异。", "https://learningmusic.ableton.com/notes-and-scales/major-and-minor.html"],
      ["Hooktheory Trends", "查流行歌常见和弦进行，适合找灵感。", "https://www.hooktheory.com/trends"],
      ["BandLab: Chord Progressions", "轻量和弦入门参考。", "https://blog.bandlab.com/"]
    ]
  },
  {
    day: 5,
    title: "旋律：写一个能哼出来的动机",
    promise: "旋律不是越复杂越好，先让它能被记住。",
    goals: ["写一个 2 小节旋律动机。", "重复一次，第二次做小变化。", "导出 30-45 秒 loop。"],
    tools: ["Piano Roll", "Scale", "Motif", "Call and response"],
    steps: ["限制只用 5 个音。", "写 2 小节短旋律。", "复制到后 2 小节，只改最后 2-3 个音。", "用 lead、pluck 或 piano 试听。", "导出 day05_melody_v1。"],
    deliverables: ["一个主旋律 MIDI", "day05_melody_v1.wav/mp3"],
    review: ["我能不能哼出这条旋律？", "旋律是否太密，没有呼吸？"],
    resources: [
      ["Ableton Learning Music: Melodies", "学习短旋律和重复变化。", "https://learningmusic.ableton.com/melodies/melodies.html"],
      ["Ableton Learning Music: Notes and Scales", "快速理解音阶，不用一次学太深。", "https://learningmusic.ableton.com/notes-and-scales/notes-and-scales.html"],
      ["Ableton Live Manual: MIDI Editing", "MIDI 编辑官方入口。", "https://www.ableton.com/en/live-manual/"],
      ["FL Studio Manual: Piano Roll", "FL Studio 旋律编辑官方入口。", "https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/"]
    ]
  },
  {
    day: 6,
    title: "音色替换：让 demo 突然像歌",
    promise: "早期最强正反馈来自音色选择。",
    goals: ["同一个 loop 换 3 套音色。", "理解 preset 对成品感的影响。", "导出最好的一版 v2。"],
    tools: ["Preset browser", "Instrument rack", "Sampler", "A/B comparison"],
    steps: ["保留 MIDI 和节奏不变。", "只替换鼓、bass、chords、melody 音色。", "每换一套立刻听整体，不单独纠结一个音。", "选最像成品的一版。", "导出 day06_sound_choice_v2。"],
    deliverables: ["3 个音色版本", "day06_sound_choice_v2.wav/mp3"],
    review: ["哪套音色最像我喜欢的风格？", "是否有某个音色听起来廉价或刺耳？"],
    resources: [
      ["Ableton Live Manual: Browser", "Ableton 查找音色和素材的官方说明。", "https://www.ableton.com/en/live-manual/"],
      ["FL Studio Manual: Browser", "FL Studio 浏览器和素材管理入口。", "https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/"],
      ["Splice Sounds", "付费素材平台，可先只用试听做参考。", "https://splice.com/sounds"],
      ["Freesound", "免费声音素材，注意每个素材的 license。", "https://freesound.org/help/faq/"]
    ]
  },
  {
    day: 7,
    title: "第一首小作品：45-60 秒",
    promise: "今天的目标是完成，不是完美。",
    goals: ["把 loop 拉成 45-60 秒。", "做 intro、main、variation、outro。", "导出第一首小作品。"],
    tools: ["Arrangement / Playlist", "Duplicate", "Mute", "Export"],
    steps: ["Intro 4 小节：只留和弦或鼓的简化版。", "Main 8 小节：全部元素进入。", "Variation 8 小节：加 hi-hat、旋律变化或新音色。", "Outro 4 小节：减少元素。", "粗调音量后导出。"],
    deliverables: ["day07_first_piece_v1.wav/mp3", "写 3 句复盘。"],
    review: ["这是一段完整音乐，还是仍然像无限 loop？", "哪个部分最有成就感？"],
    resources: [
      ["Ableton Learning Music: Song Structure", "快速理解 intro、section、variation。", "https://learningmusic.ableton.com/song-structure/song-structure.html"],
      ["Ableton Live Manual: Arrangement View", "Ableton 编曲视图官方说明。", "https://www.ableton.com/en/live-manual/"],
      ["FL Studio Manual: Playlist", "FL Studio Playlist 编曲官方说明。", "https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/"],
      ["BandLab: Arrangement Ideas", "轻量阅读，帮助理解编曲展开。", "https://blog.bandlab.com/"]
    ]
  },
  {
    day: 8,
    title: "换风格重做一次",
    promise: "同一套流程换风格，你会发现自己已经会走流程了。",
    goals: ["选择 lo-fi / trap / house / pop 任一风格。", "用前 7 天流程做新 30 秒片段。", "不要复用完全一样的鼓和音色。"],
    tools: ["Reference track", "Tempo", "Drum pattern", "Preset"],
    steps: ["选 1 首参考歌，只记 BPM、鼓点密度、主要音色。", "从鼓开始，不复制旋律。", "加 bass、和弦、旋律。", "用 60 分钟限制完成。", "导出 day08_style_test。"],
    deliverables: ["day08_style_test.wav/mp3", "记录风格关键词。"],
    review: ["这个风格最关键的声音是什么？", "我是否在 60 分钟内完成了？"],
    resources: [
      ["Ableton Learning Music", "回到互动练习，快速验证不同风格元素。", "https://learningmusic.ableton.com/"],
      ["BandLab Blog", "查不同风格的入门制作文章。", "https://blog.bandlab.com/"],
      ["Splice Blog", "风格制作思路和参考。", "https://splice.com/blog/"],
      ["Looperman", "找不同风格 loop 做结构参考。", "https://www.looperman.com/"]
    ]
  },
  {
    day: 9,
    title: "参考歌模仿：只模仿结构和鼓",
    promise: "模仿结构不是抄袭，是训练制作判断。",
    goals: ["选一首喜欢的歌。", "标出 0:00、0:15、0:30 等段落变化。", "只模仿鼓和能量变化，不抄旋律。"],
    tools: ["Reference track", "Markers", "Arrangement", "A/B listening"],
    steps: ["把参考歌拖进 Reference 轨。", "听 1 分钟，记录每 8 小节发生什么变化。", "用自己的素材复制它的能量曲线。", "导出 30-45 秒。", "写下最有效的一个变化。"],
    deliverables: ["一张结构笔记", "day09_reference_structure.wav/mp3"],
    review: ["参考歌什么时候加元素，什么时候减元素？", "我的版本是否有同样的推进感？"],
    resources: [
      ["Ableton Live Manual: Audio Clips", "把参考歌作为 audio clip 使用。", "https://www.ableton.com/en/live-manual/"],
      ["FL Studio Manual: Audio Clips", "FL Studio 中导入参考音频。", "https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/"],
      ["Ableton Learning Music: Song Structure", "用结构视角听歌。", "https://learningmusic.ableton.com/song-structure/song-structure.html"],
      ["BandLab: Reference Tracks", "参考歌工作流入门。", "https://blog.bandlab.com/"]
    ]
  },
  {
    day: 10,
    title: "转场和变化：让 A 到 B 有动作",
    promise: "一个好转场会让 loop 突然像编曲。",
    goals: ["加入 2 个转场元素。", "制作一次 drop / main section 进入。", "导出 v2。"],
    tools: ["Crash", "Riser", "Reverse", "Filter automation", "Pause"],
    steps: ["在 B 段开始处加 crash。", "B 段前 1 小节加入 riser 或 reverse sound。", "让最后一拍突然静音或减少元素。", "尝试 filter automation。", "导出 day10_transition_v2。"],
    deliverables: ["2 个转场版本", "day10_transition_v2.wav/mp3"],
    review: ["转场是否让人期待下一段？", "转场是否太吵或太套路？"],
    resources: [
      ["Ableton Live Manual: Automation", "自动化滤波、音量和效果参数。", "https://www.ableton.com/en/live-manual/"],
      ["FL Studio Manual: Automation Clips", "FL Studio 自动化官方说明。", "https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/"],
      ["Freesound", "找 crash、riser、impact 等转场声音。", "https://freesound.org/"],
      ["Splice Sounds", "找更成品化的 transition samples。", "https://splice.com/sounds"]
    ]
  },
  {
    day: 11,
    title: "粗混：不炸、不糊、不刺",
    promise: "今天不追求专业混音，只追求能舒服听完。",
    goals: ["只做音量、声像、基础 EQ。", "让主旋律清楚，低频不糊。", "导出 rough mix。"],
    tools: ["Volume fader", "Pan", "EQ", "Limiter", "Reference listening"],
    steps: ["先把所有轨道音量拉低，避免爆音。", "从鼓和 bass 开始平衡。", "和弦和 pad 往后放，不盖旋律。", "用 EQ 轻微削掉不需要的低频。", "最后加 limiter 防止峰值爆掉。"],
    deliverables: ["day11_rough_mix.wav/mp3", "记录 3 个混音问题。"],
    review: ["低频是否糊成一团？", "主旋律是否被和弦盖住？", "整体是否比参考歌小很多或大很多？"],
    resources: [
      ["Ableton Live Manual: Mixing", "查音量、pan、EQ 和效果基础。", "https://www.ableton.com/en/live-manual/"],
      ["FL Studio Manual: Mixer", "FL Studio Mixer 官方入口。", "https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/"],
      ["BandLab: Mixing Basics", "轻量混音基础阅读。", "https://blog.bandlab.com/"],
      ["Youlean Loudness Meter", "免费响度表，可选，不急着装也行。", "https://youlean.co/youlean-loudness-meter/"]
    ]
  },
  {
    day: 12,
    title: "扩展最好的一首到 60-90 秒",
    promise: "选一个最有感觉的片段，把它变成真正的小作品。",
    goals: ["从前 11 天选一个最佳 loop。", "扩展到 60-90 秒。", "至少有 3 个段落。"],
    tools: ["Arrangement", "Duplicate", "Automation", "Section labels"],
    steps: ["选最想继续听的一版。", "写出结构：Intro / A / B / Break / B / Outro。", "每段只改 1-2 个元素。", "补 2 个转场。", "导出 day12_extended_v1。"],
    deliverables: ["day12_extended_v1.wav/mp3", "结构笔记。"],
    review: ["这首是否有开始、发展、结束？", "哪一段最弱？"],
    resources: [
      ["Ableton Learning Music: Song Structure", "再次对照结构，避免只有 loop。", "https://learningmusic.ableton.com/song-structure/song-structure.html"],
      ["Ableton Live Manual: Arrangement View", "Ableton 编曲展开。", "https://www.ableton.com/en/live-manual/"],
      ["FL Studio Manual: Playlist", "FL Studio 编曲展开。", "https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/"],
      ["BandLab: Song Arrangement", "补充结构思路。", "https://blog.bandlab.com/"]
    ]
  },
  {
    day: 13,
    title: "修订：只改 3 个问题",
    promise: "修订不是推倒重来，是控制改动范围。",
    goals: ["隔天听昨天作品。", "只列 3 个最影响听感的问题。", "只改这 3 个问题并导出 final_v1。"],
    tools: ["Critical listening", "Notes", "Versioning", "Export"],
    steps: ["用耳机和外放各听一遍。", "不要边听边改，先写问题。", "问题按影响排序，只保留前三个。", "逐个修改，每改完导出短版检查。", "导出 day13_final_v1。"],
    deliverables: ["day13_final_v1.wav/mp3", "3 个问题和对应修改。"],
    review: ["我有没有忍住不无限修改？", "修改后是否真的比 v1 更好？"],
    resources: [
      ["Ableton Live Manual: Managing Files", "工程版本和文件管理。", "https://www.ableton.com/en/live-manual/"],
      ["FL Studio Manual: Project Data Files", "FL 工程和文件管理入口。", "https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/"],
      ["BandLab: Feedback and Collaboration", "如何听反馈和协作。", "https://blog.bandlab.com/"],
      ["SoundCloud", "可选：私密上传给自己或朋友听。", "https://soundcloud.com/"]
    ]
  },
  {
    day: 14,
    title: "完成展示版：整理、导出、复盘",
    promise: "今天你要得到一个可以收藏的完成版本。",
    goals: ["导出最终版本。", "整理 14 天作品文件夹。", "写 5 句话复盘，明确下一轮方向。"],
    tools: ["Final export", "File naming", "Review", "Backup"],
    steps: ["导出 wav 和 mp3 两个版本。", "文件名写清楚 BPM、风格、版本。", "整理工程、音频、参考歌、笔记。", "写 5 句话复盘：完成了什么、最喜欢什么、最弱什么、下轮练什么、下一首什么时候开始。", "把最终版放到 finished 文件夹。"],
    deliverables: ["final_wav", "final_mp3", "14 天复盘文本", "下一轮 7 天目标。"],
    review: ["我现在是否能独立走完整个制作流程？", "下一轮只应该提升一个什么能力？"],
    resources: [
      ["Ableton Learning Music", "用来开启下一轮专项练习。", "https://learningmusic.ableton.com/"],
      ["Ableton Live Manual", "深入查具体工具。", "https://www.ableton.com/en/live-manual/"],
      ["FL Studio Manual", "深入查具体工具。", "https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/"],
      ["Freesound Licensing FAQ", "发布前检查采样授权。", "https://freesound.org/help/faq/"]
    ]
  }
];

let currentDayIndex = 0;
let completedDays = new Set();
const notesByDay = {};
const loopProgressByDay = {};

const timelineEl = document.querySelector("#timeline");
const dayTagEl = document.querySelector("#dayTag");
const dayTitleEl = document.querySelector("#dayTitle");
const dayPromiseEl = document.querySelector("#dayPromise");
const progressLabelEl = document.querySelector("#progressLabel");
const progressFillEl = document.querySelector("#progressFill");
const notesEl = document.querySelector("#notes");
const learnMakeLoopsEl = document.querySelector("#learnMakeLoops");

function renderList(selector, items, ordered = false) {
  const root = document.querySelector(selector);
  root.innerHTML = "";
  items.forEach((item) => {
    const el = document.createElement(ordered ? "li" : "li");
    el.textContent = item;
    root.appendChild(el);
  });
}

function renderResources(resources) {
  const root = document.querySelector("#resources");
  root.innerHTML = "";
  resources.forEach(([title, description, url]) => {
    const card = document.createElement("div");
    card.className = "resource";
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = title;
    const desc = document.createElement("p");
    desc.textContent = description;
    card.append(link, desc);
    root.appendChild(card);
  });
}

function createLearnMakeLoops(item) {
  const resourceTitles = item.resources.map(([title]) => title);
  return [
    {
      title: "Loop 1: Learn the core idea",
      purpose: item.goals[0] || item.promise,
      learn: `Open ${resourceTitles[0] || "today's reference"} for 5-8 minutes. Stop as soon as you understand the first useful action.`,
      make: item.steps[0] || "Do the smallest matching action inside your DAW.",
      check: item.review[0] || "Listen once and decide whether the result is moving in the right direction.",
      note: "Write one sentence about what changed after doing it."
    },
    {
      title: "Loop 2: Apply one tool",
      purpose: item.tools.slice(0, 2).join(" / ") || "Use today's main tool.",
      learn: `Look up ${item.tools[0] || "the main tool"} only enough to use it once.`,
      make: item.steps[1] || item.steps[0] || "Apply the tool to the current loop.",
      check: item.review[1] || item.review[0] || "A/B listen before and after the change.",
      note: "Record whether the tool helped, hurt, or did nothing."
    },
    {
      title: "Loop 3: Produce the artifact",
      purpose: item.deliverables[0] || "Export today's result.",
      learn: `Use ${resourceTitles[1] || "the DAW manual"} only if you are blocked on exporting or arranging.`,
      make: item.steps[item.steps.length - 1] || "Export the day's result.",
      check: `Confirm you created: ${item.deliverables[0] || "one finished artifact"}.`,
      note: "Write the next single improvement for tomorrow."
    }
  ];
}

function getLoopKey(day, loopIndex, step) {
  return `${day}:${loopIndex}:${step}`;
}

function renderLearnMakeLoops(item) {
  const loops = createLearnMakeLoops(item);
  const progress = loopProgressByDay[item.day] || {};
  learnMakeLoopsEl.innerHTML = "";

  loops.forEach((loop, loopIndex) => {
    const card = document.createElement("div");
    card.className = "loopCard";

    const title = document.createElement("div");
    title.className = "loopTitle";
    title.innerHTML = `<strong>${loop.title}</strong><small>${loop.purpose}</small>`;

    const steps = document.createElement("div");
    steps.className = "loopSteps";

    [
      ["learn", "Learn", loop.learn],
      ["make", "Make", loop.make],
      ["check", "Check", loop.check],
      ["note", "Note", loop.note]
    ].forEach(([stepKey, label, copy]) => {
      const key = getLoopKey(item.day, loopIndex, stepKey);
      const isDone = Boolean(progress[key]);
      const step = document.createElement("label");
      step.className = `loopCheck${isDone ? " done" : ""}`;
      step.innerHTML = `<input type="checkbox" ${isDone ? "checked" : ""} /><b>${label}</b><span>${copy}</span>`;
      const input = step.querySelector("input");
      input.addEventListener("change", () => {
        loopProgressByDay[item.day] = loopProgressByDay[item.day] || {};
        loopProgressByDay[item.day][key] = input.checked;
        step.classList.toggle("done", input.checked);
        saveState();
      });
      steps.appendChild(step);
    });

    card.append(title, steps);
    learnMakeLoopsEl.appendChild(card);
  });
}

function saveState() {
  window.hobby?.storage.set("music.timeline", {
    currentDayIndex,
    completedDays: [...completedDays],
    notesByDay,
    loopProgressByDay
  });
}

function renderTimeline() {
  timelineEl.innerHTML = "";
  timeline.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = [
      "dayButton",
      index === currentDayIndex ? "active" : "",
      completedDays.has(item.day) ? "done" : ""
    ]
      .filter(Boolean)
      .join(" ");
    const preview = item.promise || item.goals?.[0] || "";
    button.innerHTML = `
      <strong>${item.day}</strong>
      <small>Day ${item.day}</small>
      <span class="nodePreview">
        <b>Day ${item.day}: ${item.title}</b>
        <span>${preview}</span>
      </span>
    `;
    button.setAttribute("aria-label", `Open Day ${item.day}: ${item.title}`);
    button.addEventListener("click", () => {
      currentDayIndex = index;
      render();
      saveState();
    });
    timelineEl.appendChild(button);
  });
}

function render() {
  const item = timeline[currentDayIndex];
  dayTagEl.textContent = `Day ${item.day}`;
  dayTitleEl.textContent = item.title;
  dayPromiseEl.textContent = item.promise;
  progressLabelEl.textContent = `Day ${item.day} / 14`;
  progressFillEl.style.width = `${(item.day / timeline.length) * 100}%`;
  notesEl.value = notesByDay[item.day] || "";
  renderList("#goals", item.goals);
  renderList("#tools", item.tools);
  renderList("#steps", item.steps, true);
  renderList("#deliverables", item.deliverables);
  renderList("#reviewQuestions", item.review);
  renderLearnMakeLoops(item);
  renderResources(item.resources);
  renderTimeline();
}

document.querySelector("#prevDay").addEventListener("click", () => {
  currentDayIndex = Math.max(0, currentDayIndex - 1);
  render();
  saveState();
});

document.querySelector("#nextDay").addEventListener("click", () => {
  currentDayIndex = Math.min(timeline.length - 1, currentDayIndex + 1);
  render();
  saveState();
});

document.querySelector("#completeDay").addEventListener("click", () => {
  const day = timeline[currentDayIndex].day;
  completedDays.add(day);
  render();
  saveState();
  window.hobby?.notification.show("Music sprint day complete", `Day ${day} 已完成，记得导出音频。`);
});

notesEl.addEventListener("input", () => {
  notesByDay[timeline[currentDayIndex].day] = notesEl.value;
  saveState();
});

window.hobby?.storage.get("music.timeline").then((state) => {
  if (state) {
    currentDayIndex = state.currentDayIndex || 0;
    completedDays = new Set(state.completedDays || []);
    Object.assign(notesByDay, state.notesByDay || {});
    Object.assign(loopProgressByDay, state.loopProgressByDay || {});
  }
  render();
});

render();
