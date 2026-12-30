// Kaption: how long the banner still runs. Your key: https://kaption.one/developers/keys/
const KEY = "kpt_your_key";
// The game: write zzz, starrail, wuwa or endfield into the widget's Parameter field for another one.
const GAMES = {
  genshin: ["Genshin Impact", "#ffc65c"], starrail: ["Honkai: Star Rail", "#7fe0f2"], zzz: ["Zenless Zone Zero", "#ff9040"],
  wuwa: ["Wuthering Waves", "#45dccb"], endfield: ["Arknights: Endfield", "#ffe920"],
};
const chosen = String(args.widgetParameter ?? "").trim().toLowerCase();
const GAME = GAMES[chosen] ? chosen : "genshin";
const [game, color] = GAMES[GAME];

const request = new Request(`https://api.kaption.one/v1/${GAME}/calendar`);
request.headers = { Authorization: "Bearer " + KEY };
// Without a signal, or when the API is busy, the widget shows the last answer it got.
const files = FileManager.local();
const saved = files.joinPath(files.cacheDirectory(), `kaption-${GAME}.json`);
let answer = await request.loadJSON().catch(() => ({}));
if (answer.items) {
  files.writeString(saved, JSON.stringify(answer));
} else if (!["invalid_key", "missing_key"].includes(answer.error) && files.fileExists(saved)) {
  answer = JSON.parse(files.readString(saved));
}
const { items = [], message } = answer; // message: what went wrong, for example with the key
const now = Date.now();
const banner = items
  .filter(i => i.kind === "banner" && i.name && !(Date.parse(i.startsAt) > now) && Date.parse(i.endsAt) > now)
  .sort((a, b) => Date.parse(a.endsAt) - Date.parse(b.endsAt))[0];

function gradient(from, to) {
  const paint = new LinearGradient();
  paint.colors = [new Color(from), new Color(to)];
  paint.locations = [0, 1];
  return paint;
}
function write(place, text, size, hex, bold) {
  const line = place.addText(text);
  line.font = bold ? Font.heavySystemFont(size) : Font.semiboldSystemFont(size);
  line.textColor = new Color(hex);
  line.minimumScaleFactor = 0.6;
  return line;
}

const widget = new ListWidget();
widget.backgroundGradient = gradient("#1a2134", "#0a0e19");
widget.setPadding(14, 14, 14, 14);
if (banner) {
  const row = widget.addStack();
  row.spacing = 6;
  const wide = config.widgetFamily === "medium" || config.widgetFamily === "large";
  for (const { icon } of banner.characters.filter(c => c.icon).slice(0, wide ? 4 : 2)) {
    const picture = await new Request(icon).loadImage().catch(() => null);
    if (!picture) continue;
    const tile = row.addStack();
    tile.backgroundGradient = gradient("#b98545", "#57391b");
    tile.cornerRadius = 12;
    const face = tile.addImage(picture);
    face.imageSize = new Size(54, 54);
  }
  widget.addSpacer();
  write(widget, banner.name, 17, "#ffffff", true).lineLimit = 2;
  const left = widget.addDate(new Date(banner.endsAt));
  left.applyRelativeStyle();
  left.font = Font.boldSystemFont(14);
  left.textColor = new Color(color);
  widget.url = banner.source;
} else {
  write(widget, game, 17, "#ffffff", true);
  write(widget, message ?? "No banner right now", 13, "#b9c2d6");
}
widget.addSpacer(4);
write(widget, "kaption.one", 10, "#b9c2d6");
widget.refreshAfterDate = new Date(now + 60 * 60 * 1000); // ask again in an hour

Script.setWidget(widget);
if (!config.runsInWidget) await widget.presentSmall();
Script.complete();
