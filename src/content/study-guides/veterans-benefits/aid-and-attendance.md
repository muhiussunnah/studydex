---
title: "Aid and Attendance: Who Qualifies, What It Pays and How to Work It Out"
slug: "aid-and-attendance"
subject: "veterans-benefits"
volume: 2900
publishAt: "2027-03-15T13:47:00.000Z"
updated: "2027-03-15"
answer: "Aid and Attendance is an addition to the VA pension for wartime veterans and surviving spouses who need another person's help every day. It raises the yearly limit to $30,141 for a veteran alone, $35,730 with one dependent and $19,371 for a surviving spouse. VA pays that limit minus your countable income."
metaTitle: "VA Aid and Attendance: Amounts, Rules and Calculator"
metaDescription: "Aid and Attendance raises the VA pension limit to $30,141 for a veteran alone. Work out your monthly amount from income, care costs and savings."
products: ["fireproof-box","index-cards","highlighters","micro-cut-shredder"]
figures:
  diagram: {"alt":"Aid and Attendance in four checks: wartime service and a discharge that is not dishonorable; age 65 or older or a permanent and total disability; need of another person for dressing, washing, eating, using the toilet or safety; and net worth of at most 169,593 dollars. Below, the yearly limits without the addition, housebound and with Aid and Attendance","caption":"The four checks and the yearly limits. Source: VA pension eligibility and rate pages, effective December 1, 2026, and 38 CFR 3.352.","width":1600,"height":900}
  infographic: {"alt":"Aid and Attendance infographic: 41 percent of veterans on pension receive it; the yearly limits for a veteran alone, a veteran with one dependent and a surviving spouse; how care costs lower countable income in a worked example that ends at 1,712 dollars a month; what counts as an asset; and the three-year look-back on gifts","caption":"What Aid and Attendance pays, with a worked example. Built from 38 CFR 3.272 to 3.278 and 3.352, VA's rates effective December 1, 2026 and the fiscal year 2025 benefits report.","width":1200,"height":2853}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Uses VA's pension rates and net worth limit effective December 1, 2026, and the medical expense rule in 38 CFR 3.272(g)."
  props: {"title":"Aid and Attendance pension estimate","prompt":"Enter one year of figures for you and your dependents together.","inputs":[{"id":"who","label":"Who is applying","options":[{"label":"Veteran","value":"vet"},{"label":"Surviving spouse","value":"spouse"}]},{"id":"deps","label":"Dependents (spouse and children of a veteran, children of a surviving spouse)","min":0,"max":8,"whole":true,"emptyAs":0},{"id":"need","label":"Care situation","options":[{"label":"Needs help to dress, wash, eat, use the toilet or stay safe","value":"aa"},{"label":"Bedridden, or in a nursing home because of incapacity","value":"aa2"},{"label":"Very low sight: 5/200 or less in both eyes, or a field of 5 degrees","value":"aa3"},{"label":"Mostly confined to the home by a permanent disability","value":"hb"},{"label":"None of these","value":"none"}]},{"id":"income","label":"Yearly income, with Social Security","unit":"$","min":0,"max":400000,"emptyAs":0},{"id":"med","label":"Yearly medical and care costs you pay yourself","unit":"$","min":0,"max":400000,"emptyAs":0,"help":"Home care, assisted living, Medicare premiums and other costs nobody pays back."},{"id":"assets","label":"Savings and other assets","unit":"$","min":0,"max":5000000,"emptyAs":0,"help":"Leave out your home, your car and ordinary household goods."}],"results":[{"id":"base","label":"base","hidden":true,"formula":"if(who == \"vet\", if(deps == 0, 18069, 23662 + 3092 * (deps - 1)), if(deps == 0, 12121, 15863 + 3092 * (deps - 1)))"},{"id":"extra","label":"extra","hidden":true,"formula":"if(need == \"none\", 0, if(need == \"hb\", if(who == \"vet\", if(deps == 0, 4012, 4010), if(deps == 0, 2692, 2684)), if(who == \"vet\", if(deps == 0, 12072, 12068), if(deps == 0, 7250, 7244))))"},{"id":"limit","label":"Your yearly limit (maximum annual pension rate)","formula":"base + extra","decimals":0,"prefix":"$","bands":[{"when":"need == \"none\"","badge":"Basic pension","tone":"maybe","text":"Without the need for daily help only the basic pension limit applies."},{"when":"need == \"hb\"","badge":"Housebound","tone":"maybe","text":"This is the housebound level. VA pays either housebound or Aid and Attendance, never both."},{"badge":"Aid and Attendance","tone":"yes","text":"The medical side has to be confirmed on VA Form 21-2680 or by nursing home records."}]},{"id":"ded","label":"Part of the care costs that counts","formula":"max(0, med - floor(base * 0.05))","decimals":0,"prefix":"$","note":"Only the part above 5 percent of the basic limit lowers your income."},{"id":"count","label":"Countable income","formula":"max(0, income - ded)","decimals":0,"prefix":"$"},{"id":"worth","label":"Net worth as VA counts it","formula":"assets + count","decimals":0,"prefix":"$","bands":[{"upTo":169593,"badge":"Within the limit","tone":"yes","text":"The limit is $169,593 from December 1, 2026 to November 30, 2027."},{"badge":"Above the limit","tone":"no","text":"Above $169,593 no pension is paid. Giving assets away in the three years before a claim can lead to a waiting period."}]},{"id":"year","label":"Pension for the year","showIf":"assets + count <= 169593","formula":"max(0, limit - count)","decimals":0,"prefix":"$","bands":[{"when":"value > 0","badge":"Payment possible","tone":"yes","text":"This assumes that the wartime service, discharge and age or disability rules are met."},{"badge":"Income too high","tone":"no","text":"Countable income reaches the limit. Check that every care cost and Medicare premium is in the list."}]},{"id":"month","label":"Per month","showIf":"assets + count <= 169593","formula":"floor(max(0, limit - count) / 12)","decimals":0,"prefix":"$","note":"VA rounds down to whole dollars."}],"url":"https://www.va.gov/pension/veterans-pension-rates/","urlLabel":"VA pension rates for Veterans","footnote":"An estimate, not a VA decision. Two married veterans have their own table, which is not in this tool."}
