"""Gives gem pages 61-90 (batch 3) their publish times: two a day at irregular US-daytime hours.

Run from the repo root: python -I tools/gems/schedule3.py 2027-01-26 [--write]
Without --write it only prints the plan. With --write it adds the 30 pages to tools/gems/schedule.json and updates
the publishAt and updated lines of every batch 3 page that exists and the batch 3 dates in TOPICAL_MAP.md.
The entries of pages 1-60 are never changed: the script stops if they would be.
The order is the order of the page(...) calls in tools/gems/make_batch3.py, so every link in links_after points at
a page that is already live. If schedule.py is ever run again with --write it rewrites schedule.json with pages 1-60
only: run this script again after it (same start date, same times).
"""
import datetime as dt, json, os, random, re, sys

NAMES = {"M": "military-standards", "D": "dod-security-training", "O": "osha-safety", "C": "first-aid-cpr"}
FILE = "tools/gems/schedule.json"

src = open("tools/gems/make_batch3.py", encoding="utf8").read()
order = [f"{NAMES[s]}/{slug}" for slug, s in re.findall(r'^page\("([^"]+)", (\w+),', src, re.M)]
assert len(order) == len(set(order)) == 30, len(order)

old_text = open(FILE, encoding="utf8", newline="").read()
old = json.loads(old_text)
first60 = {k: v for k, v in old.items() if k not in order}
assert len(first60) == 60, f"{len(first60)} older entries instead of 60"

start = dt.date.fromisoformat(sys.argv[1])
last = max(first60.values())[:10]
assert start.isoformat() > last, f"batch 3 must start after {last}"
rng = random.Random(20270126)
plan = {}
for day in range(15):
    a = rng.randint(12 * 60 + 25, 16 * 60 + 35)
    b = rng.randint(max(a + 190, 17 * 60 + 20), 22 * 60 + 25)
    for k, m in enumerate((a, b)):
        plan[order[day * 2 + k]] = f"{start + dt.timedelta(day)}T{m // 60:02d}:{m % 60:02d}:00.000Z"

for i, (ref, t) in enumerate(plan.items(), 61):
    print(i, t[:16], ref)
if "--write" not in sys.argv:
    sys.exit("plan only: nothing written")

new = {**first60, **plan}
assert list(new.items())[:60] == list(first60.items())
json.dump(new, open(FILE, "w", encoding="utf8", newline="\n"), indent=1)

topical = open("TOPICAL_MAP.md", encoding="utf8", newline="").read()
missing, changed = [], 0
for ref, t in plan.items():
    # In the map the page path is followed by "scheduled <date>" on the same line.
    topical, n = re.subn(rf"({re.escape(ref)}`[^\n]*?scheduled )\d{{4}}-\d\d-\d\d", rf"\g<1>{t[:10]}", topical)
    if n != 1:
        missing.append(f"{ref} ({n})")
    path = f"src/content/study-guides/{ref}.md"
    if not os.path.exists(path):
        continue
    text = open(path, encoding="utf8", newline="").read()
    done = re.sub(r'^publishAt:.*?(\r?)$', rf'publishAt: "{t}"\1', text, count=1, flags=re.M)
    done = re.sub(r'^updated:.*?(\r?)$', rf'updated: "{t[:10]}"\1', done, count=1, flags=re.M)
    if done != text:
        open(path, "w", encoding="utf8", newline="").write(done); changed += 1
open("TOPICAL_MAP.md", "w", encoding="utf8", newline="").write(topical)
print("pages updated:", changed)
print("not placed exactly once in TOPICAL_MAP.md:", ", ".join(missing) or "none")
