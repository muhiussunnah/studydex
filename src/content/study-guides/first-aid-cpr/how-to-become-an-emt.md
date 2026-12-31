---
title: "How to Become an EMT: Steps, Course Length and State Rules"
slug: "how-to-become-an-emt"
subject: "first-aid-cpr"
volume: 9900
publishAt: "2027-03-12T19:58:00.000Z"
updated: "2027-03-12"
answer: "To become an EMT, finish a state-approved EMT course of about 150 hours, pass a hands-on skills check and the National Registry exam, then get certified or licensed by your state. The exam costs $104 per attempt. Full time, the class fits into about 4 weeks. At 10 hours a week it takes 15. Age limits differ by state."
metaTitle: "How to Become an EMT: Steps, Hours and State Rules"
metaDescription: "To become an EMT, take a state-approved course of about 150 hours, pass the skills check and the National Registry exam, then get your state license."
products: ["bls-manual","cpr-face-shield","first-aid-kit","tourniquet"]
figures:
  diagram: {"alt":"Two part chart. The upper part shows five steps to become an EMT: read the state rules, take the course of 150 hours or more, pass the skills check, pass the National Registry exam, and get the state license. The lower part shows how many weeks 150 class hours take: 4 weeks at 40 hours a week, 8 weeks at 20, 13 weeks at 12 and 19 weeks at 8","caption":"The five steps, and how long 150 class hours last at different paces. Weeks are our own arithmetic. Sources: National EMS Education Standards 2021; National Registry of EMTs.","width":1600,"height":900}
  infographic: {"alt":"Infographic on the deadlines after an EMT course: the course counts for two years, an Authorization to Test lasts 90 days, the wait after a failed exam is 15 days and there are six tries in total; finishing on June 30, 2027 gives a card of 21 months and finishing on July 1, 2027 one of 33 months; extras in Ohio, Washington, Texas, Virginia, North Carolina and Pennsylvania; and a reminder that the state issues the license","caption":"The clocks that start when the class ends, and what six states add. Sources: National Registry EMT Candidate Handbook; state rules listed below.","width":1200,"height":3019}
widget:
  type: "formula-calculator"
  placement: "top"
  props: {"title":"Plan your EMT course and exam","prompt":"Enter the course you are looking at. You get the weeks of class, the exam budget and the date your first card runs out.","inputs":[{"id":"hours","label":"Total course hours","help":"150 is the national minimum estimate. California requires 170. Use the number on the school's page.","min":100,"max":500,"default":150,"whole":true},{"id":"week","label":"Class hours per week","help":"Add up lectures, labs and shifts. Full time is about 40, two evenings about 8.","min":2,"max":60,"default":10},{"id":"tries","label":"Exam attempts to budget for","help":"You get up to six.","min":1,"max":6,"default":2,"whole":true},{"id":"done","label":"When will the exam and the skills check both be done?","options":[{"label":"January to June 2027","value":"a"},{"label":"July to December 2027","value":"b"},{"label":"January to June 2028","value":"c"},{"label":"July to December 2028","value":"d"}]}],"results":[{"id":"weeks","label":"Weeks of class","formula":"ceil(hours / week)","decimals":0,"unit":"weeks","bands":[{"when":"week >= 30","badge":"Full-time pace","tone":"maybe","text":"Reading and skills practice come on top. Ask the school how many hours it expects outside class."},{"when":"week >= 12","badge":"Part-time pace","tone":"yes","text":"About {weeks} without breaks. Ask on which days the labs and clinical shifts take place."},{"badge":"Evening pace","tone":"yes","text":"About {weeks} without breaks. Keep skills fresh between classes, and book the exam soon after the last one."}]},{"id":"fees","label":"National Registry exam fees","formula":"tries * 104","decimals":0,"prefix":"$","note":"$104 for each attempt, as published on January 1, 2027. Tuition and the state fee are separate."},{"id":"wait","label":"Days you must wait between those attempts, in total","formula":"(tries - 1) * 15","decimals":0,"unit":"days","showIf":"tries > 1","note":"15 days after each failed exam before you may test again."},{"id":"remedial","label":"Extra training before the next attempt","formula":"if(tries >= 4, \"Needed\", \"Not needed\")","bands":[{"when":"tries >= 4","badge":"After three failed tries","tone":"no","text":"You must finish remedial education, for example a 20-credit national component or a refresher course, before attempt four."},{"badge":"Not yet","tone":"yes","text":"The rule starts after the third failed attempt."}]},{"id":"expiry","label":"Your first National Registry card runs out on","formula":"if(done == \"a\", \"March 31, 2029\", if(done == \"d\", \"March 31, 2031\", \"March 31, 2030\"))","note":"Finish from January to June and you get March 31 two years ahead. Finish from July to December and it is three years ahead. You need 40 credits, or the exam again, before that day."}],"url":"https://www.nremt.org/Document/EMT-Full-Education-Program","urlLabel":"National Registry: EMT pathway","footnote":"An estimate for planning. The school sets the timetable, the National Registry sets the exam rules, and the state sets the license rules."}
  caption: "Built from the National Registry's EMT pathway page and EMT Candidate Handbook (fee, retest rule, first expiration date) and the course length in the National EMS Education Standards 2021. Weeks are plain arithmetic."