faq:
  - q: "Can a surviving spouse get Aid and Attendance?"
    a: "Yes. A surviving spouse who has not remarried can receive Survivors Pension with Aid and Attendance when the veteran had wartime service. The yearly limit is $19,371 without a dependent child and $23,107 with one, effective December 1, 2026. The net worth limit of $169,593 and the care test are the same as for veterans."
  - q: "Does Aid and Attendance pay for assisted living?"
    a: "Not directly. The money goes to you, and you may use it for any care. What helps more is the deduction: when you need Aid and Attendance, fees for assisted living and home care can count as medical expenses and lower your countable income. With high fees, income often drops to zero and the full limit is paid."
  - q: "Can a family member be the caregiver?"
    a: "Yes. Under 38 CFR 3.352(c), help from a relative does not stop a finding that you need aid and attendance. If you really pay a relative, the payments may count as a medical expense when they fit the hours worked, and the helper needs no license once you qualify for Aid and Attendance or housebound benefits. Keep a written agreement and proof of payment."
  - q: "Can you receive housebound and Aid and Attendance together?"
    a: "No, not for the same person. VA pays the higher level that fits. Housebound means a permanent disability keeps you mostly at home, and its limit is $22,081 for a veteran alone. Aid and Attendance, at $30,141, means you need another person's help. Two married veterans can each qualify at a different level."
  - q: "What happens if you gave money away before applying?"
    a: "VA looks back 36 months. Only the part of a gift that would have put you above the net worth limit counts. That part is divided by $2,977, the monthly penalty rate, and rounded down. Pension is not paid for that number of months, up to five years. Assets that are fully returned within 60 days of VA's notice are not penalized."
  - q: "What if a veteran moves to a nursing home on Medicaid?"
    a: "The pension usually shrinks. For a veteran without a spouse or child, or a surviving spouse without a child, whose nursing home care is covered by Medicaid, VA pays no more than $90 a month. Under 38 CFR 3.551 the cut starts after the month in which the Medicaid payments begin. Tell VA about the move right away, because hiding it can turn the excess into a debt."
---
## What is VA Aid and Attendance?

**Aid and Attendance is a higher level of the VA pension for veterans and surviving spouses who need another person's help with daily life.** It is not a separate check and not a home care service. VA raises the yearly income limit, called the maximum annual pension rate, and pays the difference between that limit and your countable income.

That is why two people with the same diagnosis can receive very different amounts, and why care bills matter so much: they lower the income that VA counts. In fiscal year 2025, 123,261 veterans received a pension, and 50,730 of them, about 41 percent, had the Aid and Attendance level. They were paid $21,969 a year on average.

