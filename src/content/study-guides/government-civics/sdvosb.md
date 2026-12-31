---
title: "SDVOSB Certification: Requirements, Size Limits and Sole Source Rules"
slug: "sdvosb"
subject: "government-civics"
volume: 2900
publishAt: "2027-03-27T15:40:00.000Z"
updated: "2027-03-27"
answer: "An SDVOSB is a service-disabled veteran-owned small business: a small company at least 51 percent owned and controlled by one or more veterans with a service-connected disability. The Small Business Administration certifies it through VetCert, and the certification lasts three years. It opens contracts reserved for these firms at every federal agency. You can no longer certify yourself."
metaTitle: "SDVOSB Certification: Requirements and Eligibility Check"
metaDescription: "SDVOSB means service-disabled veteran-owned small business. Check ownership, control and size, see the sole source limits and how SBA certifies firms."
products: ["fireproof-box","highlighters","micro-cut-shredder","desk-lamp"]
figures:
  diagram: {"alt":"Bar chart of the share of federal prime contract dollars that went to SDVOSBs: 4.34 percent in fiscal 2019, 4.23 in 2020, 4.41 in 2021, 4.45 in 2022, 5.07 in 2023, 5.14 in 2024 and 5.01 in 2025, against a statutory goal of 5 percent since fiscal 2024","caption":"SDVOSB share of eligible federal prime contract dollars by fiscal year. Data from SBA scorecards as compiled by the Congressional Research Service in September 2026.","width":1600,"height":900}
  infographic: {"alt":"SDVOSB infographic: service-disabled veterans must own at least 51 percent, the six conditions SBA checks, SDVOSB compared with VOSB, the sole source ceilings in four texts, and the dates to keep: recertify every 3 years, report changes within 30 days, wait 90 days after a denial","caption":"The six conditions, the sole source limits and the calendar on one page.","width":1200,"height":3528}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from 13 CFR 128.200 to 128.204 and the size standards in 13 CFR 121.201, both as in force on December 29, 2026. SBA makes the decision."
  props: {"title":"SDVOSB check: ownership, control and size","prompt":"Answer for the person whose service counts and for the business with all its affiliates.","inputs":[{"id":"st","label":"Who owns the largest qualifying share?","options":[{"label":"Veteran with a service-connected disability on record at VA","value":"SD"},{"label":"Veteran without a service-connected disability","value":"VET"},{"label":"Spouse or permanent caregiver of a permanently and totally disabled veteran","value":"PT"},{"label":"Surviving spouse of a service-disabled veteran owner","value":"SUR"},{"label":"None of these","value":"N"}]},{"id":"own","label":"Share owned directly by qualifying people","unit":"%","min":0,"max":100,"help":"Direct ownership only. Shares held through another company do not count."},{"id":"boss","label":"Does that person hold the top officer position and run daily business?","options":[{"label":"Yes, during normal business hours","value":"Y"},{"label":"Yes, but with another job in those hours","value":"P"},{"label":"No","value":"N"}]},{"id":"blk","label":"Can anyone else block normal decisions?","help":"Examples: a supermajority vote, a quorum rule, or a critical license or loan that gives control.","options":[{"label":"No","value":"N"},{"label":"Yes","value":"Y"}]},{"id":"naics","label":"Main industry (NAICS code)","options":[{"label":"236220 Commercial building construction","value":"236220"},{"label":"237310 Highway, street and bridge construction","value":"237310"},{"label":"238210 Electrical contractors","value":"238210"},{"label":"238220 Plumbing, heating and air-conditioning","value":"238220"},{"label":"484110 General freight trucking, local","value":"484110"},{"label":"541330 Engineering services","value":"541330"},{"label":"541380 Testing laboratories","value":"541380"},{"label":"541511 Custom computer programming","value":"541511"},{"label":"541512 Computer systems design","value":"541512"},{"label":"541611 Management consulting","value":"541611"},{"label":"541614 Logistics consulting","value":"541614"},{"label":"541990 Other professional and technical services","value":"541990"},{"label":"561320 Temporary help services","value":"561320"},{"label":"561612 Security guards and patrol","value":"561612"},{"label":"561720 Janitorial services","value":"561720"},{"label":"561730 Landscaping services","value":"561730"},{"label":"611430 Professional training","value":"611430"},{"label":"811210 Electronic equipment repair","value":"811210"},{"label":"332710 Machine shops","value":"332710"},{"label":"336611 Ship building and repairing","value":"336611"},{"label":"339112 Surgical and medical instrument manufacturing","value":"339112"},{"label":"423450 Medical equipment wholesalers","value":"423450"}]},{"id":"rec","label":"Average annual receipts, last five fiscal years, in millions of dollars","showIf":"kind(naics) == 1","min":0,"max":2000,"help":"Include affiliates. Write 3.2 for $3,200,000."},{"id":"emp","label":"Average number of employees, last 24 months","showIf":"kind(naics) == 2","whole":true,"min":0,"max":50000,"help":"Include affiliates and part-time staff."},{"id":"fed","label":"Active SAM exclusion, unpaid federal tax lien or loan default?","options":[{"label":"No, or on an approved repayment plan","value":"N"},{"label":"Yes","value":"Y"}]}],"tables":{"size":{"rows":["236220 45","237310 45","238210 19","238220 19","484110 34","541330 25.5","541380 19","541511 34","541512 34","541611 24.5","541614 20","541990 19.5","561320 34","561612 29","561720 22","561730 9.5","611430 15","811210 34","332710 500","336611 1300","339112 1000","423450 200"]},"kind":{"rows":["236220 1","237310 1","238210 1","238220 1","484110 1","541330 1","541380 1","541511 1","541512 1","541611 1","541614 1","541990 1","561320 1","561612 1","561720 1","561730 1","611430 1","811210 1","332710 2","336611 2","339112 2","423450 2"]}},"results":[{"id":"small","label":"small","hidden":true,"formula":"if(kind(naics) == 1, if(rec <= size(naics), 1, 0), if(emp <= size(naics), 1, 0))"},{"id":"ok","label":"Conditions met","unit":"of 6","decimals":0,"formula":"if(st == \"N\", 0, 1) + if(own >= 51, 1, 0) + if(boss == \"Y\", 1, 0) + if(blk == \"N\", 1, 0) + small + if(fed == \"N\", 1, 0)","bands":[{"when":"st == \"N\"","badge":"Not eligible","tone":"no","text":"VA has to list the owner as a veteran or service-disabled veteran. SBA checks this with VA."},{"when":"own < 51","badge":"Ownership too low","tone":"no","text":"One or more qualifying veterans must own at least 51 percent directly and without conditions. The shares of several veterans add up."},{"when":"boss == \"N\"","badge":"No control","tone":"no","text":"A qualifying veteran must hold the highest officer position and run both long-term and daily business (13 CFR 128.203)."},{"when":"boss == \"P\"","badge":"Needs an explanation","tone":"maybe","text":"SBA assumes no control when the owner works fewer hours than the business. You have to show that you still direct it."},{"when":"blk == \"Y\"","badge":"Fix the documents first","tone":"maybe","text":"Another person's veto over normal business means you do not control it. Only a few extraordinary events, such as a sale or merger, may need other owners' consent."},{"when":"small == 0","badge":"Too large for this code","tone":"no","text":"The business is above the size standard for this NAICS code. SBA accepts any code in your SAM profile, so check your other codes."},{"when":"fed == \"Y\"","badge":"Clear this first","tone":"no","text":"An active exclusion or an unpaid significant federal debt blocks certification. An approved repayment plan solves the debt part."},{"when":"st == \"VET\"","badge":"VOSB, not SDVOSB","tone":"maybe","text":"You can be certified as a veteran-owned small business. That opens set-aside contracts at the Department of Veterans Affairs only."},{"when":"st == \"SUR\"","badge":"Status continues for a time","tone":"maybe","text":"10 years after the death if the veteran was rated 100 percent or died of a service-connected disability, otherwise 3 years. It ends on remarriage or when the share is given up."},{"badge":"Ready to apply as SDVOSB","tone":"yes","text":"Apply on certifications.sba.gov. SBA will ask for documents that prove each answer."}]},{"id":"lim","label":"Size standard for this industry","showIf":"kind(naics) == 1","prefix":"$","unit":"million in average receipts","decimals":1,"formula":"size(naics)"},{"id":"lem","label":"Size standard for this industry","showIf":"kind(naics) == 2","unit":"employees","decimals":0,"formula":"size(naics)"}],"url":"https://www.ecfr.gov/current/title-13/part-128","urlLabel":"13 CFR part 128","footnote":"StudyDex is not a government site. This is study help, not a decision or legal advice. Only 22 of about 1,000 industries are listed; the full table is in 13 CFR 121.201."}
