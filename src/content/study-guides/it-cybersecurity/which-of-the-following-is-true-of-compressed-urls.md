---
title: "Which of the Following Is True of Compressed URLs?"
slug: "which-of-the-following-is-true-of-compressed-urls"
subject: "it-cybersecurity"
volume: 600
answer: "Compressed URLs may be used to mask malicious intent. That is the true statement in the DoD Cyber Awareness Challenge. A short link such as a TinyURL hides its real destination, so you cannot tell from the link where it leads. Use the shortener's preview feature to see the full address before you open it, and treat unsolicited short links as possible phishing."
updated: "2026-12-15"
publishAt: "2026-07-31T18:36:08.488Z"
metaTitle: "Which of the Following Is True of Compressed URLs?"
metaDescription: "Compressed URLs may be used to mask malicious intent: the true statement. Why the other options fail, how to preview a short link, and what to do instead."
products: ["yubikey", "security-plus-book", "privacy-screen"]
figures:
  diagram: {alt: "Diagram with four steps for handling a compressed URL (stop before you click, use the preview feature, read the real address, go there yourself) above a table marking 'they may be used to mask malicious intent' as the only true statement", caption: "How to handle a short link, and which statement about compressed URLs is true. Source: DISA Cyber Awareness Challenge 2026, Web Use and Your Safety; Online Behavior.", width: 1600, height: 900}
  infographic: {alt: "Infographic on compressed URLs: the preview feature as the course's tool, a table showing the same compressed URL text in the 2022, 2024, 2025 and 2026 courses, four phishing signs, four things to do instead of clicking, and a note on smishing texts", caption: "The compressed URL rule across course years, the phishing signs short links travel with, and safer habits, from the DISA course resources.", width: 1200, height: 3398}
widget:
  type: "practice-quiz"
  placement: "top"
  props: {"question": "Which of the following is true of compressed URLs (e.g., TinyURL, goo.gl)?", "options": ["They pose no risk because they come from known shortening services", "They may be used to mask malicious intent", "You must open the link to find out where it leads", "Hovering over the link always shows the final destination"], "correct": [1], "explanation": "The DISA course says compressed URLs convert a long URL into a short one for convenience but may be used to mask malicious intent. It tells you to use the preview feature to see where the link actually leads, so you never have to open it, and hovering shows only the short address."}
faq:
  - q: "What is a compressed URL?"
    a: "A compressed URL, also called a short link or shortened URL, is a brief web address from a shortening service such as TinyURL that forwards your browser to a longer address. The Cyber Awareness Challenge describes it as a long URL converted into a short one for convenience, using tinyurl.com/2fcbvy as its example."
  - q: "Are all short links malicious?"
    a: "No. Organizations and people use short links legitimately because they are easier to type, print and share. The problem is that the short form hides the real destination, so a malicious link looks the same as a safe one. That is why the course tells you to exercise caution and preview the destination first."
  - q: "How do you preview a TinyURL?"
    a: "Use the preview feature the shortening service provides. Each service handles it differently, so the course tells you to use an internet search engine to find the preview instructions for that specific format, such as TinyURL or goo.gl. The preview shows the full address without loading the destination site."
  - q: "Does hovering over a short link show where it goes?"
    a: "No. Hovering over a link shows the address the link points to, and for a compressed URL that is the shortening service's address, not the final site. You learn the real destination only from a preview feature or after the redirect, which is why the course points you to the preview."
  - q: "Can a compressed URL arrive by text message?"
    a: "Yes. The course describes smishing as social engineering through SMS text messages that aims to get your personal information or access to your device. Short links fit well in texts. The course's rule for smishing is simple: do not reply or click the link in the message, and delete the message."
  - q: "What should I do if I clicked a suspicious short link?"
    a: "Watch for the incident indicators the course lists, such as sudden virus warning pop-ups, new apps or browser extensions, a slow device or losing control of the mouse or keyboard, and contact your security POC or help desk. On a government device, follow your organization's incident reporting procedure rather than trying to clean it up yourself."
---
## The answer: which of the following is true of compressed URLs?

**Compressed URLs may be used to mask malicious intent.** The DoD Cyber Awareness Challenge says compressed URLs turn a long address into a short one for convenience but may hide malicious intent, and it tells you to preview the destination before you open the link. The wording has stayed the same across recent course years:

| Course year | Module | What the course says |
|---|---|---|
| 2022 | Malicious Code | Convenient, but may be used to mask malicious intent; use the preview feature |
| 2024 | Web Use and Your Safety | Same text |
| 2025 | Web Use and Your Safety | Same text |
| 2026 | Web Use and Your Safety | Same text, with tinyurl.com/2fcbvy as the example |

The other options you may see are wrong for clear reasons:

- **"They pose no risk."** The course lists compressed URLs under things to exercise caution with. A short link from a well-known service can still forward you anywhere.
- **"You must open the link to find out where it leads."** The preview feature shows the destination without visiting it. That is the whole point of the course's advice.
- **"You can hover over the link to see where it goes."** Hovering shows the shortening service's address, not the final site.

