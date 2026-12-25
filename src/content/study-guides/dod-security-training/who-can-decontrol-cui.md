---
title: "Who Can Decontrol CUI? The Course Answer and Who Holds the Authority"
slug: "who-can-decontrol-cui"
subject: "dod-security-training"
volume: 14800
answer: "Both of the above: the original classification authority (OCA), if in a security classification guide, and a designated office for decontrolling. Copies of the question that end in \"All of the above\" work the same way. DoDI 5200.48 also names the originator of the information. Other authorized holders and contractors can request decontrol, but cannot decide it alone."
updated: "2026-12-27"
publishAt: "2026-12-27T16:34:00.000Z"
metaTitle: "Who Can Decontrol CUI? Originator, OCA or Office"
metaDescription: "CUI can be decontrolled by the originator, the OCA named in a classification guide or a designated office. Check your role and the automatic triggers."
products: ["privacy-screen", "index-cards", "cross-cut-shredder"]
figures:
  diagram: {alt: "Comparison of who can decide to decontrol CUI (the originator, the OCA if identified in a security classification guide, designated decontrol offices, and the designating agency under the federal rule) and who can only request it (other authorized holders and contractors), with a table of four decontrol triggers and the catch for each", caption: "Who decides, who asks, and what triggers decontrol. Sources: DoDI 5200.48 paras. 3.3.a and 4.4 and the DoD CUI course; 32 CFR 2002.18 and 2002.20(e).", width: 1600, height: 900}
  infographic: {alt: "Decontrol infographic: three parties can decontrol DoD CUI; decontrol ends CUI handling rules but does not approve public release, and a leak is never decontrol; four steps after the decision (holders notified, markings come off, new documents start clean, other CUI stays CUI); what four sources say about timing; and the route for requests, challenges and ending contracts", caption: "What decontrol does and does not do, the steps after the decision, and the date rule. From 32 CFR 2002.18 and 2002.20, ISOO Notice 2026-07 and the DoD Mandatory CUI Training.", width: 1200, height: 3820}