A different payment with a similar name exists for service-connected disabilities. If you already receive VA disability compensation, read the comparison further down before you apply.

## Who qualifies for Aid and Attendance?

You must first meet the rules for the VA pension, and then show that you need regular help from another person. Both halves are checked, so look at the service dates and the savings as carefully as at the care need.

{{figure:diagram}}

**The pension half.** All of these must fit:

- A discharge that is not dishonorable. The [types of military discharge](/study-guides/military-standards/types-of-military-discharge) differ more than most families expect.
- Wartime service: usually 90 days of active duty with at least one day in a wartime period. People who enlisted after September 7, 1980 generally need 24 months or their full call-up.
- Age 65 or older, a permanent and total disability, a nursing home stay because of a disability, or Social Security Disability Insurance (SSDI) or Supplemental Security Income (SSI).
- Net worth within the limit.

| Wartime period | Dates VA uses for the pension |
|---|---|
| World War II | December 7, 1941 to December 31, 1946 |
| Korean conflict | June 27, 1950 to January 31, 1955 |
| Vietnam War, served in Vietnam | November 1, 1955 to May 7, 1975 |
| Vietnam War, served elsewhere | August 5, 1964 to May 7, 1975 |
| Gulf War | August 2, 1990 to a date still to be set |

**The care half.** One of these is enough: you need help with things like dressing, washing, eating, using the toilet or staying safe at home; you are bedridden; you are in a nursing home because of lost physical or mental abilities; or your sight is 5/200 or less in both eyes, or your visual field is 5 degrees or less. 38 CFR 3.352 does not ask for every item, and the need does not have to be constant. It has to be regular and real.

## How much does Aid and Attendance pay?

The yearly limit with Aid and Attendance is $30,141 for a veteran alone, $35,730 for a veteran with one dependent and $19,371 for a surviving spouse alone, effective December 1, 2026. You receive the limit minus your countable income, in twelve monthly payments.

| Yearly limit | Basic pension | Housebound | Aid and Attendance |
|---|---|---|---|
| Veteran, no dependent | $18,069 | $22,081 | $30,141 |
| Veteran, one dependent | $23,662 | $27,672 | $35,730 |
| Two married veterans, one needs aid | $23,662 | | $35,730 |
| Two married veterans, both need aid | $23,662 | | $47,805 |
| Surviving spouse, no child | $12,121 | $14,813 | $19,371 |
| Surviving spouse, one child | $15,863 | $18,547 | $23,107 |
| Each further dependent | add $3,092 | add $3,092 | add $3,092 |

Medical and care costs that nobody pays back reduce your income, but only the part above 5 percent of the *basic* limit. These four households are our own examples, worked out with that rule:

| Household | Income | Care costs | Countable income | Pension a month |
|---|---|---|---|---|
| Veteran alone, no care bills | $20,000 | $0 | $20,000 | $845 |
| Veteran and spouse, home aide | $32,000 | $18,000 | $15,183 | $1,712 |
| Surviving spouse, assisted living | $19,000 | $48,000 | $0 | $1,614 |
| Veteran alone, higher income | $42,000 | $0 | $42,000 | $0 |

In the second row, 5 percent of $23,662 is $1,183. So $16,817 of the $18,000 counts, and the income falls from $32,000 to $15,183. The third row shows the ceiling: once countable income is zero, more bills do not bring more pension.

Care costs change from month to month, and VA can ask for them. A card for each month with the date, the caregiver and the amount paid is enough to fill in the medical expense form later.

{{product:index-cards}}

## What are the income and asset limits?

There is no separate income limit: income is too high when it reaches your yearly limit after deductions. For assets, the net worth limit is $169,593 from December 1, 2026 to November 30, 2027. Net worth is your assets plus one year of countable income, and a spouse's assets are included.

| Counts as an asset | Does not count |
|---|---|
| Bank accounts, certificates of deposit, stocks and bonds | The home you live in, with a lot of up to 2 acres |
| Vacation or rental property, less its mortgage | Your car |
| Boats, antiques, collections | Ordinary furniture and appliances |

Do not hand savings to relatives just before you apply. VA looks at transfers in the 36 months before the claim. Only the part of a gift that would have put you above the limit counts. VA divides that part by $2,977 and rounds down to whole months without pension, with a maximum of five years. Our own example: net worth is $159,593 after a gift of $20,000. With the gift it would have been $179,593, which is $10,000 over the limit, so the penalty is 3 months. Some annuities and trusts are treated the same way.

