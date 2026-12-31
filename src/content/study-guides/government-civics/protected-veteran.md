---
title: "What Is a Protected Veteran? The Four Categories and Which Box to Tick"
slug: "protected-veteran"
subject: "government-civics"
volume: 8100
publishAt: "2027-03-02T14:26:00.000Z"
updated: "2027-03-02"
answer: "A protected veteran is a veteran in one of four groups covered by the law known as VEVRAA: disabled veterans, veterans released from active duty within the last three years, wartime or campaign badge veterans, and Armed Forces Service Medal veterans. Federal contractors may not discriminate against them and must recruit them. Anyone released from active duty after August 2, 1990 will usually fit."
metaTitle: "Protected Veteran Meaning: 4 Categories and the Form"
metaDescription: "A protected veteran fits one of four VEVRAA categories. See who counts, what \"I am not a protected veteran\" means on a form, and check your own service."
products: ["fireproof-box","micro-cut-shredder","highlighters","desk-lamp"]
figures:
  diagram: {"alt":"Range chart from 1941 to today: active duty in World War II, the Korean conflict, the Vietnam era and the Persian Gulf War period since August 1990 counts as wartime service, while three gaps from 1947 to 1950, 1955 to 1964 and 1975 to 1990 do not","caption":"Active duty in a green period is enough for the wartime category. In a red gap you need a badge, a medal, a disability or a recent release. Dates from 38 U.S.C. 101.","width":1600,"height":900}
  infographic: {"alt":"Protected veteran infographic: the four VEVRAA categories and how long each lasts, the two moments an employer asks, protected veteran status compared with veterans' preference in federal hiring, and the numbers behind the law","caption":"The four categories, the two forms and the difference from veterans' preference on one page.","width":1200,"height":3486}
