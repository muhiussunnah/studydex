---
title: "CUI Basic vs CUI Specified: What's the Difference (and How to Mark Each)"
slug: "cui-basic-vs-cui-specified"
subject: "dod-security-training"
volume: 18100
answer: "CUI Basic is Controlled Unclassified Information whose law, regulation, or government-wide policy sets no special handling rules, so the uniform rules in 32 CFR Part 2002 apply. CUI Specified is CUI whose authority spells out its own handling or dissemination controls. Specified is different, not higher. Federal banners must list every Specified category with an SP- prefix, such as CUI//SP-EXPT."
updated: "2026-12-15"
publishAt: "2026-12-15T00:00:00.000Z"
metaTitle: "CUI Basic vs CUI Specified: Differences and Markings"
metaDescription: "What is CUI Basic? CUI whose law sets no special handling rules. CUI Specified has its own rules and must show SP- in the banner, e.g. CUI//SP-EXPT."
products: ["privacy-screen", "cross-cut-shredder", "fireproof-box", "cac-reader"]
figures:
  diagram: {alt: "Side-by-side comparison of CUI Basic and CUI Specified: what the authority says, how you handle it, the federal banner, and who sets the rules, plus the Registry split of 59 Basic-only, 29 Specified-only and 27 mixed categories", caption: "CUI Basic vs CUI Specified at a glance. Category counts are our tally of the NARA CUI Registry, checked December 15, 2026.", width: 1600, height: 900}
  infographic: {alt: "Infographic: 56 of 115 CUI Registry categories have a Specified authority; the anatomy of a federal CUI banner; a five-step Basic or Specified decision path; the same export-controlled memo marked under federal and DoD rules; and worked banner examples", caption: "How to read and build a CUI marking, from the CUI Marking Handbook, 32 CFR 2002.20 and DoDI 5200.48.", width: 1200, height: 3852}
widget:
  type: "cui-marking-builder"
  placement: "top"
  caption: "Builds a banner and portion marking from the CUI Registry rules. Always follow your agency's own marking guide."
faq:
  - q: "Is CUI Specified more sensitive than CUI Basic?"
    a: "No. ISOO's CUI Marking Handbook says Specified is not a higher level of CUI, only different. The difference is that the law or regulation behind Specified information sets its own handling or dissemination rules, which you must follow on top of, or instead of, the uniform Basic controls."
  - q: "What does SP- mean in a CUI marking?"
    a: "SP- marks a CUI Specified category. In a federal banner such as CUI//SP-CTI, the SP- prefix tells every reader that the document carries information with extra or different handling rules set by its authority. Basic category markings never carry the prefix."
  - q: "Can the same CUI category be both Basic and Specified?"
    a: "Yes. Many categories list several authorities, and only some are Specified. Export Controlled is Basic under 50 U.S.C. 4614(c) but Specified under 15 CFR 736, Supplement No. 2. Of the 115 Registry categories we counted, 27 have both Basic and Specified authorities."
  - q: "Do I have to put CUI Basic categories in the banner?"
    a: "Not under the federal rule. 32 CFR 2002.20(b)(2) makes category markings mandatory only for CUI Specified. Your agency's CUI Senior Agency Official may require Basic markings too, and then all of them go in the banner after the Specified ones."
  - q: "Does DoD use CUI//SP- banner markings?"
    a: "Not on unclassified documents. DoDI 5200.48 requires a generic CUI at the top and bottom of each page, and the DoD CUI Program tells users not to add categories or limited dissemination controls to banner lines. Categories go on the CUI Category line of the designation indicator block instead."
  - q: "Is FOUO still a valid marking?"
    a: "No. 32 CFR 2002.20(a) requires agencies to stop using legacy markings such as FOUO. DoDI 5200.48 does not require DoD to re-mark legacy documents while they stay under DoD control, but any new document that contains CUI must be marked as CUI."
  - q: "Where can I check whether a category is Basic or Specified?"
    a: "In the NARA CUI Registry at archives.gov/cui. Each category page has an authority table that labels every law, regulation, or policy as Basic or Specified and shows its banner marking. The DoD CUI Registry at dodcui.mil mirrors it and adds DoD guidance."
