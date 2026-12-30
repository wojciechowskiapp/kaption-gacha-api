# Banners and versions in your calendar

`banner_calendar.py` writes `kaption.ics`. It needs Python 3.11 or newer and nothing to install.

1. Get a free key at [kaption.one/developers/keys](https://kaption.one/developers/keys/).
2. Put `KAPTION_KEY=kpt_your_key` in `kaption.env` next to the script and run `python banner_calendar.py`.
3. Open `kaption.ics` in your calendar.

To keep it up to date, let GitHub run it every hour: copy `calendar.yml` to `.github/workflows/` of your own repository. All the steps: [kaption.one/developers/banner-calendar-python](https://kaption.one/developers/banner-calendar-python/).
