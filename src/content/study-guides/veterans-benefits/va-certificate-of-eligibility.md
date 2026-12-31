---
title: "VA Certificate of Eligibility: Who Gets One, What the Codes Mean and How to Request It"
slug: "va-certificate-of-eligibility"
subject: "veterans-benefits"
volume: 5400
publishAt: "2027-03-28T15:07:00.000Z"
updated: "2027-03-28"
answer: "A VA certificate of eligibility (COE) is the paper that proves to a lender or a school that you qualify for a VA benefit. For a home loan, request it on VA.gov, through a lender or on VA Form 26-1880. Service since September 1980 usually needs 24 continuous months or the full call-up. Earlier service needs 90 days in wartime or 181 days in peacetime."
metaTitle: "VA Certificate of Eligibility: Codes and Service Rules"
metaDescription: "A VA certificate of eligibility proves you qualify for a VA home loan or the GI Bill. Check your service, decode the entitlement code and request it."
products: ["fireproof-box","micro-cut-shredder","highlighters","index-cards"]
figures:
  diagram: {"alt":"Bar chart of the minimum active duty for a VA home loan certificate of eligibility by period: 90 total days for World War II, Korea and Vietnam, 181 days for the periods between the wars and 1975 to 1980, 24 continuous months or the full call-up since September 1980, with 181 days as the floor until August 1990 and 90 days since then","caption":"Minimum active duty by period. Source: VA home loan eligibility page (December 21, 2026) and 38 U.S.C. 3702; 24 months drawn as 730 days.","width":1600,"height":900}
  infographic: {"alt":"VA certificate of eligibility infographic: the home loan certificate and the GI Bill certificate compared, the eleven entitlement codes with their meaning, what full entitlement of 36,000 dollars means, the three ways to request the home loan certificate, and who does not pay the funding fee","caption":"Two certificates, eleven codes and three ways to apply, compiled from VA.gov pages, VA Form 26-1880 (December 2025) and 38 U.S.C. chapter 37.","width":1200,"height":4040}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from VA's home loan eligibility page (updated December 21, 2026) and 38 U.S.C. 3701 and 3702. It checks length of service only; VA makes the decision."
  props: {"title":"Does your service meet the VA home loan minimum?","prompt":"Pick your status and fill in the boxes. The result shows which minimum applies and what is still missing.","inputs":[{"id":"who","label":"Your status","options":[{"label":"Veteran, discharged from active duty","value":"V"},{"label":"On active duty now","value":"A"},{"label":"National Guard, current or former","value":"G"},{"label":"Reserve, current or former","value":"R"}]},{"id":"era","label":"When you served","showIf":"who == \"V\"","options":[{"label":"August 2, 1990 to today","value":"GW"},{"label":"September 8, 1980 to August 1, 1990 (officers: from October 17, 1981)","value":"E80"},{"label":"May 8, 1975 to September 7, 1980 (officers: to October 16, 1981)","value":"PV"},{"label":"August 5, 1964 to May 7, 1975 (in Vietnam: from November 1, 1955)","value":"VN"},{"label":"February 1, 1955 to August 4, 1964","value":"PK"},{"label":"June 27, 1950 to January 31, 1955","value":"K"},{"label":"July 26, 1947 to June 26, 1950","value":"PW"},{"label":"September 16, 1940 to July 25, 1947","value":"WW"}]},{"id":"exit","label":"Why the service ended","showIf":"who == \"V\"","options":[{"label":"I completed the full period I was called or ordered for","value":"FULL"},{"label":"Early, for hardship, reduction in force, a medical condition or another exception VA lists","value":"EXC"},{"label":"A service-connected disability","value":"SC"},{"label":"Early, for any other reason","value":"EARLY"}]},{"id":"char","label":"Character of discharge","showIf":"who == \"V\"","options":[{"label":"Honorable or general","value":"H"},{"label":"Other than honorable, bad conduct or dishonorable","value":"O"}]},{"id":"days","label":"Days of active duty in that period","showIf":"who == \"V\" or who == \"A\"","whole":true,"min":0,"max":15000,"help":"VA counts total days for 1940 to 1947 and 1950 to 1975, and continuous days for the other periods."},{"id":"t10","label":"Days of activated duty that was not training","showIf":"who == \"G\" or who == \"R\"","whole":true,"min":0,"max":15000,"emptyAs":0,"help":"Title 10 orders for Guard members"},{"id":"t32","label":"Days of full-time Title 32 duty","showIf":"who == \"G\"","whole":true,"min":0,"max":15000,"emptyAs":0,"help":"The DD Form 214 should show section 316, 502, 503, 504 or 505."},{"id":"run","label":"Longest unbroken stretch of that Title 32 duty, in days","showIf":"who == \"G\"","whole":true,"min":0,"max":15000,"emptyAs":0},{"id":"yrs","label":"Creditable years in the Guard or Selected Reserve","showIf":"who == \"G\" or who == \"R\"","whole":true,"min":0,"max":45,"emptyAs":0},{"id":"stat","label":"Your Guard or Reserve status","showIf":"who == \"G\" or who == \"R\"","options":[{"label":"Still serving","value":"S"},{"label":"Honorable discharge or retired list","value":"H"},{"label":"Left another way","value":"O"}]}],"results":[{"id":"need","label":"Minimum that applies to you","showIf":"who == \"V\" or who == \"A\"","decimals":0,"unit":"days","formula":"if(who == \"A\", 90, if(exit == \"SC\", 0, if(era == \"GW\" or era == \"E80\", if(exit == \"EARLY\", 730, if(era == \"GW\", 90, 181)), if(era == \"VN\" or era == \"K\" or era == \"WW\", 90, 181))))","bands":[{"when":"value == 0","badge":"No minimum","tone":"yes","text":"VA accepts less than the usual minimum when the discharge was for a service-connected disability."},{"when":"value == 730","badge":"24 months","tone":"maybe","text":"The rule is 24 continuous months. This tool counts them as 730 days."},{"when":"value == 181","badge":"181 days","tone":"maybe","text":"Service outside a wartime period needs more than 180 days (38 U.S.C. 3702(a)(2)(C))."},{"badge":"90 days","tone":"maybe","text":"The 90-day rule covers wartime service, a completed call-up since August 2, 1990, and members on active duty now."}]},{"id":"short","label":"Days still missing","showIf":"who == \"V\" or who == \"A\"","decimals":0,"unit":"days","formula":"max(0, need - days)","bands":[{"when":"value == 0 and if(who == \"V\", if(char == \"O\", 1, 0), 0) == 1","badge":"VA reviews the discharge first","tone":"maybe","text":"The length is enough, but the character of discharge may block a certificate. Apply anyway: VA looks at the service record, and a discharge upgrade is a second route."},{"when":"value == 0","badge":"Long enough","tone":"yes","text":"Request the certificate on VA.gov, through a lender, or by mail on VA Form 26-1880."},{"badge":"Below the minimum","tone":"no","text":"Look at the exceptions on VA's page (hardship, early out, reduction in force, certain medical conditions) and at any other period of service. You can still apply and let VA review the record."}]},{"id":"r10","label":"Activated duty still missing","showIf":"who == \"G\" or who == \"R\"","decimals":0,"unit":"days","formula":"max(0, 90 - t10)","bands":[{"when":"value == 0","badge":"This route works","tone":"yes","text":"90 days of non-training active duty is enough on its own."},{"badge":"Not by this route","tone":"no","text":"Training days do not count here. One complete route is enough, so check the others."}]},{"id":"r32","label":"Title 32 duty still missing","showIf":"who == \"G\"","decimals":0,"unit":"days","formula":"max(0, max(90 - t32, 30 - run))","bands":[{"when":"value == 0","badge":"This route works","tone":"yes","text":"90 days in total with at least 30 in a row meets 38 U.S.C. 3701(b)(7), added in January 2021."},{"badge":"Not by this route","tone":"no","text":"The rule needs 90 days in total and one unbroken stretch of 30."}]},{"id":"r6","label":"Creditable years still missing","showIf":"who == \"G\" or who == \"R\"","decimals":0,"unit":"years","formula":"max(0, 6 - yrs)","bands":[{"when":"value == 0 and stat == \"O\"","badge":"Honorable service needed","tone":"maybe","text":"Six years are there, but this route also asks for an honorable discharge, the retired list, or continued service."},{"when":"value == 0","badge":"This route works","tone":"yes","text":"Six creditable years plus continued service, an honorable discharge or the retired list."},{"badge":"Not by this route","tone":"no","text":"A discharge from the Selected Reserve for a service-connected disability before six years can still qualify (38 U.S.C. 3701(b)(5))."}]}],"url":"https://www.va.gov/housing-assistance/home-loans/eligibility/","urlLabel":"VA home loan eligibility page","footnote":"StudyDex is not a government site. This is an estimate for study, not a decision. Only VA issues a certificate, and a lender still checks credit, income and occupancy."}
