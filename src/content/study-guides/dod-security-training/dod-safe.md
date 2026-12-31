---
title: "DoD SAFE Drop Off: How to Send and Receive Files, With or Without a CAC"
slug: "dod-safe"
subject: "dod-security-training"
volume: 2900
publishAt: "2027-03-17T14:13:00.000Z"
updated: "2027-03-17"
answer: "DoD SAFE is the military's file transfer service at safe.apps.mil. To drop off files without a CAC, ask your DoD contact to send you a drop-off request. Open the link in that email, add up to 25 files and 8 GB, check \"Encrypt every file\" for personal data, and give the passphrase by phone. The request is valid for 14 days and the package for 7."
metaTitle: "DoD SAFE Drop Off: How to Send Files Without a CAC"
metaDescription: "DoD SAFE is at safe.apps.mil. Without a CAC you need a drop-off request, valid 14 days. Limits: 25 files, 8 GB, 7 days. See the steps for your case."
products: ["privacy-screen", "yubikey", "security-plus-book", "webcam-cover"]
figures:
  diagram: {"alt": "DoD SAFE drop-off without a CAC in five steps: ask your DoD contact, receive the link and request code by email, add files and encrypt them, confirm nothing is classified, give the passphrase by phone. Request valid 14 days, package kept 7 days", "caption": "The guest route through DoD SAFE. Built by StudyDex from the DISA user guide and the DoD SAFE help page.", "width": 1600, "height": 900}
  infographic: {"alt": "DoD SAFE infographic: a package is kept 7 days, limits of 25 files and 8 GB, what a CAC user and a guest can do, which codes open what, checks before you type a code, and what DISA asked industry for in a replacement", "caption": "Limits, codes and checks for DoD SAFE. The replacement figures are what DISA asked companies for, not what the service offers today.", "width": 1200, "height": 3893}
