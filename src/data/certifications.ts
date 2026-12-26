
export type Certification = {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
};

export const certifications: Certification[] = [
  {
    name: "Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)",
    issuer: "Microsoft",
    date: "Earned Dec 2026",
    credentialId: "737DEC6F806DFAA0",
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/kabelohlako-4075/credentials/737dec6f806dfaa0",
  },
  {
    name: "Microsoft Certified: Azure Developer Associate (AZ-204)",
    issuer: "Microsoft",
    date: "Earned Jul 2026 · Expires Jul 2027",
    credentialId: "B0DCF3FE6B66C133",
    verifyUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/KabeloHlako-4075/B0DCF3FE6B66C133?sharingId=792E1E9F7AC008E",
  },
  {
    name: "Microsoft Certified: Azure AI Fundamentals (AI-901)",
    issuer: "Microsoft",
    date: "Earned Nov 2026",
    credentialId: "6FEC2A0A017E51D0",
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/kabelohlako-4075/credentials/6fec2a0a017e51d0",
  },
  {
    name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    date: "Earned Jun 2026",
    credentialId: "6F62F0D0CD266594",
    verifyUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/KabeloHlako-4075/6F62F0D0CD266594?sharingId=792E1E9F7AC008E",
  },
  {
    name: "Snowflake Hands-On Essentials: Data Warehousing Workshop",
    issuer: "Snowflake",
    date: "Earned Nov 30, 2026 · No Expiry",
    credentialId: "201987444",
    verifyUrl:
      "https://achieve.snowflake.com/670fec3f-60b9-4604-a010-7e60ccd7b617#acc.2CRkVB4X",
  },
  {
  name: "Snowflake Hands-On Essentials: Collaboration & Marketplace Workshop",
  issuer: "Snowflake",
  date: "Earned Dec 26, 2026 · No Expiry",
  credentialId: "205333960",
  verifyUrl:
    "https://achieve.snowflake.com/f9f35881-fe61-488f-91f1-3818e4d20e52#acc.RPB2KLim",
},
  {
    name: "GitHub Foundations (KN-GH900) — Course Completion Badge",
    issuer: "Mecer Inter-Ed",
    date: "Oct 2026",
    credentialId: "KN-GH900",
    verifyUrl:
      "https://learn.mecerintered.co.za/badges/badge.php?hash=8fdc4abfbfafd7b2f89f6c972d0dbab7ae7cb499",
  },
  {
    name: "SQL / Business Analysis",
    issuer: "Signature Academy",
    date: "Aug 2025",
  },
  {
    name: "Artificial Intelligence in the 4IR",
    issuer: "University of Johannesburg",
    date: "Dec 2024",
    credentialId: "55482308-01-VE7T",
    verifyUrl: "https://dcveri.uj.ac.za/?reference=55482308-01-VE7T",
  },
];
