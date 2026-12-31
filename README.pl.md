# Kaption Gacha API: Genshin Impact, Star Rail, ZZZ, WuWa, Endfield, Silver Palace i NTE

Kody, banery, buildy postaci, tier listy, sezony endgame i szanse na losowaniach jako JSON, z gier Genshin Impact, Honkai: Star Rail, Zenless Zone Zero, Wuthering Waves, Arknights: Endfield, Silver Palace i Neverness to Everness. Za darmo z kontem [Kaption](https://kaption.one/pl/). Projekt fanowski, nieoficjalny.

[Weź klucz](https://kaption.one/pl/dla-programistow/klucze/) · [Dokumentacja po polsku](https://kaption.one/pl/dla-programistow/api/) · [OpenAPI 3.1](./openapi.json) · [English](./README.md)

<p>
  <img src="https://kaption.one/og/bot/banners-genshin.jpg" width="49%" alt="Obecne banery w Genshin Impact z datą końca">
  <img src="https://kaption.one/og/bot/endgame-starrail.jpg" width="49%" alt="Obecne sezony endgame w Honkai: Star Rail">
  <img src="https://kaption.one/og/bot/tiers-zzz.jpg" width="49%" alt="Tier lista Zenless Zone Zero">
  <img src="https://kaption.one/og/bot/banners-wuwa.jpg" width="49%" alt="Obecne banery w Wuthering Waves z datą końca">
</p>

## Pierwsze zapytanie

```bash
curl https://api.kaption.one/v1/genshin/codes -H "Authorization: Bearer $KAPTION_KEY"
```

W miejsce `genshin` wpisz `starrail`, `zzz`, `wuwa`, `endfield`, `silverpalace` albo `nte`.

| | Genshin | Star Rail | ZZZ | WuWa | Endfield | Silver Palace | NTE |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Kody | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Postacie, buildy, tier lista | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | |
| Sezon endgame | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | |
| Banery, eventy, newsy | ✓ | ✓ | ✓ | ✓ | ✓ | | |
| Szanse na losowaniach | ✓ | ✓ | ✓ | ✓ | | | |
| Dawne banery, poradniki do questów | ✓ | | | | | | |

Co ma która gra, podaje też `/v1/games`, więc Twój program może to sprawdzić sam.

| Zapytanie | Co dostajesz |
|---|---|
| `/v1/{game}/codes` | Działające kody, nagrody i datę końca |
| `/v1/{game}/calendar` | Banery, eventy, wersje i resety endgame, teraz i następne |
| `/v1/{game}/characters` | Postacie z żywiołem, bronią, rzadkością i obrazkami |
| `/v1/{game}/characters/{slug}` | Build jednej postaci: bronie, zestawy, statystyki, talenty, drużyny |
| `/v1/{game}/tiers` | Nasze oceny według roli, każda z uzasadnieniem |
| `/v1/{game}/banners` | Kiedy postać ostatnio miała baner |
| `/v1/{game}/endgame` | Obecny sezon każdego trybu endgame |
| `/v1/{game}/pull-odds` | Szansę przy Twoich losowaniach i pity |
| `/v1/{game}/quests` | Poradniki do questów |
| `/v1/{game}/updates` | Newsy i zmiany w wersjach |
| `/v1/releases` | Kiedy wyjdą następne wersje |
| `/v1/polish-games` | Czy gra ma język polski albo spolszczenie |
| `/v1/search` | Wszystko, co jest na Kaption |

## Gotowce

| Przykład | Co robi | Poradnik |
|---|---|---|
| [Bot na Discorda](./examples/discord-bot) | `/codes` i `/banner` na Twoim serwerze | [Krok po kroku](https://kaption.one/pl/dla-programistow/bot-discord/) |
| [Powiadomienia o kodach](./examples/code-alerts) | Nowe kody same trafiają na kanał Discorda | [Krok po kroku](https://kaption.one/pl/dla-programistow/kody-na-discordzie/) |
| [Nakładka na stream](./examples/stream-overlay) | Kody, banery, build albo ekran „zaraz zaczynamy” w OBS | [Krok po kroku](https://kaption.one/pl/dla-programistow/nakladka-obs/) |
| [Kalendarz](./examples/calendar) | Banery i wersje w Kalendarzu Google, Apple albo Outlook | [Krok po kroku](https://kaption.one/pl/dla-programistow/kalendarz-banerow-python/) |
| [Widget na iPhone'a](./examples/iphone-widget) | Baner, który kończy się najszybciej, na ekranie początkowym | [Krok po kroku](https://kaption.one/pl/dla-programistow/widzet-iphone/) |

## Serwer MCP dla Claude, Codex i innych asystentów

Zapytaj „Który baner w Star Rail kończy się pierwszy?”, a asystent sprawdzi to w tych samych danych. Adres serwera to `https://api.kaption.one/mcp`, a logujesz się kontem Kaption.

```bash
claude mcp add --transport http kaption https://api.kaption.one/mcp
codex mcp add kaption --url https://api.kaption.one/mcp
```

Kod, narzędzia i wtyczki: [kaption-gacha-mcp](https://github.com/wojciechowskiapp/kaption-gacha-mcp).

## Zasady

- 60 zapytań na minutę i 5000 dziennie na konto. Po przekroczeniu dostajesz HTTP 429 z `Retry-After`.
- Pokaż, skąd są dane: link z pola `source` albo napis „Dane: kaption.one”.
- Nie wrzucaj klucza do publicznego kodu.
- Obrazki postaci należą do wydawców gier. Trzymaj się ich zasad dla projektów fanowskich.

Coś nie działa? [Zgłoś to tutaj](https://github.com/wojciechowskiapp/kaption-gacha-api/issues) albo napisz na [Discordzie](https://discord.gg/zUAbXEZktw).
