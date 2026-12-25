"""Build src/content/products.json + subject-products.json and local product images.

usage: python -I tools/build_products.py

Every product below was picked by hand from real amazon.com search results
(tools/data/amazon.json, made by tools/amazon_search.py). Blurbs only state
what the listing title says or what the item is; no scores, prices, star
ratings or performance claims. Images are copied once into
public/products/<key>.webp (300x300 on white).
"""
import io, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "tools", "data", "amazon.json")
IMG_DIR = os.path.join(ROOT, "public", "products")

# key: (asin, short name, full name, best for, blurb)
P = {
    # DoD / cyber
    "cac-reader": ("B002N3MM6W", "SCR3310v2 USB CAC Reader", "SCR3310v2 USB Smart Card Reader (CAC/PIV)", "CAC login from a home computer",
                   "A plug-in USB-A smart card reader for CAC and PIV cards, a common pick for doing DoD training and webmail from home."),
    "cac-reader-usbc": ("B09JK8LQ4P", "ZOWEETEK USB-C CAC Reader", "ZOWEETEK USB-C CAC Card Reader", "laptops with USB-C ports only",
                        "A USB-C smart card reader for CAC cards, for MacBooks and laptops that have no USB-A port."),
    "cross-cut-shredder": ("B0C6LZ8S34", "Amazon Basics 8-Sheet Cross-Cut Shredder", "Amazon Basics 8-Sheet High Security Cross-Cut Shredder (P-4)", "shredding paper at home",
                           "An 8-sheet cross-cut shredder that the maker rates P-4 and that also takes credit cards. For CUI, use the destruction method your agency approves."),
    "micro-cut-shredder": ("B07CX4DZ4Z", "Aurora AU1210MA Micro-Cut Shredder", "Aurora AU1210MA 12-Sheet Micro-Cut Shredder", "smaller particles than cross-cut",
                           "A 12-sheet micro-cut shredder that also takes CDs and credit cards. Micro-cut leaves smaller particles than cross-cut models."),
    "privacy-screen": ("B002GI6LXO", "14-inch Laptop Privacy Filter", "Privacy Filter for 14-inch 16:9 Laptops (PF140W9B)", "working in public places",
                       "A screen filter that narrows the viewing angle of a 14-inch 16:9 laptop, so the person next to you can't read your screen. Check your screen size first."),
    "webcam-cover": ("B079MCPJGH", "CloudValley Webcam Cover (2 Pack)", "CloudValley Laptop Webcam Cover Slide (2 Pack)", "blocking a laptop camera",
                     "Thin metal slide covers that stick over a laptop webcam, a simple physical block for when you are not on a call."),
    "fireproof-box": ("B00GE57DFK", "SentrySafe Fireproof File Box", "SentrySafe Fireproof and Waterproof File Box with Key Lock", "locking personal records at home",
                      "A lockable fire- and water-resistant file box for personal papers such as passports, tax records and certificates."),
    "yubikey": ("B07HBD71HL", "YubiKey 5 NFC", "Yubico YubiKey 5 NFC Security Key", "phishing-resistant sign-in",
                "A hardware security key for multi-factor sign-in over USB-A or NFC, on personal accounts that support security keys."),
    "security-plus-book": ("B0CM13W88J", "Security+ Get Certified Get Ahead", "CompTIA Security+ Get Certified Get Ahead: SY0-701 Study Guide", "CompTIA Security+ SY0-701 prep",
                           "A study guide for the CompTIA Security+ SY0-701 exam, the certification many DoD cyber roles ask for."),
    "rfid-sleeves": ("B07BN3ZD6C", "Boxiki RFID Blocking Sleeves", "Boxiki Travel RFID Blocking Sleeves Set", "carrying a travel charge card",
                     "Card and passport sleeves that block RFID reads, handy when you carry a government travel charge card on trips."),
    # FEMA / emergency
    "ics-field-guide": ("1284038408", "Informed's NIMS ICS Field Guide", "Informed's NIMS Incident Command System Field Guide", "quick ICS reference in the field",
                        "A pocket field guide to NIMS and the Incident Command System: positions, forms and checklists in one reference."),
    "weather-radio": ("B071HFV836", "Midland WR400 Weather Radio", "Midland WR400 Deluxe NOAA Weather Alert Radio", "official NOAA alerts at home",
                      "A desktop NOAA weather alert radio with SAME localized alerts and battery backup."),
    "crank-radio": ("B003A21DQA", "KA500 Solar & Crank Radio", "KA500 Solar, Hand-Crank Emergency AM/FM/NOAA Radio", "power outages without batteries",
                    "An emergency radio you can power by solar panel, hand crank or batteries, with NOAA weather bands."),
    "go-bag": ("B0GL3C75LX", "72-Hour Two-Person Survival Kit", "72-Hour Two-Person Survival Kit (45L Go Bag)", "a ready-made 72-hour kit",
               "A two-person emergency go bag with 291 pieces of gear, a starting point for a household emergency kit."),
    "first-aid-kit": ("B0C5J8MVDD", "300-Piece First Aid Kit", "300-Piece First Aid Kit for Car, Home and Camping", "home, car and camping",
                      "A 300-piece general first aid kit for cuts, scrapes and minor injuries, sized to keep in a car or at home."),
    # First aid / CPR
    "cpr-face-shield": ("B09SHQ6B8Z", "CPR Face Shield Keychains (50 Pack)", "CPR Face Shield with Keyring (50 Pack)", "a barrier for rescue breaths",
                        "Disposable one-way CPR face shields on keyrings, so a barrier is on hand if you need to give rescue breaths."),
    "bls-manual": ("1684723108", "AHA BLS Provider Manual (2025)", "BLS Provider Manual (Student), American Heart Association, 2025", "AHA BLS course prep",
                   "The American Heart Association student manual for the Basic Life Support provider course, 2025 edition."),
    "tourniquet": ("B01ITAKG6A", "C-A-T Tourniquet Gen 7", "C-A-T Combat Application Tourniquet Gen 7", "Stop the Bleed kits",
                   "The Gen 7 Combat Application Tourniquet, a windlass tourniquet used in military and Stop the Bleed training. Get trained before you rely on one."),
    # Boating
    "life-jacket": ("B004QJLJKG", "Airhead General Purpose Life Jacket", "Airhead General Purpose Life Jacket (USCG Approved)", "the wearable PFD rule",
                    "A Coast Guard-approved general purpose life jacket. Check the label for size and approval before you count it for each person aboard."),
    "throwable-cushion": ("B07888PQ18", "Seachoice Foam Flotation Cushion", "Seachoice Emergency Foam Flotation Cushion, 15 x 15 in", "a throwable on boats 16 ft and up",
                          "A 15-inch square foam throwable cushion. Check the label for U.S. Coast Guard approval before counting it toward your boat's throwable."),
    "marine-extinguisher": ("B07DMH8F2R", "Kidde Mariner 5-B:C Extinguisher", "Kidde Mariner 5 Fire Extinguisher, 2 lb, 5-B:C", "small boats needing a 5-B unit",
                            "A 2 lb 5-B:C marine fire extinguisher with a mounting bracket, a common size for small recreational boats."),
    "e-flare-kit": ("B08N2SSYFN", "ACR ResQFlare E-Flare Kit", "ACR ResQFlare E-Flare Safety Kit with Distress Flag", "visual distress signals",
                    "An electronic distress flare with a distress flag, sold as a USCG-approved visual distress signal kit."),
    "safety-whistle": ("B07RNNMZW3", "LuxoGear Emergency Whistles", "LuxoGear Emergency Whistles with Lanyard", "a sound signal on small boats",
                       "Loud plastic safety whistles on lanyards, an easy sound-producing device to clip to a life jacket."),
    # Food safety
    "fridge-thermometer": ("B07VVHZLLZ", "Fridge & Freezer Thermometers (4 Pack)", "Refrigerator Freezer Thermometer, Large Dial (4 Pack)", "checking cold holding at 41°F",
                           "Large-dial fridge and freezer thermometers, so you can check that cold food stays at 41°F or below."),
    # OSHA
    "hard-hat": ("B09P4C4YN5", "3M SecureFit H-700 Hard Hat", "3M SecureFit H-700 Series Hard Hat with Uvicator", "general job-site head protection",
                 "A cap-style hard hat with 4-point suspension and a UV indicator that shows when the shell should be replaced."),
    "safety-glasses": ("B07GB8Y11G", "NOCRY Anti-Fog Safety Glasses", "NOCRY Clear Safety Glasses, Anti-Fog", "everyday eye protection",
                       "Clear wrap-around safety glasses with anti-fog and scratch-resistant lenses."),
    "ear-plugs": ("B0051U7W32", "Mack's Ultra Soft Foam Earplugs", "Mack's Ultra Soft Foam Earplugs, 50 Pair (NRR 33)", "noisy job sites",
                  "Soft foam earplugs with a 33 dB noise reduction rating listed by the maker."),
    "hi-vis-vest": ("B01LRVX4AS", "JKSafety Hi-Vis Safety Vest", "JKSafety Reflective High-Visibility Safety Vest", "work near traffic or equipment",
                    "A reflective high-visibility vest with pockets. Check the ANSI class on the label against your site's rule."),
    # Driving
    "dash-cam": ("B098WVKF19", "REDTIGER F7NP Dash Cam", "REDTIGER F7NP 4K Front and Rear Dash Cam", "recording front and rear",
                 "A 4K front and rear dash cam that records both views while you drive."),
    "tire-gauge": ("B01J8DLGU2", "AstroAI Digital Tire Gauge", "AstroAI Digital Tire Pressure Gauge, 150 PSI", "monthly tire checks",
                   "A digital tire pressure gauge with a backlit display for checking tires against the pressure on your door sticker."),
    "roadside-kit": ("B07M8LS7MP", "Car Roadside Emergency Kit", "Car Roadside Emergency Kit with Jumper Cables", "breakdowns and dead batteries",
                     "A roadside kit with jumper cables and basic emergency gear to keep in the trunk."),
    # Health / nursing
    "pulse-oximeter": ("B0GVVWTRMZ", "Braun Fingertip Pulse Oximeter", "Braun Fingertip Pulse Oximeter", "checking SpO2 at home",
                       "A fingertip pulse oximeter that shows oxygen saturation (SpO2) and pulse rate."),
    "stethoscope": ("B01M0B1YOE", "Littmann Cardiology IV Stethoscope", "3M Littmann Cardiology IV Stethoscope", "nursing and clinical students",
                    "A dual-head cardiology stethoscope widely used by nurses and clinicians."),
    "nclex-book": ("0443128219", "Saunders NCLEX-RN Review", "Saunders Comprehensive Review for the NCLEX-RN Examination", "NCLEX-RN review",
                   "A full content review with practice questions for the NCLEX-RN licensing exam."),
    "anatomy-coloring": ("0443287783", "Netter's Anatomy Coloring Book", "Netter's Anatomy Coloring Book", "learning anatomy by labeling",
                         "An anatomy coloring workbook built on Netter's illustrations, for learning structures by coloring and labeling them."),
    # CITI
    "henrietta-lacks": ("1400052181", "The Immortal Life of Henrietta Lacks", "The Immortal Life of Henrietta Lacks (Rebecca Skloot)", "the story behind consent rules",
                        "Rebecca Skloot's account of the HeLa cells and Henrietta Lacks, often assigned alongside research ethics training."),
    "lab-notebook": ("B00AZYEP7A", "BookFactory Lab Notebook", "BookFactory Lab Notebook, Grid, 96 Pages", "recording research data",
                     "A hardbound grid lab notebook with numbered pages for recording experiments and data."),
    # Finance / economics
    "ba-ii-plus": ("B00000JZKB", "TI BA II Plus Financial Calculator", "Texas Instruments BA II Plus Financial Calculator", "finance and accounting exams",
                   "A financial calculator for time value of money, cash flows and amortization problems."),
    "total-money-makeover": ("140034252X", "The Total Money Makeover", "The Total Money Makeover (Dave Ramsey), Updated", "the plan behind Ramsey quizzes",
                             "Dave Ramsey's step-by-step plan for paying off debt and saving, the basis of many personal finance course questions."),
    "cash-envelopes": ("B0833G372F", "Cash Envelope Budget Wallet", "Cash Envelope Wallet Budget System with 12 Envelopes", "trying the envelope method",
                       "A wallet with 12 tabbed cash envelopes and budget sheets for trying the envelope budgeting system."),
    "naked-economics": ("0393356493", "Naked Economics", "Naked Economics: Undressing the Dismal Science (Charles Wheelan)", "economics in plain English",
                        "Charles Wheelan's plain-English tour of economic ideas, popular with intro economics students."),
    # Math / science
    "ti84": ("B00XOLOOPY", "TI-84 Plus CE Graphing Calculator", "Texas Instruments TI-84 Plus CE Graphing Calculator", "algebra through calculus",
             "A rechargeable color graphing calculator used from algebra through calculus and statistics."),
    "ti36": ("B00QR2H76A", "TI-36X Pro Scientific Calculator", "Texas Instruments TI-36X Pro Scientific Calculator", "chemistry and physics classes",
             "A non-graphing scientific calculator with a multi-line display, good for science and engineering classes."),
    "molecular-model": ("B07DP6LCTR", "LINKTOR Molecular Model Kit", "LINKTOR Chemistry Molecular Model Kit (444 Pieces)", "organic chemistry",
                        "A 444-piece molecular model kit for building organic and inorganic molecules."),
    "microscope": ("B07PCHV4NY", "SWIFT SW200DL Microscope", "SWIFT SW200DL Compound Microscope, 40X-1000X", "biology at home",
                   "A compound microscope with 40X to 1000X magnification and upper and lower lights."),
    "telescope": ("B001TI9Y2M", "Celestron Travel Scope 70", "Celestron Travel Scope 70mm Portable Telescope", "a first telescope",
                  "A 70 mm refractor telescope that packs into a backpack, a common first telescope."),
    "rock-kit": ("B07TNNCSJD", "National Geographic Rock Collection", "National Geographic Rock Collection (200 Gemstones and Minerals)", "hands-on earth science",
                 "A box of 200 rocks, gemstones and minerals with an identification guide."),
    # Fitness
    "resistance-bands": ("B07DWSPQQY", "Resistance Bands Set", "Resistance Bands Set with Handles", "strength training at home",
                         "A set of stackable resistance bands with handles and a door anchor for home workouts."),
    "jump-rope": ("B09DF9NWC7", "Tangle-Free Speed Jump Rope", "Tangle-Free Speed Jump Rope with Ball Bearings", "cardio intervals",
                  "An adjustable ball-bearing jump rope for cardio and interval training."),
    "fitbit": ("B0B5F9SZW7", "Fitbit Inspire 3", "Google Fitbit Inspire 3 Fitness Tracker", "tracking heart-rate zones",
               "A slim fitness tracker that shows heart rate, active zone minutes and sleep."),
    # Civics / language
    "civics-flashcards": ("B004T4WQP0", "US Citizenship Flash Cards", "US Citizenship Flash Cards 2026 (128 Civics Questions)", "the USCIS civics test",
                          "Flash cards with the USCIS civics questions and English literacy cards for the naturalization test."),
    "pocket-constitution": ("1636253946", "Pocket Constitution (25 Pack)", "Pocket Constitution with Declaration of Independence (25 Pack)", "civics classes",
                            "Pocket-size copies of the U.S. Constitution and Declaration of Independence, in a 25-pack for a class."),
    "elements-of-style": ("020530902X", "The Elements of Style", "The Elements of Style, Fourth Edition (Strunk & White)", "clear writing rules",
                          "Strunk and White's short classic on grammar, usage and clear writing."),
    "dictionary": ("0877790957", "Merriam-Webster Dictionary", "The Merriam-Webster Dictionary (Mass Market Paperback)", "a desk dictionary",
                   "A compact paperback dictionary for spelling, meanings and usage."),
    "sat-vocab": ("1637752415", "SAT Vocabulary Study Cards", "SAT Vocabulary Study Cards 2026-2027", "SAT and PSAT vocabulary",
                  "Study cards with 700+ vocabulary terms for SAT and PSAT verbal prep."),
    "thinking-fast-slow": ("0374533555", "Thinking, Fast and Slow", "Thinking, Fast and Slow (Daniel Kahneman)", "psychology of decisions",
                           "Daniel Kahneman's book on the two systems of thinking, a staple of psychology and behavioral economics reading."),
    "comptia-a-plus": ("1264609906", "CompTIA A+ All-in-One Guide", "CompTIA A+ Certification All-in-One Exam Guide, 11th Edition", "CompTIA A+ prep",
                       "A full study guide for the CompTIA A+ Core 1 and Core 2 exams."),
    "raspberry-pi": ("B0CTT4PWYG", "Raspberry Pi 5 Starter Kit", "Raspberry Pi 5 4GB Starter Kit", "learning hardware and Linux",
                     "A Raspberry Pi 5 starter kit with case, cooling and storage for learning Linux, coding and electronics."),
    # General study
    "index-cards": ("B077K8JVW4", "Amazon Basics Index Cards (300)", "Amazon Basics Ruled Index Cards, 3 x 5 in (300 Count)", "making flashcards by hand",
                    "Heavyweight ruled 3x5 index cards for handwritten flashcards and notes."),
    "highlighters": ("B0752WWCTN", "Zebra Mildliner Highlighters", "Zebra Mildliner Dual-Tip Highlighters (15 Pack)", "color-coding notes",
                     "Soft-color dual-tip highlighters that don't bleed through most paper."),
    "cube-timer": ("B07VPCBRK7", "mooas Flip Cube Timer", "mooas Flip Cube Timer", "Pomodoro study sessions",
                   "A cube timer you flip to start a preset countdown, handy for focused study blocks."),
    "nc-headphones": ("B0BHCLZGTW", "Soundcore Space Q45 Headphones", "Soundcore by Anker Space Q45 Noise Cancelling Headphones", "studying in noisy places",
                      "Over-ear wireless headphones with adaptive active noise cancelling and long battery life."),
    "desk-lamp": ("B0C4JTPPYY", "LED Clamp Desk Lamp", "LED Desk Lamp with Clamp, Dimmable", "late-night study",
                  "A clamp-on LED desk lamp with stepless dimming."),
}