faq:
  - q: "What disability rating do you need for SDVOSB?"
    a: "The regulation names no minimum percentage. A service-disabled veteran is one whom VA lists as such in its records, so the test is whether VA has recognized a service-connected disability. VA decides that status and SBA only checks it, so a denial for this reason cannot be appealed to SBA's hearings office."
  - q: "Can I be certified while I have another job?"
    a: "Possibly. The veteran in the top position generally has to work full time in the business during its normal hours. If you work fewer hours, SBA assumes you do not control the firm, and you must show that you still direct both long-term decisions and daily management."
  - q: "Can two veterans own the business 50/50?"
    a: "Yes, if both qualify, because the shares of qualifying veterans add up. If only one of them has a service-connected disability, that person needs at least 51 percent for SDVOSB. At 50/50 the firm could still qualify as a VOSB, since both owners are veterans."
  - q: "Is SDVOSB certification the same as 8(a) or HUBZone?"
    a: "No. They are separate SBA programs with their own tests: 8(a) looks at social and economic disadvantage, and HUBZone at location. A firm can hold several certifications, but an agency may not limit one competition to firms that hold two of them."
  - q: "What happens to the SDVOSB status when the veteran dies?"
    a: "A surviving spouse who takes over the veteran's share can keep the status for a time. The limit is 10 years if the veteran was rated 100 percent or died of a service-connected disability, and 3 years otherwise. It ends earlier if the spouse remarries or gives up the share."
  - q: "Can I reapply after a denial?"
    a: "Yes, 90 calendar days after the date of the denial, once you have fixed every reason named in the letter. You can also appeal to SBA's Office of Hearings and Appeals. A firm that was decertified, or that left the program by choice, may apply again right away."