faq:
  - q: "Can you become an EMT at 16 or 17?"
    a: "In some states. Pennsylvania certifies EMTs from 16, and Virginia lets you start the course at 16 with a parent's form. New York sets 17 by the end of the month in which the course ends. California, Texas, Illinois, Ohio, Arizona and Washington want you to be 18. The National Registry itself has no minimum age."
  - q: "Can you take the EMT course online?"
    a: "Partly. The national standards allow online and self-paced study for the theory, but the course also has skills labs, clinical experience and field experience. A course that is online from start to finish cannot cover those. Before you pay, check that the school is approved by your state EMS office, because the National Registry only accepts state-approved courses."
  - q: "What happens if you fail the National Registry EMT exam?"
    a: "You can apply again as soon as the result is posted, pay $104 again and test after 15 days. You have six attempts in total. After three failures you need remedial education before the fourth. All of it has to happen within two years of finishing the course, and remedial education does not extend that date."
  - q: "Is EMT certification the same as a license?"
    a: "No. The National Registry is a private organization, and its certificate shows that you met a national standard. The right to work comes from the state. The words confuse people because many states call their own license a \"certification\". Do not accept a shift until the state has issued its document."
  - q: "Do you need a high school diploma to be an EMT?"
    a: "It depends on the state. Texas, Illinois and Washington ask for a high school diploma or an equivalent such as the GED for the EMT level. The National Registry's requirements for the EMT exam do not mention one. Fire departments and private ambulance firms may set their own minimum, so read the job ad as well."
  - q: "How long does an EMT certification last?"
    a: "The first National Registry card runs for 21 to 33 months, because every EMT card ends on March 31. After that it is two years at a time, with 40 credits of continuing education or a new exam. State cards have their own length. Texas certifies for four years, and Pennsylvania registers for three."
---
## How do you become an EMT, step by step?

**Course, skills check, exam, state license.** In that order you go from no experience to a card that lets you work. The course and the exam follow national standards. Your state decides who may take them and what else it wants.

1. **Read your state's rules first.** Age, school diploma, background check and extra courses are state matters. The table below shows how far they differ.
2. **Get a CPR card if the school wants one.** Virginia and Pennsylvania write it into their rules. Ask for the exact course name, because [BLS and CPR are different classes](/study-guides/first-aid-cpr/bls-vs-cpr).
3. **Finish a state-approved EMT course.** It has classroom hours, skills labs, clinical time and field time.
4. **Pass the skills check.** Your state approves the test. Some states build it into the course.
5. **Pass the National Registry exam.** It is a computer test of 70 to 120 questions with a limit of two hours, taken at a test center or at home with a remote proctor. North Carolina runs its own written exam instead.
6. **Apply for the state license.** The National Registry card alone does not allow you to treat patients.

For the CPR part, the student manual is worth having early. The National Registry tells candidates to study the American Heart Association guidelines for its exam too.

{{product:bls-manual}}

## How long is the EMT course?