faq:
  - q: "How long does it take to get a VA certificate of eligibility?"
    a: "For a home loan it can be immediate: VA's current request form says that eligibility can be decided instantly in most cases when you apply on VA.gov or through a lender. Mail takes longer. For GI Bill benefits VA gives 30 days as the average time to decide, and the certificate arrives with the approval."
  - q: "Does a VA certificate of eligibility expire?"
    a: "The home loan benefit itself lasts for life. A certificate issued during active duty is different, because it depends on you still serving at closing. After you leave, or after you use or restore entitlement, ask for a new one so the entitlement figures are current. GI Bill time limits depend on when your service ended."
  - q: "Does a certificate of eligibility mean the loan is approved?"
    a: "No. It proves that your service qualifies and shows your entitlement. The lender still checks income, debts, credit and occupancy, and VA requires an appraisal. VA sets no minimum credit score, although many lenders have one of their own, so an eligible veteran can still be refused."
  - q: "Can I use my VA home loan benefit more than once?"
    a: "Yes. Entitlement comes back when the earlier loan is paid in full and the home is sold, or when another qualified veteran takes over the loan with their own entitlement. If the loan is paid but you keep the home, 38 U.S.C. 3702(b)(4) allows one restoration only. Unused entitlement can also support a second loan."
  - q: "Can I get one with an other than honorable discharge?"
    a: "Possibly. VA says people with an other than honorable, bad conduct or dishonorable discharge may not be eligible, but they can apply and VA will review the record. The two routes are a VA character of discharge review and a discharge upgrade. An accredited representative can help with either for free."
  - q: "Which form does a surviving spouse use?"
    a: "A surviving spouse who receives Dependency and Indemnity Compensation sends VA Form 26-1817, with the veteran's DD Form 214 if available. A spouse who does not receive it first files VA Form 21P-534EZ with a marriage license and the death certificate. Remarriage after age 57 does not end home loan eligibility by itself."