---
## What is CUI Basic?

**CUI Basic is the default kind of Controlled Unclassified Information: CUI whose underlying law, regulation, or government-wide policy does not set out specific handling or dissemination controls.** (That three-part authority test is what makes information CUI in the first place; see [information may be CUI in accordance with](/study-guides/dod-security-training/information-may-be-cui-in-accordance-with).) Because that authority is silent, you protect the information with one uniform set of rules from 32 CFR Part 2002 and the NARA CUI Registry. Under 32 CFR 2002.14(b)(1), the Basic standards apply to all CUI unless the Registry annotates it as Specified.

The definition sits in 32 CFR 2002.4(j), part of the rule ISOO published on September 14, 2016 to implement Executive Order 13556 (November 4, 2010). In practice, the Basic baseline means you:

- Work with CUI in a controlled environment and reasonably ensure unauthorized people cannot access it, see it, or overhear it (2002.14(c)(1)-(2)).
- Keep it under your direct control, or behind at least one physical barrier, when you are outside a controlled environment (2002.14(c)(3)).
- Process it on federal systems rated at no less than the moderate confidentiality impact level (2002.14(g)); contractor systems use NIST SP 800-171 (2002.14(h)(2)).
- Destroy it so it is "unreadable, indecipherable, and irrecoverable" (2002.14(f)(2)), and only once your agency no longer needs it and NARA records schedules allow it (2002.14(f)(1)), which is why CUI goes through a [records management review](/study-guides/it-cybersecurity/cui-documents-must-be-reviewed-according-to-which-procedures) first.

If you open CUI on a laptop at home or while traveling, the rule against unauthorized people observing it still applies; a screen privacy filter narrows who can see the display, but your agency's telework policy decides where you may work with CUI at all.

{{product:privacy-screen}}

Common Basic examples: Privacy Act records (5 U.S.C. 552a(b) is listed as a Basic authority under General Privacy), HIPAA Privacy Rule records (45 CFR 164.502(a) under Health Information), Operations Security, Physical Security, General Law Enforcement and Legal Privilege.

For paper CUI, your agency names the approved destruction method, drawn from NIST SP 800-88 or the methods approved for classified information. A cross-cut shredder is a common office example, not an authorization; check that your agency's method lists it.

{{product:cross-cut-shredder}}

## What is CUI Specified?

**CUI Specified is CUI whose authorizing law, regulation, or government-wide policy contains specific handling controls that differ from CUI Basic, as defined in 32 CFR 2002.4(r).** The CUI Registry flags those authorities. Specified is not a higher level of CUI; the CUI Marking Handbook calls it "simply different." Where the specific authority is silent on a point, the Basic rules fill the gap.

Under 2002.14(a)(4), you follow the procedures in the underlying authority as well as the general CUI rules. Real Specified authorities from the Registry:

- **Controlled Technical Information (CTI):** DFARS 252.204-7012.
- **Federal Taxpayer Information (TAX):** 26 U.S.C. 6103 and IRS Publication 1075.
- **Sensitive Security Information (SSI):** 49 CFR Part 1520 and 49 CFR Part 15.
- **Budget (BUDG):** OMB Circular A-11, section 22.1.

The twist that trips people up: Specified attaches to the authority, not always to the whole category. Export Controlled (EXPT) is Basic when it rests on 50 U.S.C. 4614(c), but Specified when it rests on 15 CFR 736, Supplement No. 2 or 42 U.S.C. 2077(a). The Handbook's rule is direct: if the authority that applies to your information is listed as Specified, you mark and handle it as Specified.

{{figure:diagram}}

## How do you know if a category is Basic or Specified?

**Look up the category in the NARA CUI Registry and read its authority table: every law, regulation, or policy is labeled Basic or Specified, with the banner marking it requires.** If the authority behind your information is labeled Specified, you have CUI Specified. Our count of the Registry on December 15, 2026 found 59 categories that are Basic only, 29 that are Specified only and 27 that have both.

