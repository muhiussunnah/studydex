---
title: "TRIR Calculator: Incident Rate, DART and the 2025 Industry Averages"
slug: "trir-calculator"
subject: "osha-safety"
volume: 1300
publishAt: "2027-02-07T17:28:00.000Z"
updated: "2027-02-07"
answer: "The TRIR calculator below multiplies your recordable cases by 200,000 and divides by the hours your employees worked. The result is the number of recordable cases per 100 full-time workers in a year. Private industry averaged 2.3 in 2025. The tool also gives the DART rate and compares both with the Bureau of Labor Statistics figures for your industry."
metaTitle: "TRIR Calculator With DART and Industry Averages"
metaDescription: "TRIR calculator with the DART rate and 2025 BLS averages for 32 industries. The formula, which cases and hours count, and why one case hurts a small firm."
products: ["hard-hat", "safety-glasses", "hi-vis-vest", "first-aid-kit"]
figures:
  diagram: {alt: "Table showing that OSHA 300 log columns G, H, I and J count for TRIR and only H and I for DART; an invented firm with 5 cases and 250,000 hours has a TRIR of 4.0 and a DART rate of 2.4, against 2.3 and 1.3 in private industry in 2025", caption: "Which columns of the log go into each rate, with an invented example. Sources: OSHA Form 300 package worksheet; BLS 2025 rates.", width: 1600, height: 900}
  infographic: {alt: "Incident rate infographic: private industry TRIR 2.3 in 2025; bars from 8.5 for couriers to 0.3 for finance; hospitals and nursing homes with the same TRIR of 4.9 but DART rates of 2.0 and 3.0; one case gives a TRIR of 20.0 with 5 workers and 0.2 with 500; the numbers to collect; no legal limit", caption: "Industry averages for 2025, the small-firm effect and the three numbers you need, from BLS and OSHA.", width: 1200, height: 3682}
