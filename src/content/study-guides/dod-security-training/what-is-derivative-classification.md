---
title: "What Is Derivative Classification? Definition, True Statements and Examples"
slug: "what-is-derivative-classification"
subject: "dod-security-training"
volume: 4400
answer: "Derivative classification is incorporating, paraphrasing, restating or generating in new form information that is already classified, and marking the new material to match its source. Classifying from a security classification guide counts too. Photocopying does not. You need training and an authorized source, but not original classification authority."
updated: "2027-01-13"
publishAt: "2027-01-13T18:34:00.000Z"
metaTitle: "What Is Derivative Classification? Definition and Examples"
metaDescription: "Derivative classification is restating classified information in new form and marking it to match the source. See true statements, examples and a tool."
products: ["highlighters", "index-cards", "security-plus-book", "fireproof-box"]
figures:
  diagram: {"alt": "Table comparing original classification, derivative classification and reproduction by what happens, who may do it, what it rests on and what is marked, above four ways to classify derivatively: extract, paraphrase or restate, generate in new form, and apply a guide", "caption": "Original classification, derivative classification and plain copying side by side. Sources: E.O. 13526, 32 CFR 2001.22 and 2001.45, and the CDSE IF103 student guide.", "width": 1600, "height": 900}
  infographic: {"alt": "Infographic on derivative classification: two authorized sources; six statements marked true or false; the clocks of 1 year, 2 years, 30 days and 180 days; four sources you may not use; what to do when sources conflict; and why an email with a classified attachment is not derivative classification", "caption": "True and false statements, training clocks, unauthorized sources and conflict rules on one page. Sources: E.O. 13526, 32 CFR 2001 and 117, DoDM 5200.01 Volume 1 and CDSE IF103.", "width": 1200, "height": 4051}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from E.O. 13526, 32 CFR 2001.22 and 2001.45, 32 CFR 117.13, DoDM 5200.01 Volume 1 (Change 3) and the CDSE IF103 student guide."
  props: {"title": "Original, derivative or neither?", "prompt": "Answer up to three questions about the material you are making. Do not type or describe real classified details anywhere on this site.", "start": "q1", "questions": {"q1": {"question": "What are you about to make?", "help": "Think about the finished item, not the file type.", "options": [{"label": "An exact copy, scan or printout of a classified document", "next": "r_copy"}, {"label": "Something new that uses classified information", "next": "q2"}, {"label": "Something new that I think is sensitive, but no guide or document covers it", "next": "q4"}, {"label": "Something new built only from unclassified items", "next": "q5"}, {"label": "An unclassified email with a classified attachment", "next": "r_email"}]}, "q2": {"question": "How do you know the information is classified?", "help": "Only two kinds of source are authorized.", "options": [{"label": "A properly marked classified document", "next": "q3"}, {"label": "A security classification guide", "next": "r_guide"}, {"label": "Two sources that disagree with each other", "next": "r_conflict"}, {"label": "I remember it, or someone told me", "next": "r_stop"}]}, "q3": {"question": "What are you doing with the text?", "help": "", "options": [{"label": "Quoting it word for word", "next": "r_extract"}, {"label": "Rewording or summarizing it", "next": "r_para"}, {"label": "Turning it into a briefing, video, table or other format", "next": "r_gen"}, {"label": "Combining it with other marked documents", "next": "r_multi"}]}, "q4": {"question": "Has your agency given you original classification authority in writing for this subject?", "help": "Very few people hold it. A clearance does not include it.", "options": [{"label": "Yes", "next": "r_orig"}, {"label": "No", "next": "r_send"}]}, "q5": {"question": "Does a guide or a source document say these items become classified together?", "help": "This is called classification by compilation.", "options": [{"label": "Yes", "next": "r_comp"}, {"label": "I am not sure", "next": "r_ask"}, {"label": "No, I checked", "next": "r_unc"}]}}, "results": {"r_copy": {"badge": "Neither: reproduction", "tone": "no", "title": "This is copying, not classification", "summary": "You made no classification decision, so you add no new authority block. The copy keeps every marking of the original.", "steps": ["Copy only what the work needs: reproduction is held to the minimum.", "Use equipment approved for that level of classified information.", "Control and count the copy as if it were the original."], "url": "https://www.ecfr.gov/current/title-32/section-2001.45", "urlLabel": "32 CFR 2001.45(b), Reproduction"}, "r_email": {"badge": "Neither: transmittal", "tone": "no", "title": "The email is a transmittal document", "summary": "On a classified system, an email with no classified text in its own body is not a derivatively classified document. It still carries the highest level found in the attachment.", "steps": ["Send it only on a system approved for the level of the attachment.", "Mark the email at the highest level in the attachment.", "If you summarize the attachment in the body, start again and choose \"something new\"."], "url": "https://www.ecfr.gov/current/title-32/section-117.13", "urlLabel": "32 CFR 117.13(b)(4), the contractor rule"}, "r_guide": {"badge": "Derivative", "tone": "yes", "title": "Derivative classification from a guide", "summary": "Applying a guide to information counts as derivative classification even when no earlier document says the same thing.", "steps": ["Match each fact to an entry in the guide.", "Portion-mark at the level the entry gives.", "On the Derived From line, name the guide, its agency and its date.", "Use the declassification instruction in the guide."], "url": "https://www.ecfr.gov/current/title-32/section-2001.22", "urlLabel": "32 CFR 2001.22, Derivative classification"}, "r_conflict": {"badge": "Derivative, on hold", "tone": "maybe", "title": "Find out which kind of conflict you have", "summary": "A guide and a source document that disagree on one item are easy: the guide wins. Any other clash goes to the original classification authority.", "steps": ["Guide against document: follow the guide.", "Guide against guide, or document against document: contact the OCA or OCAs.", "Until they answer, protect the material at the highest level any of the sources gives."], "url": "https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520001m_vol1.pdf", "urlLabel": "DoDM 5200.01 Volume 1, Enclosure 4"}, "r_stop": {"badge": "Stop", "tone": "no", "title": "Memory and word of mouth are not sources", "summary": "DoD prohibits classifying from memory or from general rules about a subject. You may be right about the level, but you cannot show where it came from.", "steps": ["Protect the draft at the level you believe applies.", "Find the marked document or the guide entry.", "If you cannot, ask your security manager, or your FSO at a contractor."], "url": "https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520001m_vol1.pdf", "urlLabel": "DoDM 5200.01 Volume 1, Enclosure 4"}, "r_extract": {"badge": "Derivative: extracting", "tone": "yes", "title": "Quoting a marked passage is derivative classification", "summary": "The words are the same, but the document is new, so you mark it and put your name on it.", "steps": ["Give the quoted portion the same portion mark it had in the source.", "Set the banner at the highest level of any portion in your document.", "If the source was classified by compilation, read its explanation first. Its parts may carry a lower level than the whole."], "url": "https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520001m_vol1.pdf", "urlLabel": "DoDM 5200.01 Volume 1, Enclosure 4"}, "r_para": {"badge": "Derivative: paraphrasing", "tone": "yes", "title": "Rewording is derivative classification, with a risk", "summary": "New words can change what a reader learns. The level may go up, go down or stay the same.", "steps": ["Write the new sentence.", "Check that sentence, not the old one, against the guide or source.", "Mark the portion for what it now says or reveals."], "url": "https://www.cdse.edu/Portals/124/Documents/student-guides/IF103-guide.pdf", "urlLabel": "CDSE IF103 student guide"}, "r_gen": {"badge": "Derivative: generating", "tone": "yes", "title": "A new format is derivative classification", "summary": "CDSE gives the example of a document turned into a video. The classification follows the information into the new medium.", "steps": ["Mark the new item in a way that suits the medium, such as slide banners or an opening title card.", "Check spoken words, captions and pictures as well as text.", "Keep a note of every source you used while you draft."], "url": "https://www.cdse.edu/Portals/124/Documents/student-guides/IF103-guide.pdf", "urlLabel": "CDSE IF103 student guide"}, "r_multi": {"badge": "Derivative: multiple sources", "tone": "yes", "title": "Derivative classification from several sources", "summary": "Each fact keeps the level of its own source. The document as a whole takes the highest one.", "steps": ["Write \"Multiple Sources\" on the Derived From line.", "List the sources in the document or attach the list.", "Use the declassification date that is furthest away.", "Check whether the combined facts reveal something new."], "url": "https://www.ecfr.gov/current/title-32/section-2001.22", "urlLabel": "32 CFR 2001.22, Derivative classification"}, "r_orig": {"badge": "Original", "tone": "maybe", "title": "This is an original classification decision", "summary": "You are deciding for the first time that the information needs protection. The derivative rules do not apply.", "steps": ["Check that the information fits a category in section 1.4 of the order.", "Be able to describe the damage its release would cause.", "Fill in Classified By, Reason and Declassify On.", "Record the decision in a classification guide so that others can use it."], "url": "https://www.archives.gov/isoo/policy-documents/cnsi-eo.html", "urlLabel": "E.O. 13526, sections 1.1 to 1.6"}, "r_send": {"badge": "Neither: send it up", "tone": "no", "title": "Protect it and send it to someone with authority", "summary": "You cannot classify it yourself, and you should not treat it as unclassified while you wait.", "steps": ["Protect it as you would classified information.", "Send it promptly to the agency with subject-matter interest and classification authority.", "That agency has 30 days to decide.", "In DoD, a tentatively classified draft may not be used as a source by anyone else."], "url": "https://www.archives.gov/isoo/policy-documents/cnsi-eo.html", "urlLabel": "E.O. 13526, section 1.3(e)"}, "r_comp": {"badge": "Derivative: compilation", "tone": "yes", "title": "The combination is classified", "summary": "Each item stays unclassified alone. The document takes the level that the guide gives the combination.", "steps": ["Keep the (U) mark on each unclassified portion.", "Set the banner at the level for the combination.", "Add a short statement that explains why the whole is classified."], "url": "https://www.ecfr.gov/current/title-32/section-2001.13", "urlLabel": "32 CFR 2001.13(c), Classification by compilation"}, "r_ask": {"badge": "Ask first", "tone": "maybe", "title": "Check before you share it", "summary": "Unclassified pieces can reveal a classified link when they sit together. Only an original classification authority decides which combinations are classified.", "steps": ["Do not send the draft or post it yet.", "Look for the topic in the classification guide.", "Ask your security manager, or your FSO at a contractor."], "url": "https://www.cdse.edu/Portals/124/Documents/student-guides/IF103-guide.pdf", "urlLabel": "CDSE IF103 student guide"}, "r_unc": {"badge": "Neither: unclassified", "tone": "no", "title": "No classification decision is needed", "summary": "Nothing here is classified, so derivative classification does not apply. That does not make it public.", "steps": ["Check whether any of it is controlled unclassified information (CUI).", "Get a public release review before it leaves the agency."], "url": "https://www.archives.gov/cui/registry/category-list", "urlLabel": "National Archives CUI Registry"}}, "footnote": "A study aid, not a classification decision. Your guide, your security manager and the OCA decide real cases."}