widget:
  type: "decision-path"
  placement: "top"
  props: {"title":"Can you decontrol this CUI yourself?","prompt":"Pick your role and what has happened. You get a yes, a request route or a no, with the steps.","start":"role","questions":{"role":{"question":"What is your role for this information?","help":"Holding, using or receiving a CUI document does not make you its originator.","options":[{"label":"My office originated it, or I am the OCA named in the security classification guide","next":"why"},{"label":"My agency's CUI policy names me or my office to decontrol CUI","next":"why"},{"label":"I am a federal or military holder, but another office created it","next":"holder"},{"label":"I am a contractor, grantee or other non-federal holder","next":"contractor"}]},"why":{"question":"Why do you want to decontrol it?","options":[{"label":"The law, regulation or policy behind the category no longer requires control","next":"special"},{"label":"We plan to release it to the public","next":"r_release"},{"label":"It is being disclosed under FOIA or the Privacy Act","next":"r_foia"},{"label":"It is mixed with classified information that is being declassified","next":"r_declass"},{"label":"It has already leaked or been posted without approval","next":"r_leak"}]},"special":{"question":"Does that authority set its own decontrol procedure?","help":"Open the category's page in the CUI Registry and read the law or regulation it cites.","options":[{"label":"Yes, it sets a procedure","next":"r_specific"},{"label":"No, it is silent","next":"r_yes"}]},"holder":{"question":"What has happened?","options":[{"label":"The decontrol date or event on the document has passed","next":"r_date"},{"label":"The originator told me it is decontrolled","next":"r_notice"},{"label":"I think it no longer needs protection","next":"r_request"},{"label":"I think it was never CUI in the first place","next":"r_challenge"},{"label":"I found it on a public website","next":"r_leak"}]},"contractor":{"question":"What do you have in hand?","options":[{"label":"The contract or agreement gives decontrol instructions for this information","next":"r_contract"},{"label":"A decontrol date or event printed on the document that has passed","next":"r_date"},{"label":"Written notice from the Government that it is decontrolled","next":"r_notice"},{"label":"The contract is ending, or we want to publish our work","next":"r_ask"},{"label":"We think the marking is wrong","next":"r_challenge"}]}},"results":{"r_yes":{"badge":"Yes, you can decide","tone":"yes","title":"Decontrol it as soon as practicable","summary":"32 CFR 2002.18(a) tells the designating agency to decontrol once controls are no longer needed. Your authority covers information your own organization designated, not CUI another agency sent you.","steps":["Confirm in the CUI Registry that no other category still applies to the document.","Record the decision under your records management procedures.","Notify all known holders by email or other means.","Remove or strike the CUI markings as your agency's policy allows."],"url":"https://www.ecfr.gov/current/title-32/section-2002.18","urlLabel":"32 CFR 2002.18"},"r_specific":{"badge":"Yes, by that procedure","tone":"maybe","title":"Follow the category's own decontrol procedure first","summary":"When a law, regulation or Government-wide policy requires specific decontrol procedures, authorized holders must follow them (32 CFR 2002.18(l)). The general rule does not replace them.","steps":["Read the authority cited on the Registry page.","Complete the coordination or approval it calls for.","Then notify known holders and remove the markings."],"url":"https://www.archives.gov/cui/registry/category-list","urlLabel":"NARA CUI Registry category list"},"r_release":{"badge":"Yes, after review","tone":"maybe","title":"Official public release decontrols it, but review comes first","summary":"An affirmative, proactive disclosure by the designating agency is a decontrol trigger (32 CFR 2002.18(b)(2)). In DoD, the prepublication review has to happen before release is authorized.","steps":["Submit the material for review under DoDI 5230.09 and DoDI 5230.29.","Wait for written release approval.","Release only through your organization's official channel."],"url":"https://securityawareness.dcsa.mil/cui/index.html","urlLabel":"DoD Mandatory CUI Training"},"r_foia":{"badge":"FOIA office decides","tone":"maybe","title":"Let the FOIA or Privacy Act office make the disclosure decision","summary":"The CUI marking does not decide a FOIA request; the content and the statutory exemptions do. NARA and the Justice Department say information released under FOIA is, as a general matter, essentially decontrolled. A Privacy Act release to one person is not automatically a public release.","steps":["Send the request to your FOIA or Privacy Act office.","Keep protecting your copies until the decision is made.","If your office still needs to protect released information, consult legal counsel."],"url":"https://www.archives.gov/files/cui/documents/20181119-cui-and-foia-decontrol.pdf","urlLabel":"ISOO and DOJ joint memo (November 19, 2018)"},"r_declass":{"badge":"Only if it qualifies","tone":"maybe","title":"Declassification does not decontrol the CUI by itself","summary":"The designating agency may decontrol CUI at the same time as a declassification action, as long as the information also qualifies for decontrol (32 CFR 2002.18(c)(2)). Otherwise the CUI portions stay CUI.","steps":["Review the CUI portions separately from the classified portions.","Decontrol only the portions that no longer need control.","Re-mark what remains as CUI."],"url":"https://www.ecfr.gov/current/title-32/section-2002.18","urlLabel":"32 CFR 2002.18(c)(2)"},"r_leak":{"badge":"No","tone":"no","title":"A leak does not decontrol CUI","summary":"Unauthorized disclosure does not constitute decontrol, and an agency may not decontrol CUI to conceal a disclosure or avoid accountability for it (32 CFR 2002.18(j) and (k)).","steps":["Keep treating your copy as CUI and do not share the link.","Report it to your security manager or CUI program office.","Leave any decontrol decision to the designating agency."],"url":"https://www.ecfr.gov/current/title-32/section-2002.18","urlLabel":"32 CFR 2002.18(j)-(k)"},"r_date":{"badge":"Yes, already decontrolled","tone":"yes","title":"You may treat it as decontrolled","summary":"Authorized holders may consider the item decontrolled as of the date shown, with no further review by the designator (32 CFR 2002.20(e)(2)). An event must be foreseeable and verifiable by any holder.","steps":["For an event, use the contact on the document to confirm it happened.","Check that no law or policy requires coordination first.","Do not publish it: release still needs its own approval."],"url":"https://www.ecfr.gov/current/title-32/section-2002.20","urlLabel":"32 CFR 2002.20(e)"},"r_notice":{"badge":"Yes, act on the notice","tone":"yes","title":"Remove the CUI markings from the copies you use","summary":"The DoD course says holders remove the markings once notified, and do not have to retrieve filed records only for that purpose.","steps":["Keep the notice with the record.","Take all CUI markings off the decontrolled information in any new document.","Ask for release review before anything goes public."],"url":"https://securityawareness.dcsa.mil/cui/index.html","urlLabel":"DoD Mandatory CUI Training"},"r_request":{"badge":"Request it","tone":"maybe","title":"Ask the designating agency to decontrol it","summary":"Any authorized holder may ask (32 CFR 2002.18(h)). The agency's CUI senior agency official must have a process for these requests (2002.8(c)(9)).","steps":["Find the point of contact in the designation indicator block.","Say which information, which category and why control is no longer needed.","Keep protecting it as marked until you get an answer."],"url":"https://www.ecfr.gov/current/title-32/section-2002.18","urlLabel":"32 CFR 2002.18(h)"},"r_challenge":{"badge":"Challenge it","tone":"maybe","title":"This is a challenge, not a decontrol request","summary":"If you believe in good faith that the designation is wrong, notify the agency that sent it. It must acknowledge the challenge, give a timetable and let you explain. Authorized holders may do this anonymously, and retribution is barred.","steps":["Notify the disseminating agency; a contractor starts with the contracting activity.","Give your reason, citing the Registry category.","Keep the marking and the protection until it is resolved."],"url":"https://www.ecfr.gov/current/title-32/section-2002.50","urlLabel":"32 CFR 2002.50"},"r_contract":{"badge":"Only as the contract says","tone":"maybe","title":"Follow the contract's decontrol instructions, and no further","summary":"ISOO Notice 2026-07 (September 2, 2026) requires agencies to give prime contractors specific guidance on decontrol and disposition for every contract that needs CUI access.","steps":["Apply the instructions only to the information they name.","Keep written proof of the date, event or approval you relied on.","Pass the decontrol notice to subcontractors who hold copies."],"url":"https://www.archives.gov/files/isoo/notices/isoo-notice-2026-07-executive-agent-guidance-on-implementation-of-cui-program-508.pdf","urlLabel":"ISOO Notice 2026-07"},"r_ask":{"badge":"Not you: ask","tone":"no","title":"The end of a contract does not decontrol anything","summary":"DCSA and CDSE training list contract end, contract renewal and a public release request as moments to ask for decontrol. The Government still decides.","steps":["Write to the contracting officer's representative or the point of contact on the document.","Ask for three things: a decontrol decision, disposition instructions and, if you want to publish, a release review.","Protect, return or destroy the CUI as the contract directs in the meantime."],"url":"https://www.archives.gov/files/isoo/notices/isoo-notice-2026-07-executive-agent-guidance-on-implementation-of-cui-program-508.pdf","urlLabel":"ISOO Notice 2026-07"}},"footnote":"A study aid, not a decontrol decision. Your agency's CUI policy and your contract decide the real case."}
  caption: "Built from 32 CFR 2002.8, 2002.18, 2002.20(e) and 2002.50, DoDI 5200.48 paras. 3.3.a and 4.4, the DoD Mandatory CUI Training, ISOO Notice 2026-07 and the 2018 ISOO and DOJ memo on FOIA."
