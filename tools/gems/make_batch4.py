"""Builds tools/gems/batch4.json: evidence, plan and publish slot for gem pages 91-190, two a day from 2027-02-10.

Run from the repo root: python -I tools/gems/make_batch4.py [--write]
Input: tools/gems/research4.json (Ubersuggest US figures and results pages read on January 1, 2027, in publish order).
Without --write it only checks and prints. With --write it also adds the 100 pages to tools/gems/schedule.json, writes
tools/gems/guide-index.txt (every guide with its opening date, for internal links) and updates publishAt and updated in
every batch 4 page that exists. The entries of pages 1-90 are never changed.
"""
import datetime as dt, glob, json, os, random, re, sys

WRITE = "--write" in sys.argv
R = json.load(open("tools/gems/research4.json", encoding="utf8"))
SCHEDULE = json.load(open("tools/gems/schedule.json", encoding="utf8"))
PRODUCTS = json.load(open("src/content/products.json", encoding="utf8"))
refs = [f"{x['subject']}/{x['slug']}" for x in R]
assert len(refs) == len(set(refs)) == 100
older = {k: v for k, v in SCHEDULE.items() if k not in refs}
assert len(older) == 90, len(older)

START = dt.date(2027, 2, 10)
assert START.isoformat() > max(older.values())[:10]
rng = random.Random(20270210)
plan = {}
for day in range(50):
    a = rng.randint(12 * 60 + 25, 16 * 60 + 35)
    b = rng.randint(max(a + 190, 17 * 60 + 20), 22 * 60 + 25)
    for k, m in enumerate((a, b)):
        plan[refs[day * 2 + k]] = f"{START + dt.timedelta(day)}T{m // 60:02d}:{m % 60:02d}:00.000Z"

