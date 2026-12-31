/**
 * Pillar groups shown on a subject hub, linking to guides that live in other
 * subject folders (their URLs predate the hub). This is the hub -> cluster
 * layer of the topical map (TOPICAL_MAP.md). Entries are "<subject>/<slug>";
 * a guide that is not live is skipped.
 */
export type HubLinkGroup = { heading: string; intro: string; guides: string[] };

export const HUB_LINKS: Record<string, { title: string; groups: HubLinkGroup[] }> = {
  "dod-security-training": {
    title: "More DoD and federal training answers",
    groups: [
      {
        heading: "Controlled Unclassified Information (CUI)",
        intro: "Who marks CUI, how it is reviewed and how it moves.",
        guides: [
          "government-civics/who-is-responsible-for-applying-cui-markings-and-dissemination",
          "it-cybersecurity/cui-documents-must-be-reviewed-according-to-which-procedures",
          "it-cybersecurity/which-of-the-following-is-true-of-transmitting-sensitive",
        ],
      },
      {
        heading: "Classified information and physical security",
        intro: "Cover sheets, guidance documents, compilation, containers, infractions and spillage.",
        guides: [
          "government-civics/what-coversheet-is-attached-to-help-protect-a-secret-document",
          "government-civics/which-document-provides-the-basic-guidance-and-regulatory",
          "government-civics/your-new-material-may-aggregate-or-bring-together",
          "government-civics/administrative-civil-or-criminal-sanctions-may-be-imposed",
          "government-civics/all-of-the-following-are-ways-to-promote-the-sharing-of-information",
          "it-cybersecurity/how-is-a-security-infraction-different-from-a-security-violation",
          "it-cybersecurity/when-opening-and-closing-a-security-container-complete-the",
          "it-cybersecurity/which-physical-security-countermeasures-are-designed-to-prevent",
          "it-cybersecurity/which-of-the-following-is-true-of-spillage",
        ],
      },
      {
        heading: "Personnel security, reporting and foreign travel",
        intro: "Investigations, reinvestigation, what you must report, prepublication review and travel rules.",
        guides: [
          "government-civics/the-personnel-security-program-protects-national-security",
          "government-civics/the-tier-3-investigation-is-designated-for-the-following-positions",
          "government-civics/which-periodic-reinvestigation-is-required-for-continued-secret",
          "government-civics/which-of-the-following-information-must-be-reported",
          "government-civics/which-of-the-materials-listed-are-subject-to-prepublication-review",
          "government-civics/prior-to-foreign-travel-all-dod-government-personnel-must",
        ],
      },
      {
        heading: "Cyber Awareness Challenge",
        intro: "The DoD annual cyber training: removable media, URLs, hoaxes, PII, passwords and the scenario questions.",
        guides: [
          "it-cybersecurity/which-of-the-following-is-true-of-removable-media-and-portable",
          "it-cybersecurity/which-of-the-following-is-true-of-compressed-urls",
          "it-cybersecurity/which-of-the-following-is-true-of-internet-hoaxes",
          "it-cybersecurity/which-of-the-following-is-a-best-practice-when-browsing-the-internet",
          "it-cybersecurity/which-personally-owned-peripherals-can-you-use-with-government",
          "it-cybersecurity/how-can-you-prevent-viruses-and-malicious-code",
          "it-cybersecurity/how-can-you-protect-your-home-computer-cyber-awareness",
          "it-cybersecurity/how-can-you-protect-yourself-from-identity-theft-cyber-awareness",
          "it-cybersecurity/which-of-the-following-is-an-example-of-a-strong-password",
          "it-cybersecurity/which-of-the-following-is-an-example-of-two-factor-authentication",
          "it-cybersecurity/which-of-the-following-is-not-an-example-of-pii",
          "it-cybersecurity/which-of-the-following-is-responsible-for-most-of-the-recent-pii",
          "it-cybersecurity/which-action-requires-an-organization-to-carry-out-a-privacy-impact",
          "it-cybersecurity/what-type-of-information-does-this-personnel-roster-represent",
          "it-cybersecurity/what-is-not-a-physical-security-measure-for-your-home",
          "it-cybersecurity/evelyn-is-a-system-administrator-at-her-agency",
          "it-cybersecurity/while-picking-up-lunch-at-a-cafe-thom",
          "it-cybersecurity/william-is-a-sanitation-worker-at-a-dod-facility",
          "it-cybersecurity/your-organization-has-a-new-requirement-for-annual-security-training",
        ],
      },
      {
        heading: "Antiterrorism, SERE and the Code of Conduct",
        intro: "Hostage situations, proof of life, capture, escape and trafficking in persons.",
        guides: [
          "government-civics/what-should-you-not-do-during-a-hostage-rescue-attempt",
          "government-civics/when-providing-proof-of-life-what-information-should-you-include",
          "government-civics/what-are-the-goals-of-using-a-disguise",
          "fema-ics-nims/actions-to-take-when-capture-is-imminent-include",
          "fema-ics-nims/when-are-personnel-always-authorized-to-escape",
          "government-civics/trafficking-in-persons-consists-of-which-of-the-following",
        ],
      },
      {
        heading: "Travel, finance, records and military administration",
        intro: "DTS receipts, the travel card, advance decisions, records and career questions.",
        guides: [
          "government-civics/which-statement-is-not-true-about-receipts",
          "accounting-finance/why-should-you-log-into-your-online-or-mobile-app-account",
          "accounting-finance/to-whom-would-you-forward-a-request-for-an-advance-decision-when",
          "business-management/which-of-the-following-documents-are-considered-a-record",
          "business-management/the-army-s-file-plan-is-better-known-as",
          "government-civics/authority-to-upgrade-a-discharge-is-approved-by-what-authority",
          "government-civics/the-keys-to-success-in-joint-assignments-are",
          "government-civics/the-navy-enlisted-advancement-system-has-what-primary-objective",
        ],
      },
      {
        heading: "Military standards and basic training",
        intro: "Fitness tests, body composition, ranks and boot camp, with calculators.",
        guides: [
          "military-standards/air-force-pft-calculator",
          "military-standards/army-fitness-test-calculator",
          "military-standards/navy-prt-calculator",
          "military-standards/marine-pft-calculator",
          "military-standards/army-height-and-weight-standards",
          "military-standards/marine-corps-ranks",
          "military-standards/military-time-converter",
          "military-standards/military-alphabet",
          "military-standards/military-pay-calculator",
          "military-standards/military-ribbons",
          "military-standards/court-martial",
        ],
      },
      {
        heading: "Federal employment and contractors",
        intro: "Pay tables, retirement, hiring status and the codes a contractor needs.",
        guides: [
          "government-civics/gs-pay-calculator",
          "government-civics/fers-retirement",
          "government-civics/fers-retirement-calculator",
          "government-civics/protected-veteran",
          "government-civics/sdvosb",
          "government-civics/no-fear-act",
        ],
      },
      {
        heading: "Cyber awareness and IT security roles",
        intro: "Social engineering, passwords, action plans and who answers for a system.",
        guides: [
          "it-cybersecurity/social-engineering",
          "it-cybersecurity/call-spoofing",
          "it-cybersecurity/password-strength-test",
          "it-cybersecurity/poam",
          "it-cybersecurity/information-system-security-officer",
        ],
      },
    ],
  },
  "veterans-benefits": {
    title: "More guides for separating and retired service members",
    groups: [
      {
        heading: "Discharge, pay and records",
        intro: "What a discharge means for benefits, how to have it changed and how to read a pay statement.",
        guides: [
          "military-standards/types-of-military-discharge",
          "government-civics/authority-to-upgrade-a-discharge-is-approved-by-what-authority",
          "dod-security-training/leave-and-earnings-statement",
          "government-civics/protected-veteran",
          "government-civics/sdvosb",
          "government-civics/sf-50",
        ],
      },
    ],
  },
  "transportation-safety": {
    title: "More driving and hazardous materials guides",
    groups: [
      {
        heading: "Hazard labels, forklifts and driving rules",
        intro: "The workplace side of hazardous materials and vehicles.",
        guides: [
          "osha-safety/ghs-pictograms",
          "osha-safety/types-of-forklifts",
          "osha-safety/what-does-sds-stand-for",
          "dod-security-training/dbids",
          "dod-security-training/common-access-card",
        ],
      },
    ],
  },
  "military-standards": {
    title: "More guides for recruits and service members",
    groups: [
      {
        heading: "Guard duty, values and first aid",
        intro: "What recruits recite, and the casualty care every service teaches.",
        guides: [
          "dod-security-training/11-general-orders",
          "dod-security-training/army-values",
          "dod-security-training/9-line-medevac",
          "dod-security-training/tccc",
          "dod-security-training/sere-training",
        ],
      },
      {
        heading: "Pay, ID card, orders and career",
        intro: "The pay statement, the CAC, Article 92, advancement and discharge upgrades.",
        guides: [
          "dod-security-training/leave-and-earnings-statement",
          "dod-security-training/common-access-card",
          "dod-security-training/ucmj-article-92",
          "government-civics/the-navy-enlisted-advancement-system-has-what-primary-objective",
          "government-civics/authority-to-upgrade-a-discharge-is-approved-by-what-authority",
        ],
      },
    ],
  },
  "health-medicine": {
    title: "HIPAA, VA and healthcare compliance training",
    groups: [
      {
        heading: "HIPAA Privacy, Security and Breach rules",
        intro: "Who the rules cover, authorizations, accounting of disclosures, complaints and breaches.",
        guides: [
          "health-medicine/the-hipaa-privacy-rule-applies-to-which-of-the-following",
          "health-medicine/the-hipaa-security-rule-applies-to-which-of-the-following",
          "health-medicine/a-hipaa-authorization-has-which-of-the-following-characteristics",
          "health-medicine/under-hipaa-a-disclosure-accounting-is-required",
          "health-medicine/a-covered-entity-must-have-an-established-complaint-process",
          "health-medicine/which-of-the-following-are-common-causes-of-breaches",
          "health-medicine/which-of-the-following-are-breach-prevention-best-practices",
        ],
      },
      {
        heading: "VA (VHA) and compliance programs",
        intro: "VHA integrity and IntegratedEthics, Section 1557 and the Medicare compliance program elements.",
        guides: [
          "health-medicine/why-is-acting-with-integrity-and-compliance-in-vha-important",
          "health-medicine/which-is-part-of-the-integrated-ethics-model",
          "health-medicine/which-of-the-following-would-be-considered-permissible-under-section",
          "health-medicine/at-a-minimum-an-effective-compliance-program-includes-four-core",
        ],
      },
    ],
  },
};
