"""Before the dates: every scheduled gem must answer an uncached 404 and stay out of the sitemap and hubs.
Usage: python -I tools/gems/check_hidden.py [base-url]   (works on the live site too)

Run it on the normal local server first and check_pages.py on the clock-forward server after it:
together they replay what happens live when somebody opens a guide too early."""
import datetime, json, os, sys, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

base = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3123").rstrip("/")
now = datetime.datetime.now(datetime.timezone.utc)
times = json.load(open("tools/gems/schedule.json", encoding="utf8"))
# schedule.json covers every batch; this also catches a batch 3 or 4 page that is missing from it.
for f in ("batch3.json", "batch4.json"):
    for p in json.load(open("tools/gems/" + f, encoding="utf8")) if os.path.exists("tools/gems/" + f) else []:
        times.setdefault(f"{p['subject']}/{p['slug']}", p["publishAt"])
waiting = [k for k, t in times.items() if datetime.datetime.fromisoformat(t.replace("Z", "+00:00")) > now]


def get(path):
    req = urllib.request.Request(base + path, headers={"User-Agent": "Mozilla/5.0 studydex-check"})
    try:
        r = urllib.request.urlopen(req, timeout=60)
        return r.status, r.headers, r.read().decode("utf8")
    except urllib.error.HTTPError as e:
        return e.code, e.headers, ""


def check(key):
    code, headers, _ = get("/study-guides/" + key)
    issues = []
    if code != 404: issues.append(f"answers {code}")
    if "no-store" not in (headers.get("cache-control") or ""): issues.append("cacheable: " + str(headers.get("cache-control")))
    return key, issues


with ThreadPoolExecutor(4) as pool:
    bad = [(k, i) for k, i in pool.map(check, waiting) if i]
listed = []
for page in ["/sitemap.xml", "/study-guides"] + sorted({"/study-guides/" + k.split("/")[0] for k in waiting}):
    html = get(page)[2]
    listed += [(page, k) for k in waiting if f"/study-guides/{k}<" in html or f'/study-guides/{k}"' in html]
for row in bad + listed:
    print("BAD", *row)
print(f"{len(waiting)} waiting, {len(times) - len(waiting)} already open, problems: {len(bad) + len(listed)}")
