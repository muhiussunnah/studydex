---
title: "What Is Personally Identifiable Information (PII)? Meaning, Examples and Handling Rules"
slug: "what-is-pii"
subject: "it-cybersecurity"
volume: 33100
answer: "Personally identifiable information (PII) is any information that can tell one person apart from others or trace their identity, alone or combined with information linked or linkable to them. OMB Circular A-130 sets that definition for federal agencies. Names, Social Security numbers, fingerprints and home addresses are PII. A Social Security number is sensitive by itself; a work email address usually is not."
updated: "2027-01-13"
publishAt: "2027-01-13T14:35:00.000Z"
metaTitle: "Personally Identifiable Information (PII): What Counts?"
metaDescription: "Personally identifiable information (PII) is data that can identify or trace one person. See 25 examples, what is sensitive and how to report a breach."
products: ["cross-cut-shredder", "privacy-screen", "fireproof-box"]
figures:
  diagram: {alt: "Three-question test for PII: does it identify one person by itself, is it linked to other information about them, and could it be linked using another source, above a table of data elements that are sensitive by themselves or only next to a name", caption: "A three-question PII test, and how the federal sources rate common data elements. Sources: OMB A-130 and M-17-12, NIST SP 800-122, DHS handbook.", width: 1600, height: 900}
  infographic: {alt: "PII infographic: ZIP code plus birth date could identify 97 percent of names and addresses on one voter list; an office phone list is lower risk until its context changes; rules for email, mail, shared drives and paper; breach reporting clocks for DHS, the Navy, the Army, the Air Force and CISA; and four facts to write down", caption: "PII on one page: why combinations matter, how to send it, and how fast each part of government wants a breach reported.", width: 1200, height: 3987}
