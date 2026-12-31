"""Opens every written gem page (batch.json, batch2.json, batch3.json, batch4.json) on a local server and checks its parts.
Usage: python -I tools/gems/check_pages.py [base-url]"""
import html, json, os, re, sys, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

base = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3124"
files = [f for f in ("batch.json", "batch2.json", "batch3.json", "batch4.json") if os.path.exists("tools/gems/" + f)]
pages = [p for f in files for p in json.load(open("tools/gems/" + f, encoding="utf8"))]


def status(link):
    try:
        return urllib.request.urlopen(urllib.request.Request(base + link, method="HEAD"), timeout=60).status
    except urllib.error.HTTPError as e:
        return e.code


def check(p):
    path = f"/study-guides/{p['subject']}/{p['slug']}"
    if not os.path.exists("src/content" + path + ".md"):
        return True, f"--- not written {p['slug']}", []
    try:
        h = urllib.request.urlopen(base + path, timeout=60).read().decode("utf8")
    except urllib.error.HTTPError as e:
        return False, f"{e.code} {p['slug']}", []
    issues = []
    title = html.unescape(re.search(r"<title>(.*?)</title>", h).group(1))
    if len(re.findall(r"<h1[ >]", h)) != 1: issues.append("h1 count")
    if re.search(r"\{\{[^}]{1,60}\}\}", h): issues.append("raw marker")
    for f in ("diagram", "infographic"):
        if f"/guides/{p['slug']}/{f}.webp" not in h: issues.append(f + " missing")
    if "FAQPage" not in h: issues.append("no FAQ schema")
    amz = set(re.findall(r"amazon\.com/dp/(\w+)", h))
    if len(amz) < 2: issues.append("few product links")
    if f'rel="canonical" href="https://studydex.io{path}"' not in h: issues.append("canonical")
    if re.search(r'name="robots" content="[^"]*noindex', h): issues.append("noindex")
    links = sorted(set(re.findall(r'href="(/study-guides/[^"#?]+)"', h)))
    line = f"{len(title)} {len(h) // 1024}KB {len(amz)} products {len(links)} links {p['slug']}"
    return not issues, line + (" " + "; ".join(issues) if issues else ""), links


with ThreadPoolExecutor(4) as pool:
    results = list(pool.map(check, pages))
    links = sorted({l for r in results for l in r[2]})
    dead = {l: s for l, s in zip(links, pool.map(status, links)) if s != 200}
for ok, line, _ in results:
    print("ok " if ok else "BAD", line)
print("dead links:", dead or "none", f"({len(links)} checked)")
print("problems:", sum(not r[0] for r in results) + len(dead))
