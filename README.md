# Kaption Gacha API: Genshin Impact, Star Rail, ZZZ, WuWa, Endfield, Silver Palace and NTE

Redeem codes, banners, character builds, tier lists, endgame seasons and pull odds as JSON, for Genshin Impact, Honkai: Star Rail, Zenless Zone Zero, Wuthering Waves, Arknights: Endfield, Silver Palace and Neverness to Everness. Free with a [Kaption](https://kaption.one) account. Unofficial and made by fans.

[Get a key](https://kaption.one/developers/keys/) · [Reference](./docs/reference.md) · [OpenAPI 3.1](./openapi.json) · [Try it on the site](https://kaption.one/developers/api/) · [Po polsku](./README.pl.md)

<p>
  <img src="https://kaption.one/og/bot/banners-genshin.jpg" width="49%" alt="Current Genshin Impact banners with the days they end">
  <img src="https://kaption.one/og/bot/endgame-starrail.jpg" width="49%" alt="Current endgame seasons in Honkai: Star Rail">
  <img src="https://kaption.one/og/bot/tiers-zzz.jpg" width="49%" alt="Zenless Zone Zero tier list">
  <img src="https://kaption.one/og/bot/banners-wuwa.jpg" width="49%" alt="Current Wuthering Waves banners with the days they end">
</p>

These pictures come from the [Kaption Discord bot](https://kaption.one/developers/discord-bot/), which reads the same data.

## Your first call

```bash
curl https://api.kaption.one/v1/genshin/codes -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "items": [
    {
      "code": "EXAMPLECODE",
      "official": false,
      "rewards": [{ "name": "Primogem", "count": 60 }],
      "expiresAt": "2027-01-05T16:59:00Z",
      "source": "https://kaption.one/codes/genshin-impact/"
    }
  ],
  "total": 1
}
```

## What you can ask for

`{game}` is `genshin`, `starrail`, `zzz`, `wuwa`, `endfield`, `silverpalace` or `nte`.

| | Genshin | Star Rail | ZZZ | WuWa | Endfield | Silver Palace | NTE |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Redeem codes | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Characters, builds, tier list | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | |
| Endgame season | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | |
| Banners, events, news | ✓ | ✓ | ✓ | ✓ | ✓ | | |
| Pull odds | ✓ | ✓ | ✓ | ✓ | | | |
| Past banners, quest guides | ✓ | | | | | | |

`/v1/games` lists the feeds of each game, so your program can check them itself.

| Call | What you get |
|---|---|
| `/v1/{game}/codes` | Codes that work now, their rewards and when they expire |
| `/v1/{game}/calendar` | Banners, events, versions and endgame resets, now and next |
| `/v1/{game}/characters` | Characters with their element, weapon, rarity and pictures |
| `/v1/{game}/characters/{slug}` | One character's build: weapons, sets, stats, what to level, teams |
| `/v1/{game}/tiers` | Our ratings by role, with a reason for each |
| `/v1/{game}/banners` | When a character last had a banner |
| `/v1/{game}/endgame` | The current season of each endgame mode |
| `/v1/{game}/pull-odds` | Your chance with the pulls and pity you have |
| `/v1/{game}/quests` | Quest guides |
| `/v1/{game}/updates` | News and patch notes |
| `/v1/releases` | When the next versions come out |
| `/v1/polish-games` | Whether a game has Polish text or a fan translation |
| `/v1/search` | Everything on Kaption |

## Ready to copy

| Example | What it does | Guide |
|---|---|---|
| [Discord bot](./examples/discord-bot) | `/codes` and `/banner` on your server | [Step by step](https://kaption.one/developers/discord-bot/) |
| [Code alerts](./examples/code-alerts) | New codes arrive in a Discord channel by themselves | [Step by step](https://kaption.one/developers/discord-code-alerts/) |
| [Stream overlay](./examples/stream-overlay) | Codes, banners, a build or a "starting soon" screen in OBS | [Step by step](https://kaption.one/developers/stream-overlay/) |
| [Calendar](./examples/calendar) | Banners and versions in Google, Apple or Outlook calendar | [Step by step](https://kaption.one/developers/banner-calendar-python/) |
| [iPhone widget](./examples/iphone-widget) | The banner that ends first, on your home screen | [Step by step](https://kaption.one/developers/iphone-widget/) |

## MCP server for Claude, Codex and other assistants

Ask "Which Star Rail banner ends first?" and the assistant looks it up in the same data. The server's address is `https://api.kaption.one/mcp` and you sign in with your Kaption account.

```bash
claude mcp add --transport http kaption https://api.kaption.one/mcp
codex mcp add kaption --url https://api.kaption.one/mcp
```

Its source, the tools and the plugins: [kaption-gacha-mcp](https://github.com/wojciechowskiapp/kaption-gacha-mcp).

## Rules

- 60 calls a minute and 5,000 a day for an account. Over that you get HTTP 429 with `Retry-After`.
- Show where the data is from: the link in `source`, or the words "Data: kaption.one".
- Keep the key out of public code. It is yours, and its calls count on your limit.
- Fields are only ever added in v1. Removing one means v2 and six months of notice.
- The pictures of characters belong to the games' publishers. Follow their rules for fan projects.

Something is wrong or missing? [Open an issue](https://github.com/wojciechowskiapp/kaption-gacha-api/issues) or write on [Discord](https://discord.gg/zUAbXEZktw).

## Licence

[MIT](./LICENSE) for the code here. The data is free to use with a visible link to Kaption. Kaption is a fan project and has no ties to the publishers of these games.