widget:
  type: "decision-path"
  placement: "top"
  caption: "Built from the DISA user guide and FAQ, the DoD SAFE help page and Army and Navy office instructions. It never asks for a file."
  props: {"title": "Can I send this with DoD SAFE, and how?", "prompt": "Answer up to four questions. You get the steps, the encryption rule and the expiry. Do not type any file details here. This tool sends nothing.", "start": "q1", "questions": {"q1": {"question": "What do you want to do?", "help": "Pick the side you are on.", "options": [{"label": "Send files", "next": "q2"}, {"label": "Pick up files from an email I received", "next": "q5"}, {"label": "Ask someone to send files to me", "next": "q6"}]}, "q2": {"question": "What is in the files?", "help": "If you are not sure whether something is protected, treat it as protected and ask the office you work with.", "options": [{"label": "Classified, or it might be", "next": "r_class"}, {"label": "CUI, medical records, Social Security numbers or other personal data", "next": "q3p"}, {"label": "Ordinary unclassified files", "next": "q3o"}]}, "q3p": {"question": "How will you get in?", "help": "A PIV card from a civilian agency counts as \"no CAC\" here. Those users are guests on DoD SAFE.", "options": [{"label": "DoD CAC and a card reader", "next": "q4a"}, {"label": "No CAC, but I have a request link or code", "next": "q4b"}, {"label": "No CAC and no code", "next": "r_ask"}]}, "q3o": {"question": "How will you get in?", "help": "A PIV card from a civilian agency counts as \"no CAC\" here. Those users are guests on DoD SAFE.", "options": [{"label": "DoD CAC and a card reader", "next": "q4c"}, {"label": "No CAC, but I have a request link or code", "next": "q4d"}, {"label": "No CAC and no code", "next": "r_ask"}]}, "q4a": {"question": "Does it fit in one package?", "help": "The help page lists 25 files and 8 GB for one package. Zip files to make them smaller.", "options": [{"label": "Yes: 25 files or fewer, and 8 GB or less in total", "next": "r_cac_enc"}, {"label": "No: more files or bigger than that", "next": "r_big"}]}, "q4b": {"question": "Does it fit in one package?", "help": "The help page lists 25 files and 8 GB for one package. Zip files to make them smaller.", "options": [{"label": "Yes: 25 files or fewer, and 8 GB or less in total", "next": "r_guest_enc"}, {"label": "No: more files or bigger than that", "next": "r_big"}]}, "q4c": {"question": "Does it fit in one package?", "help": "The help page lists 25 files and 8 GB for one package. Zip files to make them smaller.", "options": [{"label": "Yes: 25 files or fewer, and 8 GB or less in total", "next": "r_cac"}, {"label": "No: more files or bigger than that", "next": "r_big"}]}, "q4d": {"question": "Does it fit in one package?", "help": "The help page lists 25 files and 8 GB for one package. Zip files to make them smaller.", "options": [{"label": "Yes: 25 files or fewer, and 8 GB or less in total", "next": "r_guest"}, {"label": "No: more files or bigger than that", "next": "r_big"}]}, "q5": {"question": "What does the email look like?", "help": "A real notice points to safe.apps.mil and gives a claim ID and passcode.", "options": [{"label": "Expected, points to safe.apps.mil, less than 7 days old", "next": "r_pick"}, {"label": "Expected, but older than 7 days", "next": "r_late"}, {"label": "Unexpected, or the address does not end in .mil", "next": "r_fake"}]}, "q6": {"question": "Do you have a DoD CAC?", "help": "Only a CAC user can create a drop-off request.", "options": [{"label": "Yes", "next": "r_request"}, {"label": "No", "next": "r_norequest"}]}}, "results": {"r_class": {"badge": "Stop", "tone": "no", "title": "Do not use DoD SAFE for this", "summary": "The service at safe.apps.mil is for unclassified files only. Encryption does not change that.", "steps": ["Do not upload, zip or e-mail the file.", "Leave it where it is and call your security office.", "If it was already sent, report a spill at once and do not delete the evidence."]}, "r_ask": {"badge": "Code needed", "tone": "maybe", "title": "Ask your DoD contact for a drop-off request", "summary": "A guest cannot start a transfer. A CAC user has to send you a request first.", "steps": ["Write to the person or office that wants the files. Give your name and exact email address.", "Ask them to click \"Request a Drop-off\" in DoD SAFE.", "Wait for the automatic email with the link and request code. The request is valid for 14 days.", "Do not send protected files by normal email while you wait."], "url": "https://safe.apps.mil", "urlLabel": "Official address: safe.apps.mil"}, "r_big": {"badge": "Split it", "tone": "maybe", "title": "Make two or more packages", "summary": "One package holds up to 25 files and 8 GB. There is no limit on how often you can send.", "steps": ["Zip the files. A zip counts as one file.", "If it is still over 8 GB, split it into parts and send each part as its own package.", "Guests: ask for one request per package, because a link may work only once.", "Number the packages in the note, such as \"1 of 3.\""], "url": "https://safe.apps.mil", "urlLabel": "Official address: safe.apps.mil"}, "r_cac_enc": {"badge": "Encrypt", "tone": "maybe", "title": "Send it with \"Encrypt every file\" checked", "summary": "Allowed, but the encryption box is your job. Protected files must be encrypted.", "steps": ["Open safe.apps.mil, sign in with your CAC and click Drop-off.", "Add the recipients' names and email addresses.", "Check \"Encrypt every file\" and create a passphrase of 10 characters or more.", "Add the files, click Drop-off Files and confirm that nothing is classified.", "Give the passphrase by phone or encrypted email. DoD SAFE does not send it.", "Tell them to pick up within 7 days."], "url": "https://safe.apps.mil", "urlLabel": "Official address: safe.apps.mil"}, "r_cac": {"badge": "Ready to send", "tone": "yes", "title": "Send it as a normal drop-off", "summary": "A CAC user can send unclassified files to any email address, also outside the military.", "steps": ["Open safe.apps.mil, sign in with your CAC and click Drop-off.", "Add the recipients and a short note.", "Add the files, click Drop-off Files and confirm that nothing is classified.", "Check \"Send me an email when each recipient picks up the files\" if you need proof.", "Tell them to pick up within 7 days."], "url": "https://safe.apps.mil", "urlLabel": "Official address: safe.apps.mil"}, "r_guest_enc": {"badge": "Encrypt", "tone": "maybe", "title": "Use your code and check \"Encrypt every file\"", "summary": "Guests can encrypt too. For personal, medical or CUI files this is a must.", "steps": ["Open the link in the request email, or go to safe.apps.mil, click Drop-off and type the request code.", "Check \"Encrypt every file\" and create a passphrase of 10 characters or more. Write it down.", "Add the files, click Drop-off Files and confirm that nothing is classified.", "Call your contact and give the passphrase by phone.", "Ask them to confirm the download within 7 days. After that the package is gone."], "url": "https://safe.apps.mil", "urlLabel": "Official address: safe.apps.mil"}, "r_guest": {"badge": "Ready to send", "tone": "yes", "title": "Use your code and drop off the files", "summary": "Your request link or code opens the upload page. It is valid for 14 days.", "steps": ["Open the link in the request email, or go to safe.apps.mil, click Drop-off and type the request code.", "Add a short note with your name and what the files are for.", "Add the files, click Drop-off Files and confirm that nothing is classified.", "Ask your contact to download within 7 days."], "url": "https://safe.apps.mil", "urlLabel": "Official address: safe.apps.mil"}, "r_pick": {"badge": "Pick up", "tone": "yes", "title": "Download it now", "summary": "You do not need a CAC to pick up files. You may download more than once until the 7 days are over.", "steps": ["Type safe.apps.mil yourself and click Pick-up, or use the link after you checked the address.", "Enter the claim ID, recipient code and claim passcode from the email.", "If the files are encrypted, ask the sender for the passphrase. It is not the claim passcode.", "Save the files somewhere that is allowed to hold them."], "url": "https://safe.apps.mil", "urlLabel": "Official address: safe.apps.mil"}, "r_late": {"badge": "Expired", "tone": "no", "title": "Ask for a new package", "summary": "Packages stay for 7 days. After that the files are removed.", "steps": ["Reply to the person, not to the automatic email.", "Ask them to drop off the files again.", "If you are the CAC user and a guest sent it, create a new request."]}, "r_fake": {"badge": "Do not click", "tone": "no", "title": "Check with the sender first", "summary": "Air Force bases warned in 2023 about a copy of the DoD SAFE site on a .net address.", "steps": ["Do not open the link and do not type a code or password.", "Call the person on a number you already have.", "If it is real, type safe.apps.mil yourself and use Pick-up.", "If it is fake, report it to your security or IT office."]}, "r_request": {"badge": "Your turn", "tone": "yes", "title": "Send a drop-off request", "summary": "You start the exchange. The other person needs no CAC and no account.", "steps": ["Open safe.apps.mil, sign in with your CAC and click \"Request a Drop-off.\"", "Fill in the person's name and exact email address, and say which files you need.", "Click \"Send the Request.\" You see the request code too, in case the email gets lost.", "Tell them to upload within 14 days and to encrypt personal data.", "Download within 7 days of the upload."], "url": "https://safe.apps.mil", "urlLabel": "Official address: safe.apps.mil"}, "r_norequest": {"badge": "Not possible", "tone": "maybe", "title": "You need a CAC user in between", "summary": "Two people without a CAC cannot use DoD SAFE with each other.", "steps": ["If a DoD office is part of the exchange, ask that office to collect the files.", "If not, use a secure service your own organization has approved."]}}, "footnote": "Built from the DISA user guide and FAQ, the DoD SAFE help page and 2021 to 2026 instructions from Army and Navy offices. Your office may add its own rules."}