widget:
  type: "lookup-finder"
  placement: "top"
  props: {"title": "Is it PII?", "prompt": "Search for a piece of information, or pick one from the list.", "placeholder": "Try: SSN, email, roster, ZIP code", "options": [{"label": "Full name", "badge": "PII: lower risk", "tone": "yes", "summary": "A name identifies a person directly, so it is PII even when it is public.", "fields": [{"label": "How sensitive", "value": "Low by itself. A name on a clinic's patient list becomes sensitive because of what the list says."}, {"label": "How to handle it", "value": "Share it for work reasons, and look at what else is in the same file before you send it."}], "url": "https://www.dhs.gov/sites/default/files/publications/dhs%20policy%20directive%20047-01-007%20handbook%20for%20safeguarding%20sensitive%20PII%2012-4-2017.pdf", "urlLabel": "DHS handbook, definitions of PII and Sensitive PII"}, {"label": "Work email address or office phone number", "badge": "PII: lower risk", "tone": "yes", "summary": "DHS lists name plus work email, address and phone as its basic example of PII.", "fields": [{"label": "How sensitive", "value": "Low. The Naval Academy's privacy page treats an official email address or phone number as non-sensitive."}, {"label": "How to handle it", "value": "Normal business use is fine. Do not attach it to health, discipline or pay details."}], "url": "https://www.dhs.gov/sites/default/files/publications/dhs%20policy%20directive%20047-01-007%20handbook%20for%20safeguarding%20sensitive%20PII%2012-4-2017.pdf", "urlLabel": "DHS handbook, What is PII?"}, {"label": "Home address or personal phone number", "badge": "PII: lower risk", "tone": "yes", "summary": "NIST lists a street address and mobile and personal phone numbers as PII examples.", "fields": [{"label": "How sensitive", "value": "Higher than office details. DHS puts personal contact details on its sensitive-in-combination list."}, {"label": "How to handle it", "value": "Send it encrypted with other personal data, and leave it off open rosters."}], "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf", "urlLabel": "NIST SP 800-122, section 2.2"}, {"label": "Social Security number (full)", "badge": "PII: sensitive", "tone": "yes", "summary": "One number points to one person, and it cannot easily be replaced after a leak.", "fields": [{"label": "How sensitive", "value": "Sensitive with nothing else attached (OMB, DHS)."}, {"label": "How to handle it", "value": "Use it only when a law or approved form requires it. Navy guidance bars it from rosters, surveys and file names."}], "url": "https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/memoranda/2017/m-17-12_0.pdf", "urlLabel": "OMB M-17-12, data elements"}, {"label": "Last four digits of an SSN", "badge": "PII: sensitive", "tone": "yes", "summary": "NIST says partial SSNs are often considered PII because they are still nearly unique and linkable.", "fields": [{"label": "How sensitive", "value": "Sensitive when paired with a name or another identifier (DHS)."}, {"label": "How to handle it", "value": "Treat it like the full number. Navy guidance counts the last four in its SSN reduction rule."}], "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf", "urlLabel": "NIST SP 800-122, section 2.2, note 21"}, {"label": "DoD ID number", "badge": "PII: lower risk", "tone": "yes", "summary": "OMB's breach form lists the DoD ID number next to the SSN as an identifying number, so it is PII.", "fields": [{"label": "How sensitive", "value": "Low. It exists to replace the SSN, and it proves nothing about who is holding it."}, {"label": "How to handle it", "value": "Use it for DoD business only. Never accept it, even with a name, as proof of identity."}], "url": "https://www.usna.edu/AdminSupport/Privacy/DONPIIGuidev2_UPDATE_20260318.pdf", "urlLabel": "Department of the Navy PII guide (March 2026)"}, {"label": "Passport number", "badge": "PII: sensitive", "tone": "yes", "summary": "A government number issued to one person.", "fields": [{"label": "How sensitive", "value": "Sensitive with nothing else attached (OMB, DHS)."}, {"label": "How to handle it", "value": "Encrypt it in transit and share it only with someone who has an official need to know."}], "url": "https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/memoranda/2017/m-17-12_0.pdf", "urlLabel": "OMB M-17-12, data elements"}, {"label": "Driver's license or state ID number", "badge": "PII: sensitive", "tone": "yes", "summary": "A government number issued to one person.", "fields": [{"label": "How sensitive", "value": "Sensitive with nothing else attached (OMB, DHS)."}, {"label": "How to handle it", "value": "Do not keep scans in open shared folders. Delete copies when the records schedule allows."}], "url": "https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/memoranda/2017/m-17-12_0.pdf", "urlLabel": "OMB M-17-12, data elements"}, {"label": "Bank account or credit card number", "badge": "PII: sensitive", "tone": "yes", "summary": "NIST lists financial account and credit card numbers as personal identification numbers.", "fields": [{"label": "How sensitive", "value": "Sensitive with nothing else attached."}, {"label": "How to handle it", "value": "Encrypt it, and never put it in the body of an email."}], "url": "https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/memoranda/2017/m-17-12_0.pdf", "urlLabel": "OMB M-17-12, data elements"}, {"label": "Password or PIN tied to a person", "badge": "PII: sensitive", "tone": "yes", "summary": "OMB names passwords among the data elements that can cause harm on their own.", "fields": [{"label": "How sensitive", "value": "Sensitive. A leaked password opens everything behind the account."}, {"label": "How to handle it", "value": "Never share it. If it is exposed, change it and report it."}], "url": "https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/memoranda/2017/m-17-12_0.pdf", "urlLabel": "OMB M-17-12, data elements"}, {"label": "Fingerprint, face scan or voiceprint", "badge": "PII: sensitive", "tone": "yes", "summary": "Biometric data identifies the body itself, and you cannot issue someone a new fingerprint.", "fields": [{"label": "How sensitive", "value": "Sensitive with nothing else attached (OMB, DHS)."}, {"label": "How to handle it", "value": "Keep it in the approved system only."}], "url": "https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/memoranda/2017/m-17-12_0.pdf", "urlLabel": "OMB M-17-12, data elements"}, {"label": "Photo of someone's face", "badge": "PII: lower risk", "tone": "yes", "summary": "NIST lists photographic images, especially of the face, as personal characteristics that are PII.", "fields": [{"label": "How sensitive", "value": "Depends on the setting. A photo in an award story differs from one in an investigation file."}, {"label": "How to handle it", "value": "Check the caption, name tape and background as well as the face."}], "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf", "urlLabel": "NIST SP 800-122, section 2.2"}, {"label": "Date of birth, nothing else", "badge": "It depends", "tone": "maybe", "summary": "A bare date belongs to thousands of people. NIST counts it as PII once it is linked or linkable to a person.", "fields": [{"label": "How sensitive", "value": "Not especially sensitive alone, but OMB says it raises the risk when combined with place of birth, address and gender."}, {"label": "How to handle it", "value": "Treat it as sensitive the moment a name or number sits beside it."}], "url": "https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/memoranda/2017/m-17-12_0.pdf", "urlLabel": "OMB M-17-12, data elements"}, {"label": "Mother's maiden name", "badge": "PII: sensitive", "tone": "yes", "summary": "NIST lists it under names. It is also a common security question.", "fields": [{"label": "How sensitive", "value": "Sensitive when paired with the person's name (DHS)."}, {"label": "How to handle it", "value": "Do not collect it unless a form requires it."}], "url": "https://www.dhs.gov/sites/default/files/publications/dhs%20policy%20directive%20047-01-007%20handbook%20for%20safeguarding%20sensitive%20PII%2012-4-2017.pdf", "urlLabel": "DHS handbook, Sensitive PII table"}, {"label": "Medical diagnosis with a name", "badge": "PII: sensitive", "tone": "yes", "summary": "Medical information linked to a person is PII.", "fields": [{"label": "How sensitive", "value": "Sensitive. If a health plan, clinic or hospital holds it, HIPAA may also make it protected health information."}, {"label": "How to handle it", "value": "Need to know only, encrypted, and never in a meeting invitation."}], "url": "https://www.dhs.gov/sites/default/files/publications/dhs%20policy%20directive%20047-01-007%20handbook%20for%20safeguarding%20sensitive%20PII%2012-4-2017.pdf", "urlLabel": "DHS handbook, Sensitive PII table"}, {"label": "ZIP code, nothing else", "badge": "Not PII alone", "tone": "no", "summary": "A ZIP code describes an area with many residents. It becomes linkable once you add details about one person.", "fields": [{"label": "How sensitive", "value": "Low. NIST ranks it below an SSN or medical history."}, {"label": "How to handle it", "value": "Watch what sits next to it in the spreadsheet."}], "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf", "urlLabel": "NIST SP 800-122, sections 3.2.1 and 3.2.3"}, {"label": "ZIP code plus date of birth", "badge": "It depends", "tone": "maybe", "summary": "This pair can single people out. NIST cites a study in which it identified 97% of the names and addresses on a voter list.", "fields": [{"label": "How sensitive", "value": "Higher than either item alone."}, {"label": "How to handle it", "value": "Handle the pair as PII even if the name column was deleted."}], "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf", "urlLabel": "NIST SP 800-122, section 3.2.1, note 33"}, {"label": "IP address or device ID", "badge": "It depends", "tone": "maybe", "summary": "It is PII when it consistently links to one person or a small, well-defined group.", "fields": [{"label": "How sensitive", "value": "Usually low, but it can trace what a person did online."}, {"label": "How to handle it", "value": "Assume it is PII in logs that also hold user names."}], "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf", "urlLabel": "NIST SP 800-122, section 2.2"}, {"label": "License plate or vehicle registration number", "badge": "PII: lower risk", "tone": "yes", "summary": "It points to one vehicle and, through records, to its owner. OMB's breach form lists license plate numbers.", "fields": [{"label": "How sensitive", "value": "Moderate. It can show where a person goes."}, {"label": "How to handle it", "value": "Keep parking and gate lists out of public view."}], "url": "https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/memoranda/2017/m-17-12_0.pdf", "urlLabel": "OMB M-17-12, Appendix I"}, {"label": "Vehicle make and model", "badge": "Not PII alone", "tone": "no", "summary": "Many people own the same model, so it cannot identify one of them.", "fields": [{"label": "How sensitive", "value": "Not sensitive by itself."}, {"label": "How to handle it", "value": "No special handling until a plate number or an owner is added."}], "url": "https://web.archive.org/web/20240301040750/https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2024/pages/disacac01_05.html", "urlLabel": "DISA Cyber Awareness Challenge 2024 knowledge check"}, {"label": "Job title, nothing else", "badge": "It depends", "tone": "maybe", "summary": "A title many people hold identifies no one. A title only one person holds does.", "fields": [{"label": "How sensitive", "value": "Low in most offices. OMB notes that context can change that, for example in a law enforcement unit."}, {"label": "How to handle it", "value": "Ask whether a reader could name the person from the title."}], "url": "https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/memoranda/2017/m-17-12_0.pdf", "urlLabel": "OMB M-17-12, context"}, {"label": "Rank, unit and duty address of a service member", "badge": "It depends", "tone": "maybe", "summary": "The Naval Academy's privacy page treats name, rank and pay grade as non-sensitive PII. But 10 U.S.C. 130b lets the Secretary withhold name, rank, duty address and title for overseas, sensitive or routinely deployable units.", "fields": [{"label": "How sensitive", "value": "Depends on the unit."}, {"label": "How to handle it", "value": "Ask your public affairs or OPSEC officer before posting."}], "url": "https://www.law.cornell.edu/uscode/text/10/130b", "urlLabel": "10 U.S.C. 130b"}, {"label": "Employee roster with office phone numbers", "badge": "It depends", "tone": "maybe", "summary": "It is PII, because it names people. Whether it is sensitive depends on who they are.", "fields": [{"label": "How sensitive", "value": "OMB says a normal office list may not be particularly sensitive, but the same list for sensitive law enforcement positions is."}, {"label": "How to handle it", "value": "Check for extra columns such as home address, SSN or passport number before sharing."}], "url": "https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/memoranda/2017/m-17-12_0.pdf", "urlLabel": "OMB M-17-12, context"}, {"label": "List of employees and their performance ratings", "badge": "PII: sensitive", "tone": "yes", "summary": "Names alone would be routine. The rating turns the list sensitive.", "fields": [{"label": "How sensitive", "value": "Sensitive because of context (DHS and the CUI Registry use this example)."}, {"label": "How to handle it", "value": "Share it only with people who need it for a personnel decision."}], "url": "https://www.archives.gov/cui/registry/category-detail/sensitive-personally-identifiable-info", "urlLabel": "NARA CUI Registry, Sensitive PII"}, {"label": "Totals such as \"412 people finished the training\"", "badge": "Not PII alone", "tone": "no", "summary": "A total with the names and identifiers removed describes a group, not a person.", "fields": [{"label": "How sensitive", "value": "Not PII, as long as nobody can be picked out of the group."}, {"label": "How to handle it", "value": "Look twice at very small groups before you publish a number."}], "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf", "urlLabel": "NIST SP 800-122, section 4.2.3"}], "footnote": "Built by StudyDex from OMB Circular A-130 and M-17-12, NIST SP 800-122, the DHS Handbook for Safeguarding Sensitive PII, the Department of the Navy PII guide (March 2026) and 10 U.S.C. 130b. Context can change any answer: your privacy office decides."}
  caption: "25 data elements checked against OMB A-130 and M-17-12, NIST SP 800-122, the DHS handbook and the Navy PII guide."