SUBJECTS = {
    "dod-security-training": ["cac-reader", "privacy-screen", "cross-cut-shredder", "cac-reader-usbc", "webcam-cover", "fireproof-box"],
    "military-standards": ["index-cards", "jump-rope", "resistance-bands", "fitbit", "cube-timer", "highlighters"],
    "it-cybersecurity": ["cac-reader", "privacy-screen", "yubikey", "webcam-cover", "security-plus-book", "cross-cut-shredder"],
    "government-civics": ["civics-flashcards", "pocket-constitution", "cross-cut-shredder", "privacy-screen"],
    "fema-ics-nims": ["ics-field-guide", "weather-radio", "go-bag", "first-aid-kit", "crank-radio"],
    "first-aid-cpr": ["first-aid-kit", "cpr-face-shield", "bls-manual", "tourniquet"],
    "boating-license": ["life-jacket", "throwable-cushion", "marine-extinguisher", "e-flare-kit", "safety-whistle"],
    "food-safety": ["fridge-thermometer", "first-aid-kit", "index-cards"],
    "osha-safety": ["hard-hat", "safety-glasses", "ear-plugs", "hi-vis-vest", "first-aid-kit"],
    "driving-dmv": ["dash-cam", "tire-gauge", "roadside-kit", "first-aid-kit"],
    "health-medicine": ["pulse-oximeter", "first-aid-kit", "stethoscope", "anatomy-coloring"],
    "anatomy-nursing": ["stethoscope", "nclex-book", "anatomy-coloring", "pulse-oximeter"],
    "research-ethics-citi": ["henrietta-lacks", "lab-notebook", "privacy-screen"],
    "accounting-finance": ["ba-ii-plus", "total-money-makeover", "cash-envelopes", "naked-economics"],
    "economics": ["naked-economics", "total-money-makeover", "ba-ii-plus", "cash-envelopes"],
    "business-management": ["thinking-fast-slow", "ba-ii-plus", "desk-lamp", "cube-timer"],
    "marketing": ["thinking-fast-slow", "elements-of-style", "index-cards"],
    "psychology": ["thinking-fast-slow", "index-cards", "highlighters"],
    "sociology": ["thinking-fast-slow", "highlighters", "index-cards"],
    "history": ["pocket-constitution", "civics-flashcards", "highlighters"],
    "literature-writing": ["elements-of-style", "dictionary", "highlighters"],
    "language-vocab": ["sat-vocab", "dictionary", "index-cards"],
    "math": ["ti84", "ti36", "index-cards"],
    "statistics-data": ["ti84", "ti36", "index-cards"],
    "physics": ["ti36", "ti84", "telescope"],
    "chemistry": ["molecular-model", "ti36", "lab-notebook"],
    "biology": ["microscope", "anatomy-coloring", "lab-notebook"],
    "earth-space": ["telescope", "rock-kit", "microscope"],
    "geography": ["rock-kit", "telescope", "highlighters"],
    "computer-technology": ["comptia-a-plus", "raspberry-pi", "yubikey"],
    "fitness-pe": ["fitbit", "resistance-bands", "jump-rope"],
    "_default": ["index-cards", "highlighters", "cube-timer", "nc-headphones", "desk-lamp"],
}


