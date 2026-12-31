---
title: "What Is a PCS in the Military? Permanent Change of Station, With a Move Planner"
slug: "what-is-a-pcs"
subject: "military-standards"
volume: 6600
publishAt: "2027-03-13T14:45:00.000Z"
updated: "2027-03-13"
answer: "A PCS (permanent change of station) in the military is an official move to a new duty station, usually for two to four years. The government moves the member, the household goods and, when authorized, the family, and pays mileage, per diem, temporary lodging and a dislocation allowance. It differs from TDY, which ends with a return to the old station."
metaTitle: "What Is a PCS in the Military? Pay, Weight and Steps"
metaDescription: "A PCS is a military move to a new duty station, usually for 2 to 4 years. See your weight allowance, travel days, DLA and every step from orders on."
products: ["fireproof-box", "cac-reader", "rfid-sleeves", "highlighters"]
figures:
  diagram: {"alt": "Diagram of a PCS in five steps: orders, shipment, finance, travel and voucher. Below, an example family of an E-5 with a spouse and a child of eight driving 1,000 miles in one car: dislocation allowance $3,548.02, per diem for three travel days $1,221.75 and mileage $225.00. They may move 9,000 pounds of household goods and use up to 21 days of temporary lodging", "caption": "The five steps and one worked example. Source: Joint Travel Regulations, 2026 DLA table and GSA rates for 2027. The amounts for the family are our arithmetic.", "width": 1600, "height": 900}
  infographic: {"alt": "Infographic with PCS numbers: household goods allowance with dependents from 8,000 pounds for E-1 to E-4 up to 18,000 pounds for O-6 and above; PCS compared with PCA; the 2026 dislocation allowance for E-5, O-3 and O-6 with and without dependents; travel days and per diem by official distance from 400 to 1,800 miles; and the Personal Property Activity phone number with the 2027 rule for late household goods", "caption": "PCS numbers on one page. Sources: Joint Travel Regulations, DLA table of January 1, 2026, GSA per diem for fiscal year 2027, Federal News Network (December 2026).", "width": 1200, "height": 3846}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from the Joint Travel Regulations (Table 5-37, paragraphs 050205 and 0505), the 2026 DLA table, GSA's per diem for fiscal year 2027 and its mileage rate from January 1, 2027."
  props: {"title": "PCS planner: weight, travel days and money", "prompt": "Enter your grade, family and mileage. The planner shows what the Joint Travel Regulations allow for a move by car inside the continental US.", "unitSwitch": false, "inputs": [{"id": "grade", "label": "Pay grade", "options": [{"label": "E-1", "value": "E1"}, {"label": "E-2", "value": "E2"}, {"label": "E-3", "value": "E3"}, {"label": "E-4", "value": "E4"}, {"label": "E-5", "value": "E5"}, {"label": "E-6", "value": "E6"}, {"label": "E-7", "value": "E7"}, {"label": "E-8", "value": "E8"}, {"label": "E-9", "value": "E9"}, {"label": "W-1", "value": "W1"}, {"label": "W-2", "value": "W2"}, {"label": "W-3", "value": "W3"}, {"label": "W-4", "value": "W4"}, {"label": "W-5", "value": "W5"}, {"label": "O-1", "value": "O1"}, {"label": "O-1E (prior enlisted)", "value": "O1E"}, {"label": "O-2", "value": "O2"}, {"label": "O-2E (prior enlisted)", "value": "O2E"}, {"label": "O-3", "value": "O3"}, {"label": "O-3E (prior enlisted)", "value": "O3E"}, {"label": "O-4", "value": "O4"}, {"label": "O-5", "value": "O5"}, {"label": "O-6", "value": "O6"}, {"label": "O-7 to O-10", "value": "O7"}]}, {"id": "move", "label": "Which move is it?", "options": [{"label": "Between two duty stations", "value": "between"}, {"label": "First duty station", "value": "first"}, {"label": "Last move, leaving active duty", "value": "last"}]}, {"id": "deps", "label": "Dependents who may move at government expense?", "options": [{"label": "Yes", "value": "D"}, {"label": "No", "value": "N"}], "help": "Go by the orders. The weight allowance counts them even when they stay behind."}, {"id": "quarters", "label": "Assigned to government quarters at the new station?", "options": [{"label": "No", "value": "N"}, {"label": "Yes", "value": "Y"}], "default": "N", "showIf": "deps == \"N\" and move == \"between\""}, {"id": "adults", "label": "Dependents aged 12 or older riding with you", "min": 0, "max": 8, "whole": true, "emptyAs": 0, "showIf": "deps == \"D\""}, {"id": "kids", "label": "Dependents under 12 riding with you", "min": 0, "max": 12, "whole": true, "emptyAs": 0, "showIf": "deps == \"D\""}, {"id": "miles", "label": "Official distance in miles", "min": 1, "max": 4500, "whole": true, "help": "Finance uses the Defense Table of Official Distances, not your odometer."}, {"id": "cars", "label": "Cars driven to the new station", "options": [{"label": "One", "value": 1}, {"label": "Two", "value": 2}], "default": 1}], "tables": {"hhg": {"columns": ["D", "N"], "rows": ["E1 8000 5000", "E2 8000 5000", "E3 8000 5000", "E4 8000 7000", "E5 9000 7000", "E6 11000 8000", "E7 13000 11000", "E8 14000 12000", "E9 15000 13000", "W1 12000 10000", "W2 13500 12500", "W3 14500 13000", "W4 17000 14000", "W5 17500 16000", "O1 12000 10000", "O1E 12000 10000", "O2 13500 12500", "O2E 13500 12500", "O3 14500 13000", "O3E 14500 13000", "O4 17000 14000", "O5 17500 16000", "O6 18000 18000", "O7 18000 18000"]}, "dlarate": {"columns": ["N", "D"], "rows": ["E1 1870.58 3548.02", "E2 2025.26 3548.02", "E3 2355.48 3548.02", "E4 2389.42 3548.02", "E5 2389.42 3548.02", "E6 2389.42 3548.02", "E7 2468.19 3551.31", "E8 2888.97 3824.94", "E9 3147.54 4149.51", "W1 2394.55 3151.31", "W2 2860.70 3643.75", "W3 3221.08 3960.78", "W4 3832.45 4323.11", "W5 4315.51 4715.58", "O1 2273.82 3085.23", "O1E 2687.09 3621.10", "O2 2700.31 3451.28", "O2E 3124.87 3919.27", "O3 3404.11 4041.88", "O3E 3675.83 4343.80", "O4 4247.61 4885.43", "O5 4583.51 5542.06", "O6 4758.96 5749.63", "O7 5187.33 6385.58"]}}, "results": [{"id": "weight", "label": "Household goods weight allowance", "formula": "hhg(grade, deps)", "decimals": 0, "unit": "lb", "note": "JTR Table 5-37. Professional gear of up to 2,000 lb is counted separately when it is declared before the move."}, {"id": "days", "label": "Travel days", "formula": "if(miles <= 400, 1, floor(miles / 350) + if(miles - 350 * floor(miles / 350) >= 51, 1, 0))", "decimals": 0, "bands": [{"upTo": 1, "badge": "One day", "tone": "maybe", "text": "Up to 400 miles is one day. A move within the same duty station gives no travel day."}, {"badge": "350 miles a day", "tone": "maybe", "text": "{miles} miles is divided by 350, and a remainder of 51 miles or more adds a day (JTR 050205). Extra days on the road are leave."}]}, {"id": "malt", "label": "Mileage (MALT) for the drive", "formula": "round(miles * 0.225 * cars, 2)", "decimals": 2, "prefix": "$", "note": "$0.225 a mile for each car, the 2027 rate for a work-related move."}, {"id": "pd", "label": "Per diem for the travel days", "formula": "days * (181 + if(deps == \"D\", adults * 135.75 + kids * 90.5, 0))", "decimals": 2, "prefix": "$", "note": "$181 a day for the member through September 30, 2027. Dependents in the same car add 75% (12 or older) or 50% (under 12)."}, {"id": "pays", "label": "DLA payable", "hidden": true, "formula": "if(move == \"last\", 0, if(deps == \"D\", 1, if(move == \"first\", 0, if(quarters == \"N\", 1, 0))))"}, {"id": "dla", "label": "Dislocation allowance (DLA), 2026 table", "formula": "if(pays == 1, dlarate(grade, deps), 0)", "decimals": 2, "prefix": "$", "bands": [{"when": "value > 0 and move == \"first\"", "badge": "Only if a dependent moves", "tone": "maybe", "text": "At the first duty station DLA is paid when a dependent really relocates."}, {"when": "value > 0", "badge": "One per fiscal year", "tone": "yes", "text": "One flat payment for setting up the household. The 2027 table was not out when we checked."}, {"when": "move == \"last\"", "badge": "Not paid", "tone": "no", "text": "No DLA on the move home from the last duty station (JTR 050509)."}, {"when": "move == \"first\"", "badge": "Not paid", "tone": "no", "text": "No DLA to the first duty station unless a dependent relocates (JTR 050509)."}, {"badge": "Not paid", "tone": "no", "text": "A member without dependents who is assigned government quarters gets no DLA."}]}, {"id": "total", "label": "Mileage, per diem and DLA together", "formula": "malt + pd + if(pays == 1, dla, 0)", "decimals": 2, "prefix": "$", "note": "Before temporary lodging, which is paid on receipts, and before any do-it-yourself incentive."}], "url": "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/", "urlLabel": "Joint Travel Regulations, Chapter 5", "footnote": "An estimate for planning, from StudyDex, not a government site. Your orders, the transportation office and finance decide what is paid. Nothing you enter is stored."}
