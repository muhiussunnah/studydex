---
title: "Call Spoofing: How to Tell, What to Do and What the Law Says"
slug: "call-spoofing"
subject: "it-cybersecurity"
volume: 14800
answer: "Call spoofing is when a caller falsifies the name or number on your caller ID to hide who is really calling. You cannot detect it from the screen, so hang up and call back on a number from the organization's own website or your statement. It is illegal in the US when done to defraud, cause harm or wrongfully obtain something of value."
updated: "2027-03-01"
publishAt: "2027-03-01T16:20:00.000Z"
metaTitle: "Call Spoofing: What It Is, How to Tell and What to Do"
metaDescription: "Call spoofing puts a false name or number on your caller ID. How to check a DFAS, VA or IRS call, what a check mark proves, and what the law says."
products: ["yubikey", "security-plus-book", "privacy-screen", "webcam-cover"]
figures:
  diagram: {alt: "Four steps for a suspicious call, hang up, look up the number, call back and report, above a table showing what each phone display proves: a familiar name or number proves nothing, a check mark means a carrier vouches for the number but not the caller, no check mark does not mean the call is fake, and a spam label is an estimate by the carrier", caption: "What to do, and what the display on your phone can and cannot prove. Sources: FCC 25-76, FCC 26-32 and the FTC.", width: 1600, height: 900}
  infographic: {alt: "Call spoofing infographic: only 38 percent of calls ending in the US carried a caller ID signature in September 2025, down from 49 percent in October 2024; the A, B and C attestation levels; how DFAS, VA, the IRS and Social Security really make contact; FCC penalties of up to $14,432 per violation, three times that per day and $1,443,275 in total; and where to report", caption: "Why the display cannot settle it, how agencies really make contact, the penalties and the reporting list. Sources: FCC, FTC, VA, IRS and VSAFE.", width: 1200, height: 3752}
