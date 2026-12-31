import { readFile, rename, writeFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

// Delete the games you do not want.
const games = {
  genshin: "Genshin Impact",
  starrail: "Honkai: Star Rail",
  zzz: "Zenless Zone Zero",
  wuwa: "Wuthering Waves",
  endfield: "Arknights: Endfield",
  silverpalace: "Silver Palace",
  nte: "Neverness to Everness",
};
const webhook = process.env.DISCORD_WEBHOOK;
const file = "known-codes.json";
const known = await readFile(file, "utf8").then(JSON.parse, error => {
  if (error.code === "ENOENT") return {};
  throw error;
});

while (true) {
  const res = URL.canParse(webhook) ? await fetch(webhook).catch(() => null) : { status: 404 };
  if (res?.ok && (await res.json().catch(() => null))?.id) break;
  if (res && res.status !== 429 && res.status < 500) {
    console.error("Discord does not know this address. Check DISCORD_WEBHOOK in kaption.env.");
    process.exit(1);
  }
  console.log("Discord is not answering. Trying again in a minute.");
  await wait(60_000);
}
console.log("Ready. New codes will go to your channel.");

async function codesOf(game) {
  const res = await fetch("https://api.kaption.one/v1/" + game + "/codes?limit=100", {
    headers: { Authorization: "Bearer " + process.env.KAPTION_KEY },
  });
  if (!res.ok) throw new Error("Kaption " + res.status);
  return res.json();
}

function line(c) {
  const rewards = c.rewards.map(r => r.count + " × " + r.name).join(", ");
  const ends = c.expiresAt && "Ends <t:" + Math.floor(Date.parse(c.expiresAt) / 1000) + ":R>";
  return ["**`" + c.code + "`**", ends, rewards].filter(Boolean).join("\n").slice(0, 380);
}

async function post(name, codes, source) {
  const res = await fetch(webhook + "?wait=true", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      embeds: [{ title: "New codes: " + name, url: source, description: codes.map(line).join("\n\n"), footer: { text: "Data: kaption.one" } }],
    }),
  });
  if (!res.ok) throw new Error("Discord " + res.status);
}

let saved = "";
async function save() {
  const text = JSON.stringify(known);
  if (text === saved) return;
  await writeFile(file + ".new", text);
  await rename(file + ".new", file);
  saved = text;
}

while (true) {
  for (const [game, name] of Object.entries(games)) {
    try {
      await save();
      const { items, source } = await codesOf(game);
      // The first time it only remembers the codes, so your channel does not get all of them at once.
      known[game] ??= items.map(c => c.code);
      await save();
      const fresh = items.filter(c => !known[game].includes(c.code));
      while (fresh.length) {
        const some = fresh.splice(0, 10);
        await post(name, some, source);
        known[game].push(...some.map(c => c.code));
        await save();
      }
    } catch (error) {
      console.error(name, error.message);
    }
  }
  await wait(10 * 60_000);
}