faq:
  - q: "Is photocopying a classified document derivative classification?"
    a: "No. E.O. 13526 says that duplicating or reproducing existing classified information is not derivative classification. A copy keeps the markings of the original and must be protected in the same way. It becomes derivative classification only when you put the information into something new, such as a report, a briefing or a summary."
  - q: "Who can do derivative classification?"
    a: "Any cleared person whose work involves putting classified information into new material, including contractor employees. DoD says that no individual delegation of authority is required. You must finish derivative classification training first, have access to the source or guide, and put your name and position or personal identifier on the document."
  - q: "What are the two authorized sources for derivative classification?"
    a: "A security classification guide and a properly marked source document. CDSE also accepts interim guidance issued by an original classification authority when a formal guide has not been written or updated. Your memory, your own expertise, a colleague's word and the internet are not authorized sources."
  - q: "How often is derivative classification training required?"
    a: "Every year in the Department of Defense, according to CDSE's current course and job aid. The national minimum in E.O. 13526 and 32 CFR 2001.70 is at least once every two years, and the contractor rule in 32 CFR 117.12(h) uses the same two years. People who miss it are suspended from derivative classification until they are trained."
  - q: "What is the difference between derivative and original classification?"
    a: "Original classification is the first decision that information needs protection, and only an official with written authority can make it. Derivative classification applies a decision that already exists to new material. An original document gives a reason for classification. A derivative document names the source it was derived from instead."
  - q: "Is information still classified if it is already on the internet?"
    a: "Yes, until an authorized official declassifies it. CDSE lists news and social media among the sources you may not use to decide a classification level. If you put the same fact in a new document, mark it according to the guide or the marked source, not according to what was published."