widget:
  type: "decision-path"
  placement: "top"
  props: {"title": "Is this call real?", "prompt": "Answer two questions to get the right next step and the right office.", "start": "q1", "questions": {"q1": {"question": "What happened?", "help": "Do not enter any number or personal detail here. The tool does not need one.", "options": [{"label": "Someone is calling now, or just called", "next": "q2"}, {"label": "I already gave them something", "next": "q3"}, {"label": "Strangers say my number called them", "next": "r_mine"}, {"label": "I have a voicemail asking me to call back", "next": "r_vm"}]}, "q2": {"question": "Who did the caller claim to be?", "help": "The name on the screen does not count. Go by what the caller said.", "options": [{"label": "DFAS or myPay", "next": "r_dfas"}, {"label": "Department of Veterans Affairs", "next": "r_va"}, {"label": "IRS", "next": "r_irs"}, {"label": "Social Security", "next": "r_ssa"}, {"label": "Police, a court, CBP or base security", "next": "r_police"}, {"label": "My own help desk or a senior officer", "next": "r_it"}, {"label": "My bank or credit union", "next": "r_bank"}, {"label": "A local number I do not know", "next": "r_local"}]}, "q3": {"question": "What did they get?", "help": "If it is more than one, start with money, then come back for the rest.", "options": [{"label": "Money, a transfer or gift card numbers", "next": "r_money"}, {"label": "My Social Security number or bank details", "next": "r_ssn"}, {"label": "A password, PIN or sign-in code", "next": "r_pw"}, {"label": "Information about work, a unit or a system", "next": "r_work"}]}}, "results": {"r_dfas": {"badge": "Hang up", "tone": "no", "title": "DFAS does not cold-call you about pay errors", "summary": "The Illinois Attorney General's warning to service members says DFAS makes no unsolicited calls about payroll mistakes or debts, and never demands payment by phone.", "steps": ["End the call without confirming your name, rank or deposit", "Sign in to myPay from your own bookmark and read the pay statement itself", "Ask your finance office about any difference, then report the call to the FTC"], "url": "https://www.dfas.mil/mypayinfo/mypayaccountprotection", "urlLabel": "DFAS, myPay Account Protection"}, "r_va": {"badge": "Check it yourself", "tone": "maybe", "title": "VA debts start with a letter, not a call", "summary": "VA says it notifies you of a debt by letter, never asks for your login or password, and does not take gift cards, wire transfers or bitcoin.", "steps": ["Hang up and sign in at VA.gov to see whether a debt exists", "Call VA at 800-827-1000, or the Debt Management Center at 800-827-0648", "Report a fake call to VSAFE at 833-388-7233"], "url": "https://benefits.va.gov/BENEFITS/fraud-prevention.asp", "urlLabel": "VA, fraud prevention"}, "r_irs": {"badge": "Check it yourself", "tone": "maybe", "title": "The IRS writes first and does not threaten arrest", "summary": "The IRS says it normally makes first contact by mail. It may phone about account matters, but it never calls to demand payment on the spot or to threaten arrest.", "steps": ["Hang up and look at your online account at irs.gov", "If you still have a question, call 800-829-1040", "Report an impostor to the Treasury inspector general (TIGTA) at 800-366-4484"], "url": "https://www.irs.gov/help/how-to-know-if-its-really-the-irs", "urlLabel": "IRS, how to know it is really the IRS"}, "r_ssa": {"badge": "Hang up", "tone": "no", "title": "Social Security will not ask you to protect your money", "summary": "The federal VSAFE site says Social Security never tells you to move money to protect it, never demands secrecy and never asks for gift cards or cryptocurrency.", "steps": ["End the call and do not confirm your number, even in part", "Find the contact number at ssa.gov yourself", "Report the call to the Social Security inspector general at oig.ssa.gov"], "url": "https://vsafe.gov/", "urlLabel": "VSAFE.gov"}, "r_police": {"badge": "Hang up", "tone": "no", "title": "Real officers do not collect money by phone", "summary": "In August 2026 the FCC described spoofed calls that showed the real number of a Texas police department and of a CBP port in Virginia. The number on the screen was correct. The caller was not.", "steps": ["End the call even if the caller threatens a warrant", "Look up the public number of the office and call it yourself", "If the caller used your installation's name, tell base security as well"], "url": "https://consumer.ftc.gov/articles/phone-scams", "urlLabel": "FTC, Phone Scams"}, "r_it": {"badge": "Call back", "tone": "maybe", "title": "Verify it on the number you already use", "summary": "One FCC case from May 2026 involved employees called on their own phones by a fake IT department. The display showed the company's real toll-free number.", "steps": ["Do not install, read out or approve anything during the call", "Hang up and dial the help desk or the officer from your own directory", "Write down the time and the number shown, and report it to your security point of contact"], "url": "https://docs.fcc.gov/public/attachments/DOC-424283A1.pdf", "urlLabel": "FCC notice, August 24, 2026"}, "r_bank": {"badge": "Call back", "tone": "maybe", "title": "Use the number on your card", "summary": "A bank may phone about a real charge, so the safe habit is the same for true and false calls: end it and dial the bank yourself.", "steps": ["Do not read out a one-time code, even to stop a payment", "Call the number printed on your card or statement", "If the call was false, ask the bank to note it on your account"], "url": "https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams", "urlLabel": "FTC, contact the company yourself"}, "r_local": {"badge": "Let it ring", "tone": "maybe", "title": "A local number says nothing about location", "summary": "The FTC notes that a call that looks local may come from anywhere in the world. The DISA course tells you to send unknown numbers to voicemail.", "steps": ["Do not answer. A caller with a reason will leave a message", "If you did answer a recording, press no keys", "Report repeated calls at DoNotCall.gov"], "url": "https://consumer.ftc.gov/articles/phone-scams", "urlLabel": "FTC, Phone Scams"}, "r_vm": {"badge": "Do not call back", "tone": "no", "title": "Ignore the number in the message", "summary": "FTC advice for government calls is to use a number you already know is correct. A call-back number left by a scammer leads to the scammer.", "steps": ["Write down who the message claimed to be", "Find that office's number on its own website", "Call and ask whether they tried to reach you"], "url": "https://consumer.ftc.gov/articles/how-avoid-government-impersonation-scam", "urlLabel": "FTC, government impersonation scams"}, "r_mine": {"badge": "You are not the caller", "tone": "maybe", "title": "Your number is being displayed by someone else", "summary": "The FCC has its own complaint category for this. Its guide says spoofers often move to another number within hours.", "steps": ["Record a short greeting saying your number is being spoofed", "Tell people who call that you did not place the call", "File at consumercomplaints.fcc.gov: choose unwanted calls/texts, then 'my own number is being spoofed'"], "url": "https://consumercomplaints.fcc.gov/hc/en-us/articles/115002234203-Unwanted-Calls-Texts-Phone", "urlLabel": "FCC, unwanted calls and spoofing complaints"}, "r_money": {"badge": "Act today", "tone": "no", "title": "Contact the payment company first", "summary": "Speed matters more than the report. Tell the bank, card issuer, gift card company or payment app that the payment was fraud.", "steps": ["Call the company behind the payment and ask it to reverse the charge", "Keep the gift card and the receipt, if you used one", "File at IC3.gov and ReportFraud.ftc.gov", "Refuse anyone who offers to recover the money for a fee"], "url": "https://consumer.ftc.gov/articles/phone-scams", "urlLabel": "FTC, if you already paid"}, "r_ssn": {"badge": "Act today", "tone": "no", "title": "Start a recovery plan", "summary": "IdentityTheft.gov gives steps for the exact information you lost. For bank details, call the bank before you do anything else.", "steps": ["Call your bank if account details were given", "Go to IdentityTheft.gov and follow the plan", "For a VA or military payment, check that your direct deposit has not changed"], "url": "https://www.identitytheft.gov/", "urlLabel": "IdentityTheft.gov"}, "r_pw": {"badge": "Act now", "tone": "no", "title": "Change it, then tell the help desk", "summary": "A code read out over the phone lets the caller sign in as you while you are still talking.", "steps": ["Change the password, and change it everywhere you used it", "Sign out other sessions if the account offers that", "For a work account or CAC PIN, call your help desk at once"], "url": "https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks", "urlLabel": "CISA, if you think you are a victim"}, "r_work": {"badge": "Report it", "tone": "no", "title": "Tell your security point of contact", "summary": "The DISA course says to give out no computer or network information and to take detailed notes of the contact.", "steps": ["Write down the number shown, the time, the questions and your answers", "Report it to your security point of contact or help desk", "If a foreign contact was involved, say so in the report"], "url": "https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_OnlineBehavior.pdf", "urlLabel": "DISA, Cyber Awareness Challenge 2026"}}, "footnote": "General guidance, not an official tool. In an emergency call 911 yourself. Phone numbers were checked on January 1, 2027."}
  caption: "Built from FTC, FCC, VA, IRS and VSAFE guidance and the DISA Cyber Awareness Challenge 2026. It cannot look up a number."