---
## What is a VA certificate of eligibility?

**A VA certificate of eligibility is VA's written proof that your service, or your family member's service, qualifies you for a benefit.** VA uses the same name for two different papers: one goes to a mortgage lender, the other to a school. They are requested in different places and one does not replace the other.

| | Home loan COE | GI Bill COE |
|---|---|---|
| Shown to | The lender | The school's certifying official |
| What it proves | Length and character of service, entitlement, funding fee status | Which education benefit you have |
| How to request | VA.gov, the lender, or VA Form 26-1880 by mail | VA Form 22-1990, 22-1990e (transferred benefits) or 22-5490 (survivors) |
| Usual wait | Often instant online or through a lender, longer by mail | 30 days on average |
| Law | 38 U.S.C. 3701 to 3702 | 38 U.S.C. chapters 30, 33 and 35 |

One detail in the statute surprises people: under 38 U.S.C. 3702(c) an honorable discharge is itself treated as a certificate of eligibility to apply for a guaranteed loan. In practice lenders work from the COE, because it also shows how much entitlement is left. More [veterans benefits guides](/study-guides/veterans-benefits) cover the ratings and payments around it.

## Who qualifies for a home loan COE?

You qualify when you meet the minimum service for the period you served in and your discharge was not dishonorable. Wartime periods ask for 90 days, peacetime for 181 days, and service since September 1980 for 24 continuous months or the full period you were called for. A discharge for a service-connected disability removes the minimum.

{{figure:diagram}}

