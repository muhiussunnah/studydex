"""Gives the 60 gem pages their publish times: two a day at irregular US-daytime hours.

Run from the repo root: python -I tools/gems/schedule.py 2026-12-27 [--write]
Without --write it only prints the plan. With --write it updates tools/gems/schedule.json, the publishAt and
updated lines of every page that exists, and the dates in TOPICAL_MAP.md. The order below keeps every internal
link pointing at a page that is already live (tools/validate_guides.mjs checks that).
"""
import datetime as dt, json, os, random, re, sys

FIRST = ["who-can-decontrol-cui", "how-do-insider-threat-programs-defend-against-insider-threats", "what-is-the-goal-of-destroying-cui",
         "which-item-is-a-benefit-of-using-the-travel-card", "osha-300-log"]
D = "dod-security-training"

batch1 = {p["slug"]: p["subject"] for p in json.load(open("tools/gems/batch.json", encoding="utf8"))}
order = [f"{batch1[s]}/{s}" for s in FIRST] + [f"{sub}/{s}" for s, sub in batch1.items() if s not in FIRST]
src = open("tools/gems/make_batch2.py", encoding="utf8").read()
NAMES = {"D": D, "I": "it-cybersecurity", "G": "government-civics", "F": "fema-ics-nims", "H": "health-medicine", "O": "osha-safety", "FS": "food-safety"}
order += [f"{NAMES[s]}/{slug}" for slug, s in re.findall(r'^page\("([^"]+)", (\w+),', src, re.M)]
assert len(order) == len(set(order)) == 60, len(order)

start = dt.date.fromisoformat(sys.argv[1])
rng = random.Random(20261227)
plan = {}
for day in range(30):
    a = rng.randint(12 * 60 + 25, 16 * 60 + 35)
    b = rng.randint(max(a + 190, 17 * 60 + 20), 22 * 60 + 25)
    for k, m in enumerate((a, b)):
        plan[order[day * 2 + k]] = f"{start + dt.timedelta(day)}T{m // 60:02d}:{m % 60:02d}:00.000Z"

for i, (ref, t) in enumerate(plan.items(), 1):
    print(i, t[:16], ref)
if "--write" not in sys.argv:
    sys.exit("plan only: nothing written")

json.dump(plan, open("tools/gems/schedule.json", "w", encoding="utf8"), indent=1)
topical = open("TOPICAL_MAP.md", encoding="utf8").read()
changed = 0
for ref, t in plan.items():
    # In the map the page path is followed by "scheduled <date>" on the same line.
    topical = re.sub(rf"({re.escape(ref)}`[^\n]*?scheduled )\d{{4}}-\d\d-\d\d", rf"\g<1>{t[:10]}", topical)
    path = f"src/content/study-guides/{ref}.md"
    if not os.path.exists(path):
        continue
    old = open(path, encoding="utf8", newline="").read()
    new = re.sub(r'^publishAt:.*?(\r?)$', rf'publishAt: "{t}"\1', old, count=1, flags=re.M)
    new = re.sub(r'^updated:.*?(\r?)$', rf'updated: "{t[:10]}"\1', new, count=1, flags=re.M)
    if new != old:
        open(path, "w", encoding="utf8", newline="").write(new); changed += 1
open("TOPICAL_MAP.md", "w", encoding="utf8", newline="").write(topical)
print("pages updated:", changed)
