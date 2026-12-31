import { ButtonBuilder, ButtonStyle, Client, ContainerBuilder, Events, GatewayIntentBits, MessageFlags, SlashCommandBuilder } from "discord.js";

const games = [
  { name: "Genshin Impact", value: "genshin" },
  { name: "Honkai: Star Rail", value: "starrail" },
  { name: "Zenless Zone Zero", value: "zzz" },
  { name: "Wuthering Waves", value: "wuwa" },
  { name: "Arknights: Endfield", value: "endfield" },
  { name: "Silver Palace", value: "silverpalace" },
  { name: "Neverness to Everness", value: "nte" },
];
const command = (name, description) => new SlashCommandBuilder()
  .setName(name).setDescription(description)
  .addStringOption(o => o.setName("game").setDescription("Game").setRequired(true).addChoices(...games));

// One question to Kaption, kept for 5 minutes so that a busy server does not use up your calls.
const kept = new Map();
async function kaption(path) {
  const old = kept.get(path);
  if (old && Date.now() - old.at < 300_000) return old.data;
  const res = await fetch("https://api.kaption.one/v1/" + path, {
    headers: { Authorization: "Bearer " + process.env.KAPTION_KEY },
  });
  if (!res.ok) throw new Error("Kaption " + res.status);
  const data = await res.json();
  kept.set(path, { at: Date.now(), data });
  return data;
}

// A card with a title, rows with an optional picture on the right, and a button to the page the data is from.
function card(title, rows, source) {
  const box = new ContainerBuilder().addTextDisplayComponents(t => t.setContent("## " + title));
  for (const { text, picture } of rows.slice(0, 10)) {
    if (picture) box.addSectionComponents(s => s
      .addTextDisplayComponents(t => t.setContent(text))
      .setThumbnailAccessory(p => p.setURL(picture)));
    else box.addTextDisplayComponents(t => t.setContent(text));
  }
  return box.addActionRowComponents(r => r.setComponents(
    new ButtonBuilder().setLabel("Open on Kaption").setURL(source).setStyle(ButtonStyle.Link)));
}

const answers = {
  async codes(game, name) {
    const { items, source } = await kaption(game + "/codes");
    const rows = items.map(c => ({
      text: "### `" + c.code + "`\n" + c.rewards.slice(0, 3).map(r => r.count + " × " + r.name).join(", "),
    }));
    return card(name, rows.length ? rows : [{ text: "No code right now." }], source);
  },
  async banner(game, name) {
    const { items, source } = await kaption(game + "/calendar");
    const now = Date.now();
    const rows = items
      .filter(i => i.kind === "banner" && !(Date.parse(i.startsAt ?? i.startsDay) > now) && Date.parse(i.endsAt) > now)
      .flatMap(i => i.characters.map(c => ({
        text: "### " + c.name + "\nEnds <t:" + Date.parse(i.endsAt) / 1000 + ":R>" + (c.source ? "\n[Build](" + c.source + ")" : ""),
        picture: c.icon,
      })));
    return card(name, rows.length ? rows : [{ text: "No banner we know of right now." }], source);
  },
};

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.once(Events.ClientReady, () => client.application.commands.set([
  command("codes", "Codes that work now"),
  command("banner", "Banners right now"),
]));
client.on(Events.InteractionCreate, async i => {
  if (!i.isChatInputCommand() || !answers[i.commandName]) return;
  const game = games.find(g => g.value === i.options.getString("game"));
  try {
    await i.deferReply();
    const answer = await answers[i.commandName](game.value, game.name);
    await i.editReply({ components: [answer], flags: MessageFlags.IsComponentsV2 });
  } catch (error) {
    console.error(error);
    if (i.deferred) await i.editReply("Kaption does not answer. Try again in a moment.").catch(console.error);
  }
});
client.on(Events.Error, console.error);
client.login(process.env.DISCORD_TOKEN);
