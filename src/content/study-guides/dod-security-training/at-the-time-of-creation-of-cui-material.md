---
title: "At the Time of Creation of CUI Material: What Must Be Determined"
slug: "at-the-time-of-creation-of-cui-material"
subject: "dod-security-training"
volume: 1600
answer: "At the time of creation of CUI material, the authorized holder is responsible for determining the CUI category, CUI markings and dissemination instructions. DoDI 5200.48, paragraph 3.6.a, sets the duty. In practice you pick the category from the CUI Registry, put CUI at the top and bottom of each page, and name the control on the first-page designation indicator."
updated: "2027-01-18"
publishAt: "2027-01-18T21:31:00.000Z"
metaTitle: "At the Time of Creation of CUI Material: Exam Answer"
metaDescription: "At the time of creation of CUI material, the authorized holder determines the CUI category, markings and dissemination instructions. Build the block here."
products: ["highlighters", "privacy-screen", "cross-cut-shredder"]
figures:
  diagram: {alt: "Three things decided at the creation of CUI material: the CUI category, the CUI markings and the dissemination instructions, with a table showing why Registry designations, downgrading instructions and destruction instructions are wrong answers", caption: "The three decisions made at creation, and why the look-alike options fail. Sources: DoDI 5200.48 para 3.6.a; 32 CFR Part 2002.", width: 1600, height: 900}
  infographic: {alt: "Infographic for the creation of a CUI document: six decisions before you share it, three of them named in the exam answer; a six-step ten-minute routine; a sample DoD designation indicator block for a practice memo; what to decide now and what can wait; four errors to avoid while drafting", caption: "A ten-minute routine for a new CUI document, with a sample block. The minutes are our own pacing, not an official limit.", width: 1200, height: 3432}
