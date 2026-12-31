# Kaption API and MCP

Game data for Genshin Impact, Honkai: Star Rail, Zenless Zone Zero, Wuthering Waves, Arknights: Endfield, Silver Palace, Neverness to Everness. See the feeds in GET /v1/games for each game’s coverage. Free with a Kaption account.

- API: https://api.kaption.one/v1/ (GET, JSON)
- MCP: https://api.kaption.one/mcp (Streamable HTTP, OAuth or a key)
- OpenAPI 3.1: https://api.kaption.one/v1/openapi.json
- Keys: https://kaption.one/developers/keys/
- Tutorials: https://kaption.one/developers/discord-bot/ and https://kaption.one/developers/stream-overlay/
- Examples: https://github.com/wojciechowskiapp/kaption-gacha-api
- Source of the MCP server: https://github.com/wojciechowskiapp/kaption-gacha-mcp

## Authentication

Make a key on the keys page while signed in to Kaption and send it with every call:

```http
Authorization: Bearer kpt_your_key
```

Never put the key in an address or in code that others can see.

## Limits and rules

- 60 calls a minute and 5,000 a day for an account, shared by all its keys. Over the limit: HTTP 429 with `Retry-After`.
- Say that the data is from Kaption: show the link from `source`, or the words “Data: kaption.one”.
- The character pictures belong to the games’ publishers. Follow their rules for fan projects.
- Keep answers for 5 minutes and codes for one.
- In v1 fields are only added. Nothing disappears or changes its name.

## Game IDs

- `genshin`: Genshin Impact
- `starrail`: Honkai: Star Rail
- `zzz`: Zenless Zone Zero
- `wuwa`: Wuthering Waves
- `endfield`: Arknights: Endfield
- `silverpalace`: Silver Palace
- `nte`: Neverness to Everness

## Lists

A path that answers a list gives `items`, `total` and `nextOffset`. `limit` is 1 to 100 (50 by default). When `nextOffset` is a number, send it as `offset`. Times are UTC, days look like `2026-12-29`, `null` means the value is not known.

## Right now in the games

### Redeem codes

`GET /v1/{game}/codes`

Codes that work now, with what they give and when they expire. official says whether the publisher posted the code itself.

```bash
curl "https://api.kaption.one/v1/genshin/codes" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "source": "https://kaption.one/codes/genshin-impact/",
  "items": [
    {
      "code": "EXAMPLECODE",
      "official": false,
      "rewards": [
        {
          "name": "Primogem",
          "count": 60
        }
      ],
      "expiresAt": "2027-01-05T16:59:00Z",
      "source": "https://kaption.one/codes/genshin-impact/"
    }
  ],
  "total": 1,
  "nextOffset": null
}
```

### Banners, events and versions

`GET /v1/{game}/calendar`

What is on and what comes next: banners, events, versions and endgame resets, told apart by kind. A reset without a confirmed hour has only a day. If something opens with a version update, startsAt is null and startsDay has the day.

```bash
curl "https://api.kaption.one/v1/genshin/calendar" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "source": "https://kaption.one/banners/genshin-impact/",
  "items": [
    {
      "kind": "banner",
      "name": "Anastasya, Danica",
      "startsAt": null,
      "startsDay": "2026-12-16",
      "endsAt": "2027-01-05T16:59:00Z",
      "day": null,
      "source": "https://kaption.one/banners/genshin-impact/",
      "characters": [
        {
          "name": "Anastasya",
          "source": "https://kaption.one/characters/genshin-impact/anastasya/",
          "icon": "https://kaption.one/img/characters/genshin/portrait/UI_AvatarIcon_Anastasya.webp",
          "art": "https://kaption.one/img/characters/genshin/splash/UI_Gacha_AvatarImg_Anastasya.webp",
          "face": {
            "x": 0.462,
            "y": 0.281,
            "width": 0.036
          }
        },
        {
          "name": "Danica",
          "source": "https://kaption.one/characters/genshin-impact/danica/",
          "icon": "https://kaption.one/img/characters/genshin/portrait/UI_AvatarIcon_Danica.webp",
          "art": "https://kaption.one/img/characters/genshin/splash/UI_Gacha_AvatarImg_Danica.webp",
          "face": {
            "x": 0.61,
            "y": 0.195,
            "width": 0.046
          }
        }
      ]
    }
  ],
  "total": 4,
  "nextOffset": 1
}
```

### Endgame seasons

`GET /v1/{game}/endgame`

Current endgame seasons and what they favour. Unknown start and end times are null.