def find_img(asin, amazon):
    for res in amazon.values():
        for r in res:
            if r["asin"] == asin and r.get("img"):
                return r["img"]
    return None


def big(url):
    return re.sub(r"\._[^/]*?_\.(jpg|png|webp)$", r"._AC_SL500_.\1", url)


def main():
    from PIL import Image
    amazon = json.load(open(SRC, encoding="utf-8"))
    os.makedirs(IMG_DIR, exist_ok=True)
    out, missing = {}, []
    for key, (asin, short, name, best, blurb) in P.items():
        dest = os.path.join(IMG_DIR, f"{key}.webp")
        if not os.path.exists(dest):
            url = find_img(asin, amazon)
            if not url:
                missing.append(key)
                continue
            raw = subprocess.run(["curl", "-s", "-L", big(url), "--max-time", "40"], capture_output=True).stdout
            if len(raw) < 2000:
                raw = subprocess.run(["curl", "-s", "-L", url, "--max-time", "40"], capture_output=True).stdout
            try:
                im = Image.open(io.BytesIO(raw)).convert("RGB")
            except Exception:
                missing.append(key)
                continue
            im.thumbnail((280, 280))
            canvas = Image.new("RGB", (300, 300), "white")
            canvas.paste(im, ((300 - im.width) // 2, (300 - im.height) // 2))
            canvas.save(dest, "WEBP", quality=86)
        out[key] = {"key": key, "name": name, "short": short, "asin": asin,
                    "img": f"/products/{key}.webp", "best_for": best, "blurb": blurb}
    for s, keys in SUBJECTS.items():
        bad = [k for k in keys if k not in out]
        if bad:
            print("subject", s, "drops", bad)
            SUBJECTS[s] = [k for k in keys if k in out]
    json.dump(out, open(os.path.join(ROOT, "src", "content", "products.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    json.dump(SUBJECTS, open(os.path.join(ROOT, "src", "content", "subject-products.json"), "w", encoding="utf-8"), indent=1)
    print(f"{len(out)} products, missing: {missing}")


if __name__ == "__main__":
    main()