---
## What is an SDVOSB?

**SDVOSB stands for service-disabled veteran-owned small business.** It is a legal status for federal contracting, defined in 13 CFR part 128. Four things must be true: the business is small for its industry, a service-disabled veteran owns at least 51 percent of it, that veteran controls it, and SBA has certified it.

Certification matters because federal agencies may reserve contracts for these firms. Since January 1, 2024, a firm without SBA certification cannot win a reserved SDVOSB contract, and since December 22, 2024 its contracts no longer count toward an agency's SDVOSB goal. A line in your SAM.gov profile saying that you are an SDVOSB is not enough.

## How much contract money goes to SDVOSBs?

SDVOSBs won $32.5 billion in federal prime contracts in fiscal year 2025, or 5.01 percent of the eligible total. Congress raised the government-wide goal from 3 to 5 percent in the defense act for fiscal year 2024. Agencies have passed 5 percent every year since fiscal 2023, but subcontracts lag at 2.42 percent.

{{figure:diagram}}

SBA announced on November 9, 2026 that the goal it sets for agencies doubles to 10 percent for fiscal year 2027. That new target counts all veteran-owned firms together with SDVOSBs. It is an SBA goal, while the 5 percent for SDVOSBs in the Small Business Act has not changed. Neither one promises work to a single company: certification lets you compete, and you still have to win the contract.

## What are the SDVOSB requirements?

SBA looks at who owns the firm, who runs it and how large it is. The rules are strict about control, because the program is meant for businesses that a veteran really leads. Each row below is a separate condition, and one failure is enough for a denial.

| Condition | What SBA wants to see | Rule |
|---|---|---|
| Owner's status | VA lists the owner as a service-disabled veteran | 13 CFR 128.102 |
| Ownership | At least 51 percent, owned directly and without conditions, by veterans who live in the United States | 128.200, 128.202 |
| Top position | A qualifying veteran holds the highest officer position | 128.203(b) |
| Daily control | That person works in the firm during normal hours and decides | 128.203(i) |
| No veto by others | No supermajority, quorum, loan or license that lets someone else block normal decisions | 128.203(f), (h) |
| Pay | No one else is paid more than the top veteran without a good reason | 128.203(h)(6) |
| Size | Small under at least one NAICS code in the SAM profile | 128.204, 121.201 |
| Clean record | No active exclusion in SAM, no unpaid significant federal debt | 128.201 |

Many problems sit in the operating agreement. Read it line by line and mark every sentence that needs the consent of someone who is not a qualifying veteran. SBA accepts such a veto only for a few events, such as a sale, a merger, bankruptcy or a new investor.

{{product:highlighters}}

If the veteran is permanently and totally disabled and cannot run the firm, a spouse or a legally appointed permanent caregiver may do so. Our [VA math calculator](/study-guides/veterans-benefits/va-math-calculator) explains how a combined rating is worked out.

## What is the difference between SDVOSB and VOSB?

Both use the same application and the same ownership and control rules. The difference is the owner's status and where the certification helps. A VOSB needs only a veteran owner, but its reserved contracts exist at the Department of Veterans Affairs alone. An SDVOSB can use its status at every agency.

| | SDVOSB | VOSB |
|---|---|---|
| Owner | Service-disabled veteran, 51 percent | Any veteran, 51 percent |
| Reserved contracts | All federal agencies | VA only |
| Order at VA | First | Second, after SDVOSBs |
| Statutory goal | 5 percent of prime and subcontract awards | None |
| Certified by | SBA, every three years | SBA, every three years |