```bash
curl "https://api.kaption.one/v1/genshin/endgame" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "source": "https://kaption.one/endgame/genshin-impact/stygian-onslaught/",
  "items": [
    {
      "name": "Stygian Onslaught",
      "season": "Frostblade Clash",
      "startsAt": "2026-12-23T02:00:00Z",
      "endsAt": null,
      "favours": [
        "High-Frequency DMG",
        "Stellar Glimmer"
      ],
      "source": "https://kaption.one/endgame/genshin-impact/stygian-onslaught/"
    }
  ],
  "total": 3,
  "nextOffset": 1
}
```

### News and patch summaries

`GET /v1/{game}/updates`

Titles, days and links of our news about a game, newest first.

```bash
curl "https://api.kaption.one/v1/genshin/updates" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "source": "https://kaption.one/news/genshin-impact-danica-anastasya-teams/",
  "items": [
    {
      "title": "How to play Danica in Genshin: shield, rotation and teams",
      "day": "2026-12-16",
      "source": "https://kaption.one/news/genshin-impact-danica-anastasya-teams/"
    }
  ],
  "total": 1,
  "nextOffset": null
}
```

## Characters

### Find characters

`GET /v1/{game}/characters`

Filter released characters by element, role or rarity. You can combine filters.

- `q`: Part of the English name
- `element`: As the game names it, for example Pyro, Ice, Electric…
- `role`: Only characters we rate in this role. A role name from the results works too, for example main, sub, support
- `rarity`: Stars or rank letter, for example 5, 4, S, A

```bash
curl "https://api.kaption.one/v1/genshin/characters?element=Pyro&limit=5" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "source": "https://kaption.one/characters/genshin-impact/kamisato-ayaka/",
  "items": [
    {
      "name": "Kamisato Ayaka",
      "slug": "kamisato-ayaka",
      "element": "Cryo",
      "type": "Sword",
      "rarity": "5",
      "releaseDay": "2021-07-21",
      "role": "Main DPS",
      "tier": "B",
      "source": "https://kaption.one/characters/genshin-impact/kamisato-ayaka/",
      "icon": "https://kaption.one/img/characters/genshin/portrait/UI_AvatarIcon_Ayaka.webp",
      "art": "https://kaption.one/img/characters/genshin/splash/UI_Gacha_AvatarImg_Ayaka.webp",
      "face": {
        "x": 0.432,
        "y": 0.269,
        "width": 0.051
      }
    }
  ],
  "total": 1,
  "nextOffset": null
}
```

### One character with the build

`GET /v1/{game}/characters/{slug}`

Equipment, stats, skill priority and teams vary by game. For Silver Palace, follow the source link for Motives and Trinkets.

- `slug` (required): From “Find characters”

```bash
curl "https://api.kaption.one/v1/genshin/characters/kamisato-ayaka" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "name": "Kamisato Ayaka",
  "slug": "kamisato-ayaka",
  "element": "Cryo",
  "type": "Sword",
  "rarity": "5",
  "releaseDay": "2021-07-21",
  "role": "Main DPS",
  "tier": "B",
  "source": "https://kaption.one/characters/genshin-impact/kamisato-ayaka/",
  "icon": "https://kaption.one/img/characters/genshin/portrait/UI_AvatarIcon_Ayaka.webp",
  "art": "https://kaption.one/img/characters/genshin/splash/UI_Gacha_AvatarImg_Ayaka.webp",
  "face": {
    "x": 0.432,
    "y": 0.269,
    "width": 0.051
  },
  "build": {
    "weapons": [
      "Mistsplitter Reforged",
      "Azurelight",
      "Primordial Jade Cutter"
    ],
    "sets": [
      {
        "pieces": 4,
        "combine": false,
        "options": [
          "Blizzard Strayer"
        ]
      },
      {
        "pieces": 2,
        "combine": true,
        "options": [
          "Blizzard Strayer",
          "Noblesse Oblige"
        ]
      },
      {
        "pieces": 4,
        "combine": false,
        "options": [
          "A Day Carved From Rising Winds"
        ]
      },
      {
        "pieces": null,
        "combine": false,
        "options": [
          "Marechaussee Hunter"
        ]
      }
    ],
    "mainStats": [
      {
        "slot": "Sands",
        "stats": [
          "ATK%",
          "Energy Recharge"
        ]
      },
      {
        "slot": "Goblet",
        "stats": [
          "Cryo DMG Bonus",
          "ATK%"
        ]
      },
      {
        "slot": "Circlet",
        "stats": [
          "CRIT DMG",
          "CRIT Rate"
        ]
      }
    ],
    "statGoals": [],
    "levelOrder": [
      "Kamisato Art: Soumetsu",
      "Kamisato Art: Kabuki",
      "Kamisato Art: Hyouka"
    ],
    "teams": [
      [
        "Kamisato Ayaka",
        "Furina",
        "Vodyanitsa",
        "Escoffier"
      ],
      [
        "Kamisato Ayaka",
        "Kaeya",
        "Barbara",
        "Traveler (Anemo)"
      ],
      [
        "Kamisato Ayaka",
        "Shenhe",
        "Sangonomiya Kokomi",
        "Kaedehara Kazuha"
      ],
      [
        "Kamisato Ayaka",
        "Durin",
        "Xiangling",
        "Diona"
      ],
      [
        "Kamisato Ayaka",
        "Shenhe",
        "Mona",
        "Kaedehara Kazuha"
      ],
      [
        "Kamisato Ayaka",
        "Diona",
        "Barbara",
        "Sucrose"
      ],
      [
        "Kamisato Ayaka",
        "Layla",
        "Shenhe",
        "Kaedehara Kazuha"
      ],
      [
        "Kamisato Ayaka",
        "Durin",
        "Bennett",
        "Diona"
      ]
    ]
  }
}
```