| When you served | Minimum active duty | Counted as |
|---|---|---|
| Sept 16, 1940 to July 25, 1947 | 90 days | Total |
| July 26, 1947 to June 26, 1950 | 181 days | Continuous |
| June 27, 1950 to Jan 31, 1955 | 90 days | Total |
| Feb 1, 1955 to Aug 4, 1964 | 181 days | Total |
| Aug 5, 1964 to May 7, 1975 | 90 days (in Vietnam from Nov 1, 1955) | Total |
| May 8, 1975 to Sept 7, 1980 | 181 days (officers to Oct 16, 1981) | Continuous |
| Sept 8, 1980 to Aug 1, 1990 | 24 months, or the full call-up of at least 181 days | Continuous |
| Aug 2, 1990 to today | 24 months, or the full call-up of at least 90 days | Continuous |
| On active duty now | 90 days | Continuous |

The Persian Gulf War period in 38 U.S.C. 101(33) has no end date yet, which is why "today" is the last line. If you left before the minimum, VA lists exceptions: hardship, an early out after 21 months of a two-year enlistment, convenience of the government after 20 months, a reduction in force and certain medical conditions.

**National Guard and Reserve.** One of these is enough:

- 90 days of activated duty that was not training
- For the Guard, 90 days of full-time Title 32 duty with at least 30 days in a row. Public Law 116-315 added this in January 2021, so older articles leave it out
- Six creditable years in the Guard or Selected Reserve, if you still serve, were honorably discharged or are on the retired list

The character of the discharge matters as much as the days. Our guide to the [types of military discharge](/study-guides/military-standards/types-of-military-discharge) shows which ones VA has to review first.

## What do the entitlement codes on a COE mean?

The two-digit entitlement code says which kind of service gave you the benefit. Code 10 is Gulf War era service, code 05 means entitlement used before has been restored, and code 11 is Selected Reserve or Guard service. The code does not change your loan amount or your rate.

| Code | Basis | Minimum behind it |
|---|---|---|
| 01 | World War II | 90 days |
| 02 | Korean War | 90 days |
| 03 | Post-Korean period | 181 days |
| 04 | Vietnam War | 90 days |
| 05 | Entitlement restored | None, it follows an earlier loan |
| 06 | Unremarried surviving spouse | The veteran's service |
| 07 | Spouse of a prisoner of war or missing member | Listed for more than 90 days, one loan only |
| 08 | Post-World War II | 181 days |
| 09 | Post-Vietnam | 181 days, or 24 months from September 1980 |
| 10 | Persian Gulf War to today | 24 months, or a full call-up of 90 days |
| 11 | Selected Reserve | 6 creditable years |

VA's public pages do not explain the numbers. The meanings here are the ones lender guides agree on, matched by us to the minimums on VA.gov. The only code we found spelled out in a VA manual is 06, the surviving spouse. Some guides swap the minimums for codes 02 and 03; VA's table gives 90 days for Korea and 181 for the years after it.

Mark the code, the entitlement line and any condition before you send copies out, so you can see which one changed when a new COE arrives.

{{product:highlighters}}

## What else does the COE tell your lender?

The COE shows your basic entitlement, any entitlement tied up in earlier VA loans, whether you owe the funding fee, and conditions the lender has to clear. VA stresses that the $36,000 figure is not the amount you can borrow.

| Line on the COE | What it means |
|---|---|
| Basic entitlement $36,000 | Full entitlement. VA sets no loan limit, but the lender still has to approve the amount |
| Basic entitlement $0 | It is all in use, but bonus entitlement can still back a loan above $144,000 |
| Entitlement Charged | What each earlier VA loan still ties up |
| Funding fee: exempt | You receive, or could receive, compensation for a service-connected disability, get survivor compensation, or are an active-duty Purple Heart recipient |
| Valid unless discharged or released | Issued during active duty. The lender confirms you are still serving at closing |
| Cash-out refinance condition | Good only for refinancing the property named on the COE |

With partial entitlement the math is short: 25% of the county's one-unit loan limit, minus the entitlement charged, is your remaining bonus entitlement. In VA's own example, a $900,000 limit gives $225,000, and $50,000 already in use leaves $175,000.

