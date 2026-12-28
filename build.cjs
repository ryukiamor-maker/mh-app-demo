const fs = require("fs"),
  lucide = require("lucide"),
  esbuild = require("esbuild");
const read = (name) => fs.readFileSync(name, "utf8");
const names =
  "Bell Settings Headphones AudioLines AudioWaveform Activity ChevronDown ChevronRight Search ChevronsUpDown ChevronsDownUp RotateCcw Maximize Minimize PanelRightClose PanelRight PanelLeft X Info Smartphone BookOpen ListMusic Mic Volume2 Bluetooth Music2 HeadphonesIcon NotebookPen Tags ListTodo Footprints CircleUserRound Ellipsis Layers LayoutGrid FileText Play SkipForward SkipBack Pause BatteryFull SlidersVertical Radio Tower Disc3 SlidersHorizontal Timer ArrowUpRight CircleCheck Check CircleHelp MousePointerClick PanelTop MonitorSmartphone Zap Wifi Radar Sparkles Route Link2 CalendarDays Plus Waves ListFilter ChartNoAxesColumn Heart ScanFace PencilLine ArrowLeft MessageSquareText ArrowRight MapPin Gauge CircleDot History Waypoints BookOpenText Library Star UserRound FileAudio AudioWaveform AlignLeft ClipboardList SquareCheckBig Settings2 BellRing Target Clock3 CirclePlay Trash2 CalendarCheck Lightbulb BluetoothConnected Vibrate CircleEllipsis Layers3 ChartColumn Logs CircleUser Compass ChevronLeft SquarePen Save CircleAlert".split(
    " ",
  );
let art = {};
for (let n of names) {
  if (!lucide[n]) continue;
  const body = lucide[n]
    .map(
      ([type, attrs]) =>
        "<" +
        type +
        " " +
        Object.entries(attrs)
          .map(([k, v]) => k + '="' + v + '"')
          .join(" ") +
        "/>",
    )
    .join("");
  art[n] = '<svg viewBox="0 0 24 24" aria-hidden="true">' + body + "</svg>";
}
const files = ["data", "shell", "device", "map", "records", "interactions"];
let js = files.map((f) => read(f + ".js")).join("\n;\n");
const images = Object.fromEntries(
  ["device", "map"].map((k) => [
    k,
    "data:image/png;base64," + fs.readFileSync(k + ".png").toString("base64"),
  ]),
);
const source =
  "import morphdom from 'morphdom';import {animate} from 'motion';\nconst images=" +
  JSON.stringify(images) +
  ";\nconst artwork=" +
  JSON.stringify(art) +
  ";const glyph=n=>artwork[n]||artwork.CircleDot;\n" +
  js;
const bundle = esbuild.buildSync({
  stdin: { contents: source, resolveDir: process.cwd() },
  bundle: true,
  format: "iife",
  target: "es2020",
  write: false,
  legalComments: "inline",
}).outputFiles[0].text;
const credits = read("THIRD_PARTY.txt").replaceAll("--", "—");
const html =
  "<!doctype html>\n<!--\n" +
  credits +
  "\n-->\n" +
  read("shell.html")
    .replace("<!doctype html>", "")
    .replace(/\^(\w+)\^/g, (_, n) => art[n])
    .replace(
      "__CSS__",
      () => read("base.css") + read("studio.css") + read("app.css"),
    )
    .replace("__JS__", () => bundle.replaceAll("</script", "<\\/script"));
fs.writeFileSync("index.html", html);