faq:
  - q: "Do I need an account or login for DoD SAFE?"
    a: "No. The user guide says there are no user accounts. DoD people sign in with their CAC and its PIN. Everybody else is a guest and uses a request code to send or a claim ID and passcode to pick up. A page that asks you to register or to choose a password is not DoD SAFE."
  - q: "What is the difference between the request code, the claim passcode and the passphrase?"
    a: "The request code lets a guest upload. The claim ID, recipient code and claim passcode let someone download. The passphrase opens encrypted files, and it is the only one that DoD SAFE never sends. If a file will not open after download, the passphrase is what you are missing."
  - q: "Why did I not get the email from DoD SAFE?"
    a: "The help page names two usual reasons: a typing mistake in your address, or a mail server that blocks the automatic messages. Ask your contact to check the address first. A CAC user can also open the Outbox, copy the recipient link and send it to you directly."
  - q: "Can a drop-off request link be used twice?"
    a: "Plan for one use. The papers we read do not promise a second upload, and offices can word this differently. If you forgot a file, ask for a new request. A finished package is different: the recipient can download it as often as needed for 7 days."
  - q: "My browser says the DoD SAFE certificate is not trusted. What now?"
    a: "The help page says this happens when a browser does not know the DoD certificate authorities. First check that the address is exactly safe.apps.mil. Then ask your DoD contact or their help desk how to install the DoD certificates. If you cannot confirm the address, close the page."
  - q: "Can I use DoD SAFE for private files?"
    a: "No. The rules of behavior on the help page limit it to official or authorized purposes. A background check form or medical record that a DoD office asked you for is official use. Holiday photos for a friend in uniform are not."
  - q: "Is the DoD Safe Helpline the same thing?"
    a: "No. The names look alike, but the DoD Safe Helpline is a confidential support line for people in the defense community affected by sexual assault. It is open around the clock at 877-995-5247 and safehelpline.org. It has nothing to do with files."