faq:
  - q: "How long does a PCS last?"
    a: "Usually two to four years at the new station, according to Military OneSource. Overseas tours have fixed lengths that depend on the location and on whether the family comes along, and shorter tours exist at remote places. The orders give the report date; the tour length follows from the assignment and can be extended or cut short."
  - q: "What is the difference between a PCS and a PCA?"
    a: "A PCS takes you to a different permanent duty station and pays for the move. A PCA, or permanent change of assignment, gives you a new unit or job at the same station. Because the station does not change, there is no mileage, per diem or dislocation allowance, and household goods move only if a local move is directed."
  - q: "Can a family move before or after the service member?"
    a: "Yes, once orders are issued, if the dependents are listed and the date is approved. They can travel separately and still receive per diem and mileage for their own trip. Some families wait until a school year ends. The larger weight allowance still counts, because it depends on dependents who may move, not on when they do."
  - q: "Can you break a lease with PCS orders?"
    a: "Yes. Federal law (50 U.S.C. 3955) lets a service member end a residential lease after receiving PCS orders. Deliver written notice with a copy of the orders. With monthly rent, the lease ends 30 days after the next rent date that follows the notice. The base legal office can check the letter for free."
  - q: "Is PCS money taxable?"
    a: "Mostly not. Mileage, travel per diem, temporary lodging and the dislocation allowance are not taxed when they are claimed correctly. The incentive for a personally procured move is taxable after you subtract your documented moving costs, and tax is withheld when it is paid. Keep the receipts and weight tickets for the return."
  - q: "What happens if your household goods are too heavy?"
    a: "You pay for the excess. The bill is a share of the total shipping cost, worked out from the pounds above your allowance, and it is collected from your pay, often months later. Ask for a weight check before the truck leaves, declare professional gear on the inventory, and clear out what you do not need."