That count covers 115 categories. It leaves out 9 provisional categories and the 2 NATO categories, which are marked under US Security Authority for NATO Instruction 1-07. The table shows how common categories break down:

| Category | Marking | Registry lists |
|---|---|---|
| Controlled Technical Information | CTI | Specified only |
| Export Controlled | EXPT | Basic and Specified |
| General Privacy | PRVCY | Basic and Specified |
| Health Information | HLTH | Basic and Specified |
| General Proprietary Business Information | PROPIN | Basic and Specified |
| Source Selection | SSEL | Basic and Specified |
| Federal Taxpayer Information | TAX | Specified only |
| [Operations Security](/study-guides/dod-security-training/what-is-opsec) | OPSEC | Basic only |
| Physical Security | PHYS | Basic only |
| Legal Privilege | PRIVILEGE | Basic only |

Use this decision path for any item:

1. Is it unclassified information that a law, regulation or government-wide policy requires or permits you to protect? If not, it is not CUI.
2. Find its category in the Registry.
3. Find the specific authority that applies to your information.
4. Specified: add the SP- category marking to the banner and follow that authority's rules. Basic: the banner can stay "CUI" unless agency policy requires the category.
5. Add a limited dissemination control only if the designating agency approves one.

## What is the correct banner marking for unclassified documents with CUI?

**The exam-correct answer is "CUI."** DoDI 5200.48 (March 6, 2020), paragraph 3.4.a, requires at minimum the acronym "CUI" in the banner and footer of unclassified DoD documents. The federal rule, 32 CFR 2002.20(b)(1), lets agencies use either "CUI" or the word "CONTROLLED," and DoD uses CUI.

Why the other common choices are wrong:

- **UNCLASSIFIED//CUI or U//CUI:** DoDI 5200.48 paragraph 3.4.b(1) says there is no requirement to add the "U" to the banner as was done with U//FOUO.
- **UNCLASSIFIED//FOUO:** FOUO is a legacy marking. 32 CFR 2002.20(a)(1) requires agencies to stop using it.
- **CONTROLLED UNCLASSIFIED INFORMATION, spelled out:** the control marking may be only "CUI" or "CONTROLLED" (2002.20(b)(1)(i)).
- **CUI//SP-CTI on a DoD document:** that is the federal format. DoD banners stay "CUI" and list CTI in the designation indicator.

## How do you mark CUI Basic and CUI Specified?

**A federal banner reads CUI, then a double slash, then the category markings (every Specified one with SP-, alphabetized, followed by any Basic ones your agency uses, also alphabetized), then a double slash and the limited dissemination controls in alphabetical order.** Items in the same group take a single slash. Use the marking builder above to assemble a banner and matching portion mark for your categories.

These rules come from the CUI Marking Handbook and 32 CFR 2002.20. Worked examples:

| What the document holds | Federal banner | Portion mark | DoD banner |
|---|---|---|---|
| Privacy Act data only (Basic) | CUI | (CUI) | CUI |
| Controlled Technical Information | CUI//SP-CTI | (CUI//SP-CTI) | CUI |
| EAR export data, no foreign release | CUI//SP-EXPT//NOFORN | (CUI//SP-EXPT//NF) | CUI |
| Tax data plus privacy data, agency uses Basic markings | CUI//SP-TAX/PRVCY | (CUI//SP-TAX/PRVCY) | CUI |
| Specified health and privacy data, federal staff only | CUI//SP-HLTH/SP-PRVCY//FED ONLY | (CUI//SP-HLTH/SP-PRVCY//FED ONLY) | CUI |

Three more rules finish the job:

- **Portion marks** are optional unless your agency requires them (2002.20(f)(1)). Once you use them, mark every portion, with (U) on uncontrolled ones, and note that category marks inside portions are optional for Basic.
- **Designation indicator:** every CUI document must show who designated it, through letterhead or a "Controlled by" line on the first page (2002.20(d)). The [authorized holder who creates the document](/study-guides/government-civics/who-is-responsible-for-applying-cui-markings-and-dissemination) applies these markings.
- **Warning statements** that a Specified authority requires go on the document, but never inside the banner or portion marks (2002.20(b)(2)(iii)).