faq:
  - q: "What does spoofing mean?"
    a: "Spoofing means faking the source of a message so it looks like it comes from someone you trust. A phone call can carry a false number, an e-mail a false sender, and a website a look-alike address. The FBI counts phishing and spoofing together: 191,561 complaints in 2025, more than any other crime type."
  - q: "Why am I getting calls from my own number?"
    a: "A scammer has put your number in the caller ID field, hoping you will be curious enough to answer. It does not mean your phone placed the call. Do not answer, press any keys or call back. If it keeps happening, file an FCC complaint and choose the option for your own number being spoofed."
  - q: "Does blocking a spoofed number work?"
    a: "Only a little. You block the number on the display, not the caller, and spoofers change numbers often. You may also block the real owner, such as a clinic whose number was borrowed. Your carrier's call blocking and labeling tools work on calling patterns, so they help more than a personal block list."
  - q: "Does a spoofed call mean my phone was hacked?"
    a: "No. The caller only changes what is sent to your screen. The risk starts when you act on the call: reading out a code, installing software or sending money. If you did one of those, change the password and contact your help desk or bank."
  - q: "What is the difference between call spoofing and SIM swapping?"
    a: "Spoofing copies your number onto someone else's call. SIM swapping takes the number away from you: a criminal persuades a carrier to move your service to another phone and then receives your codes. If your phone loses service without a reason, call your carrier from another phone."
  - q: "Can a spoofed call be traced?"
    a: "Often, but not by you. Under FCC rules a phone company must answer a traceback request from the FCC, law enforcement or the industry traceback group within 24 hours. The group follows the call from carrier to carrier. Your complaint, with the exact time and the number shown, can help them start."
---
## What is call spoofing?

**Call spoofing is putting false information on the caller ID of a phone call.** In the FCC's words, the caller "deliberately falsifies" what your display shows. The name, the number or both can be false. A text message can be spoofed in the same way.

Not every changed number is a trick. The FCC gives the example of a doctor who phones a patient from a personal phone and shows the office number. That is allowed, because the caller may use the number and means no harm. This page is about the other kind. It explains how to recognize it and report it, and it does not explain how to do it.

Spoofing is the disguise. What the caller then says is [social engineering](/study-guides/it-cybersecurity/social-engineering), and a scam by voice call is called vishing.