widget:
  type: "fill-builder"
  placement: "top"
  caption: "Built from the DoD Mandatory CUI Training marking lesson, DoDI 5200.48, the NARA dissemination control list and DTIC's marking guide, checked December 25, 2026."
  props: {"title": "Build a CUI designation indicator block", "prompt": "Fill in each line to see the DoD markings for a practice document.", "fields": [{"id": "component", "label": "DoD Component", "placeholder": "DoD Component", "help": "The first line of the block. Letterhead that names the Component can replace it.", "options": [{"label": "Department of the Army", "text": "Department of the Army"}, {"label": "Department of the Navy", "text": "Department of the Navy"}, {"label": "U.S. Marine Corps", "text": "U.S. Marine Corps"}, {"label": "Department of the Air Force", "text": "Department of the Air Force"}, {"label": "U.S. Space Force", "text": "U.S. Space Force"}, {"label": "Defense Logistics Agency", "text": "Defense Logistics Agency"}, {"label": "Defense Counterintelligence and Security Agency", "text": "Defense Counterintelligence and Security Agency"}, {"label": "Other: use a placeholder", "text": "[your DoD Component]"}, {"label": "Letterhead already shows it", "text": "(shown in letterhead)"}]}, {"id": "office", "label": "Office that decided it is CUI", "placeholder": "office symbol or title", "help": "An office, not a person. Practice with something like Office A."}, {"id": "category", "label": "CUI category", "placeholder": "category code", "help": "Every category in the document goes on this line. In DoD the SP- prefix is left off.", "options": [{"label": "General Privacy", "text": "PRVCY"}, {"label": "Personnel Records", "text": "PERS"}, {"label": "Military Personnel Records", "text": "MIL"}, {"label": "Health Information", "text": "HLTH"}, {"label": "Budget", "text": "BUDG"}, {"label": "Budget and General Privacy together", "text": "BUDG, PRVCY"}, {"label": "Operations Security", "text": "OPSEC"}, {"label": "Physical Security", "text": "PHYS"}, {"label": "Information Systems Vulnerability Information", "text": "ISVI"}, {"label": "Source Selection", "text": "SSEL"}, {"label": "General Procurement and Acquisition", "text": "PROCURE"}, {"label": "Controlled Technical Information", "text": "CTI"}, {"label": "Export Controlled", "text": "EXPT"}, {"label": "Technical and export-controlled together", "text": "CTI, EXPT"}]}, {"id": "control", "label": "Distribution or dissemination control", "placeholder": "one control, or N/A", "help": "CTI and Export Controlled take a distribution statement. Other categories take a limited dissemination control, or N/A when none applies.", "options": [{"label": "None applies", "text": "N/A"}, {"label": "Federal employees only", "text": "FED ONLY"}, {"label": "Federal employees and contractors", "text": "FEDCON"}, {"label": "No contractors", "text": "NOCON"}, {"label": "U.S. citizens only", "text": "NOFORN"}, {"label": "Only people on an attached list", "text": "DL ONLY"}, {"label": "Distribution Statement B: U.S. Government agencies", "text": "Distribution Statement B"}, {"label": "Distribution Statement C: agencies and their contractors", "text": "Distribution Statement C"}, {"label": "Distribution Statement D: DoD and U.S. DoD contractors", "text": "Distribution Statement D"}, {"label": "Distribution Statement E: DoD Components only", "text": "Distribution Statement E"}, {"label": "Distribution Statement F: only as the controlling office directs", "text": "Distribution Statement F"}]}, {"id": "poc", "label": "Point of contact", "placeholder": "phone number or office mailbox", "help": "Use an office mailbox placeholder here, not a real address."}, {"id": "portion", "label": "Portion marks", "placeholder": "used or not used", "help": "Optional for unclassified DoD documents. If you mark one portion, mark them all.", "options": [{"label": "Not used", "text": "Not used"}, {"label": "Used", "text": "(CUI) or (U) at the start of every portion"}]}, {"id": "decontrol", "label": "When control ends", "placeholder": "date or event", "help": "An event has to be something any holder can foresee and verify.", "options": [{"label": "On a fixed date", "text": "On [date]"}, {"label": "When the contract award is announced", "text": "When the contract award is publicly announced"}, {"label": "When the budget is published", "text": "When the budget is officially published"}, {"label": "When the operation or exercise ends", "text": "When [named event] ends, confirmed by the POC"}, {"label": "Not known yet", "text": "[settle with your CUI program office]"}]}], "output": ["TOP AND BOTTOM OF EVERY PAGE", "CUI", "", "FIRST PAGE, LOWER RIGHT CORNER", "Controlled by: {component}", "Controlled by: {office}", "CUI Category: {category}", "Distribution/Dissemination Control: {control}", "POC: {poc}", "", "YOUR WORKING NOTES (not part of the block)", "Portion marks: {portion}", "Decontrol date or event: {decontrol}"], "resultLabel": "Your practice markings", "warning": "Practice only. Use placeholders, and do not type real CUI, real names or real mailboxes here.", "footnote": "Five-line layout from DoDI 5200.48. The December 2024 DoD marking guide puts the Component and office on one line. Your CUI program office decides the category and control for real documents."}
faq:
  - q: "What does at the time of creation mean for CUI?"
    a: "It means while you are making the document, before you send or save it for others. A new memo, a slide, an email and a summary built from someone else's CUI all count as creation. If CUI was never marked, 32 CFR 2002.20(a)(5) says the agency must mark it before sharing it."
  - q: "Who is the authorized holder at the time of creation?"
    a: "The person creating the document. DLA's marking guidance says the same thing in plainer words: the originator decides, when the document is created, whether its content falls into a CUI category. No original classification authority is involved, because CUI is unclassified and its categories come from the CUI Registry."
  - q: "Do you have to portion mark CUI when you create it?"
    a: "Not on an unclassified DoD document. The DoD course calls portion marks optional there, but if you use them you must mark every portion, with (CUI) or (U). The federal rule permits and encourages portion marking. Portion marks are required when CUI sits in a classified document."
  - q: "What if the CUI came from another office's document?"
    a: "Keep the original controls. Your new document needs its own banner and designation block, and it lists every category it contains. If it carries a dissemination control, the DoD course says to contact the originator before you pass a portion on. Only the designating agency may add a new limited dissemination control."
  - q: "Does a contractor decide the CUI category at creation?"
    a: "A contractor follows the contract. ISOO Notice 2026-07 says agencies must tell the prime contractor which Government information is CUI and how to identify contractor-developed information as CUI, along with marking rules. If your contract is silent, ask the contracting officer before you mark or share anything."
  - q: "What happens if you skip the marking at creation?"
    a: "The information is still CUI and still has to be protected, but the next reader may not know it. 32 CFR 2002.20(a)(7) says a missing marking does not excuse a holder from the handling rules. Fix it by adding the markings and telling everyone who already received a copy."