Anyone who charges a fee to move your assets so that you "qualify" is describing the exact transfer this rule looks for.

## Is Aid and Attendance different for disabled veterans?

Yes. Three payments share the name, and only one depends on income. Check which of them fits before you choose a form.

| | Pension with Aid and Attendance | Special monthly compensation, level L | Spouse's Aid and Attendance |
|---|---|---|---|
| Who | Wartime veteran or surviving spouse | Veteran whose service-connected conditions cause the need | Veteran rated 30 percent or more whose spouse needs help |
| Income and assets | Both limited | Not looked at | Not looked at |
| Amount a month | Limit minus income, up to $2,511 alone | $5,077.26 for a veteran alone | $62 to $208.66 on top of compensation |
| Rule | 38 CFR 3.351 and 3.352 | 38 CFR 3.350(b) | 38 CFR 3.351(a) |

VA does not pay you a pension and disability compensation for yourself at the same time; you choose, and normally take the larger one (38 CFR 3.701). A veteran with high ratings is often better off with compensation. The [VA math calculator](/study-guides/veterans-benefits/va-math-calculator) shows the compensation rate, and [TDIU](/study-guides/veterans-benefits/tdiu) can lift it to the 100 percent level when service-connected conditions prevent work.

## How do you apply for Aid and Attendance?

Send the pension application and the medical form together. The doctor's page describes the care need, the application shows the money, and VA needs both to decide.

1. **File an intent to file**, VA Form 21-0966. It holds your start date for up to a year while you collect papers.
2. **VA Form 21P-527EZ** is the pension application for a veteran, and 21P-534EZ the one for a surviving spouse. People who already receive a pension skip this step.
3. **VA Form 21-2680** goes to the doctor, who describes which tasks need help. The June 2026 version is the current one.
4. **VA Form 21-0779** is for someone in a nursing home, and the home fills it in. The pension application accepts it in place of the doctor's form, while VA's web page tells nursing home residents to send it as well, so ask your representative whether you need both.
5. **VA Form 21P-8416** lists medical and care costs.
6. **Mail** to the Pension Intake Center, PO Box 5365, Janesville, WI 53547-5365, or apply on VA.gov.

Ask the doctor to describe tasks: "needs help getting out of the bathtub every day" is worth more than a diagnosis.

You will need the discharge papers, marriage certificate, care contracts and bank statements more than once, sometimes for a surviving spouse years later. Keep the originals together where fire and water cannot reach them.

{{product:fireproof-box}}

This page is general information, not legal or financial advice. A [VA-accredited representative](https://www.va.gov/get-help-from-accredited-representative/) from a veterans service organization files the claim with you for free. More [veterans benefits guides](/study-guides/veterans-benefits) cover ratings and compensation.

{{figure:infographic}}

## Sources

- [VA, Aid and Attendance benefits and Housebound allowance](https://www.va.gov/pension/aid-attendance-housebound/)
- [VA, Current pension rates for Veterans (effective December 1, 2026)](https://www.va.gov/pension/veterans-pension-rates/)
- [VA, Current Survivors Pension benefit rates (effective December 1, 2026)](https://www.va.gov/family-and-caregiver-benefits/survivor-compensation/survivors-pension/rates/)
- [VA, Eligibility for Veterans Pension](https://www.va.gov/pension/eligibility/)
- [38 CFR 3.351 and 3.352, need for aid and attendance (eCFR, read as of December 29, 2026)](https://www.ecfr.gov/current/title-38/section-3.352)
- [38 CFR 3.272(g), medical expenses](https://www.ecfr.gov/current/title-38/section-3.272), [38 CFR 3.274 to 3.276, net worth and transfers](https://www.ecfr.gov/current/title-38/section-3.276) and [38 CFR 3.278, what counts as a medical expense](https://www.ecfr.gov/current/title-38/section-3.278)
- [38 CFR 3.551, reduction because of nursing home care](https://www.ecfr.gov/current/title-38/section-3.551)
- [VA, Special monthly compensation rates (effective December 1, 2026)](https://www.va.gov/disability/compensation-rates/special-monthly-compensation-rates/)
- [VBA Annual Benefits Report, fiscal year 2025, Pension and Fiduciary (PDF)](https://benefits.va.gov/REPORTS/abr/docs/2025-pension-fiduciary.pdf)

Last checked: January 1, 2027.