Any compensable rating can lift the funding fee, even 10 percent. Our [VA math calculator](/study-guides/veterans-benefits/va-math-calculator) shows how separate ratings combine.

## How do you request a home loan COE?

Request it online at VA.gov, ask your lender to pull it through VA's Web LGY system, or mail VA Form 26-1880 to the regional loan center printed on the form's last page. The current form is dated December 2025 and replaces the October 2022 edition.

| You are | Send this proof |
|---|---|
| A veteran | DD Form 214 showing character of service and reason for separation |
| On active duty | Statement of service signed by the commander, adjutant or personnel officer |
| Guard with Title 32 duty | DD Form 214 citing 32 U.S.C. 316, 502, 503, 504 or 505, a point statement, or DD Form 220 with orders |
| Guard, never activated, discharged | NGB Form 22 and NGB Form 23, with proof of character of service |
| Reserve, never activated, discharged | Latest retirement points statement and proof of honorable service |
| A surviving spouse on DIC | VA Form 26-1817, plus the DD Form 214 if you have it |

A statement of service needs your full name, Social Security number, date of birth, entry date, any lost time and the name of the command that provides the information. Keep the originals at home and send copies: the DD Form 214 is needed again for almost every VA claim.

{{product:fireproof-box}}

These papers carry your Social Security number. Shred spare copies instead of putting them in the recycling.

{{product:micro-cut-shredder}}

If VA turns the request down, you can ask for a decision review. An accredited Veterans Service Organization representative helps for free.

## How do you get a GI Bill certificate of eligibility?

Apply for the education benefit itself, and VA sends a COE when it approves you. Veterans use VA Form 22-1990, family members with transferred benefits use 22-1990e, and survivors use 22-5490. VA gives 30 days as the average decision time, and you can download the letter on VA.gov afterward.

Hand it to the school early. Under 38 U.S.C. 3679(e), a school approved for GI Bill students must let you attend from the day it receives your COE, for up to 90 days after it certifies tuition and fees. It may not charge late fees or make you borrow because VA's payment is late. The rule covers chapters 31, 33 and 35 and the Selected Reserve program, but it does not name the Montgomery GI Bill for active duty (chapter 30). The school may ask for the COE by the first day of class.

At a private school, check whether you qualify at the 100 percent level. That is the entry ticket to the [Yellow Ribbon Program](/study-guides/veterans-benefits/yellow-ribbon-program), which can cover tuition above the GI Bill cap.

{{figure:infographic}}

## Sources

- [VA, Eligibility requirements for VA home loan programs (updated December 21, 2026)](https://www.va.gov/housing-assistance/home-loans/eligibility/)
- [VA, How to request a COE (updated December 7, 2026)](https://www.va.gov/housing-assistance/home-loans/how-to-request-coe/)
- [VA, Home loan entitlement and limits (updated December 21, 2026)](https://www.va.gov/housing-assistance/home-loans/loan-limits/)
- [VA, Funding fee and closing costs](https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/) and [Home loans for surviving spouses](https://www.va.gov/housing-assistance/home-loans/surviving-spouse/)
- [VA Form 26-1880, Request for a Certificate of Eligibility (December 2025, PDF)](https://www.vba.va.gov/pubs/forms/VBA-26-1880-ARE.pdf)
- [38 U.S.C. 3702, basic entitlement](https://www.law.cornell.edu/uscode/text/38/3702), [38 U.S.C. 3701, definitions](https://www.law.cornell.edu/uscode/text/38/3701) and [38 U.S.C. 103(d), remarriage](https://www.law.cornell.edu/uscode/text/38/103)
- [38 U.S.C. 3679(e), school rules after a COE](https://www.law.cornell.edu/uscode/text/38/3679)
- [VA, After you apply for education benefits (updated November 16, 2026)](https://www.va.gov/education/after-you-apply/)
- Code list compared across lender guides, including [Veterans United](https://www.veteransunited.com/valoans/va-entitlement-codes/); code 06 and the wording of the active-duty condition from two VA manuals in web archive copies, M26-1 chapter 7 (2017) and Pamphlet 26-7 chapter 2

General information, not legal or lending advice. Last checked: January 1, 2027.