widget:
  type: "formula-calculator"
  placement: "top"
  caption: "Built from the definitions in 41 CFR 60-300.2 and the sample self-identification form in Appendix B to part 60-300, as amended in August 2026."
  props: {"title":"Am I a protected veteran, and which box do I tick?","prompt":"Answer for your own service. The result names every category that fits and the matching box on the employer's form.","inputs":[{"id":"act","label":"Have you served on active duty in the U.S. military?","options":[{"label":"Yes","value":"Y"},{"label":"No, or active duty for training only","value":"N"}]},{"id":"char","label":"How did it end?","showIf":"act == \"Y\"","options":[{"label":"Released or discharged, not dishonorable","value":"V"},{"label":"Dishonorable discharge","value":"D"},{"label":"I am still on my first active duty","value":"S"}]},{"id":"months","label":"Full months since your latest release from active duty","showIf":"act == \"Y\" and char == \"V\"","whole":true,"min":0,"max":1000,"help":"The three years count again from each release from active duty."},{"id":"dis","label":"VA compensation or disability discharge","showIf":"act == \"Y\" and char == \"V\"","options":[{"label":"I am entitled to VA compensation, or would be without retired pay","value":"C"},{"label":"I was released because of a service-connected disability","value":"R"},{"label":"Neither","value":"N"}]},{"id":"war","label":"Any active duty in one of these periods?","showIf":"act == \"Y\" and char == \"V\"","options":[{"label":"August 2, 1990 to today (Persian Gulf War period)","value":"G"},{"label":"Vietnam era: August 5, 1964 to May 7, 1975 (in Vietnam: from November 1, 1955)","value":"V"},{"label":"Korean conflict: June 27, 1950 to January 31, 1955","value":"K"},{"label":"World War II: December 7, 1941 to December 31, 1946","value":"W"},{"label":"None of these","value":"N"}]},{"id":"camp","label":"Campaign badge or expeditionary medal on your DD Form 214?","showIf":"act == \"Y\" and char == \"V\"","options":[{"label":"Yes","value":"Y"},{"label":"No","value":"N"}]},{"id":"afsm","label":"Armed Forces Service Medal on your DD Form 214?","showIf":"act == \"Y\" and char == \"V\"","options":[{"label":"Yes","value":"Y"},{"label":"No","value":"N"}]}],"checks":[{"when":"if(act == \"Y\", if(char == \"V\", if(months < 430, if(war == \"N\", 1, 0), 0), 0), 0) == 1","text":"A release from active duty after August 2, 1990 falls in the Persian Gulf War period. Pick the first line of the period question."}],"results":[{"id":"n","label":"Categories that fit you","decimals":0,"formula":"if(act == \"N\", 0, if(char == \"V\", if(dis == \"N\", 0, 1) + if(months < 36, 1, 0) + if(war == \"N\" and camp == \"N\", 0, 1) + if(afsm == \"Y\", 1, 0), 0))","bands":[{"when":"act == \"N\"","badge":"Not a protected veteran","tone":"no","text":"All four categories start with active duty. On the form: \"I am not a protected veteran.\""},{"when":"char == \"D\"","badge":"Not a protected veteran","tone":"no","text":"41 CFR 60-300.2(ee) leaves out a dishonorable discharge. A later upgrade changes the answer."},{"when":"char == \"S\"","badge":"Not yet","tone":"maybe","text":"The definition of veteran needs a discharge or release. On that day your three years as a recently separated veteran begin."},{"when":"value == 0","badge":"Veteran, but not protected","tone":"no","text":"You are a veteran, but none of the four categories fits. On the form: \"I am not a protected veteran.\" Other veteran programs may still apply."},{"badge":"Protected veteran","tone":"yes","text":"Before a job offer you tick one line: \"I identify as one or more of the classifications of protected veteran.\" After an offer you can tick the categories below. Answering is voluntary both times."}]},{"id":"c1","label":"Disabled veteran","showIf":"act == \"Y\" and char == \"V\" and dis != \"N\"","prefix":"Box ","decimals":0,"formula":"1","bands":[{"badge":"Fits","tone":"yes","text":"No minimum rating is needed. The employer should then ask whether you need an accommodation."}]},{"id":"c2","label":"Recently separated veteran","showIf":"act == \"Y\" and char == \"V\" and months < 36","prefix":"Box ","decimals":0,"formula":"2","bands":[{"badge":"Fits for now","tone":"yes","text":"This category ends three years after your release."}]},{"id":"left","label":"Months left as recently separated","showIf":"act == \"Y\" and char == \"V\" and months < 36","decimals":0,"unit":"months","formula":"36 - months"},{"id":"c3","label":"Active duty wartime or campaign badge veteran","showIf":"act == \"Y\" and char == \"V\" and if(war == \"N\" and camp == \"N\", 0, 1) == 1","prefix":"Box ","decimals":0,"formula":"3","bands":[{"when":"war != \"N\"","badge":"Fits","tone":"yes","text":"The Labor Department's own infographic points to the periods of war in 38 U.S.C. 101. You do not need to have deployed. This category does not expire."},{"badge":"Fits","tone":"yes","text":"The badge is enough, even outside a period of war. This category does not expire."}]},{"id":"c4","label":"Armed Forces Service Medal veteran","showIf":"act == \"Y\" and char == \"V\" and afsm == \"Y\"","prefix":"Box ","decimals":0,"formula":"4","bands":[{"badge":"Fits","tone":"yes","text":"The medal should appear on the DD Form 214. It is not the same as the National Defense Service Medal."}]}],"url":"https://www.ecfr.gov/current/title-41/section-60-300.2","urlLabel":"41 CFR 60-300.2, definitions","footnote":"StudyDex is not a government site. This is study help, not legal advice. Box numbers follow the order of the sample form; an employer's form can look different."}
faq:
  - q: "Should I say I am a protected veteran on a job application?"
    a: "It is your choice. The form must say that answering is voluntary, that the answer is confidential and that refusing has no bad effect. Saying yes lets the employer count its veteran outreach, and a disabled veteran who says so after an offer should be asked about accommodations."
  - q: "Is every veteran a protected veteran?"
    a: "No, but most who served since 1990 are. A veteran whose active duty fell only in a peacetime gap, such as 1976 to 1989, is not protected unless there is a campaign badge, an Armed Forces Service Medal, a service-connected disability or a release within the last three years."
  - q: "Do National Guard and Reserve members count?"
    a: "Yes, if they were called to active duty and then released under conditions other than dishonorable. Active duty for training does not count as active duty in 38 U.S.C. 101(21). After a call-up the three-year period starts again on the day of release."
  - q: "Do I need a disability rating of 30 percent?"
    a: "No. The 30 percent line belongs to an older group, the special disabled veterans, which matters only for contracts from before December 1, 2003. Today any entitlement to VA compensation is enough, and so is a discharge because of a service-connected disability."
  - q: "Are military spouses protected veterans?"
    a: "No. The four categories cover only the person who served. A spouse still has a separate protection: 41 CFR 60-300.21 bars a contractor from turning down a qualified person because of a family or other known relationship with a protected veteran."
  - q: "Does a company have to hire a protected veteran?"
    a: "No. The rule asks for outreach, job listings with the state employment service and fair treatment. The hiring benchmark is a yardstick, and 41 CFR 60-300.45 says quotas are forbidden. The most qualified applicant can still be chosen."