faq:
  - q: "Can an authorized holder decontrol CUI?"
    a: "Only if agency policy or the governing authority gives that holder the role. 32 CFR 2002.18(d) lets each agency name the personnel it authorizes to decontrol. Everyone else can request decontrol under 2002.18(h). One exception needs no request: once a decontrol date printed on the item has passed, any authorized holder may consider it decontrolled."
  - q: "Can the CUI Executive Agent or ISOO decontrol my document?"
    a: "Not as a routine step. NARA's Information Security Oversight Office runs the government-wide program and settles disputes, while decontrol belongs to the agency that designated the information. The exception is archival records: under 32 CFR 2002.18(m), the Archivist of the United States may decontrol records transferred to the National Archives, absent a specific agreement otherwise."
  - q: "Is decontrolling the same as declassifying?"
    a: "No. Declassification applies to classified information under Executive Order 13526. Decontrol applies to unclassified information that was protected as CUI under Executive Order 13556. The two can happen together, but only when the information also qualifies for decontrol. A declassified document can still hold CUI portions, such as personal or export-controlled data."
  - q: "Does CUI become decontrolled when it is posted online by mistake?"
    a: "No. Under 32 CFR 2002.18(j), unauthorized disclosure is not decontrol. Your copy stays CUI until the designating agency decides otherwise. Section 2002.18(k) also bars an agency from decontrolling information to conceal a disclosure. Report the posting to your security manager or CUI program office, and do not forward the link."
  - q: "Do I have to remove CUI markings from old copies after decontrol?"
    a: "Not from files in storage. The DoD course says holders remove markings once notified, but need not retrieve records on file only for that purpose. The federal rule asks you to show the information is no longer controlled when you restate, paraphrase, reuse, donate or publicly release it, and to drop all CUI markings for it in new documents."
  - q: "Which instruction covers decontrolling CUI in DoD?"
    a: "DoDI 5200.48, Controlled Unclassified Information (CUI), effective March 6, 2020. Paragraph 3.3.a.(2) names who executes decontrol and says there is no fixed timeline unless a law, regulation or Government-wide policy sets one. Paragraph 4.4 covers review under DoDI 5230.09 and notice to known holders. The government-wide rule behind it is 32 CFR 2002.18."