---

## What is derivative classification?

**Derivative classification is putting information that is already classified into new material and marking that material to match its source.** The definition in section 6.1(o) of Executive Order 13526 uses four verbs: incorporating, paraphrasing, restating and generating in new form. It adds that classifying information from a classification guide counts, and that duplicating or reproducing it does not.

The decision that the information needs protection was made earlier, by an original classification authority (OCA). You carry that decision into something new. Three wrong ideas follow from missing this point:

- **"It is the first decision to classify."** That is original classification, and only an OCA can do it.
- **"It is copying a classified document."** A copy is not new material. The order leaves reproduction out by name.
- **"It is a less serious kind of classification."** A derivative Secret paragraph is as Secret as the paragraph it came from.

## Which statement concerning derivative classification is true?

**The true statement is the one about marking: derivative classifiers must mark the new material to match the markings in their authorized sources.** That is the correct option in the September 2026 student guide for CDSE's course IF103. Another version of the question, found in online study sets, has a true option about analyzing and evaluating information to find what requires classification. Both are real duties in the CDSE guide, so choose the one your test offers.

{{figure:diagram}}

The false options repeat a few misunderstandings. This table checks the common ones against the order, the regulations and the CDSE guide:

| Statement | True or false | Basis |
|---|---|---|
| You mark new material to match your authorized sources | **True** | E.O. 13526, 2.1(b); CDSE IF103 |
| You analyze information to find the parts that need classification | **True** | CDSE IF103 |
| Photocopying a Secret document is derivative classification | False | E.O. 13526, 6.1(o) |
| Only Government officials may do it | False | 32 CFR 117.13(b) covers contractor personnel |
| You need original classification authority | False | E.O. 13526, 2.1(a) |
| Your security manager or FSO decides which sources are authorized | False | The sources are a guide or a marked document. Both trace back to an OCA |
| It includes the first decision that information needs protection | False | E.O. 13526, 6.1(ff), original classification |
| A fact in the news is no longer classified | False | CDSE lists media and the internet as unauthorized sources |