---
## What is a protected veteran?

**A protected veteran is a veteran who belongs to at least one of four categories in the Vietnam Era Veterans' Readjustment Assistance Act, 38 U.S.C. 4212.** Companies with a federal contract or subcontract of $200,000 or more may not treat these veterans worse because of that status. They also have to reach out to them, and that is why the question appears on job applications.

The name of the law misleads people. It is not limited to Vietnam veterans, and "protected" does not mean a guaranteed job. The Labor Department's Office of Federal Contract Compliance Programs (OFCCP) enforces it.

One condition comes first: you served on active duty and were released under conditions other than dishonorable. The rule excludes only a dishonorable discharge, so a general discharge is no problem. An other than honorable discharge is less certain, because VA can treat such service as dishonorable for its own benefits. See the [types of military discharge](/study-guides/military-standards/types-of-military-discharge) for the differences.

## Who counts as a protected veteran?

You count if one line of this table fits. You can be in several categories at once, and many people are: anyone released from active duty in the last three years served in the Persian Gulf War period, which is still open, so two categories fit at the same time.

{{figure:diagram}}

| Category | The test in plain words | How long it lasts | What proves it |
|---|---|---|---|
| Disabled veteran | You are entitled to VA disability compensation, or you were released because of a service-connected disability | As long as the entitlement lasts; a disability discharge is permanent | VA award letter or DD Form 214 |
| Recently separated veteran | Released from active duty within the last three years | Three years from the release date | DD Form 214 |
| Active duty wartime or campaign badge veteran | Active duty in a period of war, or in a campaign with an authorized badge | For life | Service dates or badge on DD Form 214 |
| Armed Forces Service Medal veteran | Took part in an operation for which this medal was awarded | For life | Medal on DD Form 214 |

The disability line has no minimum rating. Compensation starts at 10 percent, and our [VA math calculator](/study-guides/veterans-benefits/va-math-calculator) shows how several ratings combine. The Armed Forces Service Medal covers operations without expected combat, such as the Bosnia missions, relief after Hurricanes Katrina and Rita, and the COVID-19 response. The Defense Department keeps the list of approved operations, and the medal on your DD Form 214 is what counts. Do not confuse it with the National Defense Service Medal, which does not count.

{{product:highlighters}}

## What does "I am not a protected veteran" mean on a job application?

It means that none of the four categories fits you, either because you never served or because your service falls outside them. It does not say that you are not a veteran. The official sample form for the stage before a job offer has only two lines, and neither asks for a category.

| When you are asked | Lines on the Labor Department's sample form | Tick it when |
|---|---|---|
| Before an offer | I identify as one or more of the classifications of protected veteran | At least one category fits |
| Before an offer | I am not a protected veteran | No category fits, or you never served |
| After an offer, before the first day | Four boxes, one for each category; choose all that apply | You want to name the categories |
| After an offer, before the first day | I am a protected veteran, but I choose not to self-identify the classifications | You prefer not to say which |
| After an offer, before the first day | I am not a protected veteran | No category fits |

Many online forms add "I do not wish to answer." That is fine too, because the rule makes the answer voluntary. Your reply is kept confidential, and the employer uses it to measure its outreach and to file a yearly count, the VETS-4212 report, by September 30.

## Which veterans are not protected?

Veterans whose whole active duty fell between two periods of war are the main group left out. We compared the war periods in 38 U.S.C. 101 with the list of campaign and expeditionary medals that the Office of Personnel Management keeps, and three gaps remain.

| Active duty only between | Without a badge, medal or disability | Service in the gap that can still count as a campaign |
|---|---|---|
| January 1, 1947 and June 26, 1950 | Not protected | Occupation duty in Germany, Austria, Berlin or Japan |
| February 1, 1955 and August 4, 1964 | Not protected, unless you served in Vietnam from November 1, 1955 | Lebanon 1958, Taiwan Straits, Cuba 1962-63, Berlin, Korea |
| May 8, 1975 and August 1, 1990 | Not protected | Lebanon 1983-87, Grenada 1983, El Salvador from 1981, Panama 1989-90, Berlin, Korea |