---

## What is a PCS in the military?

**A PCS, or permanent change of station, is an official move to a new duty station that is meant to last, usually two to four years. The orders move the service member, the household goods and, when authorized, the family at government expense.** The definition is in Appendix A of the Joint Travel Regulations (JTR): an assignment, detail or transfer to a different permanent duty station, under orders that do not describe the duty as temporary and do not send you back to the old station. The JTR is reissued every month; this page follows the December 1, 2026 edition and the 2027 mileage and per diem rates.

Every branch uses the same term and the same allowances, and Department of Defense civilians can get PCS orders too, under separate chapters. If you want to look up the wording for your own case, our [guide to the Joint Travel Regulations](/study-guides/dod-security-training/joint-travel-regulations) shows how to find a paragraph and check that it is current. More reference pages for service members are in the [military standards guides](/study-guides/military-standards).

## What kinds of PCS are there, and what does each one pay?

There are five common kinds, and they do not pay the same. A move between two duty stations opens the full set of allowances. The first move after training and the last move home are PCS moves as well, but the dislocation allowance drops out for most people. A change of job at the same base is not a PCS at all.

{{figure:diagram}}

| Move | Household goods | Dislocation allowance | Temporary lodging |
|---|---|---|---|
| Between two stations in the 48 states and DC | Yes, full allowance | Yes, except without dependents in government quarters | Up to 21 days (TLE) |
| To an overseas station, Alaska or Hawaii | Yes, sometimes reduced by the location | Yes, same exception | 7 days before leaving (TLE), then TLA after arrival |
| First duty station | Yes | Only when a dependent moves too | Up to 21 days (TLE) |
| Last move, separation or retirement | Yes | No | No TLE |
| New job at the same station (PCA) | No, unless a local move is directed | No | No |

