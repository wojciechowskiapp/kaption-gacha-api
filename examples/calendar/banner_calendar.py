import json, os, sys
from collections import Counter
from datetime import UTC, date, datetime, timedelta
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen
from uuid import NAMESPACE_URL, uuid5

# Delete the games you do not want.
GAMES = {
    "genshin": "Genshin",
    "starrail": "Star Rail",
    "zzz": "ZZZ",
    "wuwa": "WuWa",
    "endfield": "Endfield",
    "silverpalace": "Silver Palace",
}
# "event" adds events, "reset" adds endgame seasons.
KINDS = {"banner", "version"}

FOLDER = Path(__file__).parent


def read_key():
    file = FOLDER / "kaption.env"
    lines = file.read_text().splitlines() if file.exists() else []
    saved = [line.removeprefix("KAPTION_KEY=") for line in lines if line.startswith("KAPTION_KEY=")]
    key = os.environ.get("KAPTION_KEY") or "".join(saved[:1]).strip()
    return key or sys.exit("There is no key. Put kaption.env next to this file.")


def dates_of(game, key):
    offset = 0
    while offset is not None:
        url = f"https://api.kaption.one/v1/{game}/calendar?limit=100&offset={offset}"
        headers = {"Authorization": "Bearer " + key, "User-Agent": "banner-calendar"}
        with urlopen(Request(url, headers=headers), timeout=15) as answer:
            page = json.load(answer)
        yield from page["items"]
        offset = page["nextOffset"]


def utc(text):
    return f"{datetime.fromisoformat(text).astimezone(UTC):%Y%m%dT%H%M%SZ}"


def when(row):
    if row["day"]:  # a version or reset with no announced hour
        day = date.fromisoformat(row["day"])
        return [f"DTSTART;VALUE=DATE:{day:%Y%m%d}", f"DTEND;VALUE=DATE:{day + timedelta(days=1):%Y%m%d}"]
    # A banner that opens with a version has the day of it and no hour.
    start = row["startsAt"] or (row.get("startsDay") and row["startsDay"] + "T00:00Z")
    if start:
        return ["DTSTART:" + utc(start), "DTEND:" + utc(row["endsAt"])]
    return ["DTSTART:" + utc(row["endsAt"])]  # only the end is known


def escape(text):
    text = " ".join(text.split())
    for sign in "\\,;":
        text = text.replace(sign, "\\" + sign)
    return text


def fold(line):  # a line of a calendar file has at most 75 bytes
    part = ""
    for char in line:
        if len((part + char).encode()) > 75:
            yield part
            part = " "
        part += char
    yield part


def event(game, row, stamp, seen):
    dates = when(row)
    name = row["name"] or row["kind"]
    title = f"{GAMES[game]} {name}" if row["kind"] == "version" else f"{GAMES[game]}: {name}"
    if len(dates) == 1:
        title += " ends"
    # The UID comes from the name, so a moved date changes the event and adds no second one.
    label = f"{game}/{row['kind']}/{name}"
    if row["kind"] == "reset" and row["startsAt"]:  # every season of a mode has the same name
        label += f"/{row['startsAt']}"
    seen[label] += 1
    uid = uuid5(NAMESPACE_URL, f"{label}/{seen[label]}")
    return ["BEGIN:VEVENT", f"UID:{uid}", f"DTSTAMP:{stamp}", *dates, "SUMMARY:" + escape(title),
            "DESCRIPTION:" + escape(row["source"]), "TRANSP:TRANSPARENT", "END:VEVENT"]


def main():
    key = read_key()
    stamp = f"{datetime.now(UTC):%Y%m%dT%H%M%SZ}"
    seen = Counter()
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//kaption.one//banner calendar//EN", "X-WR-CALNAME:Banners"]
    for game in GAMES:
        for row in dates_of(game, key):
            if row["kind"] in KINDS:
                lines += event(game, row, stamp, seen)
    if not seen:
        sys.exit("Nothing is on in these games right now. The last calendar stays as it was.")
    lines.append("END:VCALENDAR")
    file = FOLDER / "kaption.ics"
    fresh = file.with_suffix(".new")
    fresh.write_bytes("".join(part + "\r\n" for line in lines for part in fold(line)).encode())
    fresh.replace(file)  # a calendar app never reads half a file
    print(f"Ready: {lines.count('BEGIN:VEVENT')} dates in {file.name}")


try:
    main()
except HTTPError as error:
    sys.exit("Kaption does not know this key." if error.code == 401 else f"Kaption answered {error.code}. Try again later.")
except OSError:
    sys.exit("No connection. The last calendar stays as it was.")