### Tier list

`GET /v1/{game}/tiers`

Our rating for each character, with the game version and a short explanation.

- `role`: One role only. A role name from the results works too, for example main, sub, support

```bash
curl "https://api.kaption.one/v1/genshin/tiers" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "source": "https://kaption.one/tier-list/genshin-impact/#c-mavuika",
  "items": [
    {
      "name": "Mavuika",
      "slug": "mavuika",
      "role": "Main DPS",
      "tier": "S",
      "reason": "Mavuika is an S as a main: she can use her Elemental Burst without Energy and gets an ATK buff when teammates trigger a Nightsoul Burst.",
      "version": "7.3",
      "source": "https://kaption.one/tier-list/genshin-impact/#c-mavuika"
    }
  ],
  "total": 129,
  "nextOffset": 1
}
```

### Banner history

`GET /v1/{game}/banners`

When a character was on a banner and how many days have passed since the last one.

- `character`: The character’s slug

```bash
curl "https://api.kaption.one/v1/genshin/banners" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "source": "https://kaption.one/numbers/hu-tao-rerun/",
  "items": [
    {
      "character": "Chasca",
      "start": "2026-11-24",
      "end": "2026-12-15",
      "daysSinceLast": 14,
      "source": "https://kaption.one/numbers/hu-tao-rerun/"
    }
  ],
  "total": 4,
  "nextOffset": 1
}
```

### Chance of a pull

`GET /v1/{game}/pull-odds`

The chance, from 0 to 1, to get the featured character with the pulls you have. The same maths as our calculator.

- `pulls` (required): How many pulls you have
- `pity`: Pulls since the last top rarity, 0 by default
- `guaranteed`: true when the next top-rarity character is sure to be the featured one because the player lost the last 50/50 and has not used that guarantee yet., for example true, false

```bash
curl "https://api.kaption.one/v1/genshin/pull-odds?pulls=80&pity=20" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "pulls": 1,
  "pity": 89,
  "guaranteed": true,
  "chance": 1,
  "source": "https://kaption.one/tools/pull-calculator/genshin-impact/"
}
```

## Guides and games

### Search Kaption

`GET /v1/search`

Guides, character pages, quests and tools that match your words, each with one line and a link.

- `q` (required): What you are looking for
- `game`: One game only

```bash
curl "https://api.kaption.one/v1/search?q=stygian%20onslaught" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "source": "https://kaption.one/characters/genshin-impact/kamisato-ayaka/",
  "items": [
    {
      "title": "Kamisato Ayaka",
      "game": "genshin",
      "line": "Genshin Impact · characters",
      "source": "https://kaption.one/characters/genshin-impact/kamisato-ayaka/"
    }
  ],
  "total": 1,
  "nextOffset": null
}
```

### Quests

`GET /v1/{game}/quests`

Quests with their kind and the link to our guide.

- `q`: Part of the quest’s name

```bash
curl "https://api.kaption.one/v1/genshin/quests?q=archon" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "source": "https://kaption.one/quests/genshin-impact/woven-wishes/",
  "items": [
    {
      "name": "Woven Wishes",
      "kind": null,
      "source": "https://kaption.one/quests/genshin-impact/woven-wishes/"
    }
  ],
  "total": 1,
  "nextOffset": null
}
```

### Is a game in Polish?

`GET /v1/polish-games`

Official Polish menus, subtitles and voices, and fan translations, for every game we have checked.

- `q`: Part of the game’s name