TLE is the temporary lodging expense, TLA the temporary lodging allowance used overseas. PCA stands for permanent change of assignment. We put this table together from JTR sections 0505, 0506, 0514 and 0519.

## How much weight can you move on a PCS?

Between 5,000 and 18,000 pounds of household goods, depending on your grade and on whether you have dependents who may travel at government expense. The higher figure applies even when the family stays behind for a while. Anything above the limit is billed to you after delivery, as a share of the shipping cost.

| Grade | With dependents | Without dependents |
|---|---|---|
| E-1 to E-3 | 8,000 lb | 5,000 lb |
| E-4 | 8,000 lb | 7,000 lb |
| E-5 | 9,000 lb | 7,000 lb |
| E-6 | 11,000 lb | 8,000 lb |
| E-7 | 13,000 lb | 11,000 lb |
| E-8 | 14,000 lb | 12,000 lb |
| E-9 | 15,000 lb | 13,000 lb |
| W-1, O-1 | 12,000 lb | 10,000 lb |
| W-2, O-2 | 13,500 lb | 12,500 lb |
| W-3, O-3 | 14,500 lb | 13,000 lb |
| W-4, O-4 | 17,000 lb | 14,000 lb |
| W-5, O-5 | 17,500 lb | 16,000 lb |
| O-6 and above | 18,000 lb | 18,000 lb |

Professional books, papers and equipment count separately, up to 2,000 pounds, if you declare them before the movers pack. A few overseas stations use a smaller, restricted allowance, so read the orders before you decide what to ship.

## What does a PCS pay in 2027?

Four payments matter for a move by car: mileage, per diem for the travel days, a flat dislocation allowance (DLA), and temporary lodging. None of them is taxed when it is claimed correctly. Only the incentive for moving your own goods is taxable income.

| Payment | Amount | Valid from |
|---|---|---|
| Mileage (MALT) | $0.225 a mile for each car, up to two cars | January 1, 2027 |
| Per diem, member | $181 for each authorized travel day | October 1, 2026 to September 30, 2027 |
| Per diem, dependents in the same car | 75% aged 12 or older ($135.75), 50% under 12 ($90.50) | Same |
| DLA | $3,548.02 for E-1 to E-6 with dependents; $1,870.58 to $5,187.33 without | 2026 table |
| Temporary lodging (TLE) | Actual cost up to $290 a day | 21 days since November 27, 2024 |

