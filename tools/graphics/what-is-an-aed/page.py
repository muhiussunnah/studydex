"""Writes src/content/study-guides/first-aid-cpr/what-is-an-aed.md. Run: python -I page.py"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, r"..\..\..\src\content\study-guides\first-aid-cpr\what-is-an-aed.md")
BASE = "Unit in its place, status light shows ready, no damage. Read the expiration dates on pads and battery. Sign the log."
extra = {3: " California and Missouri ask for an inspection at least every 90 days, so this check may not be missed there.",
         6: " Also run the test that your manual describes. California asks for a test at least twice a year.",
         9: " Also check that the sign, the accessory kit and the contact list are still right.",
         12: " Also hold the yearly practice drill. GSA recommends one a year for federal buildings."}
months = [{"label": f"Monthly check {i}", "months": i, "note": BASE + extra.get(i, "")} for i in range(1, 13)]
cases = [
 {"label": "A year of monthly checks", "dateLabel": "Date of your last check", "rows": months},
 {"label": "Pads or battery: replacement", "dateLabel": "Expiration date on the pads or battery", "rows": [
   {"label": "Order the new set", "months": -3, "note": "Three months is our own planning margin, not a rule. Order the exact part from an authorized seller and compare it with the FDA accessory table."},
   {"label": "Look again: has it arrived?", "months": -1, "note": "If not, ask the maker or distributor for a loaner or another source now."},
   {"label": "Swap on or before this day", "days": 0, "note": "Write the new date in the log and on the unit. In federal buildings, GSA treats old batteries as universal waste, so do not put them in the normal trash."}]},
 {"label": "New AED: first two years", "dateLabel": "Day the AED was put in place", "rows": [
   {"label": "Tell EMS and register", "days": 0, "note": "Texas, California and Washington want the local EMS service to know about the AED. New York wants it registered with the state health department. Look up your own state."},
   {"label": "First monthly check", "months": 1, "note": BASE},
   {"label": "First test at the latest in California", "months": 6, "note": "California Health and Safety Code 1797.196: test at least twice a year and after each use."},
   {"label": "First yearly drill", "years": 1, "note": "Recommended in GSA Bulletin FMR C-2024-01."},
   {"label": "Team training is due again", "years": 2, "note": "GSA: at least every two years. The course certificate may set the same date."},
   {"label": "Ask the maker about the end of service life", "years": 5, "note": "GSA gives an average life of 5 to 15 years. The maker decides for your model."}]},
 {"label": "The AED was used", "dateLabel": "Day of the use", "rows": [
   {"label": "Report the use and make the unit ready", "days": 0, "note": "Give EMS the information it asks for. Fit new pads, restock the kit and run the test from the manual. Texas law says to notify the local EMS provider promptly. New York law says to notify EMS or the 911 center immediately."},
   {"label": "Confirm that spare pads are back in the case", "days": 7, "note": "One week is our own planning margin. A unit without spare pads is not ready for a second use."},
   {"label": "Next monthly check", "months": 1, "note": BASE}]},
 {"label": "CPR and AED course", "dateLabel": "Date of the last course", "rows": [
   {"label": "Practice drill", "years": 1, "note": "GSA recommends mock drills once a year."},
   {"label": "Book the next course", "months": 22, "note": "Two months ahead is our own planning margin."},
   {"label": "Course is due again", "years": 2, "note": "GSA: as often as the training organization says, and at least every two years."}]},
]
props = {"title": "AED readiness planner", "prompt": "Pick what you have a date for. You get the dates that follow from it, ready to copy into a calendar or log. Do it once per AED.",
         "caseLabel": "What do you want to plan?", "dateLabel": "Your date", "cases": cases,
         "footnote": "The manual of your AED and your state law come first. Rows that are our own planning margin say so. Sources: GSA Bulletin FMR C-2024-01, Texas 779.003 to 779.005, California 1797.196, New York 3000-b, Missouri 190.092, Washington 70.54.310, University of Memphis AED log."}
widget = 'widget:\n  type: "date-planner"\n  placement: "top"\n  props: ' + json.dumps(props, ensure_ascii=False) + '\n  caption: "Built from the GSA safety station bulletin, five state AED laws and a university inspection log. Last checked January 1, 2027."\n'
page = open(os.path.join(HERE, "page.md"), encoding="utf8").read()
assert page.count("@@WIDGET@@") == 1
open(OUT, "w", encoding="utf8", newline="\n").write(page.replace("@@WIDGET@@\n", widget)); print("written", os.path.getsize(OUT))
