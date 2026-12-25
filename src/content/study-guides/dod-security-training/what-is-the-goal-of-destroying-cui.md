---
title: "What Is the Goal of Destroying CUI? The Answer and the Right Method"
slug: "what-is-the-goal-of-destroying-cui"
subject: "dod-security-training"
volume: 6600
answer: "The goal of destroying CUI is to make it unreadable, indecipherable and irrecoverable, so the course answer is \"All of the above.\" 32 CFR 2002.14(f) sets that standard for paper and electronic copies alike. For paper in one step, that means cross-cut particles of 1 mm x 5 mm or smaller, or a disintegrator with a 3/32 inch (2.4 mm) screen."
updated: "2026-12-28"
publishAt: "2026-12-28T12:42:00.000Z"
metaTitle: "What Is the Goal of Destroying CUI? Answer and Methods"
metaDescription: "The goal of destroying CUI is to make it unreadable, indecipherable and irrecoverable. Look up the right method for paper, drives, phones, discs and cloud."
products: ["cross-cut-shredder", "micro-cut-shredder", "fireproof-box", "privacy-screen"]
figures:
  diagram: {alt: "Two routes for destroying CUI on paper: a single step with cross-cut particles of 1 mm x 5 mm or smaller or a disintegrator with a 2.4 mm screen, or a verified multi-step process that shreds coarser and then recycles into new paper, with a bar comparison of the largest particle allowed: 160 square mm for DIN P-4 against 5 square mm for CUI in one step", caption: "Two approved routes for CUI on paper, and why a P-4 shredder is not enough on its own. Sources: CUI Notice 2019-03 and DIN 66399 levels as published by HSM. The 1 mm x 5 mm = 5 sq mm figure is our arithmetic.", width: 1600, height: 900}
  infographic: {alt: "Infographic on destroying CUI: a P-4 shredder particle can be 32 times the single-step size limit; three checks before destroying anything; a table matching hard drives, solid state drives, USB drives, optical discs, copiers, microfilm and cloud storage to methods that fit and methods that do not count; and what changed between NIST SP 800-88 Rev. 1 (2014) and Rev. 2 (2025)", caption: "What each word of the standard rules out, the right method by media type, and what changed in NIST SP 800-88 Rev. 2. From 32 CFR 2002.14(f), CUI Notice 2019-03 and NIST SP 800-88 Rev. 1 and Rev. 2.", width: 1200, height: 3304}
