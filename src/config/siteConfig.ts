const getTodayFormatted = () => {
  const today = new Date();
  return today.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const siteConfig = {
  // Organization Details
  organization: {
    name: process.env.NEXT_PUBLIC_ORG_NAME || "Global Financial Fraud Watch",
    tagline: process.env.NEXT_PUBLIC_ORG_TAGLINE || "An Independent Financial Integrity & Asset Recovery Body",
    website: process.env.NEXT_PUBLIC_ORG_WEBSITE || "globalffwatch.com",
    websiteUrl: process.env.NEXT_PUBLIC_ORG_WEBSITE_URL || "https://globalffwatch.com",
  },

  // Case Details
  case: {
    reference: process.env.NEXT_PUBLIC_CASE_REFERENCE || "GFFW-2025-07-015-JACOBSON",
    date: getTodayFormatted(),
    status: process.env.NEXT_PUBLIC_CASE_STATUS || "FUNDS SECURED",
    type: process.env.NEXT_PUBLIC_CASE_TYPE || "Romance Scam / Financial Fraud",
    notificationType: process.env.NEXT_PUBLIC_NOTIFICATION_TYPE || "URGENT NOTIFICATION: FRAUDULENT TRANSACTION INTERCEPTED",
  },

  // Recipient Details
  recipient: {
    name: process.env.NEXT_PUBLIC_RECIPIENT_NAME || "DANNY K. LEWI",
    address: {
      line1: process.env.NEXT_PUBLIC_RECIPIENT_ADDRESS_1 || "144 Holualoa",
      line2: process.env.NEXT_PUBLIC_RECIPIENT_ADDRESS_2 || "Kailua Kona, HI 96725",
    },
    financialInstitution: process.env.NEXT_PUBLIC_RECIPIENT_INSTITUTION || "Chase Bank",
    transactionReference: process.env.NEXT_PUBLIC_TRANSACTION_REF || "CHASE-0725-LEWI",
  },

  // Transaction Details
  transaction: {
    amount: process.env.NEXT_PUBLIC_TRANSACTION_AMOUNT || "2,684,000.00 USD",
    additionalLosses: process.env.NEXT_PUBLIC_ADDITIONAL_LOSSES || "Over $20,000 via Visa/Mastercard gift cards (2019–2021)",
    inheritanceNote: process.env.NEXT_PUBLIC_INHERITANCE_NOTE || "45% inheritance share diverted to an unauthorized third party in 2025 (now secured)",
    originatingEntity: process.env.NEXT_PUBLIC_ORIGINATING_ENTITY || "Chase Bank",
    intendedTransferDate: process.env.NEXT_PUBLIC_TRANSFER_DATE || "July 15, 2025",
    interceptionDate: process.env.NEXT_PUBLIC_INTERCEPTION_DATE || "July 22, 2025",
    currentStatus: process.env.NEXT_PUBLIC_CURRENT_STATUS || "Funds Secured by GFFW",
  },

  // Case Officer
  caseOfficer: {
    name: process.env.NEXT_PUBLIC_OFFICER_NAME || "Casper Imka",
    initials: process.env.NEXT_PUBLIC_OFFICER_INITIALS || "CI",
    title: process.env.NEXT_PUBLIC_OFFICER_TITLE || "Senior Fraud Investigator & Asset Recovery Specialist",
    department: process.env.NEXT_PUBLIC_OFFICER_DEPARTMENT || "Global Financial Fraud Watch",
    email: process.env.NEXT_PUBLIC_OFFICER_EMAIL || "casper.imka@support-globalffwatch.com",
    verified: true,
  },

  // Contact Information
  contact: {
    securePortalUrl: process.env.NEXT_PUBLIC_SECURE_PORTAL_URL || "https://gffw-2025-07-015-jacobson.globalffwatch.com",
    securePortalDisplay: process.env.NEXT_PUBLIC_SECURE_PORTAL_DISPLAY || "https://gffw-2025-07-015-jacobson.globalffwatch.com",
    alternatePortalUrl: process.env.NEXT_PUBLIC_ALT_PORTAL_URL || "https://gffw-2025-07-015-jacobson.globalffwatch.com",
  },

  // Case Documentation
  documentation: {
    investigationReport: process.env.NEXT_PUBLIC_DOC_INVESTIGATION || "GFFW-IR-2025-08934",
    forensicAnalysis: process.env.NEXT_PUBLIC_DOC_FORENSIC || "FA-0725-4456",
    lawEnforcementRef: process.env.NEXT_PUBLIC_DOC_LAW_ENFORCEMENT || "IC3-2025-077532",
    assetHoldReference: process.env.NEXT_PUBLIC_DOC_ASSET_HOLD || "GFFW-AH-0892",
  },

  // Timeline Events
  timeline: [
    {
      date: process.env.NEXT_PUBLIC_TIMELINE_1_DATE || "2019 – 2021",
      title: process.env.NEXT_PUBLIC_TIMELINE_1_TITLE || "Romance Scam Financial Losses",
      description: process.env.NEXT_PUBLIC_TIMELINE_1_DESC || "Over this period, the victim was manipulated into purchasing and sending more than $20,000 in Visa and Mastercard gift cards. These transactions were later confirmed to be part of a long-running romance scam operation.",
      status: "completed" as const,
    },
    {
      date: process.env.NEXT_PUBLIC_TIMELINE_2_DATE || "July 15, 2025",
      title: process.env.NEXT_PUBLIC_TIMELINE_2_TITLE || "Unauthorized Diversion of Inheritance Funds",
      description: process.env.NEXT_PUBLIC_TIMELINE_2_DESC || "Funds totaling $1,000,000, originating from Chase Bank, were unlawfully diverted to an account held by Sean Holcombe through the use of a fraudulent marriage certificate. This diversion was subsequently linked to a coordinated scam operation.",
      status: "completed" as const,
    },
    {
      date: process.env.NEXT_PUBLIC_TIMELINE_3_DATE || "July 18, 2025",
      title: process.env.NEXT_PUBLIC_TIMELINE_3_TITLE || "Suspicious Activity Identified",
      description: process.env.NEXT_PUBLIC_TIMELINE_3_DESC || "The Global Financial Fraud Watch Service (GFFW) detected irregular transaction patterns consistent with known international cybercrime activity. An investigation was opened.",
      status: "completed" as const,
    },
    {
      date: process.env.NEXT_PUBLIC_TIMELINE_4_DATE || "July 20, 2025",
      title: process.env.NEXT_PUBLIC_TIMELINE_4_TITLE || "Forensic Confirmation of Fraudulent Diversion",
      description: process.env.NEXT_PUBLIC_TIMELINE_4_DESC || "Digital forensic analysis confirmed that the inheritance funds were intercepted and rerouted by sophisticated threat actors during the transfer process.",
      status: "completed" as const,
    },
    {
      date: process.env.NEXT_PUBLIC_TIMELINE_5_DATE || "July 22, 2025",
      title: process.env.NEXT_PUBLIC_TIMELINE_5_TITLE || "Intervention & Recovery of Diverted Funds",
      description: process.env.NEXT_PUBLIC_TIMELINE_5_DESC || "GFFW, in collaboration with law-enforcement and cybersecurity partners, executed a targeted intervention. The diverted inheritance funds were successfully secured and placed under GFFW monitoring to prevent further unauthorized access.",
      status: "current" as const,
    },
  ],

  // Required Actions
  requiredActions: {
    forInstitution: [
      "Acknowledge receipt of this notification",
      "Flag related inquiries in monitoring systems",
      "Advise client to contact GFFW immediately",
    ],
    forRecipient: [
      "Contact Case Officer Charles without delay",
      "Prepare identification documents",
      "Gather proof of expected transaction",
      "Follow secure verification protocol",
    ],
  },

  // Footer
  footer: {
    disclaimer: process.env.NEXT_PUBLIC_DISCLAIMER || "Global Financial Fraud Watch (GFFW) is an independent body specializing in fraud detection, investigation, and asset recovery, working in support of and in coordination with official government law enforcement agencies globally.",
    importantNotice: process.env.NEXT_PUBLIC_IMPORTANT_NOTICE || "All recovery processes follow strict legal and compliance frameworks. Beware of imposters posing as GFFW representatives. Always verify contact through our official website at https://globalffwatch.com.",
    copyright: process.env.NEXT_PUBLIC_COPYRIGHT || "© 2025 Global Financial Fraud Watch. All rights reserved. This communication is confidential and intended solely for the addressee(s).",
  },
};



export type SiteConfig = typeof siteConfig;