---
## Who can decontrol CUI, according to the DoD course?

**Both of the above: the original classification authority (OCA), if in a security classification guide, and a designated office for decontrolling.** That is the option set in the course's own transcript, dated March 4, 2021. Some study-site copies end with "All of the above" instead. The logic is the same: pick the option that includes every party listed.

| Choice | True? | Why |
|---|---|---|
| OCA, if in a security classification guide | Yes, but incomplete | Leaves out the designated offices |
| Designated office for decontrolling | Yes, but incomplete | Leaves out the OCA |
| **Both of the above** (or "All of the above") | **Correct** | Includes every party listed |
| The originator of the information, if your copy lists it | Yes, but incomplete | DoD policy names it first, though the 2021 exam question does not list it |

The policy behind the question is paragraph 3.3.a.(2) of DoDI 5200.48, which names three parties: the originator, the OCA if identified in a security classification guide, and designated offices.

If your copy offers "any authorized holder" or "the recipient," reject it. Neither is on DoD's list: they can ask, not decide.

## Who holds decontrol authority, in DoD and in other agencies?

DoD names people and offices. The government-wide rule names an agency: under 32 CFR 2002.18(b), CUI is decontrolled automatically or by a decision of the designating agency, and each agency may say in its own policy which personnel can make that decision. Outside DoD, look for the answer in that policy.

{{figure:diagram}}

| Who | Can they decontrol? | Basis |
|---|---|---|
| Originator (DoD) | Yes | DoDI 5200.48 paras. 3.3.a.(2) and 4.4.b |
| OCA (DoD) | Yes, if identified in a security classification guide | DoDI 5200.48 para. 3.3.a.(2) |
| Designated DoD offices, and other competent authorities such as FOIA denial and appellate authorities | Yes | DoDI 5200.48 paras. 3.3.a.(2) and 4.4.b |
| Any agency's own designated personnel | Yes, for CUI that agency designated | 32 CFR 2002.18(a), (d) |
| Archivist of the United States | Yes, for records transferred to the National Archives, unless an agreement says otherwise | 32 CFR 2002.18(m) |
| Other authorized holders | No, but they may request it | 32 CFR 2002.18(c)(1), (h) |
| Contractors | No, beyond what the contract or agreement provides | CDSE short IF117; ISOO Notice 2026-07 |

The OCA line surprises people because CUI is unclassified. It makes sense once you know that DoDI 5200.48 wants CUI identified in documented guidance, such as a security classification guide. When the guide covers the information, the OCA it names can decontrol it. The originator is often the same office that [applied the CUI markings at creation](/study-guides/government-civics/who-is-responsible-for-applying-cui-markings-and-dissemination).

## What decontrols CUI automatically?

Four events can decontrol CUI without a separate decision on each document: the authority no longer requires control, the agency publishes the information, the agency discloses it under an access law, or a preset date or event arrives. Each comes with a condition in 32 CFR 2002.18(b).

| Trigger | The condition people miss |
|---|---|
| A law, regulation or Government-wide policy no longer requires control | The holder must have the appropriate authority under that same law or policy |
| Proactive public release by the designating agency | It must be the designating agency's own official release, not a leak or a partner's website |
| Disclosure under FOIA or the Privacy Act | It counts when the agency builds those disclosures into its public release process |
| A preset date or event | Not if a law or policy requires coordination first; an event must be verifiable by any holder |

On FOIA, the regulation is cautious and later guidance is plainer. A joint ISOO and Justice Department memo of November 19, 2018 says that, as a general matter, information released under FOIA can no longer be protected as CUI. An agency that disagrees in a specific case is told to consult its lawyers first.

## Is there a deadline to decontrol CUI?

There is no fixed deadline. The DoD course says there are no specific timelines unless a law, regulation or Government-wide policy sets one, and 32 CFR 2002.18(a) says agencies should act "as soon as practicable." What has changed is the paperwork: a decontrol date or event is now expected on all CUI.

The regulation asks for that date or event only where feasible (2002.20(e)), while DoDI 5200.48 says media containing CUI must include decontrolling indicators (para. 4.5). ISOO Notice 2026-07, issued September 2, 2026, is firmer. It tells agencies to set procedures for timely decontrol and says they must identify a specific decontrolling date or event with all CUI. It binds agencies, not the public. If you create CUI, ask your program manager how your component wants the date shown.

A date helps everyone downstream. Once it passes, holders can treat the item as decontrolled without calling the designator.

## Can a contractor decontrol CUI?