---
## What is DoD SAFE, and what is the official website?

**The only official address is [safe.apps.mil](https://safe.apps.mil).** DoD SAFE stands for Secure Access File Exchange. The Defense Information Systems Agency (DISA) runs it so that people can move unclassified files that are too large or too sensitive for normal email. StudyDex is not a government site. We cannot log you in, find a package or accept a file.

DoD SAFE took over in August 2019 from an older Army service that was also called SAFE. That is why some instructions online still show a 2 GB limit and another address.

| You are | Send files | Pick up files | Ask others for files |
|---|---|---|---|
| CAC user | Yes, to any email address | Yes | Yes |
| Civilian agency employee with a PIV card | Only with a request | Yes | No |
| Contractor, recruit, veteran or family member without a CAC | Only with a request | Yes | No |

If you do have the card but it does not work, start with our guide to the [Common Access Card](/study-guides/dod-security-training/common-access-card).

## How do you use the DoD SAFE drop off without a CAC?

**Someone with a CAC has to invite you.** You cannot start a transfer yourself. Ask your DoD contact for a "drop-off request," then use the link or the request code in the automatic email.

{{figure:diagram}}

1. **Send your contact your exact email address.** The request goes there and nowhere else.
2. **Open the request email.** It holds a link and a code. The 2019 user guide describes a 12-digit code.
3. **Click the link, or type safe.apps.mil and click Drop-off.** Enter the code if the page asks for it.
4. **Check "Encrypt every file"** if there is anything personal, medical or controlled in the files. Make a passphrase of at least 10 characters.
5. **Add the files and a short note,** then click "Drop-off Files."
6. **Confirm that nothing is classified.** The page asks you before it uploads.
7. **Call your contact with the passphrase** and ask for a message when the files are open.

A deadline changes the plan. An Army notice from October 2026 told companies to ask for the link a full day before proposals were due. Do the same with any deadline: ask early, upload hours ahead, and keep the confirmation.

## How do you send files or request a drop off with a CAC?

Sign in at safe.apps.mil with your CAC, click **Drop-off**, add recipients and files, and send. The help page names two certificates that work: the signature certificate from the DoD Email authority, or the PIV authentication certificate. If the page rejects you, close the browser and choose the other one.

To collect files from someone without a CAC, click **Request a Drop-off** instead. Fill in the person's name and email address and click "Send the Request." You see the request code on your screen as well, which helps when the email lands in a junk folder.

The **Outbox** shows what you sent. From there you can resend a package, copy the recipient's link or delete a drop-off you sent to the wrong person. Times in the Outbox are in [Zulu time](/study-guides/military-standards/zulu-time), so an evening package can carry tomorrow's date.

## What are the DoD SAFE file size and time limits?

**One package holds 25 files and 8 GB, and stays for 7 days.** The table collects each limit with the document it comes from, because many pages mix old and new numbers.

| Limit | Value | Where it is stated |
|---|---|---|
| Size of a package | 8 GB | DISA FAQ and help page |
| Files in a package | 25 | DISA FAQ and help page |
| Time to pick up | 7 days | DISA FAQ and user guide |
| Time to use a drop-off request | 14 days | Help page, Army notice of October 2026 |
| Shortest passphrase | 10 characters | User guide, 2019 |
| Recipients of one package | 500 | Help page, 2020 |
| Transfers per day | No limit | DISA FAQ |

The October 2026 notice confirms the 14 days. One DoD privacy office tells its users 7 days for the code, so go by the date in your own email. The other limits come from papers of 2019 and 2020 or without a date, and the site itself has the last word.

Too big? Zip the files first, because a zip counts as one. If the zip is still over 8 GB, split it and send several packages.

DISA is looking for a replacement. In a notice from December 2025, updated in November 2026, it asked companies for a system that can move up to 40 GB and lets users set how long files stay. That is a wish list. Until safe.apps.mil says otherwise, plan with 8 GB and 7 days.

## What can you send through DoD SAFE?

**Unclassified files only.** Within that, DoD SAFE may carry [controlled unclassified information](/study-guides/dod-security-training/what-is-cui), personal data and medical records, but the sender must check the encryption box. The service protects every upload on its way. Only the box protects the file while it waits on the server.

| File | DoD SAFE? | Encryption box |
|---|---|---|
| Training slides, public documents | Yes | Your choice |
| Forms with a Social Security number | Yes | Must be checked |
| Medical records | Yes | Must be checked |
| CUI | Yes | Must be checked |
| Classified information | **Never** | Does not help |

A classified file on this service is a spill, even for a minute. Our guide on [how to prevent spillage](/study-guides/dod-security-training/how-can-you-prevent-spillage) covers what to do next.

**Do not put the passphrase next to the files.** Official papers differ here. The 2019 user guide allows it in the note, while the later help page asks for a secure channel such as an encrypted email or a phone call. The phone call is the safer habit. Pick a passphrase that is not a name plus a year. Our [password strength test](/study-guides/it-cybersecurity/password-strength-test) explains what makes one hard to guess.

Forms with a Social Security number are often filled in at a library, an airport or a shared desk. A filter that narrows the view keeps the person beside you from reading the screen.

{{product:privacy-screen}}

## Is that DoD SAFE login page real?

**Look at the part of the address right after https://. It must read safe.apps.mil, and a slash or nothing may follow the .mil.** In 2023 several Air Force bases warned about a copy of the site on a .net address. Search results also show pages with "DoD SAFE" in their name that do not belong to the government.

- **No password, ever.** DoD SAFE uses a CAC or a code. A password box is a warning sign.
- **Expect the email.** If nobody told you files were coming, call the sender on a number you already have.
- **Type the address.** Then use Pick-up and copy the codes from the email.
- **Report a fake** to your security or IT office. The tricks behind such messages are explained in our guide to [social engineering](/study-guides/it-cybersecurity/social-engineering).

Your own email account deserves care too, because request links and claim codes arrive there. A security key adds a second step that a fake page cannot copy. It does not replace a CAC and does not work on DoD SAFE itself.

{{product:yubikey}}

If your job is slowly turning into the one that answers these questions for the whole office, a Security+ book covers encryption, certificates and phishing in more depth. More short guides are in the [DoD security training section](/study-guides/dod-security-training).

{{product:security-plus-book}}

{{figure:infographic}}

## Sources

- [DISA, DoD SAFE Frequently Asked Questions, version 1.2 (PDF)](https://dl.dod.cyber.mil/wp-content/uploads/dcs/pdf/unclass-DoD_SAFE_FAQs_v1.2.pdf)
- [DISA, DoD SAFE User Guide, version 0.2d, for public release (September 2019), solicitation copy (PDF)](https://imlive.s3.amazonaws.com/Federal%20Government/ID76598421272471304423826999309012668475/Attachment%201%20-%20DOD_SAFE_User_Guidev0_2d1.pdf)
- [DoD SAFE help page, printed March 2020, solicitation copy (PDF)](https://imlive.s3.amazonaws.com/Federal%20Government/ID6518056632067419855927068968224429283/Attachment%20P8%20-%20DoD%20SAFE%20Help.pdf)
- [U.S. Army, DoD SAFE site instructions (PDF)](https://api.army.mil/e2/c/downloads/2025/12/11/34e900ab/dod-secure-access-file-exchange-safe-instructions.pdf), with the current wording of the encryption box
- [Army solicitation notice of October 2026, copy](https://www.fbodaily.com/archive/2026/10-October/28-Oct-2026/FBO-08013053.htm), on the 14-day drop-off link
- [DISA, DoD SAFE modernization notice, HigherGov copy](https://www.highergov.com/contract-opportunity/department-of-defense-secure-access-file-exchange-622673683-r-6aef8/)
- [Air Force Materiel Command, Beware of fake DoD SAFE site (June 2023)](https://www.afmc.af.mil/News/Article-Display/Article/3420265/cyber-hygiene-beware-of-fake-dod-safe-site/)
- [DoD Privacy and Civil Liberties, CASES Act requests](https://pclt.defense.gov/DIRECTORATES/Privacy-and-Civil-Liberties-Directorate/CASES-Act/External/), on a 7-day code
- [FedScoop, DISA launches new file transfer system (August 2019)](https://fedscoop.com/?p=33441)
- [U.S. Army, DoD Safe Helpline number](https://www.army.mil/article/117882/dod_safe_helpline_number_1_877_995_5247_sexual_assault_support_for_the_dod_community)

Last checked: January 1, 2027.