The 2027 DLA table was not published when we checked on January 1, 2027, so the planner uses 2026. Compare it with the [official DLA page](https://www.travel.dod.mil/Allowances/Dislocation-Allowance/) before you budget.

**Example:** an E-5 drives 1,000 miles to a new station with a spouse and a child of eight, in one car. That is three travel days. Mileage is $225.00, per diem $1,221.75 and DLA $3,548.02: together $4,994.77, before any temporary lodging.

## How many travel days do you get?

One day for up to 400 miles. For longer trips the official distance is divided by 350, and a remainder of 51 miles or more adds a day. Days beyond that are leave, even if traffic or a breakdown caused them, unless the delay is authorized.

| Official distance | Travel days | Mileage, one car |
|---|---|---|
| 400 miles | 1 | $90.00 |
| 401 miles | 2 | $90.23 |
| 750 miles | 2 | $168.75 |
| 751 miles | 3 | $168.98 |
| 1,450 miles | 4 | $326.25 |
| 2,800 miles | 8 | $630.00 |

## What are the steps of a PCS, from orders to arrival?

You cannot book a move on a notification. The movers, the travel advance and the housing office all work from the official orders, so the clock starts when those arrive.

1. **Read the orders.** Check the report date, the dependents listed, any training on the way and the weight limit.
2. **Open the shipment.** Log in to the Defense Personal Property System (DPS) or visit the local personal property office. Summer is the peak season, from about mid-May to the end of August, so pickup dates fill early.
3. **See finance.** Military OneSource suggests 10 to 15 days before the move. An advance of about 80% of DLA is possible. Advance basic pay is a loan that comes out of later pay.
4. **Give notice on the lease.** Under 50 U.S.C. 3955, PCS orders let you end a home lease with written notice and a copy of the orders.
5. **Sort the house before packing day.** Weigh or estimate the goods and set aside what you hand-carry.
6. **Travel and keep receipts.** Lodging receipts are needed for temporary lodging.
7. **Report in, then file the travel voucher** on DD Form 1351-2, and check the next pay statements. Our guide to the [leave and earnings statement](/study-guides/dod-security-training/leave-and-earnings-statement) explains where the housing allowance and any repayment appear.

Orders, passports, birth certificates, medical and school records should travel with you and not in the truck. A lockable file box keeps them in one place on the road.

{{product:fireproof-box}}

DPS accepts a common access card or a user name and password. If you plan to log in from home with the card, you need a reader; our [common access card guide](/study-guides/dod-security-training/common-access-card) covers the setup.

{{product:cac-reader}}

## Who runs military household goods moves now?

The Personal Property Activity (PPA) at Scott Air Force Base does, since 2026. The Defense Department ended the HomeSafe Alliance contract in June 2025, put a task force in charge, and turned that task force into a permanent agency. Its website, ppa.mil, opened on May 1, 2026, and its call center answers at 833-645-6683. You still book, track and claim through DPS.

- **Late shipments:** the 2027 rules, reported in December 2026, pay a flat $100 a day without dependents or $200 a day with dependents, for at most 30 days. Until they take effect, the older formula based on local meal rates applies. The start date was not in the report, so ask the PPA which rule covers your shipment.
- **Moving it yourself:** a personally procured move pays up to 100% of what the government would have spent. The 130% offer of 2025 has ended.
- **Fewer moves:** the Army says it is cutting more than 13,600 moves in fiscal year 2027 so that people stay longer in one place.

{{figure:infographic}}

## Sources

- [Joint Travel Regulations](https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/) (definition in Appendix A; travel days 050205; DLA 0505; TLE 0506; household goods 0514). The Defense travel site refuses automated reading. We read the full official edition of July 2020 for the wording, and 2026 guides that quote the December 1, 2026 edition for current amounts.
- [Military OneSource: PCS, the basics](https://www.militaryonesource.mil/moving-pcs/plan-to-move/pcs-permanent-change-of-station-basics/) and [dislocation allowance](https://www.militaryonesource.mil/benefits/military-dislocation-allowance/)
- [GSA mileage rates from January 1, 2027](https://www.gsa.gov/travel/plan-a-trip/transportation-airfare-rates-pov-rates-etc/privately-owned-vehicle-pov-mileage-reimbursement) and [IRS Notice 2027-2](https://www.irs.gov/pub/irs-drop/n-27-02.pdf)
- [Army: inside the Personal Property Activity](https://www.army.mil/article/293337) (June 2026) and [Army reduces PCS moves](https://www.army.mil/article/293137) (June 2026)
- [Federal News Network on the 2027 delay rules](https://federalnewsnetwork.com/defense-main/2026/12/dod-changes-inconvenience-claim-compensation-for-delayed-military-moves/) (December 2026)
- [50 U.S.C. 3955, ending a lease](https://www.law.cornell.edu/uscode/text/50/3955)
- [ALCOAST 154/26 on personally procured moves](https://content.govdelivery.com/accounts/USDHSCG/bulletins/41aa149) (June 2026)

Last checked: January 1, 2027.