widget:
  type: "formula-calculator"
  placement: "top"
  props: {"title": "TRIR and DART calculator", "prompt": "Take the column totals from your OSHA 300 log or Form 300A and the hours your employees worked in the same period.", "inputs": [{"id": "g", "label": "Deaths (column G)", "help": "OSHA's worksheet counts them. The BLS averages leave deaths out.", "whole": true, "min": 0, "max": 50, "emptyAs": 0}, {"id": "h", "label": "Cases with days away from work (column H)", "whole": true, "min": 0, "max": 2000, "emptyAs": 0}, {"id": "i", "label": "Cases with job transfer or restriction (column I)", "whole": true, "min": 0, "max": 2000, "emptyAs": 0}, {"id": "j", "label": "Other recordable cases (column J)", "whole": true, "min": 0, "max": 2000, "emptyAs": 0}, {"id": "hours", "label": "Hours worked by all employees", "help": "Actual hours, overtime included. Leave out vacation, sick leave and holidays.", "placeholder": "for example 100000", "min": 100, "max": 100000000}, {"id": "industry", "label": "Compare with", "options": [{"label": "All private industry", "value": "private"}, {"label": "Agriculture, forestry, fishing and hunting", "value": "n11"}, {"label": "Mining, quarrying, oil and gas", "value": "n21"}, {"label": "Utilities", "value": "n22"}, {"label": "Construction, all", "value": "n23"}, {"label": "Construction of buildings", "value": "n236"}, {"label": "Heavy and civil engineering construction", "value": "n237"}, {"label": "Specialty trade contractors", "value": "n238"}, {"label": "Manufacturing, all", "value": "n31"}, {"label": "Food manufacturing", "value": "n311"}, {"label": "Transportation equipment manufacturing", "value": "n336"}, {"label": "Wholesale trade", "value": "n42"}, {"label": "Retail trade, all", "value": "n44"}, {"label": "Food and beverage retailers", "value": "n445"}, {"label": "General merchandise retailers", "value": "n455"}, {"label": "Transportation and warehousing, all", "value": "n48"}, {"label": "Truck transportation", "value": "n484"}, {"label": "Couriers and messengers", "value": "n492"}, {"label": "Warehousing and storage", "value": "n493"}, {"label": "Information", "value": "n51"}, {"label": "Finance and insurance", "value": "n52"}, {"label": "Real estate, rental and leasing", "value": "n53"}, {"label": "Professional, scientific and technical services", "value": "n54"}, {"label": "Administrative and support services", "value": "n561"}, {"label": "Educational services, private", "value": "n61"}, {"label": "Health care and social assistance, all", "value": "n62"}, {"label": "Hospitals, private", "value": "n622"}, {"label": "Nursing and residential care facilities", "value": "n623"}, {"label": "Arts, entertainment and recreation", "value": "n71"}, {"label": "Accommodation", "value": "n721"}, {"label": "Food services", "value": "n722"}, {"label": "Other services, except public administration", "value": "n81"}]}], "tables": {"rate": {"columns": ["TRC", "DART"], "rows": ["private 2.3 1.3", "n11 3.9 2.6", "n21 1.1 0.8", "n22 1.7 1.1", "n23 2.0 1.2", "n236 1.5 0.9", "n237 1.8 1.1", "n238 2.2 1.4", "n31 2.5 1.6", "n311 3.1 2.2", "n336 2.9 1.9", "n42 2.2 1.5", "n44 2.8 1.7", "n445 3.4 2.3", "n455 3.8 2.2", "n48 4.4 3.6", "n484 2.9 2.3", "n492 8.5 7.2", "n493 4.5 3.9", "n51 0.8 0.5", "n52 0.3 0.1", "n53 2.0 1.3", "n54 0.7 0.3", "n561 1.6 1.0", "n61 1.8 0.8", "n62 3.2 1.4", "n622 4.9 2.0", "n623 4.9 3.0", "n71 3.7 1.9", "n721 4.2 2.4", "n722 2.4 1.1", "n81 1.8 1.0"]}}, "results": [{"id": "cases", "label": "Recordable cases", "formula": "g + h + i + j", "decimals": 0, "hidden": true}, {"id": "dcases", "label": "DART cases", "formula": "h + i", "decimals": 0, "hidden": true}, {"id": "bls", "label": "BLS rate", "formula": "rate(industry, \"TRC\")", "decimals": 1, "hidden": true}, {"id": "blsd", "label": "BLS DART", "formula": "rate(industry, \"DART\")", "decimals": 1, "hidden": true}, {"id": "trir", "label": "TRIR", "formula": "cases * 200000 / hours", "decimals": 2, "note": "Recordable cases: {cases}. Formula: {cases} x 200,000 / {hours} hours.", "bands": [{"when": "round(value, 1) < bls", "badge": "Below the industry rate", "tone": "yes", "text": "The 2025 BLS rate for this group is {bls} per 100 full-time workers."}, {"when": "round(value, 1) == bls", "badge": "At the industry rate", "tone": "maybe", "text": "Rounded to one decimal you match the 2025 BLS rate of {bls}."}, {"badge": "Above the industry rate", "tone": "no", "text": "The 2025 BLS rate for this group is {bls} per 100 full-time workers."}]}, {"id": "dart", "label": "DART rate", "formula": "dcases * 200000 / hours", "decimals": 2, "note": "Cases from columns H and I: {dcases}.", "bands": [{"when": "round(value, 1) < blsd", "badge": "Below the industry rate", "tone": "yes", "text": "The 2025 BLS rate for this group is {blsd}."}, {"when": "round(value, 1) == blsd", "badge": "At the industry rate", "tone": "maybe", "text": "Rounded to one decimal you match the 2025 BLS rate of {blsd}."}, {"badge": "Above the industry rate", "tone": "no", "text": "The 2025 BLS rate for this group is {blsd}."}]}, {"id": "even", "label": "Cases that would equal the industry TRIR at your hours", "formula": "bls * hours / 200000", "decimals": 1, "note": "An average employer in this group with your hours would log about this many cases."}, {"id": "plus", "label": "TRIR after one more recordable case", "formula": "(cases + 1) * 200000 / hours", "decimals": 2}], "url": "https://www.bls.gov/web/osh/table-1-industry-rates-national.xlsx", "urlLabel": "BLS Table 1, 2025 rates by industry and case type (XLSX)", "footnote": "StudyDex is not a government site. OSHA sets no legal limit for TRIR, and a rate above the average is not a violation."}
  caption: "Built from the incidence rate worksheet in the OSHA Form 300 package and BLS Table 1, incidence rates by industry and case type for 2025."