faq:
  - q: "Is a name by itself PII?"
    a: "Yes. A name distinguishes a person, and NIST SP 800-122 puts names first on its list of PII examples. It is rarely sensitive alone. DHS says a list of people who attended a public meeting is not sensitive PII, while a list of names with performance ratings is, because of what the list reveals about them."
  - q: "Is the last four of a Social Security number PII?"
    a: "Yes. NIST says partial SSNs are often considered PII because they are nearly unique and can be linked to a person. DHS rates the last four digits as sensitive when combined with someone's identity, and the Navy's PII guide tells staff to cut back on using them in the same way as the full number."
  - q: "Is a business card PII?"
    a: "Yes, but it is not sensitive. The CUI Registry's entry on sensitive PII uses a business card and a public telephone directory of agency employees as its examples of PII that is not sensitive. Office contact details are made to be shared. Personal phone numbers and home addresses are a different matter."
  - q: "What law protects PII held by federal agencies?"
    a: "The Privacy Act of 1974 (5 U.S.C. 552a) controls records about individuals that an agency retrieves by name or identifier. FISMA covers the security of the systems, and section 208 of the E-Government Act requires privacy impact assessments. OMB Circular A-130 and M-17-12 turn those laws into rules agencies follow."
  - q: "What is the penalty for misusing PII?"
    a: "Under 5 U.S.C. 552a(i), a federal employee who willfully discloses protected Privacy Act records to someone not entitled to them commits a misdemeanor with a fine of up to $5,000. Obtaining a record under false pretenses carries the same fine. Agencies can also discipline staff under their own rules of behavior."
  - q: "How often is PII training required?"
    a: "Before you get access, then every year. OMB M-17-12 requires breach training before anyone uses federal information systems and as part of annual privacy and security training. The Navy adds details: initial training before network access or within 30 days of reporting, and annual training finished by September 30."