---
## At the time of creation of CUI material, the authorized holder is responsible for determining what?

**The CUI category, CUI markings and dissemination instructions.** The answer follows DoDI 5200.48, paragraph 3.6.a: the authorized holder decides, when the document is created, whether the information falls into a CUI category, and if it does, applies the markings and dissemination instructions.

The wrong options look close on purpose. These are the pieces that circulate in study sets:

| Option or fragment | Correct? | Why |
|---|---|---|
| **CUI category, CUI markings and dissemination instructions** | **Yes** | All three are decided by the person creating the document |
| CUI category, CUI Registry designations and CUI downgrading instructions | No | The National Archives decides what is in the Registry, and downgrading applies to classified information |
| CUI labeling and destruction instructions | No | It skips the category, and destruction comes at the end of the document's life |

This question asks *what* is determined. A sister question asks *who* does it; our page on [who is responsible for applying CUI markings](/study-guides/government-civics/who-is-responsible-for-applying-cui-markings-and-dissemination) covers that one.

## What should you decide in the first ten minutes of a new document?

Six things, in this order: what kind of information it is, which category, whose CUI it is, who may receive it, how it is marked and when control ends. The order matters, because each answer feeds the next. The minutes below are StudyDex's pacing for practice, not an official limit.

{{figure:diagram}}

| Minute | Decide | Check | Write down |
|---|---|---|---|
| 0 to 2 | Is it Government information that is neither classified nor public? | 32 CFR 2002.4(h) | If classified, stop and follow the classification rules |
| 2 to 5 | Which Registry category fits? | CUI Registry, then the DoD CUI Registry | The code, such as PRVCY |
| 5 to 6 | Is this your office's CUI, or did you copy it from someone else's document? | The source document's block | The original controls; if there is an LDC, ask the originator before you pass a portion on |
| 6 to 7 | Who may receive it? | The LDC list, or a distribution statement | One control, or N/A |
| 7 to 9 | Banner, footer and designation block | DoD marking guidance | CUI top and bottom, block on page 1 |
| 9 to 10 | When does control end? | 32 CFR 2002.20(e) | A date or an event |

If minute 2 to 5 gives you nothing, the document is not CUI. E.O. 13556 says that when there is significant doubt about whether information should be CUI, it should not be designated. Our list of [30 examples of CUI](/study-guides/dod-security-training/examples-of-cui) shows how ordinary documents map to codes.

Color helps on a printed practice memo: one color for each category, so you can see which paragraphs share a code.

{{product:highlighters}}

## What goes in the designation indicator block at creation?

The block names who controls the CUI, what kind it is, who may have it and whom to call. In DoD it sits in the lower right corner of the first page or cover. The builder at the top of this page lays it out line by line.

| Line | Filled in for a practice memo | Common mistake |
|---|---|---|
| Controlled by (Component) | Department of the Army | Repeating it when the letterhead already shows it |
| Controlled by (office) | Office A | Naming a person instead of an office |
| CUI Category | BUDG, PRVCY | Listing only the main category |
| Distribution/Dissemination Control | N/A | Writing both an LDC and a distribution statement |
| POC | Office mailbox | A personal mailbox that dies when someone moves |

DoDI 5200.48 uses these five lines. DoD's December 2024 marking guide puts the Component and the office on one line, which makes four. Two details save rework. The DoD course tells users to write the words "Distribution Statement B" on the control line, and an example in the course uses "N/A" when no control applies.

The banner itself needs no decision in DoD: it is [the word CUI and nothing else](/study-guides/dod-security-training/correct-banner-marking-for-unclassified-documents-with-cui). Categories belong in a banner only under the federal format, which our [CUI Basic vs CUI Specified](/study-guides/dod-security-training/cui-basic-vs-cui-specified) guide builds for you.

## Which decisions can wait, and which are not yours?

