"""Writes src/content/study-guides/first-aid-cpr/good-samaritan-law.md from states.py. Run: python -I build_page.py"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from states import S
OUT = os.path.join(HERE, r"..\..\..\src\content\study-guides\first-aid-cpr\good-samaritan-law.md")
BADGE = {"A": ("Any person", "yes"), "T": ("Trained or licensed", "maybe"), "L": ("Only some care", "maybe")}
END = {"G": "Gross negligence or worse ends the protection.", "W": "Only willful, wanton or reckless conduct ends the protection.",
       "R": "You must act as a reasonable person would.", "F": "The text names no limit besides good faith or free help."}
opts = []
for n, ab, cite, who, cond, ends, aed, read, url, w, e, a, duty in S:
    f = [{"label": "Law", "value": cite}, {"label": "Who is protected", "value": who}, {"label": "Conditions", "value": cond},
         {"label": "What ends it", "value": ends}, {"label": "AED use", "value": aed}]
    if duty: f.append({"label": "Duty to help", "value": duty})
    f.append({"label": "Text read", "value": read})
    lab = "Open the text: FindLaw copy" if "findlaw" in url else "Open the text: Onecle copy" if "onecle" in url else "Open the text: Public.Law copy" if "public.law" in url else "Open the official code"
    lead = {"A": "Covers any person who helps. ", "T": "The general rule names trained or licensed people. ", "L": "Covers any person, but only for some kinds of care. "}[w]
    opts.append({"label": n, "badge": BADGE[w][0], "tone": BADGE[w][1], "summary": lead + END[e], "fields": f, "url": url, "urlLabel": lab})
props = {"title": "What does your state's Good Samaritan law say?", "prompt": "Pick the state where the help is given. That law usually counts, not the law of your home state.",
         "placeholder": "Type a state, for example Texas", "options": opts,
         "footnote": "48 states and DC. New Hampshire (RSA 508:12) and South Carolina (15-1-310) are left out because no current copy of the text could be read. A short summary cannot replace the statute. Not legal advice."}
widget = 'widget:\n  type: "lookup-finder"\n  placement: "top"\n  props: ' + json.dumps(props, ensure_ascii=False) + '\n  caption: "Built from 49 statutes, read one by one on December 31, 2026 and January 1, 2027: 20 on the state\'s own website, 29 in public reprints or excerpts because the state website did not load or refused automated reading. The field Text read shows which. The AED sections of Idaho, Utah and West Virginia were seen only as excerpts."\n'
page = open(os.path.join(HERE, "page.md"), encoding="utf8").read()
assert page.count("@@WIDGET@@") == 1
open(OUT, "w", encoding="utf8", newline="\n").write(page.replace("@@WIDGET@@\n", widget))
print("written", os.path.getsize(OUT))