---
## What is personally identifiable information?

**Personally identifiable information is anything that can tell one person apart from everyone else, or trace what that person is or did, either alone or together with other information "linked or linkable" to them.** OMB Circular A-130 sets this definition for federal agencies, OMB M-17-12 repeats it for breaches, and NIST SP 800-122 gives a similar two-part version.

Two things in that definition surprise people. First, it is a test, not a list. No item is safe or unsafe forever, because new information can make an old data set identifiable. Second, PII does not have to be secret. Your name and office phone number are PII even though your agency prints them on a business card.

PII also covers more people than many staff expect. The DHS handbook applies it to anyone, whether a citizen, a permanent resident, a visitor, an employee or a contractor. It covers paper, speech and electronic records alike.

This page explains the rule. For the exam item with the smartphone or car model, see [which option is NOT an example of PII](/study-guides/it-cybersecurity/which-of-the-following-is-not-an-example-of-pii).

## How do you tell if something is PII?

Ask three questions in order: does it identify one person by itself, is it already linked to other information about that person, and could someone link it using another source? One yes makes it PII. NIST SP 800-122 separates the last two by distance: linked data sits in the same or a closely related system, while linkable data sits elsewhere, such as in public records or a search engine.

{{figure:diagram}}

| Question | Example of yes | Example of no |
|---|---|---|
| 1. Does it identify one person by itself? | SSN, fingerprint, passport number | Birth date, ZIP code |
| 2. Is it linked to that person here? | A birth date in a row with a name | A total for the whole office |
| 3. Could it be linked from another source? | ZIP code plus birth date, matched to a voter list | An area code and gender |