## How can you tell if a call is spoofed?

**You cannot tell from the screen. Judge the request, then hang up and call back on a number you found yourself.** A spoofed call can show the correct name and the real number of an office you know, so recognizing the number is not a test.

{{figure:diagram}}

What the caller wants tells you more. Agencies have said in public how they do and do not make contact:

| The caller says | What the real office does | How to check |
|---|---|---|
| DFAS or myPay | Makes no unsolicited calls about payroll mistakes or debts | Sign in to myPay yourself and read your [leave and earnings statement](/study-guides/dod-security-training/leave-and-earnings-statement) |
| VA | Reports a debt by letter; never asks for your login or password | VA.gov, or 800-827-1000 |
| IRS | Normally writes first; never calls to demand payment now or to threaten arrest | Your account at irs.gov, or 800-829-1040 |
| Social Security | Never tells you to move money to protect it or to keep a secret | The number listed at ssa.gov |
| Police, court or CBP | Does not demand payment by phone to avoid arrest | The office's public number |
| Your help desk | Already has a number you use | Dial that number |

Two answers to a common trap: a caller may already know your name, unit or the last digits of an account, and that proves nothing. A caller who says "check the number, it is ours" is pointing at the one thing that can be faked.

## What does "verified" or a check mark on caller ID mean?

**It means a phone company vouches for the number. It says nothing about the person or the purpose of the call.** US carriers must sign calls on their internet-based networks under a system called STIR/SHAKEN. The company where the call starts picks one of three levels:

| Level | What the first phone company claims | What it means for you |
|---|---|---|
| A, full | It knows the customer and the customer's right to use the number | The number should not be spoofed |
| B, partial | It knows the customer, but not the right to the number | Not proof either way |
| C, gateway | It has no relationship with the caller, as with many calls from abroad | Not proof either way |

Some phones show a check mark for level A. Two figures in the FCC's May 2026 rulemaking notice show why that is not enough:

- **Many honest calls are unsigned.** Industry data cited by the FCC put the share of calls that reach US phones with a signature at 38 percent in September 2025, down from 49 percent in October 2024. Signatures are lost when a call crosses an older network. So a missing check mark does not mean fraud.
- **Some bad calls are signed.** One industry company told the FCC that 48 percent of illegal calls had level A. So a check mark does not mean the call is safe.

The FCC has proposed tighter signing rules, verified caller names and a label for calls from abroad. On January 1, 2027 we found no final rule for any of the three.

## What should you do during and after a spoofed call?

**End the call, look the number up yourself, call back, and report it.** You do not owe a stranger a polite ending, and you do not need proof to hang up. If a recording plays, press no keys. FTC advice is also not to trust a number just because it appears on your caller ID.

At work, follow the Cyber Awareness Challenge: verify the person's identity, write down the number, take notes and contact your security point of contact. Then use the right office:

| What happened | Where to report it |
|---|---|
| Unwanted or spoofed call, nothing lost | DoNotCall.gov or the FCC complaint site |
| You lost money or know something about the caller | ReportFraud.ftc.gov, plus IC3.gov for online crime |
| Fake VA call | VSAFE.gov or 833-388-7233 |
| Fake IRS call | TIGTA at tigta.gov or 800-366-4484 |
| Fake Social Security call | oig.ssa.gov |
| Work, unit or system information was requested | Your security point of contact |
| Social Security number given away | IdentityTheft.gov |

Note the date, the time, the number on the display and any call-back number. For VA employees or contracts, the VA inspector general has its own hotline at 800-488-8244.

Codes sent by text or read out over the phone are what many callers are after. On personal accounts that support it, a hardware security key has no code to read out, so a caller cannot talk you out of it.

{{product:yubikey}}

The guide on [protecting yourself from identity theft](/study-guides/it-cybersecurity/how-can-you-protect-yourself-from-identity-theft-cyber-awareness) covers the credit report and freeze steps.

## What if your own number is being spoofed?

**If strangers say you called them, someone is showing your number on other calls.** It usually passes. The FCC's consumer guide says spoofers often switch numbers within hours. Until then:

1. Let unknown calls go to voicemail, and add a greeting that says your number is being spoofed.
2. Tell people who reach you that you did not place the call.
3. File an FCC complaint. Pick "unwanted calls/texts" as the issue and "my own number is being spoofed" as the sub-issue.
4. Ask your carrier for help if it lasts, or if your real calls start to show a spam label.