CLUSTERS = {  # topical map node -> pages
    "Awards and decorations": "military-ribbons usmc-ribbons army-service-ribbon gwot-service-medal presidential-unit-citation combat-action-badge purple-heart-award navy-cross army-achievement-medal army-good-conduct-medal",
    "Uniforms": "marine-dress-blues asu-army-uniform agsu-uniform",
    "JROTC and ROTC": "what-is-jrotc jrotc-ranks cadet-creed",
    "Military justice": "court-martial article-15 awol",
    "Shared military knowledge": "zulu-time nautical-flags how-to-fold-a-flag asvab-score-range port-and-starboard",
    "Pay, moves and service life": "military-pay-calculator what-is-a-pcs tdy-meaning apo-address per-diem-calculator skillbridge-program",
    "Federal employment": "gs-pay-calculator fers-retirement fers-retirement-calculator protected-veteran sdvosb no-fear-act",
    "Veterans benefits": "va-math-calculator tdiu migraine-va-rating gerd-va-rating aid-and-attendance va-certificate-of-eligibility yellow-ribbon-program",
    "Export control and contractors": "itar-regulations eccn cage-code",
    "Classified access and clearances": "polygraph-examination required-to-access-classified-information",
    "Alert levels": "defcon-levels cpcon-levels",
    "Cyber Awareness and IT security": "social-engineering call-spoofing password-strength-test poam information-system-security-officer dod-safe",
    "Transportation safety": "what-is-a-commercial-motor-vehicle class-a-vs-class-b-cdl eldt cdl-permit-test-questions what-is-gvwr what-is-hazmat hazmat-practice-test dot-number dot-inspection dot-physical-requirements what-is-a-twic-card",
    "Workplace safety": "what-is-ppe hierarchy-of-controls safety-topics-for-work what-does-sds-stand-for handrail-height types-of-forklifts what-is-an-arc-flash",
    "Laboratory and radiation safety": "fume-hood autoclave-sterilization radiation-safety-officer",
    "EMS and first aid": "emt-vs-paramedic how-to-become-an-emt emergency-medical-responder avpu glasgow-coma-scale-calculator rule-of-nines degrees-of-burns recovery-position what-is-an-aed good-samaritan-law",
    "Healthcare staff training": "braden-scale morse-fall-scale rights-of-medication-administration order-of-draw hospital-codes",
    "HIPAA and research ethics": "hipaa-meaning business-associate-agreement good-clinical-practice",
    "Emergency management": "shelter-in-place fema-is-classes 10-codes",
    "Food safety": "temperature-danger-zone servsafe-practice-questions",
}
node = {s: c for c, t in CLUSTERS.items() for s in t.split()}
TOOLS = {  # suggested widget; a writer may pick another type when the facts call for it
    "order-sorter": "military-ribbons usmc-ribbons army-service-ribbon presidential-unit-citation order-of-draw",
    "va-ratings": "va-math-calculator", "zulu-clock": "zulu-time", "password-check": "password-strength-test", "signal-flags": "nautical-flags",
    "formula-calculator": "military-pay-calculator gs-pay-calculator fers-retirement-calculator per-diem-calculator what-is-gvwr rule-of-nines glasgow-coma-scale-calculator braden-scale morse-fall-scale fume-hood asvab-score-range",
    "date-planner": "army-good-conduct-medal fers-retirement skillbridge-program",
    "quiz-set": "cdl-permit-test-questions hazmat-practice-test servsafe-practice-questions rights-of-medication-administration cadet-creed avpu port-and-starboard",
    "fill-builder": "poam apo-address safety-topics-for-work",
}
tool_of = {s: t for t, l in TOOLS.items() for s in l.split()}
GEAR = {
    "Awards and decorations": "index-cards fireproof-box highlighters desk-lamp", "Uniforms": "index-cards highlighters desk-lamp cube-timer",
    "JROTC and ROTC": "index-cards highlighters cube-timer jump-rope", "Military justice": "index-cards fireproof-box highlighters privacy-screen",
    "Shared military knowledge": "index-cards highlighters cube-timer desk-lamp", "Pay, moves and service life": "fireproof-box rfid-sleeves cac-reader highlighters",
    "Federal employment": "fireproof-box micro-cut-shredder highlighters desk-lamp", "Veterans benefits": "fireproof-box micro-cut-shredder highlighters index-cards",
    "Export control and contractors": "privacy-screen cross-cut-shredder fireproof-box yubikey", "Classified access and clearances": "fireproof-box index-cards cross-cut-shredder highlighters",
    "Alert levels": "index-cards weather-radio go-bag highlighters", "Cyber Awareness and IT security": "yubikey webcam-cover privacy-screen security-plus-book",
    "Transportation safety": "dash-cam tire-gauge roadside-kit hi-vis-vest", "Workplace safety": "safety-glasses hard-hat hi-vis-vest ear-plugs",
    "Laboratory and radiation safety": "safety-glasses lab-notebook first-aid-kit index-cards", "EMS and first aid": "first-aid-kit cpr-face-shield bls-manual tourniquet",
    "Healthcare staff training": "stethoscope nclex-book pulse-oximeter index-cards", "HIPAA and research ethics": "privacy-screen micro-cut-shredder henrietta-lacks index-cards",
    "Emergency management": "ics-field-guide weather-radio go-bag crank-radio", "Food safety": "fridge-thermometer index-cards highlighters cube-timer",
}
own_gear = {"port-and-starboard": "life-jacket throwable-cushion marine-extinguisher safety-whistle", "asvab-score-range": "index-cards ti36 cube-timer highlighters",
            "zulu-time": "index-cards weather-radio cube-timer desk-lamp", "avpu": "pulse-oximeter first-aid-kit cpr-face-shield index-cards",
            "glasgow-coma-scale-calculator": "pulse-oximeter stethoscope index-cards bls-manual", "good-clinical-practice": "henrietta-lacks lab-notebook index-cards highlighters",
            "cdl-permit-test-questions": "index-cards dash-cam tire-gauge highlighters", "what-is-a-twic-card": "rfid-sleeves hi-vis-vest hard-hat fireproof-box",
            "what-is-an-aed": "cpr-face-shield first-aid-kit bls-manual index-cards", "fema-is-classes": "ics-field-guide index-cards highlighters desk-lamp"}
