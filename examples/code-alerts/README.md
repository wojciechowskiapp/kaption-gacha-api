# New codes in a Discord channel

One small program that asks for new codes every 10 minutes and posts them through a webhook. No bot to add.

1. In Discord open the channel's settings, then Integrations, Webhooks, New Webhook, and copy its address.
2. Get a free key at [kaption.one/developers/keys](https://kaption.one/developers/keys/).
3. Put both in `kaption.env` next to `alerts.mjs`. Git ignores this file.

```
DISCORD_WEBHOOK=your_webhook_url
KAPTION_KEY=kpt_your_key
```

```bash
node --env-file=kaption.env alerts.mjs
```

It needs Node 22 or newer. The first run only remembers the codes that already work, so the channel is not flooded. Keep one copy running: two would post every code twice. With pictures: [kaption.one/developers/discord-code-alerts](https://kaption.one/developers/discord-code-alerts/).