The FCC does not resolve single complaints about unwanted calls. It uses them to guide its rules and its enforcement.

## Is call spoofing illegal?

**It is illegal when the caller intends to defraud, cause harm or wrongfully obtain anything of value.** That is the Truth in Caller ID Act, 47 U.S.C. 227(e), with the FCC rule at 47 CFR 64.1604. It covers calls and texts, and it reaches callers abroad when the person called is in the United States.

| Point | Rule | Source |
|---|---|---|
| Top civil penalty per violation | $14,432 | 47 CFR 1.80(b)(4) |
| Continuing violation | Three times that amount per day | 47 CFR 1.80(b)(4) |
| Ceiling for a single act | $1,443,275 | 47 CFR 1.80(b)(4) |
| Who can act | The FCC, and state officers in federal court | 47 U.S.C. 227(e)(5) and (6) |
| Exempt | Authorized law enforcement and intelligence work, and court orders | 47 CFR 64.1604(b) |
| Hiding your own number | Legal for ordinary callers; telemarketers must send caller ID | 47 CFR 64.1604(c) |

The amounts are the 2025 figures. The FCC made no inflation adjustment for 2026, because the October 2025 price data were never produced.

Carriers have duties too. They must block calls that claim to come from numbers on a do-not-originate list, such as lines that only take incoming calls, and numbers that are not valid. They must also answer traceback requests within 24 hours. In August 2026 the FCC warned one US carrier that other carriers could be told to block all of its traffic over spoofed calls from abroad.

More course topics are listed in the [IT and cybersecurity hub](/study-guides/it-cybersecurity).

{{figure:infographic}}

## Sources

- [47 U.S.C. 227(e), Truth in Caller ID Act](https://www.law.cornell.edu/uscode/text/47/227) and [47 CFR 64.1604](https://www.law.cornell.edu/cfr/text/47/64.1604) (Cornell LII)
- [47 CFR 1.80, forfeiture amounts](https://www.law.cornell.edu/cfr/text/47/1.80) and [FCC DA 26-600, no adjustment for 2026 (June 17, 2026)](https://docs.fcc.gov/public/attachments/DA-26-600A1.txt)
- [47 CFR 64.1200(n) and (o), traceback and do-not-originate rules](https://www.law.cornell.edu/cfr/text/47/64.1200) and [47 CFR 64.6301, STIR/SHAKEN](https://www.law.cornell.edu/cfr/text/47/64.6301)
- [FCC 26-32, proposed rule on call authentication (May 21, 2026)](https://docs.fcc.gov/public/attachments/FCC-26-32A1.pdf), paragraphs 54, 55 and 115
- [FCC 25-76, proposed rule on caller names and foreign calls (October 29, 2025)](https://docs.fcc.gov/public/attachments/FCC-25-76A1.pdf), paragraphs 10, 11, 24 and 85
- [FCC Enforcement Bureau notice (August 24, 2026)](https://docs.fcc.gov/public/attachments/DOC-424283A1.pdf)
- [FCC, Caller ID Spoofing (consumer guide)](https://www.fcc.gov/spoofing) and [complaint categories](https://consumercomplaints.fcc.gov/hc/en-us/articles/115002234203-Unwanted-Calls-Texts-Phone)
- [FTC, Phone Scams](https://consumer.ftc.gov/articles/phone-scams) and [government impersonation scams](https://consumer.ftc.gov/articles/how-avoid-government-impersonation-scam)
- [VA, fraud prevention](https://benefits.va.gov/BENEFITS/fraud-prevention.asp), [VSAFE.gov](https://vsafe.gov/) and [VA inspector general hotline](https://www.vaoig.gov/hotline)
- [IRS, how to know it is really the IRS](https://www.irs.gov/help/how-to-know-if-its-really-the-irs) and [reporting fake IRS calls and messages](https://www.irs.gov/help/report-fraud/report-fake-irs-treasury-or-tax-related-emails-and-messages)
- [Illinois Attorney General, DFAS impostor warning](https://illinoisattorneygeneral.gov/news/story/attorney-general-raoul-warns-service-members-about-pay-scams)
- [DISA, Cyber Awareness Challenge 2026: Online Behavior](https://dl.dod.cyber.mil/wp-content/uploads/trn/online/disa-cac-2026/cac-2026-web%20Public/pdf/CAC2026_OnlineBehavior.pdf)

Last checked: January 1, 2027.