HUB = {"dod-security-training": "DoD security training", "military-standards": "military standards"}

live = {}  # existing guides: ref -> (opens, title)
for f in glob.glob("src/content/study-guides/*/*.md"):
    ref = f.replace("\\", "/").split("study-guides/")[1][:-3]
    if ref in plan: continue
    h = open(f, encoding="utf8").read(6000)
    m = re.search(r'^publishAt:\s*"?([^"\r\n]+)', h, re.M)
    t = re.search(r'^title:\s*"?(.+?)"?\s*$', h, re.M)
    live[ref] = (m.group(1)[:10] if m else "2026-01-01", t.group(1) if t else ref)

out, bad = [], []
for i, x in enumerate(R):
    slug, ref = x["slug"], refs[i]
    if slug not in node: bad.append(f"{slug}: no cluster"); continue
    gear = (own_gear.get(slug) or GEAR[node[slug]]).split()
    bad += [f"{slug}: unknown product {k}" for k in gear if k not in PRODUCTS]
    if ref in live: bad.append(f"{ref} already exists in an older batch")
    if any(k.split("/")[1] == slug for k in live): bad.append(f"{slug}: same slug exists elsewhere")
    if re.search(r"20\d\d", slug): bad.append(f"{slug}: year in slug")
    out.append(dict(slug=slug, subject=x["subject"], map_node=node[slug], volume=x["volume"], main_keyword=f"{x['main_keyword']} ({x['volume']:,} / SD {x['sd']})",
                    family=x["family"], serp_now=f"{x['serp_strength']}: {x['serp']}", angle=x["angle"],
                    tool={"type": tool_of.get(slug, "writer's choice"), "idea": x["tool"]}, notes_to_verify=x["facts_to_verify"], second_research=x["second_research"],
                    products=gear, hub=f"/study-guides/{x['subject']}", nearest_existing=x["nearest_existing"],
                    cluster_siblings_live_before=[f"/study-guides/{r}" for r in refs[:i] if node.get(r.split('/')[1]) == node[slug]],
                    publishAt=plan[ref], position=91 + i))
listed = [s for t in CLUSTERS.values() for s in t.split()]
bad += [f"{s}: in CLUSTERS but not chosen" for s in listed if s not in {x["slug"] for x in R}]
print("\n".join(bad) or "no problems", f"({len(out)} pages, {min(plan.values())[:10]} to {max(plan.values())[:10]})")
if not WRITE or bad: sys.exit(1 if bad else 0)

json.dump(out, open("tools/gems/batch4.json", "w", encoding="utf8", newline="\n"), indent=1, ensure_ascii=False)
json.dump({**older, **plan}, open("tools/gems/schedule.json", "w", encoding="utf8", newline="\n"), indent=1)
index = [(d, r, t) for r, (d, t) in live.items()] + [(plan[r][:10], r, f"(batch 4) {x['main_keyword']}") for r, x in zip(refs, R)]
open("tools/gems/guide-index.txt", "w", encoding="utf8", newline="\n").write(
    "# opens | /study-guides/<subject>/<slug> | title. Link only to pages that open before yours.\n" + "\n".join(f"{d} | {r} | {t}" for d, r, t in sorted(index)) + "\n")
n = 0
for ref, t in plan.items():
    path = f"src/content/study-guides/{ref}.md"
    if os.path.exists(path):
        text = open(path, encoding="utf8", newline="").read()
        done = re.sub(r'^publishAt:.*?(\r?)$', rf'publishAt: "{t}"\1', text, count=1, flags=re.M)
        done = re.sub(r'^updated:.*?(\r?)$', rf'updated: "{t[:10]}"\1', done, count=1, flags=re.M)
        if done != text: open(path, "w", encoding="utf8", newline="").write(done); n += 1
print("written; pages updated:", n)
