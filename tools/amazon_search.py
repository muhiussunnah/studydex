"""Look up real Amazon products for the StudyDex catalog.

usage: python -I tools/amazon_search.py out.json "query one" "query two" ...

For every query it fetches the amazon.com search page and keeps the first
organic (non-sponsored) results: ASIN, title, image URL. Nothing is invented:
a product only enters products.json after a human picks it from this output.
"""
import json, re, sys, time, html, urllib.request

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")


def fetch(url):
    # urllib gets 503s from Amazon; curl's TLS fingerprint is accepted.
    import subprocess
    r = subprocess.run(["curl", "-s", "-L", "--compressed", "-A", UA,
                        "-H", "Accept-Language: en-US,en;q=0.9",
                        "-H", "Accept: text/html,application/xhtml+xml",
                        url, "--max-time", "40"], capture_output=True)
    return r.stdout.decode("utf-8", "replace")


def parse(page, limit=6):
    out = []
    # each result block starts with data-component-type="s-search-result"
    blocks = page.split('data-component-type="s-search-result"')[1:]
    for b in blocks:
        b = b[:60000]
        m = re.search(r'data-asin="([A-Z0-9]{10})"', page[: page.find(b)][-600:] + b[:400])
        asin = m.group(1) if m else None
        if not asin:
            m = re.search(r'/dp/([A-Z0-9]{10})', b)
            asin = m.group(1) if m else None
        sponsored = ("Sponsored" in b[:8000]) or ("sspa" in b[:3000])
        t = re.search(r'<h2[^>]*aria-label="([^"]+)"', b) or re.search(r'<h2[^>]*>.*?<span[^>]*>([^<]+)</span>', b, re.S)
        title = html.unescape(t.group(1)).strip() if t else ""
        title = re.sub(r"\s+", " ", re.sub(r"^Sponsored Ad - ", "", title))
        im = re.search(r'class="s-image"[^>]*src="([^"]+)"', b) or re.search(r'src="([^"]+)"[^>]*class="s-image"', b)
        img = im.group(1) if im else ""
        stars = re.search(r'([0-9.]+) out of 5 stars', b)
        revs = re.search(r'aria-label="([0-9,]+) ratings?"', b)
        if asin and title:
            out.append({"asin": asin, "title": title, "img": img, "sponsored": sponsored,
                        "stars": stars.group(1) if stars else None,
                        "ratings": revs.group(1) if revs else None})
        if len(out) >= limit:
            break
    return out


def main():
    dest, queries = sys.argv[1], sys.argv[2:]
    try:
        data = json.load(open(dest, encoding="utf-8"))
    except Exception:
        data = {}
    for q in queries:
        if q in data and data[q]:
            continue
        url = "https://www.amazon.com/s?k=" + urllib.parse.quote_plus(q)
        try:
            page = fetch(url)
            res = parse(page)
            if "captcha" in page.lower() and not res:
                print("CAPTCHA", q)
                break
        except Exception as e:  # network or block
            print("ERR", q, e)
            res = []
        data[q] = res
        print(f"{q}: {len(res)}")
        for r in res[:4]:
            print(f"   {r['asin']} {'[ad] ' if r['sponsored'] else ''}{r['title'][:95]}")
        json.dump(data, open(dest, "w", encoding="utf-8"), indent=1)
        time.sleep(2.5)


if __name__ == "__main__":
    import urllib.parse
    main()