The third question catches the mistakes. NIST cites a study in which ZIP code and date of birth were enough to identify 97% of the names and addresses on a voter list. Deleting the name column does not always remove the PII.

## What is sensitive PII?

Sensitive PII is the part that could cause substantial harm, embarrassment or unfairness if it got out. Some items are sensitive alone. Others become sensitive when they sit next to a name. Federal sources mostly agree on which is which, and this table lines them up.

| Data element | OMB M-17-12 | DHS handbook |
|---|---|---|
| SSN, passport or driver's license number | Particularly sensitive alone | Sensitive alone |
| Bank or financial account number | Particularly sensitive alone | Sensitive alone |
| Fingerprints and other biometrics | Particularly sensitive alone | Sensitive alone |
| Passwords | Particularly sensitive alone | Sensitive in combination |
| Date of birth | More risk when combined | Sensitive in combination |
| Last four digits of an SSN | Listed on the breach form, not rated | Sensitive in combination |
| Medical information | Sensitive in context | Sensitive in combination |
| Name, work email and office phone | May not be sensitive | PII, not on the sensitive list |

Context can overrule the table. OMB's own example is an office phone list: ordinary in most agencies, sensitive when the people on it hold sensitive law enforcement positions.

### Is a DoD ID number PII?

Yes, but it is lower risk. OMB's model breach form lists the DoD ID number among identifying numbers. The Navy's March 2026 guide tells staff to use it in place of the SSN, only for DoD business, and never as proof of identity, even together with a name.