Neither status has anything to do with being a [protected veteran](/study-guides/government-civics/protected-veteran), which is a term from the hiring rules for contractors' employees.

## How do you get SDVOSB certified?

You apply online with SBA. VA ran this process until the end of 2022, and older guides still send people there. SBA reported an average processing time of 12 days in November 2025, but an application with missing papers takes longer.

1. **Register at SAM.gov** and list every NAICS code you work in. SBA uses these codes for the size test.
2. **Check that VA has your status.** If the disability claim is not decided yet, the firm can apply as a VOSB first.
3. **Collect the papers:** articles of organization or incorporation, operating agreement or bylaws, the IRS letter with your employer number, and proof for a trust, spouse or caregiver if one is involved.
4. **Apply at certifications.sba.gov** and answer follow-up questions quickly. SBA may deny an application when documents do not arrive in time.
5. **Mark two dates.** Report changes in ownership, control or structure within 30 calendar days, and recertify within the 90 days before the three years end.

These papers contain tax numbers and medical status, so store the originals and the VA letter together.

{{product:fireproof-box}}

## What are the SDVOSB sole source limits?

A contracting officer may give a contract to one SDVOSB without competition when no second SDVOSB is expected to bid, the price is fair and the amount stays under a ceiling. The VA rule drops the first condition. The texts give different ceilings. Contracting officers work from the acquisition regulation, which was adjusted for inflation on October 1, 2025.

| Text | Manufacturing | Everything else |
|---|---|---|
| Small Business Act, 15 U.S.C. 657f(c) | $7 million | $3 million |
| SBA rule, 13 CFR 128.405 | $7 million | $4 million |
| Federal Acquisition Regulation 19.1406 | $8.5 million | $5 million |
| VA purchases, 48 CFR 819.7008 | $5 million | $5 million |

After the award you must do a real part of the work yourself. For services and supplies, no more than 50 percent of what the government pays may go to firms that are not SDVOSBs. The figure is 85 percent for general construction and 75 percent for special trades (13 CFR 125.6).

## Will the size standards change in 2027?

They may, but nothing is final. On August 20, 2026, SBA proposed a new table with 338 size standards in place of nearly 1,000, many of them counted in employees instead of receipts. SBA said it would not lower any standard. The comment period closed on November 20, 2026, and the old table stays in force until a final rule appears.

Under that table, receipts are averaged over five fiscal years and employees over 24 months, always with affiliates included. A management consultant counts as small up to $24.5 million a year, a janitorial firm up to $22 million and a machine shop up to 500 employees.

If you are still in uniform and planning a business, the [SkillBridge program](/study-guides/veterans-benefits/skillbridge-program) covers the last months of service. More explanations of federal rules are in the [government and civics guides](/study-guides/government-civics).

{{figure:infographic}}

## Sources

- [13 CFR part 128, Veteran Small Business Certification Program](https://www.ecfr.gov/current/title-13/part-128)
- [SBA, veteran contracting assistance programs and VetCert](https://www.sba.gov/federal-contracting/contracting-assistance-programs/veteran-contracting-assistance-programs)
- [SBA, fiscal year 2027 contracting goals, November 9, 2026](https://www.sba.gov/sba-newsroom/2026/11/09/sba-doubles-federal-contracting-goal-expand-opportunity-veteran-owned-small-businesses/) and [VetCert backlog cleared, November 11, 2025](https://www.sba.gov/sba-newsroom/2025/11/11/sba-clears-vetcert-program-backlog-put-veteran-entrepreneurs-first/)
- [Congressional Research Service, SDVOSB contracting program, IF13309, September 8, 2026](https://www.everycrsreport.com/files/2026-09-08_IF13309_c5766255e99fcedf937fc3b5ed0226bd7ec28021.pdf)
- [FAR 19.1406, sole source awards](https://www.acquisition.gov/far/19.1406) and [15 U.S.C. 657f](https://www.law.cornell.edu/uscode/text/15/657f)
- [13 CFR 121.201, size standards](https://www.ecfr.gov/current/title-13/section-121.201) and [SBA's proposed size standards, August 20, 2026](https://www.federalregister.gov/d/2026-17042), with the [extended comment period](https://www.federalregister.gov/d/2026-19546)
- [48 CFR subpart 819.70, VA veteran-owned contracting](https://www.ecfr.gov/current/title-48/subpart-819.70)

General information, not legal or business advice. SBA's own offices and the Veterans Business Outreach Centers answer certification questions. Last checked: January 1, 2027.