The Registry adds that only the designating agency may apply limited dissemination controls; other holders need its approval.

## How does DoD mark CUI Basic and Specified?

**DoD does not show Basic or Specified in the banner at all: every page carries only "CUI" at the top and bottom, and all categories go on the "CUI Category" line of the designation indicator block on the first page.** DoDI 5200.48, the [instruction that implements the DoD CUI Program](/study-guides/dod-security-training/what-dod-instruction-implements-the-dod-cui-program), says in paragraph 3.4.g that DoD makes no required distinction between Basic and Specified during its phased implementation.

Paragraph 1.2.e adds that DoD Components do not have to use the terms Basic or Specified for now, and that the USD(I&S) will issue the terms and marking rules in future guidance. The DoD CUI Program site tells users not to add categories or LDCs to banner lines. Per paragraph 3.4.f, the designation indicator block lists:

1. Controlled by: the DoD Component (omit if letterhead shows it).
2. Controlled by: the office making the determination.
3. CUI Category: every category in the document.
4. Distribution statement or limited dissemination control. The DoD CUI Program says to use one or the other, never both.
5. POC: a name with phone number, or an office mailbox.

DoD portion marks are simply (CUI) and (U). Contractors can put their company name and office on the "Controlled by" line. In classified DoD documents, CUI portions are marked (CUI) and "CUI" stays out of the banner (paragraph 3.4.c).

DoD's telework FAQ allows taking CUI home with an SF 901 cover sheet and an opaque envelope, and says to secure it at home in a desk, file cabinet or similar place when not in use. A lockable document box is one home example; your component decides what counts as secured.

{{product:fireproof-box}}

## What are examples of CUI?

**Examples of CUI include controlled technical information, export-controlled data, Privacy Act and health records, proprietary business information, source selection data, budget estimates, law enforcement techniques and information system vulnerability details.** Each one maps to a Registry category with its own marking. Whether an example is Basic or Specified depends on the authority behind it, not on how sensitive it feels.

Concrete cases from the Registry and DoDI 5200.48:

- **CTI:** engineering drawings, specifications, technical reports and source code with a military or space application.
- **EXPT:** items on the ITAR munitions list, dual-use items under the EAR and export license applications.
- **PROPIN:** a company's trade secrets, financial data and product designs.
- **SSEL:** information prepared to evaluate bids or proposals that has not been made public.
- **ISVI:** information that could cause harm to an information system if not protected.

{{figure:infographic}}

## Sources

- [NARA CUI Registry: category list and category pages](https://www.archives.gov/cui/registry/category-list)
- [NARA CUI Registry: CUI markings](https://www.archives.gov/cui/registry/category-marking-list)
- [NARA CUI Registry: Limited Dissemination Controls](https://www.archives.gov/cui/registry/limited-dissemination)
- [ISOO CUI Marking Handbook, version 1.1](https://www.archives.gov/files/cui/documents/20161206-cui-marking-handbook-v1-1-20190524.pdf)
- [32 CFR Part 2002, Controlled Unclassified Information (eCFR)](https://www.ecfr.gov/current/title-32/subtitle-B/chapter-XX/part-2002)
- [DoDI 5200.48, Controlled Unclassified Information, March 6, 2020](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/520048p.PDF)
- [DoD CUI Program: Banner Lines](https://www.dodcui.mil/Home/Marking-Tips-for-CUI-Documents/Banner-Line/)
- [DoD CUI Program: CUI Designation Indicator Block](https://www.dodcui.mil/Home/Marking-Tips-for-CUI-Documents/CUI-designation-indicator-block/)
- [DoD CUI Program: CUI Basic vs Specified FAQ](https://www.dodcui.mil/Frequently-Asked-Questions/CUI-Basic-vs-Specified/)
- [DoD CUI Program: Telework FAQ](https://www.dodcui.mil/Frequently-Asked-Questions/Telework/)

Last checked: December 15, 2026.