About 150 hours. That is the minimum the National EMS Education Standards expect, counting class, lab, clinical and field time together. The standards add that a course should end when students are competent, not when the hours run out, so some states and schools plan more.

{{figure:diagram}}

What that means in weeks depends only on the pace. This is our own arithmetic, without holidays or study time:

| Class hours per week | 150-hour course | 170-hour course (California) |
|---|---|---|
| 40, full time | 4 weeks | 5 weeks |
| 20 | 8 weeks | 9 weeks |
| 12, for example three evenings | 13 weeks | 15 weeks |
| 8, for example two evenings | 19 weeks | 22 weeks |

A fast course is not a shorter course. It is the same hours packed into fewer days, with little time to repeat a skill that did not work. If you have a job, count your free evenings before you choose the pace.

What an EMT may do with this training, and how it compares with the next levels, is in our guide to [EMT and paramedic work](/study-guides/first-aid-cpr/emt-vs-paramedic).

## What does your state add?

More than most course pages admit. The table comes from the published rules of eleven states. No two are the same, and some of the extras can stop you after you have paid for the class.

| State | Minimum age | What to know before you sign up |
|---|---|---|
| Arizona | 18 | The application asks about criminal history, and a separate rule says what blocks you |
| California | 18 | Course of at least 170 hours, with 10 documented patient contacts; background check |
| Illinois | 18 | High school diploma or equivalent; at least 125 class hours and 25 clinical hours |
| Minnesota | None | The state sets no age. Schools may set their own |
| New York | 17 | By the end of the month in which the course ends |
| North Carolina | 18 | Written exam run by the state, within 90 days of the course; you may sit it at 17 |
| Ohio | 18 | Certificates for two FEMA courses, IS-100 and IS-700 |
| Pennsylvania | 16 | Current CPR certificate |
| Texas | 18 | High school diploma or GED; National Registry certification; a state law exam; fingerprints |
| Virginia | 16 to start | CPR certification on the first day; a parent's form if you are under 18 |
| Washington | 18 | Diploma or GED, and you must already belong to a licensed ambulance or aid service |

Two of these surprise people. In Ohio you need [FEMA IS-100](/study-guides/fema-ics-nims/fema-is-100) and IS-700, which are free online courses. In Washington you cannot get certified as an individual, so find the service that will take you before you start.

Your state is not here? Use the National Registry's [list of state EMS offices](https://www.nremt.org/resources/state-ems-offices). Ask for three things: the minimum age, the list of approved courses and the application checklist.

## What deadlines start when the course ends?

Several, and they overlap. The one that hurts most is the two-year limit on the course: after it, the course no longer counts and you need a new one.

| What | How long it lasts |
|---|---|
| Your finished course | Two years, to the end of that month. A course that ended in May 2027 counts until May 31, 2029 |
| Authorization to Test | 90 days. If it runs out you pay the $104 again |
| Wait after a failed exam | 15 days from the exam |
| A passed exam or skills check | 24 months, while you finish the other one |
| Result of the exam | Usually online within two business days |
| Changing your exam date | At least one business day before, for a $30 fee |

Most people get through. The National Registry reports that 80 percent of EMT candidates passed in 2025, out of 132,934 tested. In 2021 it was 71 percent.

Book the exam in the first weeks after class. The questions lean on what you do first: the primary assessment alone is 39 to 43 percent of the exam. Our guide to [scene size-up](/study-guides/first-aid-cpr/all-of-the-following-are-components-of-scene-size-up-except) covers the step before it, which is another 15 to 19 percent.

## When does the first card expire?

On March 31, always. If you finish everything between January and June, it is the March 31 two years ahead. If you finish between July and December, it is three years ahead.

That gives a detail few schools mention. Someone who passes on June 30, 2027 has a card until March 31, 2029, which is 21 months. Someone who passes the next day has until March 31, 2030, which is 33 months. Both need the same 40 credits to renew. Do not wait months for it, but if you are choosing between the last days of June and early July, July is better.

## Is an EMT-B the same as an EMT?