```bash
curl "https://api.kaption.one/v1/polish-games?q=silksong" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "source": "https://kaption.one/polish-in-games/genshin-impact/",
  "items": [
    {
      "name": "Genshin Impact",
      "official": {
        "interface": false,
        "audio": false,
        "subtitles": false
      },
      "fan": [],
      "source": "https://kaption.one/polish-in-games/genshin-impact/"
    }
  ],
  "total": 1,
  "nextOffset": null
}
```

### Version release days

`GET /v1/releases`

Known release dates for past and upcoming game versions.

```bash
curl "https://api.kaption.one/v1/releases" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "source": "https://kaption.one/updates/genshin-impact/",
  "items": [
    {
      "game": "genshin",
      "version": "7.3",
      "day": "2026-12-16",
      "source": "https://kaption.one/updates/genshin-impact/"
    }
  ],
  "total": 1,
  "nextOffset": null
}
```

### Games

`GET /v1/games`

Game IDs, current versions when known and the available feeds. Check feeds before asking for a build or a date.

```bash
curl "https://api.kaption.one/v1/games" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "source": "https://kaption.one/characters/zenless-zone-zero/",
  "items": [
    {
      "game": "zzz",
      "name": "Zenless Zone Zero",
      "version": "3.4",
      "source": "https://kaption.one/characters/zenless-zone-zero/",
      "feeds": [
        "codes",
        "characters",
        "tiers",
        "calendar",
        "endgame",
        "pull-odds"
      ]
    }
  ],
  "total": 7,
  "nextOffset": 1
}
```

### Your limits

`GET /v1/me`

How many calls you have made today and how many are left.

```bash
curl "https://api.kaption.one/v1/me" \
  -H "Authorization: Bearer $KAPTION_KEY"
```

```json
{
  "schema": 1,
  "plan": "free",
  "minuteLimit": 60,
  "dailyLimit": 5000,
  "today": 1,
  "source": "https://kaption.one/developers/keys/"
}
```

## Errors

- 400 `invalid_request`: A parameter is missing, unknown or wrong. Check the call against this page.
- 401 `missing_key`: The call has no key. Make a free one under Your keys and send the header Authorization: Bearer kpt_your_key.
- 401 `invalid_key`: The key has a typo or was revoked. Copy it again whole, with kpt_ at the start and no quotes, or make a new one.
- 404 `unknown_game`: Take the ID from /v1/games.
- 404 `not_found`: We have no such character.
- 429 `rate_limited`: Over 60 calls a minute. Wait Retry-After seconds.
- 429 `daily_limit`: Over 5,000 calls today. It resets at 00:00 UTC.
- 503 `unavailable`: Try again in a minute. Show your last answer until then.

## MCP

### Claude

The button opens Claude with the address filled in. Confirm it and sign in to Kaption. By hand: Settings, Connectors, Add custom connector.

```text
https://api.kaption.one/mcp
```

### ChatGPT

Open Plugins, press Add and choose the custom MCP server. Paste the address, accept the notice, create the plugin and sign in to Kaption. In a new chat type @Kaption and ask.

```text
https://api.kaption.one/mcp
```

### Claude Code

The plugin adds the server and teaches Claude which tool answers which question. Then type /mcp and sign in with your Kaption account.

```bash
claude plugin marketplace add wojciechowskiapp/kaption-gacha-mcp
claude plugin install kaption@kaption
```

### Codex

The second command opens the browser, where you sign in to Kaption once.

```bash
codex mcp add kaption --url https://api.kaption.one/mcp
codex mcp login kaption
```

### VS Code

The button opens VS Code with the server ready to install. For one project only, save this as .vscode/mcp.json.

```json
{
  "servers": {
    "kaption": {
      "type": "http",
      "url": "https://api.kaption.one/mcp"
    }
  }
}
```

### Cursor

The button opens Cursor and asks whether to add the server. By hand: save this as .cursor/mcp.json.

```json
{
  "mcpServers": {
    "kaption": {
      "url": "https://api.kaption.one/mcp"
    }
  }
}
```

### Tools

- `get_schedule`: “Which Star Rail banner ends first?”
- `get_codes`: “Which Genshin codes work now, and until when?”
- `find_characters`: “Which 4-star Hydro supports are there?”
- `get_character`: “What should I level first on Mavuika?”
- `get_tier_list`: “Who are the best supports in ZZZ now?”
- `get_banner_history`: “How long since Hu Tao’s last banner?”
- `calculate_pull_odds`: “I have 80 pulls and 20 pity. What are my chances?”
- `get_endgame`: “What does this Stygian Onslaught favour?”
- `find_quests`: “Find the guide for this quest.”
- `find_polish_games`: “Is Silksong available in Polish?”
- `search_guides`: “Where is the safe code in Silver Palace?”