## What is the difference between PII, PHI and CUI?

PII is about who the information identifies. PHI is about who holds it and why. CUI is about whether a rule requires the Government to control it. One record can be all three: a military clinic's lab result with a patient's name is PII, PHI and CUI at once.

| | PII | PHI | CUI |
|---|---|---|---|
| The test | Can it identify or trace a person? | Is it identifiable health information held by a health plan, provider, clearinghouse or their business associate? | Does a law, regulation or Government-wide policy call for controls? |
| Main rule | OMB Circular A-130; Privacy Act | HIPAA, 45 CFR 160.103 | 32 CFR Part 2002 |
| Example | An employee's home address | A named patient's X-ray | A roster with passport numbers |
| Marking | None of its own | None of its own | CUI; privacy category PRVCY |

Your own address on your own phone is PII but not CUI, because CUI only covers information [created or held by or for the Government](/study-guides/dod-security-training/information-may-be-cui-in-accordance-with). In a federal file, the same address usually falls in a privacy category, which is why a [personnel roster counts as CUI](/study-guides/it-cybersecurity/what-type-of-information-does-this-personnel-roster-represent).

## How should you send and store PII?

Encrypt it, send it only to people with an official need to know, and never use a personal account. The details differ by department, so check your own component's rule. These are the Navy and DHS versions side by side.

| Task | Department of the Navy guide (March 2026) | DHS handbook |
|---|---|---|
| Email | Digitally sign and encrypt; keep it inside .mil | Encrypted or password-protected attachment outside DHS, password sent separately |
| Personal accounts and devices | No PII on personal storage devices | No sensitive PII to or from a personal email account |
| Shared drive | Limit access to need to know, and recheck after maintenance | Access restrictions must be in place |
| Paper | Mark it CUI and keep it from anyone without a need to know | Lock it up; never leave it on a printer |
| Mail | Double-wrap and track 25 or more records | Opaque envelope; no sensitive PII on the label |
| Disposal | Cross-cut shredder; strip shredders are not adequate | Approved cross-cut shredder, burn bag or locked bin |

Both departments ask for cross-cut, not strip-cut. For your own bank letters and medical bills at home, a cross-cut shredder follows the same idea. Office records go through your agency's approved method.

{{product:cross-cut-shredder}}

DHS also warns about shoulder surfing and tells staff not to work on a laptop on a train or plane where others could read sensitive PII. Outside those places, a privacy filter narrows who can see your screen.

{{product:privacy-screen}}

## What should you do in the first hour after a PII breach?

Report it before you are sure. OMB M-17-12 tells staff not to wait for confirmation, and it covers paper and spoken information as well as email. Even PII sent to a coworker who did not need it is a breach to report inside the agency.