The Berlin occupation period runs from 1945 to October 2, 1990, so it reaches across all three gaps. The Korea Defense Service Medal covers duty in Korea since July 28, 1954 and reaches across the last two.

Two more details are easy to miss. Congress moved the start of the Vietnam era for service in Vietnam from February 28, 1961 to November 1, 1955 in January 2021, and the Labor Department's infographic from 2016 still prints the old date. And a dishonorable discharge closes every category, though an [upgraded discharge](/study-guides/government-civics/authority-to-upgrade-a-discharge-is-approved-by-what-authority) can open them again.

## Is a protected veteran the same as veterans' preference?

No. Protected veteran status is about private companies and other organizations with federal contracts. Veterans' preference is about federal jobs, adds 5 or 10 points or a place ahead of others, and has narrower dates. You can have one without the other.

| Question | Protected veteran | Veterans' preference |
|---|---|---|
| Who applies it? | Federal contractors | Federal agencies |
| Law | 38 U.S.C. 4212, 41 CFR part 60-300 | 5 U.S.C. 2108 |
| What is a "war"? | OFCCP points to the periods of war in 38 U.S.C. 101 | Only declared wars, the last being World War II, plus set date ranges |
| Served 2015 to 2019, no deployment, no disability | Protected | No preference |
| Armed Forces Service Medal | Counts | Does not count |
| Discharge | Other than dishonorable | Honorable or general |
| Effect | No discrimination, plus outreach | Extra points or rank in hiring |

If you already work for the government, the preference code is printed on your [SF-50](/study-guides/government-civics/sf-50).

## What does protected veteran status do for you?

It gives you a right to equal treatment, a head start on job news and a place to complain. A covered contractor must list its openings with the state employment service, where protected veterans can get priority referrals. It must also provide reasonable accommodation for a disabled veteran unless that causes undue hardship.

If you think a contractor turned you down because of your status, you can file a complaint with OFCCP within 300 days. You need a copy of your DD Form 214 and, for a disability, a VA award letter updated within the last year. Keep both where you can reach them.

{{product:fireproof-box}}

## What changed in 2025 and 2026?

The four categories, the self-identification question and the ban on discrimination all stayed. The Labor Department's final rule of August 21, 2026, in force since September 21, 2026, was mostly technical:

- **Contract threshold:** $200,000 instead of $150,000, effective October 1, 2025. Fewer contractors are covered.
- **Affirmative action program:** still required for contractors with 50 or more employees and a contract of $200,000 or more.
- **Executive Order 11246:** revoked on January 21, 2025, and its references were taken out of the veteran rules. That order dealt with race and sex, not veterans.
- **Disability question:** a separate rule of the same day ended the general disability self-identification form under Section 503. The veteran question is a different form and continues.

For other federal workplace and records topics, see the [government and civics guides](/study-guides/government-civics).

{{figure:infographic}}

## Sources

- [41 CFR part 60-300, including 60-300.2 definitions, 60-300.42 self-identification, 60-300.61 complaints and Appendix B sample form](https://www.ecfr.gov/current/title-41/part-60-300)
- [Federal Register, August 21, 2026, final rule on the VEVRAA regulations (2026-17116)](https://www.federalregister.gov/d/2026-17116)
- [38 U.S.C. 4212, veterans' employment emphasis under federal contracts](https://www.law.cornell.edu/uscode/text/38/4212)
- [38 U.S.C. 101, periods of war and active duty](https://www.law.cornell.edu/uscode/text/38/101)
- [41 CFR part 61-300, VETS-4212 report](https://www.ecfr.gov/current/title-41/part-61-300)
- [OFCCP, Am I a Protected Veteran? infographic, revised September 2016 (university copy)](https://ap.washington.edu/wp-content/uploads/ofccp-protected-veteran-infographic.pdf)
- [OPM, Vet Guide for HR Professionals, with the campaign and expedition list](https://www.opm.gov/policy-data-oversight/veterans-services/vet-guide-for-hr-professionals/)
- [Crowell & Moring, summary of the three OFCCP rules of August 21, 2026](https://www.crowell.com/en/insights/client-alerts/ofccp-completes-overhaul-of-federal-contractor-compliance-framework-three-final-rules-rescind-eo-11246-regulations-narrow-section-503-affirmative-action)

General information, not legal advice. An accredited Veterans Service Organization representative helps with VA papers for free. Last checked: January 1, 2027.