widget:
  type: "lookup-finder"
  placement: "top"
  props: {"title":"How do I destroy this?","prompt":"Pick what holds the CUI. You get the method, the size where a rule gives one, and what does not count.","placeholder":"Try: paper, SSD, phone, copier, cloud","options":[{"label":"Paper documents, one step","badge":"Destroy only","tone":"yes","summary":"Use equipment that meets the single-step standard. Nothing further is needed after it runs.","fields":[{"label":"Method","value":"Cross-cut shred, or pulverize or disintegrate"},{"label":"Size","value":"1 mm x 5 mm (0.04 x 0.2 in) particles or smaller, or a 3/32 in (2.4 mm) security screen"},{"label":"Does not count","value":"Strip-cut, or a cross-cut machine with larger particles, used alone"},{"label":"Look for","value":"A label saying the machine is approved for CUI destruction"}],"url":"https://www.archives.gov/files/cui/documents/20190715-cui-notice-2019-03-destroying-cui-in-paper-form.pdf","urlLabel":"CUI Notice 2019-03, para. 6"},{"label":"Paper, when your shredder cuts larger pieces","badge":"Multi-step","tone":"maybe","summary":"Allowed only as the first step of a process your organization has verified and found satisfactory.","fields":[{"label":"Method","value":"Shred, then have the pieces recycled into new paper or destroyed"},{"label":"Size","value":"No size is set for the first step; the whole process must leave the CUI irrecoverable"},{"label":"Does not count","value":"Recycling into products other than new paper, which may leave text recoverable"},{"label":"Who to ask","value":"Your security office, for the approved process or service provider"}],"url":"https://www.archives.gov/files/cui/documents/20190715-cui-notice-2019-03-destroying-cui-in-paper-form.pdf","urlLabel":"CUI Notice 2019-03, paras. 9-11"},{"label":"Papers in a shred bin or burn bag","badge":"Not destroyed yet","tone":"maybe","summary":"CUI in the bin is still CUI. The safeguarding rules run until the material is actually destroyed.","fields":[{"label":"Method","value":"Keep it in a controlled environment until pickup and destruction"},{"label":"Bin","value":"Locked and signed as acceptable for CUI"},{"label":"Does not count","value":"An open recycling box or a standard trash can"},{"label":"Who tracks it","value":"The organization, which must account for consolidated CUI until it is destroyed"}],"url":"https://www.archives.gov/files/cui/documents/destruction-transcript-201808.pdf","urlLabel":"NARA CUI destruction training script"},{"label":"Paper you printed at home while teleworking","badge":"Same standard","tone":"maybe","summary":"The rule does not relax outside the office. Most home shredders do not cut to 1 mm x 5 mm.","fields":[{"label":"Method","value":"Bring it back to an approved shredder or CUI bin, if your agency allowed printing at all"},{"label":"On the way","value":"Keep it under your direct control or behind at least one physical barrier"},{"label":"Does not count","value":"Household trash, curbside recycling or a fireplace on your own decision"},{"label":"Who to ask","value":"Your supervisor or security office, before you print"}],"url":"https://www.ecfr.gov/current/title-32/section-2002.14","urlLabel":"32 CFR 2002.14(c) and (f)"},{"label":"Microfilm or microfiche","badge":"Destroy only","tone":"yes","summary":"Shredding is not the listed method for reduced-image film.","fields":[{"label":"Method","value":"Burning"},{"label":"Size","value":"Residue reduced to white ash"},{"label":"Does not count","value":"An office shredder"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-1"},{"label":"Internal hard drive (magnetic)","badge":"Purge or destroy","tone":"yes","summary":"Purge if the drive will be reused; destroy it if it has failed or will be scrapped.","fields":[{"label":"Purge","value":"The drive's own sanitize command, cryptographic erase or a degausser strong enough for that drive"},{"label":"Destroy","value":"Disintegrate or incinerate. Rev. 1 also lists shred and pulverize; Rev. 2 says to avoid those two for anything but the lowest security categories."},{"label":"Does not count","value":"Deleting files, or drilling a hole: NIST says that may leave portions readable in a laboratory"},{"label":"Who to ask","value":"IT, which should document the sanitization"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf","urlLabel":"NIST SP 800-88 Rev. 2, sec. 3.1"},{"label":"Solid state drive (SATA or NVMe)","badge":"Purge or destroy","tone":"yes","summary":"Overwriting does not reach spare cells, so use the drive's sanitize functions or destroy it.","fields":[{"label":"Purge","value":"Block erase or cryptographic erase"},{"label":"Destroy","value":"Disintegrate or incinerate. Rev. 1 also lists shred and pulverize; Rev. 2 says to avoid those two for anything but the lowest security categories."},{"label":"Does not count","value":"A degausser, which does nothing to flash memory, or a multi-pass overwrite"},{"label":"Who to ask","value":"IT, because the right command depends on the model"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf","urlLabel":"NIST SP 800-88 Rev. 2, sec. 3.1"},{"label":"Hybrid drive (disk plus flash)","badge":"Purge or destroy","tone":"maybe","summary":"Each kind of storage inside needs its own treatment.","fields":[{"label":"Purge","value":"Sanitize the flash with a flash method as well as the disk"},{"label":"Destroy","value":"Disintegrate or incinerate. Rev. 1 also lists shred and pulverize; Rev. 2 says to avoid those two for anything but the lowest security categories."},{"label":"Does not count","value":"Degaussing alone, which leaves the flash untouched"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-8"},{"label":"External USB hard drive","badge":"Clear, purge or destroy","tone":"maybe","summary":"Enclosures differ by vendor, so a standard command may not reach the disk.","fields":[{"label":"Purge","value":"Only if the maker confirms a purge function"},{"label":"Destroy","value":"Disintegrate or incinerate. Rev. 1 also lists shred and pulverize; Rev. 2 says to avoid those two for anything but the lowest security categories."},{"label":"Does not count","value":"A quick format"},{"label":"Watch for","value":"Hidden areas on drives with built-in security features"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-6"},{"label":"USB flash drive","badge":"Destroy","tone":"yes","summary":"Where purging is wanted, NIST Rev. 1 says USB removable media should in most cases be destroyed.","fields":[{"label":"Destroy","value":"Disintegrate or incinerate. Rev. 1 also lists shred and pulverize; Rev. 2 says to avoid those two for anything but the lowest security categories."},{"label":"Clear only","value":"Two overwrite passes, a pattern and then its complement"},{"label":"Does not count","value":"Deleting the files or reformatting"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-8"},{"label":"SD card or other memory card","badge":"Destroy","tone":"yes","summary":"NIST Rev. 1 lists no purge method for memory cards.","fields":[{"label":"Destroy","value":"Disintegrate or incinerate. Rev. 1 also lists shred and pulverize; Rev. 2 says to avoid those two for anything but the lowest security categories."},{"label":"Clear only","value":"Two overwrite passes, a pattern and then its complement"},{"label":"Does not count","value":"Formatting the card in a camera or phone"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-8"},{"label":"CD","badge":"Destroy only","tone":"yes","summary":"Optical discs cannot be cleared or purged.","fields":[{"label":"Destroy","value":"Grind off the information layer, incinerate at a licensed facility, or use a disc shredder or disintegrator"},{"label":"Size","value":"0.5 mm edge and 0.25 sq mm surface, or smaller"},{"label":"Does not count","value":"Snapping or scratching the disc, or an office shredder's CD slot"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-7"},{"label":"DVD or Blu-ray disc","badge":"Destroy only","tone":"yes","summary":"Same as a CD, with one difference: grinding is not listed for these discs.","fields":[{"label":"Destroy","value":"Incinerate at a licensed facility, or use a disc shredder or disintegrator"},{"label":"Size","value":"0.5 mm edge and 0.25 sq mm surface, or smaller"},{"label":"Does not count","value":"Surface grinding, scratching or snapping"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-7"},{"label":"Backup tape","badge":"Clear, purge or destroy","tone":"maybe","summary":"Overwriting a whole tape is slow, so degaussing or destruction is more common.","fields":[{"label":"Purge","value":"Degauss, with a degausser rated for that tape"},{"label":"Destroy","value":"Incinerate at a licensed facility, or shred"},{"label":"Does not count","value":"An old degausser on newer tape: Rev. 2 warns that many lack the force"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-5"},{"label":"Floppy or other magnetic disk","badge":"Clear, purge or destroy","tone":"maybe","summary":"Old media still holds readable data. The CUI rule has no age limit.","fields":[{"label":"Purge","value":"Degauss, with a degausser rated for the media"},{"label":"Destroy","value":"Incinerate at a licensed facility, or shred"},{"label":"Does not count","value":"Throwing it away because no computer can read it"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-5"},{"label":"iPhone or iPad","badge":"Purge or destroy","tone":"yes","summary":"The built-in full erase works by discarding the encryption keys.","fields":[{"label":"Purge","value":"The full option that erases all content and settings, then check that no data remains"},{"label":"Destroy","value":"Disintegrate or incinerate. Rev. 1 also lists shred and pulverize; Rev. 2 says to avoid those two for anything but the lowest security categories."},{"label":"Does not count","value":"A remote wipe treated as a purge: Rev. 1 rates it as a clear only, with no way to verify it"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-3"},{"label":"Android phone or tablet","badge":"Depends on the model","tone":"maybe","summary":"A factory reset is a clear. Whether it is also a purge depends on the maker.","fields":[{"label":"Purge","value":"Cryptographic erase or an equivalent function the maker confirms"},{"label":"Destroy","value":"Disintegrate or incinerate. Rev. 1 also lists shred and pulverize; Rev. 2 says to avoid those two for anything but the lowest security categories."},{"label":"Does not count","value":"A reset with the memory card still inside"},{"label":"Who to ask","value":"IT or the device manager, who knows the build"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-3"},{"label":"Copier, printer or fax machine","badge":"Clear or destroy","tone":"maybe","summary":"The equipment must not retain CUI, or it must be sanitized (32 CFR 2002.14(e)(2)).","fields":[{"label":"Clear","value":"Full manufacturer's reset, then check stored jobs and numbers"},{"label":"Storage inside","value":"Remove any drive and treat it as a drive"},{"label":"Drum and toner","value":"Print a blank page, an all-black page and another blank page, and treat those sheets as CUI"},{"label":"Does not count","value":"Returning a leased machine without asking about its hard drive"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-4"},{"label":"Router or network switch","badge":"Clear or destroy","tone":"maybe","summary":"Most of these devices can only be cleared.","fields":[{"label":"Clear","value":"Full manufacturer's reset to factory settings"},{"label":"Destroy","value":"Disintegrate or incinerate. Rev. 1 also lists shred and pulverize; Rev. 2 says to avoid those two for anything but the lowest security categories."},{"label":"Does not count","value":"Unplugging it: settings and logs stay in memory"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf","urlLabel":"NIST SP 800-88 Rev. 1, Table A-2"},{"label":"Cloud storage or a shared drive","badge":"Cryptographic erase","tone":"maybe","summary":"You never touch the physical disks, so destroying them is not an option for you.","fields":[{"label":"Purge","value":"Cryptographic erase may be the only workable technique"},{"label":"Check first","value":"Who holds the keys, and what the service does with backups"},{"label":"Does not count","value":"Deleting the file or emptying the online trash"},{"label":"Who to ask","value":"The system owner, ideally before CUI goes in"}],"url":"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf","urlLabel":"NIST SP 800-88 Rev. 2, sec. 3.1.2"}],"footnote":"A study aid. If the law behind a CUI category names its own destruction method, that method is mandatory. Your agency's records and security offices decide what may be destroyed and how."}
  caption: "Built from NIST SP 800-88 Rev. 1 (tables A-1 to A-8), NIST SP 800-88 Rev. 2, CUI Notice 2019-03, 32 CFR 2002.14 and NARA's CUI destruction training script."
faq:
  - q: "Is the answer irrecoverable or unrecoverable?"
    a: "They mean the same thing on this question. 32 CFR 2002.14(f) says irrecoverable, the exam option in the DoD course transcript says unrecoverable, and DoDI 5200.48 uses one word in paragraph 4.5.a and the other in 4.5.b. Either way, the correct option is the one that includes all three words."
  - q: "Can you put CUI in a recycling bin?"
    a: "No, not in an ordinary one. NARA's CUI training says never to use a standard trash can or recycling bin. Recycling counts only as the last part of a verified multi-step process, and only when the paper is turned into new paper. A locked bin marked for CUI is different: it holds the material until approved destruction."
  - q: "Is a three-pass DoD wipe required to destroy CUI?"
    a: "No. NIST SP 800-88 Rev. 2 says multi-pass overwriting is not needed and calls the old DoD 5220.22-M language on passes and patterns obsolete. It also warns against relying on overwriting for solid state drives, because spare cells stay out of reach. Use the drive's sanitize command, or destroy it."
  - q: "Who may destroy CUI?"
    a: "Any authorized holder may, under 32 CFR 2002.14(f)(1), once two conditions are met: the agency no longer needs the information, and records disposition schedules published or approved by NARA allow it. In practice you use the machine, bin or service your organization has approved. Contractors follow the disposition instructions in their contract."
  - q: "Does CUI Specified have to be destroyed differently?"
    a: "Sometimes. If the law, regulation or Government-wide policy behind a category names a destruction method, that method is mandatory. If it is silent, the default methods apply: NIST guidance, or any method approved for classified information under 32 CFR 2001.47. Check the category's page in the CUI Registry."
  - q: "Do you need a certificate of destruction for CUI?"
    a: "32 CFR 2002.14(f) does not ask for one. NIST SP 800-88 Rev. 2 recommends completing a certificate of sanitization for storage media and includes a sample form in Appendix C. CUI Notice 2019-03 requires agencies to have procedures that track consolidated CUI until it is destroyed. Your contract or agency may ask for more."
---
## What is the goal of destroying CUI?

**All of the above: make it unreadable, indecipherable and irrecoverable.** That is the course answer, and it follows 32 CFR 2002.14(f)(2), which applies to electronic copies as well as paper. (The exam option says "unrecoverable"; the rule says "irrecoverable.") The three words are not synonyms. Each one closes a gap the others leave open.

| Option | Correct? | What it rules out |
|---|---|---|
| Make it unreadable | Yes, but incomplete | Pages or strips a person can still read |
| Make it indecipherable | Yes, but incomplete | Fragments or code someone could piece together or decode |
| Make it unrecoverable | Yes, but incomplete | Data that a tool or laboratory could bring back |
| **All of the above** | **Correct** | All three |
| None of the above | No | Nothing; it contradicts the rule |

The right-hand column is our plain reading of the words. NARA's training script makes the same point with two shredded pages: one machine left whole names and addresses that could be put back together, so the CUI "was not properly destroyed."

## How do you destroy CUI on paper?

There are two approved routes. In a single step, use a cross-cut shredder that produces particles of 1 mm x 5 mm or smaller, or a disintegrator with a 3/32 inch (2.4 mm) security screen. In a multi-step process, shred to a larger size and then have the paper recycled into new paper or destroyed.

{{figure:diagram}}

| Route | What it takes | Enough on its own? |
|---|---|---|
| Cross-cut shredder, 1 mm x 5 mm or smaller | CUI Notice 2019-03, para. 6 | Yes |
| Disintegrator with a 2.4 mm screen | CUI Notice 2019-03, para. 6 | Yes |
| Paper shredder on NSA's Evaluated Products List | CUI Notice 2019-03, para. 7 | Yes |
| A method approved for classified information, such as burning or wet-pulping | 32 CFR 2002.14(f)(2)(ii) and 2001.47 | Yes, following agency procedures |
| Coarser shredding, then recycling into new paper | Paras. 9 to 11; the organization must verify the process first | Only as a complete process |
| Strip-cut shredding, or recycling alone | Neither meets the single-step standard | No |

The DoD CUI course teaches the single-step version: cross-cut to 1 mm x 5 mm or smaller, or pulverize.

## Does a P-4 or micro-cut shredder meet the CUI standard?

Not as a single step. P-4 is a security level in the DIN 66399 standard, and it allows particles up to 160 square millimeters. A 1 mm x 5 mm particle is 5 square millimeters, so a P-4 particle can be 32 times that size. The matching level is P-7.

"Micro-cut" is a marketing term, not a level, so read the particle size in the specifications. A P-4 or micro-cut machine can still be the first step of a multi-step process, if your organization has verified the whole process.

At home, those shredders suit your own paperwork, such as bank statements and old tax forms. The maker of this one rates it P-4, so it is not a single-step CUI shredder:

{{product:cross-cut-shredder}}

A micro-cut model leaves smaller pieces of your personal papers. The same limit applies: do not assume it meets the CUI size.

{{product:micro-cut-shredder}}

## How do you destroy CUI on drives, phones and discs?

Match the method to the media. NIST SP 800-88 gives three methods: clear (overwrite or reset, which stops simple recovery), purge (which defeats laboratory recovery but keeps the media usable) and destroy (which defeats laboratory recovery and ends the media's use). Because CUI must be irrecoverable, purge or destroy is the closer fit.

NIST does let the owner of moderate-sensitivity media accept the risk of clearing, so your agency's policy settles it. This table combines the media tables in Rev. 1 with the warnings in Rev. 2:

| Media | Method that fits | What does not count |
|---|---|---|
| Magnetic hard drive | Sanitize command, cryptographic erase or a matched degausser; or disintegrate or incinerate | Deleting files; drilling a hole |
| Solid state drive | Block erase or cryptographic erase; or disintegrate or incinerate | Degaussing; multi-pass overwriting |
| USB drive, memory card | Destroy | Reformatting |
| CD, DVD, Blu-ray | Incinerate, or reduce to 0.5 mm edges and 0.25 sq mm | Snapping, scratching |
| Phone or tablet | Full encrypted erase the maker supports, or destroy | A remote wipe you cannot verify |
| Copier or printer | Manufacturer's reset, plus the drive inside | Returning a lease unsanitized |
| Cloud storage | Cryptographic erase | Emptying the online trash |

## Which NIST SP 800-88 revision applies: Rev. 1 or Rev. 2?

Both matter right now. NIST published Rev. 2 in September 2025 and it supersedes Rev. 1, and NARA's CUI policy page now lists Rev. 2. The regulation has not caught up: 32 CFR 2002.2 still incorporates Rev. 1 (December 2014), and CUI Notice 2019-03 takes its 1 mm x 5 mm figure from Rev. 1.

| Topic | Rev. 1 (2014) | Rev. 2 (September 2025) |
|---|---|---|
| Media-by-media tables | Yes, including the paper particle size | Removed; points to IEEE 2883, NSA specifications or an approved organizational standard |
| Degaussing | Listed as a purge method for magnetic media | Not a destroy method, and many degaussers are too weak for newer drives |
| Overwriting | One pass is enough; more is optional | Multi-pass is not needed |
| Shredding or pulverizing drives | Listed as destroy methods | Avoid for anything but the lowest security categories |
| Cloud storage | Little detail | Cryptographic erase may be the only purge option |

If your local procedure cites Rev. 1, it is not automatically wrong. Ask whether it has been checked against the Rev. 2 warnings on solid state drives and degaussing.

## When are you allowed to destroy CUI?

Two conditions come first, under 32 CFR 2002.14(f)(1): the agency no longer needs the information, and a records disposition schedule published or approved by NARA allows destruction. That is why [CUI documents are reviewed under records management procedures](/study-guides/it-cybersecurity/cui-documents-must-be-reviewed-according-to-which-procedures) before anyone starts a shredder. DoDI 5200.48, paragraph 4.5, requires that formal review for DoD.

1. **Confirm the agency no longer needs it.** Active working files are not candidates.
2. **Check the records schedule** with your records manager.
3. **Check the category.** The authority behind a [CUI Specified category](/study-guides/dod-security-training/cui-basic-vs-cui-specified) may name its own destruction method.
4. **Use the approved machine, bin or service**, and keep the material protected until it is gone.

Destruction is not the same as decontrol. Decontrol removes the CUI rules while the document lives on, and only certain people can do it; see [who can decontrol CUI](/study-guides/dod-security-training/who-can-decontrol-cui). For the rest of the course, start at the [DoD security training hub](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [32 CFR 2002.14, Safeguarding, paragraph (f) on destroying CUI (eCFR)](https://www.ecfr.gov/current/title-32/section-2002.14)
- [32 CFR 2002.2, Incorporation by reference (eCFR)](https://www.ecfr.gov/current/title-32/section-2002.2)
- [32 CFR 2001.47, Destruction of classified information (eCFR)](https://www.ecfr.gov/current/title-32/section-2001.47)
- [CUI Notice 2019-03, Destroying CUI in Paper Form (July 15, 2019)](https://www.archives.gov/files/cui/documents/20190715-cui-notice-2019-03-destroying-cui-in-paper-form.pdf)
- [NIST SP 800-88 Rev. 2, Guidelines for Media Sanitization (September 2025)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf)
- [NIST SP 800-88 Rev. 1, Guidelines for Media Sanitization (December 2014, superseded by Rev. 2)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf)
- [NARA CUI Registry: Policy and Guidance](https://www.archives.gov/cui/registry/policy-guidance)
- [NARA, CUI destruction training script (August 2018)](https://www.archives.gov/files/cui/documents/destruction-transcript-201808.pdf)
- [DoD Mandatory CUI Training, lesson "Destruction Requirements" and course transcript of March 4, 2021 (DCSA/CDSE)](https://securityawareness.dcsa.mil/cui/index.html)
- [DoDI 5200.48, Controlled Unclassified Information (CUI), March 6, 2020, para. 4.5](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/520048p.PDF)
- [HSM, DIN 66399 security levels for paper](https://eu.hsm.eu/en/shredding/other/information-about-data-protection/legal/security-levels)

Last checked: December 23, 2026.