Yes. EMT-B means EMT-Basic, a name NHTSA introduced in 1994. Today the level is just called EMT. The old name survives in job ads, state rules and older study books. If a book says EMT-Basic on the cover, check its year, because the skill list and the exam have both changed since then. The current exam started on April 7, 2025.

## Do firefighters need EMT training?

Often, but the department decides. Saint Paul, Minnesota, requires its firefighters to hold both National Registry and state EMT certification, and candidates are not interviewed before the city has verified it. San Diego lists an EMT certificate among its requirements too. Ask the department you have in mind whether it wants the card before you apply or trains its recruits itself.

Read the job ad before you book a class. If you are leaving the service, [SkillBridge](/study-guides/veterans-benefits/skillbridge-program) may cover civilian training during your last months in uniform.

CPR comes back in the course, the skills check and the exam. Off duty you will not have the ambulance's bag-valve-mask with you. A face shield on a keyring keeps a barrier within reach.

{{product:cpr-face-shield}}

You will find the skills behind the exam in our [first aid and CPR guides](/study-guides/first-aid-cpr).

{{figure:infographic}}

## Sources

- [National Registry of EMTs, EMT certification pathway](https://www.nremt.org/Document/EMT-Full-Education-Program)
- [National Registry of EMTs, EMT Candidate Handbook, certification process](https://www.nremt.org/Handbooks/EMT/Certification-Process)
- [National Registry of EMTs, EMT Candidate Handbook, about the examination](https://www.nremt.org/Handbooks/EMT/Cognitive-Exam)
- [National Registry of EMTs, EMR and EMT examinations](https://www.nremt.org/Pages/Examinations/EMR-and-EMT-Certification-Examinations)
- [National Registry of EMTs, data dashboard with annual pass rates](https://www.nremt.org/maps)
- [National Registry of EMTs, EMT recertification](https://www.nremt.org/EMT/Recertification)
- [National Registry of EMTs, certification and licensure](https://www.nremt.org/Document/certification_licensure)
- [NHTSA, National EMS Education Standards 2021 (copy on cbp.gov, PDF)](https://www.cbp.gov/sites/default/files/2024-09/exhibit_16_-_ems_education-standards_2021_fnl.pdf)
- State rules: [Arizona R9-25-403](https://www.law.cornell.edu/regulations/arizona/Ariz-Admin-Code-SS-R9-25-403), [California EMS regulations (PDF)](https://emsa.ca.gov/wp-content/uploads/sites/71/2024/10/California-California-EMS-Authority-Regulations-effective-January-1-2025.pdf), Illinois [515.500](https://www.law.cornell.edu/regulations/illinois/Ill-Admin-Code-tit-77-SS-515.500) and [515.530](https://www.law.cornell.edu/regulations/illinois/Ill-Admin-Code-tit-77-SS-515.530), [Minnesota program manual (PDF)](https://mn.gov/oems/assets/OEMS%20Education%20Program%20Compliance%20Manual%202025-10.14_tcm1221-672343.pdf), [New York 800.6](https://www.law.cornell.edu/regulations/new-york/10-NYCRR-800.6), [North Carolina 13P .0502](https://www.law.cornell.edu/regulations/north-carolina/10A-N-C-Admin-Code-13P-0502), [Ohio 4765-8-01](https://www.law.cornell.edu/regulations/ohio/Ohio-Admin-Code-4765-8-01), [Pennsylvania 1023.25](https://www.law.cornell.edu/regulations/pennsylvania/28-Pa-Code-SS-1023-25), [Texas 157.33](https://www.law.cornell.edu/regulations/texas/25-Tex-Admin-Code-SS-157-33), [Virginia 12VAC5-31-1503](https://law.lis.virginia.gov/admincode/title12/agency5/chapter31/section1503/), [Washington WAC 246-976-141](https://app.leg.wa.gov/wac/default.aspx?cite=246-976-141)
- [City of Saint Paul, obtaining an EMT certification](https://www.stpaul.gov/departments/human-resources/jobs/firefighter-information/obtaining-state-minnesota-emt-certificate)
- [City of San Diego, Fire-Rescue careers questions](https://www.sandiego.gov/fire/careers/faq)

Study material. The state EMS office has the last word on its own rules.

Last checked: January 1, 2027.