Category, markings and dissemination cannot wait, because the document may be shared the moment it exists. Other choices belong to a later stage, and a few never belong to the author.

| Decide now | Can wait | Not your call |
|---|---|---|
| CUI category or categories | Destruction method, until the record can be destroyed | Creating a new CUI category (National Archives) |
| Banner, footer and designation block | Public release review, until someone wants to release it | Adding an LDC to another agency's CUI (32 CFR 2002.16(b)(4)) |
| Dissemination control or distribution statement | A cover sheet, which is optional unless your agency requires it | Waiving a marking rule (senior agency official) |
| Which approved system you draft on | Archiving, which follows the records schedule | Marking CUI to hide a mistake: nobody may (32 CFR 2002.20(a)(6)) |

If you are unsure about a dissemination control, check your agency's policy. If you still have significant doubt after that, 32 CFR 2002.16(b)(4) says to leave the control off.

## Do drafts and working papers need CUI markings?

Yes. Working papers that contain CUI are marked like a finished product (32 CFR 2002.20(k)). "Draft" is not a substitute: it is an administrative marking that says nothing about control. CUI that nobody has marked yet still has to be protected (32 CFR 2002.20(a)(7)).

The drafting tool counts too. ISOO Notice 2026-01, issued March 30, 2026, prohibits agency personnel from entering CUI into AI systems that are internet-enabled, connected to outside infrastructure or not up to CUI protection standards. Pasting a paragraph into a public chatbot to "clean it up" is a disclosure problem, not a shortcut.

Your screen is the other weak spot while you write. A privacy filter narrows the viewing angle for people beside you; it does not make a place or a laptop approved for CUI work.

{{product:privacy-screen}}

## When do you set a decontrol date for new CUI?

At creation, whenever you can. 32 CFR 2002.20(e) asks for a specific decontrolling date or event with all CUI where feasible. ISOO Notice 2026-07, issued September 2, 2026, tells agencies to include one with all CUI and does not repeat the words "where feasible."

An event must be something any holder can foresee and verify, such as the public announcement of a contract award. Once the date passes, holders may treat that CUI as decontrolled with no further review. The DoD block has no line for this, so follow your component's instructions on where to record it. Ending control early is a separate decision; see [who can decontrol CUI](/study-guides/dod-security-training/who-can-decontrol-cui).

The other course answers are in our [DoD security training guides](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [DoDI 5200.48, Controlled Unclassified Information (CUI), March 6, 2020](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/520048p.PDF), paragraphs 3.4 and 3.6.a
- [DoD Mandatory CUI Training (DCSA)](https://securityawareness.dcsa.mil/cui/index.html), marking and dissemination lessons
- [DoD CUI Marking Guide, December 2024](https://www.dcsa.mil/Portals/128/Documents/CTP/CUI/DoD%20CUI%20Marking%20Guide%20DEC%202024.pdf)
- [32 CFR 2002.20, Marking](https://www.ecfr.gov/current/title-32/section-2002.20) and [32 CFR 2002.16, Accessing and disseminating](https://www.ecfr.gov/current/title-32/section-2002.16) (eCFR)
- [Executive Order 13556, Controlled Unclassified Information](https://www.federalregister.gov/documents/2010/11/09/2010-28360/controlled-unclassified-information)
- [ISOO Notice 2026-07, Implementation of the CUI Program (September 2, 2026)](https://www.archives.gov/files/isoo/notices/isoo-notice-2026-07-executive-agent-guidance-on-implementation-of-cui-program-508.pdf)
- [ISOO Notice 2026-01, Responsible Use of CNSI and CUI with AI (March 30, 2026)](https://www.archives.gov/files/isoo/notices/isoo-notice-2026-01-responsible-use-of-cnsi-and-cui-with-ai-508.pdf)
- [DTIC, Guide to Marking Documents: distribution statements](https://discover.dtic.mil/wp-content/uploads/2023/02/GuideToMarkingDocuments_2023.pdf)
- [DLA PGI 53.9000, CUI Marking (acquisition.gov)](https://www.acquisition.gov/dlad/pgi-53.9000-controlled-unclassified-information-cui-marking.)

Last checked: December 25, 2026.