For the question about which option is *not* a step, see [the steps in derivative classification](/study-guides/dod-security-training/steps-in-derivative-classification). These statements also make good flashcards: the statement goes on the front, and the verdict with its section number goes on the back.

{{product:index-cards}}

## What counts as derivative classification in everyday work?

**Ask whether you are making new material from classified information.** If you are, it is derivative classification, whatever the format. The tasks below are our own examples, and the last column names the rule behind each one.

| Task | Derivative? | Why |
|---|---|---|
| Paste a marked paragraph into a new report | Yes | Extracting: the words are the same, the document is new (CDSE) |
| Summarize a marked memo in your own words | Yes | Paraphrasing or restating (E.O. 13526) |
| Turn a classified document into a video | Yes | Generating in a new form or medium (CDSE's example) |
| Mark a new test result with the help of a guide | Yes | Classification based on guidance (E.O. 13526) |
| Scan a Secret memo | No | Reproduction, which 32 CFR 2001.45(b) keeps to a minimum |
| Send an unclassified email with a Secret attachment on a classified system | No | The email is a transmittal document. It takes the level of the attachment (32 CFR 117.13(b)(4)) |
| Decide that a new discovery should be Secret | No | Original classification. Protect it and send it to the responsible agency (E.O. 13526, 1.3(e)) |
| Classify Restricted Data about nuclear weapons | A separate system | Only trained Restricted Data derivative classifiers may do it (32 CFR 117.23) |

Rewording needs the most care. The DoD manual warns that paraphrasing may change the need for classification or its level. A vague sentence can become specific, and a specific one can become harmless. New text can also reveal a classified fact without stating it, or [bring together unclassified items that are classified as a set](/study-guides/government-civics/your-new-material-may-aggregate-or-bring-together).

## Who may derivatively classify, and how often must they train?

**Anyone with the right clearance whose job involves putting classified information into new material, once trained.** DoDM 5200.01 Volume 1 says no individual delegation of authority is required. That includes contractor employees. The training interval depends on whose rules you work under, which is why study sets disagree:

| Whose rule | Refresher training | Source |
|---|---|---|
| All executive branch agencies, as a minimum | At least once every two years | E.O. 13526, 2.1(d); 32 CFR 2001.70(d)(3) |
| Department of Defense | Every year | CDSE IF103 guide and job aid; DoDM 5200.01 Volume 1, Change 3 |
| Cleared contractors | At least once every two years | 32 CFR 117.12(h) |
| Restricted Data derivative classifiers | Every two years | 10 CFR 1045.120 |

If your test is about the executive order, the answer is two years. If it is DoD's own course, expect "annual". Contractors on DoD work should ask their Facility Security Officer (FSO), because a DoD customer may require the yearly course.

Everyone must be trained before the first derivative decision. Miss the refresher, and your authority is suspended until you complete it. An agency head, deputy head or senior agency official can waive the deadline for unavoidable reasons, and then you train as soon as practicable.

## What sources can you use?

**Two: a security classification guide and a properly marked source document.** An OCA stands behind both of them. The guide is the primary one, because it lists each element with its level, reason and duration. Our page on [what a security classification guide is](/study-guides/dod-security-training/what-is-a-security-classification-guide) shows how to read an entry.

Some material looks usable but is not:

- **Tentative classifications.** DoD lets a drafter mark a working paper while an OCA decides, for up to 180 days. Nobody may use that draft as a source.
- **Documents without portion marks.** If they were issued under a waiver, they carry a warning that they may not be used for derivative classification.
- **A paragraph from a compiled document.** The whole may be Secret because of the combination. Read the explanation on the document, or ask the originator, before you copy its level onto one paragraph.

When two sources disagree, the kind of conflict matters. A guide takes precedence over a source document on the same item. If two sets of classification guidance disagree, contact the OCAs and protect the material at the highest level until they answer.

## What do you put on the new document?

**Portion marks, a banner at the highest level of any portion, and a classification authority block with three lines.** The block shows who classified the document derivatively, what it was derived from and when it can be declassified. It has no Reason line, because the reason belongs to the original decision.

- **Classified By:** your name and position, or a personal identifier.
- **Derived From:** the guide or document, with its agency and date. For more than one, write "Multiple Sources" and list them.
- **Declassify On:** the source's date, or the longest one when sources differ.

Keep the source list as you draft. DoD tells drafters to portion-mark drafts and record their sources, and doing it at the end is slower and less reliable. If you study from a printed copy of the unclassified IF103 guide, one highlighter color for each part of the block makes its sample documents easier to follow.

{{product:highlighters}}

Knowing or careless violations can lead to [administrative, civil or criminal sanctions](/study-guides/government-civics/administrative-civil-or-criminal-sanctions-may-be-imposed), and that covers overclassifying as well as disclosure. The [DoD security training hub](/study-guides/dod-security-training) has the related pages on markings, CUI and clearances.

{{figure:infographic}}

## Sources

- [Executive Order 13526, Classified National Security Information](https://www.archives.gov/isoo/policy-documents/cnsi-eo.html), sections 1.3, 2.1, 5.5 and 6.1
- [32 CFR 2001.22, Derivative classification](https://www.ecfr.gov/current/title-32/section-2001.22)
- [32 CFR 2001.24, Additional requirements (portion marking waivers)](https://www.ecfr.gov/current/title-32/section-2001.24)
- [32 CFR 2001.45, Information controls (reproduction)](https://www.ecfr.gov/current/title-32/section-2001.45)
- [32 CFR 2001.70, Classification training](https://www.ecfr.gov/current/title-32/section-2001.70)
- [32 CFR 117.12, Security training and briefings](https://www.ecfr.gov/current/title-32/section-117.12) and [32 CFR 117.13, Classification](https://www.ecfr.gov/current/title-32/section-117.13)
- [32 CFR 117.23, Restricted Data rules for contractors](https://www.ecfr.gov/current/title-32/section-117.23)
- [DoDM 5200.01 Volume 1, Change 3 (January 17, 2025)](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodm/520001m_vol1.pdf), Enclosure 4
- [CDSE, IF103 Derivative Classification student guide (September 2026)](https://www.cdse.edu/Portals/124/Documents/student-guides/IF103-guide.pdf)
- [CDSE, Derivative Classification Training job aid](https://www.cdse.edu/Portals/124/Documents/jobaids/information/DerivativeClassification.pdf)

Last checked: December 25, 2026.