1. **Stop the spread.** Take the file down or ask the wrong recipient to delete it, and keep a record of what you did.
2. **Tell your supervisor and privacy office.** Use your help desk or security operations center if that is your agency's route.
3. **Write down the facts.** Note when it happened, how many people are affected, which data elements were involved and whether the file was encrypted.
4. **Keep PII out of the report.** Describe "12 SSNs," not the numbers or the names.
5. **Leave notification to the agency.** The agency head makes the final decision on telling the people affected.

How fast is fast enough? It depends on where you work.

| Who | Reporting clock | Source |
|---|---|---|
| Anyone with federal access | As soon as possible, without unreasonable delay | OMB M-17-12, section VI |
| DHS staff | Immediately, suspected or confirmed | DHS handbook |
| Navy and Marine Corps | Within one hour of discovery, to the chain of command and in DPIMS | Navy PII guide (March 2026) |
| Air Force and Space Force | Tell the privacy manager without delay; the manager reports up within 24 hours | DAFGM2026-01 (July 7, 2026) |
| Army | In DPIMS within 24 hours of discovery | Army garrison policy |
| Civilian agency security teams | To CISA within one hour of identifying an incident on a federal system | CISA guidelines (being updated) |

DPIMS is the Defense Privacy Information Management System. One local exception shows why you should ask: the Naval Academy says disclosing only non-sensitive details, such as name, rank, official email or DoD ID number, is not a reportable breach under the Navy's plan.

Training courses also ask about causes: see [what is responsible for most recent PII breaches](/study-guides/it-cybersecurity/which-of-the-following-is-responsible-for-most-of-the-recent-pii). The [IT and cybersecurity study guides](/study-guides/it-cybersecurity) cover related course questions.

{{figure:infographic}}

## Sources

- [OMB Circular A-130, Managing Information as a Strategic Resource (July 28, 2016)](https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/circulars/A130/a130revised.pdf), definition of personally identifiable information
- [OMB M-17-12, Preparing for and Responding to a Breach of PII (January 3, 2017)](https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/memoranda/2017/m-17-12_0.pdf), sections VI and VII and Appendix I
- [NIST SP 800-122, Guide to Protecting the Confidentiality of PII (April 2010)](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf), sections 2.1, 2.2, 3.2 and 4.2
- [DHS, Handbook for Safeguarding Sensitive PII, Privacy Policy Directive 047-01-007 (December 4, 2017)](https://www.dhs.gov/sites/default/files/publications/dhs%20policy%20directive%20047-01-007%20handbook%20for%20safeguarding%20sensitive%20PII%2012-4-2017.pdf)
- [Department of the Navy, User's Guide to PII (updated March 18, 2026)](https://www.usna.edu/AdminSupport/Privacy/DONPIIGuidev2_UPDATE_20260318.pdf)
- [U.S. Naval Academy, PII Breach Reporting](https://www.usna.edu/AdminSupport/Privacy/PII_Breach_Reporting.php)
- AFI 33-332, Air Force Privacy and Civil Liberties Program, with guidance memorandum DAFGM2026-01 (July 7, 2026)
- [U.S. Army Garrison Presidio of Monterey, Command Policy 14, Privacy Act](https://home.army.mil/monterey/6417/8542/9907/Command_Policy_14_Privacy_Act_Policy.pdf)
- [CISA, Federal Incident Notification Guidelines](https://www.cisa.gov/federal-incident-notification-guidelines)
- [NARA CUI Registry: General Privacy](https://www.archives.gov/cui/registry/category-detail/privacy) and [Sensitive Personally Identifiable Information](https://www.archives.gov/cui/registry/category-detail/sensitive-personally-identifiable-info)
- [5 U.S.C. 552a, the Privacy Act of 1974](https://www.law.cornell.edu/uscode/text/5/552a) and [10 U.S.C. 130b](https://www.law.cornell.edu/uscode/text/10/130b) (Cornell LII)
- [45 CFR 160.103, HIPAA definitions (eCFR)](https://www.ecfr.gov/current/title-45/section-160.103)

Last checked: December 25, 2026.