faq:
  - q: "What is a good TRIR?"
    a: "One below the average for your own industry, not below one number for everybody. In 2025 construction averaged 2.0, hospitals 4.9 and couriers 8.5. For a small firm, look at three to five years together, because a single year with one case or none says very little."
  - q: "What is the difference between TRIR and DART?"
    a: "TRIR counts every recordable case. The DART rate counts only cases that led to days away from work, restricted duty or a transfer, columns H and I on the log. DART can never be higher than TRIR. A death counts in TRIR but not in DART."
  - q: "Does OSHA require you to calculate TRIR?"
    a: "No. OSHA requires the log, the incident reports and the yearly summary from employers that must keep records. It does not ask you to post or file a TRIR. Clients, insurers and safety managers use the rate, and OSHA itself works out rates from the data that employers submit."
  - q: "Are TRIR and TCIR the same?"
    a: "Yes in practice. TCIR stands for total case incident rate, and BLS writes total recordable cases. All of them divide recordable cases by hours worked and multiply by 200,000. Check the time period and the hours before you compare two figures from different forms."
  - q: "Do subcontractor injuries count in my TRIR?"
    a: "Usually not, if the subcontractor supervises its own people: those cases and hours go on its own log. Workers you supervise day to day, including temporary staff from an agency, count in your cases, and their hours belong in your total. Never add the hours without the cases."
  - q: "Why is the number 200,000 used?"
    a: "It is the time that 100 people work in a year at 40 hours a week for 50 weeks. The constant puts a firm of 12 and a firm of 1,200 on the same scale. Only rates for single illnesses use a larger base, 20,000,000 hours, because the case numbers are so small."
---
## How do you calculate TRIR?

**Multiply the number of recordable cases by 200,000 and divide by the hours all employees worked in the same period.** TRIR stands for total recordable incident rate. It tells you how many recordable injuries and illnesses you had for every 100 full-time workers.

TRIR = recordable cases x 200,000 / hours worked

Three cases in 100,000 hours give 3 x 200,000 / 100,000 = 6.0. The same three cases in 1,000,000 hours give 0.6. The Bureau of Labor Statistics (BLS) and the worksheet in the OSHA Form 300 package print the same formula.

Start from a finished log. Whether a case belongs there at all is a separate question, which our guide to the [OSHA 300 log](/study-guides/osha-safety/osha-300-log) answers.

## Which cases and hours go into the formula?

**All cases on Form 300 count for TRIR, columns G, H, I and J; only H and I count for the DART rate.** DART stands for days away, restricted or transferred.

{{figure:diagram}}

| Item | TRIR | DART rate | Where to find it |
|---|---|---|---|
| Deaths, column G | Yes | No | Line G of Form 300A |
| Days away from work, column H | Yes | Yes | Line H of Form 300A |
| Job transfer or restriction, column I | Yes | Yes | Line I of Form 300A |
| Other recordable cases, column J | Yes | No | Line J of Form 300A |
| First aid only | No | No | Not on the log |
| Overtime hours | Yes | Yes | Payroll or time records |
| Vacation, sick leave, holidays | No | No | Take them out of paid hours |
| Hours of temporary workers you supervise | Yes | Yes | Staffing agency invoices or time sheets |

Form 300A already asks for the total hours worked by all employees. If you have no hours for salaried or commission staff, BLS suggests scheduled hours or 8 hours per workday.

The two sources differ on one column. The worksheet in the OSHA forms package adds columns G, H, I and J. BLS measures nonfatal cases, so its instructions add only H, I and J, and the industry averages below leave deaths out. If your log shows a death, compare the rate without column G with those averages.

Each case is counted once, in the most serious column that applies. A worker who first has restricted duty and later loses days is one case in column H, not two.

{{product:first-aid-kit}}

A stocked kit makes sure a small cut is treated as first aid on the spot. Whether a case is recordable still depends on the treatment that was given, never on the wish to keep the rate low.

## What is the average TRIR for your industry?

**Private industry averaged 2.3 recordable cases and 1.3 DART cases per 100 full-time workers in 2025.** BLS published these figures on November 18, 2026. The calculator holds 32 groups; here are the ones people ask about most.

| Industry (NAICS) | TRIR 2025 | DART 2025 | Other recordable |
|---|---|---|---|
| All private industry | 2.3 | 1.3 | 0.9 |
| Construction (23) | 2.0 | 1.2 | 0.8 |
| Specialty trade contractors (238) | 2.2 | 1.4 | 0.8 |
| Manufacturing (31-33) | 2.5 | 1.6 | 0.9 |
| Food manufacturing (311) | 3.1 | 2.2 | 1.0 |
| Retail trade (44-45) | 2.8 | 1.7 | 1.1 |
| Transportation and warehousing (48-49) | 4.4 | 3.6 | 0.8 |
| Warehousing and storage (493) | 4.5 | 3.9 | 0.6 |
| Couriers and messengers (492) | 8.5 | 7.2 | 1.3 |
| Hospitals, private (622) | 4.9 | 2.0 | 2.9 |
| Nursing and residential care (623) | 4.9 | 3.0 | 1.9 |
| Utilities (22) | 1.7 | 1.1 | 0.7 |

