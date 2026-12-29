const fs = require("fs"),
  path = require("path"),
  esbuild = require("esbuild");

const read = (name) => fs.readFileSync(name, "utf8");

// Static Kubai Icons (line style) — supports both outline (线性) and fill (面性) variants with zero icon animations
const KUBAI_MAP = {
  Bell: "bell",
  Home: "home",
  Mail: "mail",
  Settings: "settings",
  Headphones: "headphones",
  AudioLines: "audio-lines",
  Metronome: "metronome",
  Activity: "activity",
  ChevronDown: "chevron-down",
  ChevronRight: "chevron-right",
  ChevronLeft: "chevron-left",
  Search: "search",
  ChevronsUpDown: "chevrons-up-down",
  ChevronsDownUp: "chevrons-down-up",
  RotateCcw: "rotate-ccw",
  Maximize: "maximize",
  Minimize: "minimize",
  PanelLeftClose: "panel-left-close",
  PanelLeft: "panel-left-open",
  PanelRight: "panel-right",
  PanelRightClose: "panel-right-close",
  X: "x",
  Info: "info",
  BookOpen: "book-open",
  Disc3: "disc",
  Volume2: "volume-2",
  Vibrate: "phone-vibrate",
  SlidersVertical: "sliders-vertical",
  SlidersHorizontal: "sliders",
  Music2: "music-2",
  MonitorSmartphone: "monitor-smartphone",
  Play: "play",
  Pause: "pause",
  SkipBack: "skip-back",
  SkipForward: "skip-forward",
  ChartNoAxesColumn: "chart-histogram",
  ChartColumn: "chart-histogram",
  Tags: "tags",
  UserRound: "user-round",
  User: "user",
  FileText: "file-text",
  ListTodo: "list-todo",
  Mic: "mic",
  SquarePen: "square-pen",
  NotebookPen: "notebook-pen",
  Star: "star",
  Trash2: "trash",
  CalendarCheck: "calendar-check",
  Lightbulb: "lightbulb",
  Clock3: "clock",
  Plus: "plus",
  Minus: "minus",
  Check: "check",
  CircleCheck: "circle-check",
  CircleAlert: "circle-alert",
  Sparkles: "sparkles",
  Heart: "heart",
  MoreHorizontal: "more-horizontal",
  ArrowLeftRight: "arrow-left-right",
  PanelTop: "layout-panel-top",
  Bluetooth: "bluetooth",
  MousePointerClick: "mouse-pointer-click",
  Layers: "layers",
  ArrowUpRight: "arrow-up-right",
  Target: "target",
  CircleDot: "circle-dot",
  Wifi: "wifi",
  Run: "person-running",
  Swim: "waves",
  All: "layout-grid",
};

// Icons that are used in solid/面性 ("fill") variant in the UI
const SOLID_KEYS = new Set([
  "Home",
  "Headphones",
  "ChartNoAxesColumn",
  "ChartColumn",
  "UserRound",
  "User",
  "Metronome",
  "AudioLines",
  "BookOpen",
  "Disc3",
  "Volume2",
  "Vibrate",
  "SlidersVertical",
  "Play",
  "Pause",
  "SkipBack",
  "SkipForward",
  "Star",
  "Mic",
  "Heart",
  "Sparkles",
  "CircleCheck",
  "CircleAlert",
  "Target",
  "ListTodo",
  "Bell",
  "Settings",
  "Lightbulb",
  "CalendarCheck",
  "Trash2",
  "FileText",
]);

function stripAnimAttrs(svg) {
  return svg
    .replace(/\s+pathLength="1"/g, "")
    .replace(/\s+data-l="[^"]*"/g, "");
}

async function build() {
  const { toSvg } = await import("kubai-icons");
  const artOutline = {};
  const artFill = {};

  for (const [key, slug] of Object.entries(KUBAI_MAP)) {
    const mod = await import(`kubai-icons/line/icons/${slug}`);
    const out = stripAnimAttrs(
      toSvg(mod.default, { size: 24, strokeWidth: 1.85, variant: "outline" }),
    );
    artOutline[key] = out;

    if (SOLID_KEYS.has(key)) {
      const solid = stripAnimAttrs(
        toSvg(mod.default, { size: 24, strokeWidth: 2, variant: "fill" }),
      );
      artFill[key] = solid;
    }
  }

  const kubaiHelper = `
const _KO = ${JSON.stringify(artOutline)};
const _KF = ${JSON.stringify(artFill)};
let _kid = 0;
const glyph = (name, variant = 'outline') => {
  const solid = variant === 'fill' || variant === 'solid';
  const raw = (solid && _KF[name]) || _KO[name] || _KO.CircleDot;
  if (!raw.includes('id="')) return raw;
  const n = ++_kid;
  return raw.replace(/id="([^"]+)"/g, (_, id) => 'id="' + id + '-' + n + '"')
            .replace(/url\\(#([^)]+)\\)/g, (_, id) => 'url(#' + id + '-' + n + ')');
};
`;

  const files = [
    "data",
    "shell",
    "device",
    "map",
    "navigation",
    "records",
    "interactions",
  ];
  const js = files.map((f) => read(f + ".js")).join("\n;\n");
  const images = Object.fromEntries(
    ["device", "map"].map((k) => [
      k,
      "data:image/png;base64," + fs.readFileSync(k + ".png").toString("base64"),
    ]),
  );

  const source =
    "import morphdom from 'morphdom';import {animate} from 'motion';\nconst images=" +
    JSON.stringify(images) +
    ";\n" +
    kubaiHelper +
    "\n" +
    js;

  const bundle = esbuild.buildSync({
    stdin: { contents: source, resolveDir: process.cwd() },
    bundle: true,
    minify: true,
    format: "iife",
    target: "es2020",
    write: false,
    legalComments: "inline",
  }).outputFiles[0].text;

  const kubaiLic = fs.existsSync(
    path.join("node_modules", "kubai-icons", "LICENSE"),
  )
    ? "kubai-icons\n" +
      read(path.join("node_modules", "kubai-icons", "LICENSE"))
    : "";
  const rawCredits = read("THIRD_PARTY.txt");
  const credits = (
    rawCredits.includes("kubai-icons")
      ? rawCredits
      : kubaiLic +
        "\n\n" +
        rawCredits.replace(/^lucide[\s\S]*?(?=\nmorphdom\n)/, "")
  ).replaceAll("--", "—");

  const html =
    "<!doctype html>\n<!--\n" +
    credits +
    "\n-->\n" +
    read("shell.html")
      .replace("<!doctype html>", "")
      .replace(/\^(\w+)\^/g, (_, n) => artOutline[n] || artOutline.CircleDot)
      .replace(
        "__CSS__",
        () =>
          read("base.css") +
          read("studio.css") +
          read("app.css") +
          read("mobile.css") +
          read("views.css") +
          read("v6.css"),
      )
      .replace("__JS__", () => bundle.replaceAll("</script", "<\\/script"));

  fs.writeFileSync("index.html", html);
  console.log("Built index.html (" + (html.length / 1024).toFixed(1) + " KB)");
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