Not on its own authority. A contractor holds CUI for the Government, so the decision stays with the agency that designated it. CDSE's short course on decontrol says any contractor role has to be set out in the contract or agreement, and ISOO now requires agencies to give prime contractors decontrol and disposition instructions.

Good moments to ask, according to DCSA and CDSE training, are the end of a contract, a renewal, or a request to release material to the public. Write to the point of contact on the document or your contracting officer's representative, and keep protecting the material until you have an answer in writing.

If your concern is that the information never met [the law, regulation or Government-wide policy test](/study-guides/dod-security-training/information-may-be-cui-in-accordance-with), that is a challenge under 32 CFR 2002.50, not a decontrol request.

While a request is pending, the safeguarding rules still apply, including keeping other people from reading the document on your screen. A privacy filter narrows the viewing angle; it does not replace your organization's rules on where CUI may be opened.

{{product:privacy-screen}}

## Does decontrol mean the information can be released to the public?

No. Decontrol ends the CUI handling rules and nothing more. 32 CFR 2002.18(e) says it does not authorize public release, and in DoD a prepublication review under DoDI 5230.09 and DoDI 5230.29 is required before release, whether or not the information was ever CUI.

| Decontrol does | Decontrol does not |
|---|---|
| End CUI safeguarding and dissemination rules for holders | Approve a website post, press release or conference paper |
| Let holders remove or strike CUI markings, as agency policy allows | Cancel records retention: the file may still be a federal record |
| Reduce over-protection of routine information | Cover up a leak: 2002.18(k) forbids that |

Decontrol is also not disposal. Before anything is thrown away, it goes through the [records management review that applies to CUI documents](/study-guides/it-cybersecurity/cui-documents-must-be-reviewed-according-to-which-procedures).

## What happens after CUI is decontrolled?

The office that decontrolled it notifies all known holders by email or other means, and the holders remove the CUI markings. Under the DoD course, nobody has to pull filed records just to re-mark them. Under 32 CFR 2002.18(f), agency policy may let you strike only the markings on the first or cover page and the first page of attachments.

1. **Read the notice.** Check which document, version and category it covers.
2. **Fix the working copies.** Remove or strike the markings your policy lists.
3. **Clean up new documents.** If you reuse the information, drop every CUI marking that applied to it.
4. **Watch for mixed content.** Other CUI in the same file keeps its markings.
5. **Ask before publishing.** Release review is a separate approval.

For the exam, three facts cover this lesson: who (the OCA in a guide and the designated office, plus the originator in the policy), when (no fixed timeline) and what it is not (public release). They fit on one flashcard.

{{product:index-cards}}

DoDI 5200.48 remains [the instruction that implements the DoD CUI program](/study-guides/dod-security-training/what-dod-instruction-implements-the-dod-cui-program), and more course topics are in the [DoD security training guides](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [32 CFR 2002.18, Decontrolling (eCFR)](https://www.ecfr.gov/current/title-32/section-2002.18)
- [32 CFR 2002.20, Marking, paragraph (e) on decontrolling indicators (eCFR)](https://www.ecfr.gov/current/title-32/section-2002.20)
- [32 CFR 2002.8, Roles and responsibilities](https://www.ecfr.gov/current/title-32/section-2002.8) and [2002.50, Challenges to designation (eCFR)](https://www.ecfr.gov/current/title-32/section-2002.50)
- [DoD Mandatory CUI Training, lesson "How and When is CUI Decontrolled?" and course transcript of March 4, 2021 (DCSA/CDSE)](https://securityawareness.dcsa.mil/cui/index.html)
- [DoDI 5200.48, Controlled Unclassified Information (CUI), March 6, 2020, paras. 3.3.a and 4.4](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/520048p.PDF)
- [ISOO Notice 2026-07, Executive Agent Guidance for Implementation of the CUI Program (September 2, 2026)](https://www.archives.gov/files/isoo/notices/isoo-notice-2026-07-executive-agent-guidance-on-implementation-of-cui-program-508.pdf)
- [ISOO and DOJ Office of Information Policy, Decontrolling CUI in Response to a FOIA Request (November 19, 2018)](https://www.archives.gov/files/cui/documents/20181119-cui-and-foia-decontrol.pdf)
- [CDSE, CUI Life Cycle Short #4: Destroying and Decontrolling CUI, IF117 student guide](https://www.cdse.edu/Portals/124/Documents/student-guides/shorts/IF117-guide.pdf)
- [NARA CUI Registry: Decontrol](https://www.archives.gov/cui/registry/decontrol)

Last checked: December 23, 2026.