Rounding can make the parts differ from the total by 0.1. Two industries with the same TRIR can look very different: private hospitals and nursing homes both stand at 4.9, but in nursing homes more of the cases cost days or duties. That is why the DART rate belongs next to the TRIR.

Compare your firm with the narrowest group that fits. A roofing company should look at specialty trades, not at construction as a whole. BLS also publishes figures by size of establishment, which is fairer for a small employer.

## Why does one case ruin the rate of a small company?

**Because the formula scales everything up to 200,000 hours, the work of 100 people for 40 hours a week and 50 weeks, and a small firm has only a fraction of that.** The fewer hours stand under a case, the more it weighs.

| Full-time workers | Hours in a year | TRIR with one case | Years of work behind one case to average 2.3 |
|---|---|---|---|
| 5 | 10,000 | 20.0 | 8.7 |
| 10 | 20,000 | 10.0 | 4.3 |
| 25 | 50,000 | 4.0 | 1.7 |
| 44 | 88,000 | 2.3 | 1.0 |
| 100 | 200,000 | 1.0 | Less than half a year |

So a crew of ten with one stitched hand shows 10.0, four times the national average, and a year later zero. An OSHA letter suggests a way out: a small establishment can add up, for example, three years of cases and three years of hours, and keep the 200,000 in the formula. Five years with one case at 20,000 hours a year give 1 x 200,000 / 100,000 = 2.0, a much fairer picture.

{{product:safety-glasses}}

Eye injuries are among the cases that protective equipment can prevent at little cost, and a prevented case is the only honest way to a lower rate.

## What do clients ask for in a prequalification form?

**Often several years of TRIR and DART rates, the hours behind them, and copies of Form 300A.** The list and any limits are set by the client or its contractor database, not by OSHA, so read the form before you calculate. There is no legal maximum for TRIR, and a rate above the average is not a violation.

Three checks avoid most questions:

1. Use the same hours for both rates and for the 300A, and keep the payroll report that shows them.
2. Give the rate to two decimals and the period it covers.
3. If one case explains a high figure, add the three- or five-year rate and say what was changed after it.

A client may also ask for the experience modification rate. That number comes from workers' compensation insurance and has nothing to do with this formula.

## Is a low TRIR proof of a safe workplace?

**No. It counts what went wrong and was recorded, so it can be low through good work, through luck or through missing entries.** OSHA recommends pairing it with leading indicators, such as finished inspections, training and corrected hazards. A bonus tied to the rate alone can reward silence, and punishing a worker for reporting an injury is illegal.

Use the number to ask better questions. Which task produced the DART cases, and what stops the next one? Our guides on [safety and health programs](/study-guides/osha-safety/how-does-a-well-implemented-safety-and-health-program-affect), on [tactics that reduce injuries](/study-guides/osha-safety/which-of-the-following-tactics-can-reduce-the-likelihood-of-injury) and on [forklift injury causes](/study-guides/osha-safety/what-are-the-main-causes-of-injuries-when-using-forklifts) go into that. Whether training cards run out is covered in [do OSHA 10 and OSHA 30 cards expire](/study-guides/osha-safety/do-osha-10-and-osha-30-cards-expire), and the rest is in the [OSHA safety guides](/study-guides/osha-safety).

{{figure:infographic}}

## Sources

- [BLS, How to compute a firm's incidence rate](https://www.bls.gov/iif/overview/compute-nonfatal-incidence-rates.htm): the formula for nonfatal cases (columns H, I and J), the 200,000 hours and which hours to leave out.
- [OSHA Forms for Recording Work-Related Injuries and Illnesses, incidence rate worksheet](https://www.nj.gov/labor/safetyandhealth/assets/PDFs/Survey/form300.pdf) (PDF, New Jersey Department of Labor copy): columns G, H, I and J for the total rate, H and I for DART.
- [BLS Table 1, incidence rates by industry and case type, 2025](https://www.bls.gov/web/osh/table-1-industry-rates-national.xlsx) (XLSX), and the [news release of November 18, 2026](https://www.bls.gov/news.release/OSH.nr0.htm).
- [OSHA letter of interpretation, August 23, 2016](https://www.osha.gov/laws-regs/standardinterpretations/2016-08-23): small employers, several years of data and leading indicators.
- [29 CFR 1904.7](https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1904/subpart-C/section-1904.7) on columns H to J, and [29 CFR 1904.35](https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1904/subpart-D/section-1904.35) on reporting without retaliation.

Last checked: December 25, 2026.