## What is a compressed URL?

A compressed URL is a short web address from a shortening service, such as TinyURL, that stands in for a longer one. When you open it, the service looks up the long address it stored and forwards your browser there. The short form is easier to type and share, but it tells you nothing about the real destination.

{{figure:diagram}}

That missing information is the risk. A normal link at least shows you a domain name you can read and judge. A short link shows only the shortening service's domain, so a fake login page and a real agency page look identical. NIST's digital identity guideline, SP 800-63-4, defines social engineering as deceiving a person into revealing sensitive information, giving unauthorized access or committing fraud, and a disguised link is one of the simplest tools for it.

Short links also have honest uses. They fit in text messages and printed material, and a long address full of parameters is hard to read aloud or type. The course does not tell you to avoid every short link. It tells you to exercise caution and check the destination, a habit that works the same way whether the sender is a coworker, a vendor or a stranger.

## How do you check where a compressed URL leads?

Use the preview feature. The course tells you to investigate the destination by using the preview feature to see where the link actually leads, and to use a search engine to find the preview instructions for that specific format, such as TinyURL or goo.gl. Read the full address the preview shows before you decide to visit.

When the preview shows the full address, check three things:

1. **The domain is the one you expected.** A look-alike spelling or an unfamiliar domain is a reason to stop.
2. **The connection is encrypted.** The course's browsing rules say to look for "h-t-t-p-s" or the browser's encryption icon, while noting that not all https sites are legitimate.
3. **You can get there another way.** The course's phishing rule is to type the address yourself or use a bookmark instead of following links in e-mails or pop-ups.

If you cannot preview the link, or the sender is not someone you can verify, do not open it. Contact the organization using a telephone number you know to be legitimate, as the course recommends for suspicious links and attachments. For the wider set of browsing habits, see [best practices when browsing the internet](/study-guides/it-cybersecurity/which-of-the-following-is-a-best-practice-when-browsing-the-internet).

## Why do attackers use compressed URLs?

Attackers use short links because they hide a malicious address inside something that looks harmless and fits in a text, a social media post or an e-mail. The link is usually one part of a social engineering attempt that also uses a believable sender, urgency and a convincing fake website. The course's Online Behavior module lists the patterns:

| Attack | How it reaches you | Course defense |
|---|---|---|
| Phishing | E-mails or pop-ups that claim a plausible sender and lead to a real-looking site | Type the address or use a bookmark; report requests for personal information |
| Spear phishing | Messages that use your name or seem to come from inside your organization | Be wary, and report it to your security POC |
| Whaling | Personalized messages aimed at senior officials | Be wary of unexpected attachments and unconfirmed URLs |
| Smishing | Text messages | Do not reply or click the link; delete the message |

The 2026 course also warns that attackers may use generative AI tools to make e-mails, messages and posts very convincing, so polished wording is no longer a sign that a link is safe. On government e-mail, the course says the DoD requires a digital signature when you send attachments or hyperlinks, and digitally signed e-mail is more secure, so an unsigned message with a short link deserves extra care.

Two-factor authentication limits the damage if a fake page does capture your password, because the password alone is not enough to sign in. On personal accounts that support security keys, a hardware key is one way to add that second factor; see [examples of two-factor authentication](/study-guides/it-cybersecurity/which-of-the-following-is-an-example-of-two-factor-authentication).

{{product:yubikey}}

## What should you do if you clicked a suspicious short link?

Stop, and watch for the signs of malicious code the course lists: sudden pop-ups warning that your computer is infected, new apps or programs you did not install, strange pop-ups at startup or shutdown, a slower device, new browser extensions or tabs, and losing control of the mouse or keyboard. Then contact your security POC or help desk.

Do not enter any information on a page you reached through the link, and do not forward the message to coworkers to ask whether it looks real. Forwarding spreads the link and the traffic, the same problem the course raises with [internet hoaxes](/study-guides/it-cybersecurity/which-of-the-following-is-true-of-internet-hoaxes). For the scanning and e-mail habits that prevent infection in the first place, see [how to prevent viruses and malicious code](/study-guides/it-cybersecurity/how-can-you-prevent-viruses-and-malicious-code). Related answers for the rest of the course are on the [DoD security training hub](/study-guides/dod-security-training).

{{figure:infographic}}

## Sources

- [DISA, Cyber Awareness Challenge 2026: Web Use and Your Safety (course resource)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_WebUse.pdf), Compressed URLs, Cookies, Malicious Code and Incident Indicators sections
- [DISA, Cyber Awareness Challenge 2026: Online Behavior (course resource)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_OnlineBehavior.pdf), Phishing, Spear Phishing, Whaling and Smishing sections
- [DISA, Cyber Awareness Challenge 2026: Government Facilities and Resources (course resource)](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_GovtFacilitiesResources.pdf), Government e-mail rules
- [NIST CSRC glossary: social engineering (from NIST SP 800-63-4)](https://csrc.nist.gov/glossary/term/social_engineering)

Last checked: December 15, 2026.
