import type { PortableTextBlock } from "@portabletext/types";
import type { PolicyCategory, PolicyDocument } from "../lib/types";

export interface PolicyCategoryMeta {
  id: PolicyCategory;
  label: string;
  tone: "blue" | "green" | "purple" | "yellow";
}

export const POLICY_CATEGORIES: PolicyCategoryMeta[] = [
  { id: "admissions", label: "Admissions & Onboarding", tone: "purple" },
  { id: "health-safety", label: "Health & Safety", tone: "green" },
  { id: "safeguarding", label: "Safeguarding", tone: "blue" },
  { id: "daily-care", label: "Daily Care & Outings", tone: "yellow" },
];

export interface PolicySectionBlock {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface PolicyItem {
  id: string;
  title: string;
  category: PolicyCategory;
  shortDescription: string;
  lastReviewed?: string;
  reviewedLabel?: string;
  fileUrl?: string;
  fileSizeBytes?: number;
  sections?: PolicySectionBlock[];
  portableContent?: PortableTextBlock[];
}

export const defaultPolicyItems: PolicyItem[] = [
  {
    id: "admissions-policy",
    title: "Admissions Policy",
    category: "admissions",
    shortDescription:
      "How places are allocated, opening hours, funded childcare entitlements, waiting lists and inclusive admissions.",
    lastReviewed: "2026-12-16",
    fileUrl: "/assets/documents/welcomepack/admissions-policy.pdf",
    fileSizeBytes: 320649,
    sections: [
      {
        heading: "Purpose & Scope",
        paragraphs: [
          "Little Wise Kids provides early education and childcare for children aged 6 months to 5 years, subject to Ofsted registration. The Setting Manager applies this policy consistently and records admissions decisions.",
        ],
      },
      {
        heading: "Opening Hours & Attendance",
        paragraphs: [
          "The setting opens Monday to Friday, 7:30 am to 5:30 pm. Standard morning sessions run Monday to Thursday, 7:30 am to 11:30 am. Full-day bookings are at least nine hours within opening hours, for a minimum of two days a week, ordinarily including Monday or Friday.",
          "Little Wise Kids ordinarily operates for 51 weeks of the year, closing during Christmas and New Year, Bank Holidays and designated staff training days.",
        ],
      },
      {
        heading: "How Places Are Allocated",
        paragraphs: [
          "Availability is assessed against registration conditions, EYFS ratios, space requirements, staff qualifications and confirmed bookings. Where several applicants can use the same place, priority follows:",
        ],
        bullets: [
          "Any applicable legal requirement",
          "Sibling attendance",
          "Application date",
        ],
      },
      {
        heading: "Funded Childcare",
        paragraphs: [
          "Funded hours are free. Little Wise Kids charges no consumables, top-ups, compulsory extras or non-refundable registration fees or deposits for funded places. Written notice for funded places must be received at least one calendar month before the last day of the funding term.",
        ],
      },
      {
        heading: "SEND, Disability & Medical Needs",
        paragraphs: [
          "We welcome children with special educational needs, disabilities and medical needs. We discuss support with families, make reasonable adjustments free of charge and agree any necessary care or medication plan before care begins.",
        ],
      },
    ],
  },
  {
    id: "outings-policy",
    title: "Outings Policy",
    category: "daily-care",
    shortDescription:
      "How we plan, risk-assess and supervise trips on foot and visits to local parks, libraries, museums and places of interest.",
    lastReviewed: "2026-12-01",
    sections: [
      {
        heading: "Why Outings Matter",
        paragraphs: [
          "At Little Wise Kids we feel it is important to provide opportunities for children to take part in outings so they can further develop their knowledge and ensure every child has access to the same opportunities in life.",
          "Trips can include visits on foot to the local park, library, local markets, aquarium, galleries, National Trust parks, The SS Great Britain, Chew Valley Lake and animal parks.",
        ],
      },
      {
        heading: "Procedures Followed Prior to Every Outing",
        bullets: [
          "A full outings risk assessment must be completed.",
          "Written permission / signed consent from all parents or carers is obtained prior to the outing.",
          "Staffing ratios must be maintained and adhered to at all times.",
          "Young children are pushed in pushchairs and older children are safely secured with child safety harnesses.",
          "All children’s contact and emergency contact information is taken on the trip.",
          "At least one qualified first aider is present with a suitable, complete first aid box.",
          "Any child with a healthcare plan travels with their plan documents and required medication (e.g. asthma pump or EpiPen).",
          "A member of staff carries the setting owner’s mobile number on a fully charged phone with sufficient credit for emergencies.",
        ],
      },
    ],
  },
  {
    id: "safe-sleep-rest-policy",
    title: "Safe Sleep & Rest Policy",
    category: "daily-care",
    shortDescription:
      "Our responsive, NHS- and Lullaby Trust-aligned procedures for babies, toddlers and pre-schoolers during sleep and rest.",
    lastReviewed: "2026-07-29",
    fileUrl: "/assets/documents/welcomepack/safe-sleep-and-rest-policy.pdf",
    fileSizeBytes: 319929,
    sections: [
      {
        heading: "Our Philosophy",
        paragraphs: [
          "Every child deserves to rest safely, comfortably and securely. Guided by our Screen-Free Beginnings philosophy and aligned with EYFS, NHS and The Lullaby Trust guidance, we respond to each child’s individual sleep needs rather than expecting a fixed routine.",
        ],
      },
      {
        heading: "Safe Sleep Procedures for Babies (6–12 Months)",
        bullets: [
          "Placed on their backs to sleep in a British Safety Standards-approved cot with a firm, flat mattress.",
          "Never put to sleep with a bottle to self-feed, soft toys, pillows, cot bumpers or loose bedding.",
          "Children under 6 months always have a team member in the same room for every sleep.",
          "Visual wellbeing checks completed and recorded every 10 minutes (breathing, colour, position, temperature).",
          "Room temperature maintained comfortably between 16°C and 20°C; rooms are never completely dark and remain under continuous visual supervision.",
        ],
      },
      {
        heading: "Toddlers (12 Months–3 Years) & Pre-School (3–4 Years)",
        paragraphs: [
          "Toddlers rest on individual cots with clean exclusive bedding and are checked every 10 minutes. Necklaces, teething jewellery and hooded garments are removed before sleep. Pre-school children who no longer need daytime sleep are offered quiet, purposeful activities.",
        ],
      },
      {
        heading: "Supervision & Smoke-Free Premises",
        paragraphs: [
          "Every member of staff holds a valid Paediatric First Aid qualification. Little Wise Kids operates a strict no smoking and no vaping policy throughout the premises and surrounding environment.",
        ],
      },
    ],
  },
  {
    id: "medical-emergency-policy",
    title: "Medical Emergency Preparedness & Response Policy",
    category: "health-safety",
    shortDescription:
      "How our team prepares for, responds to, communicates and reviews any medical emergency in line with EYFS and paediatric first aid guidance.",
    lastReviewed: "2026-12-01",
    fileUrl:
      "/assets/documents/welcomepack/medical-emergency-preparedness-response-policy.pdf",
    fileSizeBytes: 218901,
    sections: [
      {
        heading: "Policy Statement & Principles",
        paragraphs: [
          "Every medical emergency is managed calmly, professionally and without delay. Our approach rests on three principles: Protect the Child, Remain Calm and Professional, and Work Together.",
        ],
      },
      {
        heading: "Preparedness & Response",
        bullets: [
          "At least one practitioner holding a current Paediatric First Aid qualification is always present.",
          "Emergency equipment, first aid supplies, medication and contact details are checked daily before children arrive.",
          "Individual Healthcare Plans and Emergency Action Plans are agreed with parents before a child starts.",
          "Emergency services (999) are called immediately for unconsciousness, breathing difficulties, choking, seizures over 5 minutes, severe allergic reactions, suspected fractures or significant head injuries.",
          "Parents or emergency contacts are called without delay while another practitioner stays with the child.",
        ],
      },
      {
        heading: "Emergencies Covered",
        paragraphs: [
          "Standard Operating Procedures cover choking, anaphylaxis, asthma attacks, seizures and febrile convulsions, diabetic emergencies, burns and scalds, poisoning, fractures, head injuries, meningitis and sepsis concerns, cardiac arrest, safe sleep emergencies and emergency evacuation.",
        ],
      },
      {
        heading: "Confidentiality & Learning",
        paragraphs: [
          "All incidents are accurately documented and confidentially stored under UK GDPR and the Data Protection Act 2018. Statutory notifications are made to Ofsted, the Local Authority or HSE where required.",
        ],
      },
    ],
  },
  {
    id: "should-i-keep-my-child-off",
    title: "Should I Keep My Child Off School?",
    category: "health-safety",
    shortDescription:
      "Official UK Health Security Agency & NHS guidance on when children should stay home with common illnesses and for how long.",
    lastReviewed: "2022-04-01",
    reviewedLabel: "UKHSA guidance · Published April 2022",
    fileUrl:
      "/assets/documents/welcomepack/should-i-keep-my-child-off-school.pdf",
    fileSizeBytes: 873982,
    sections: [
      {
        heading: "Yes — Keep Your Child Off Until…",
        bullets: [
          "Chickenpox: at least 5 days from the onset of the rash and until all blisters have crusted over.",
          "Diarrhoea and Vomiting: 48 hours after their last episode.",
          "Cold and Flu-like illness (including COVID-19): no longer have a high temperature and feel well enough to attend.",
          "Impetigo: sores have crusted and healed, or 48 hours after starting antibiotics.",
          "Measles: 4 days after the rash first appeared.",
          "Mumps: 5 days after the swelling started.",
          "Scabies: they have had their first treatment.",
          "Scarlet Fever: 24 hours after starting antibiotics.",
          "Whooping Cough: 48 hours after starting antibiotics.",
        ],
      },
      {
        heading: "No — But Please Let Us Know About…",
        bullets: [
          "Hand, foot and mouth",
          "Head lice",
          "Threadworms",
          "Glandular fever",
          "Tonsillitis",
          "Slapped cheek",
        ],
      },
    ],
  },
  {
    id: "safeguarding-contacts",
    title: "Safeguarding Contacts (Bristol)",
    category: "safeguarding",
    shortDescription:
      "Key emergency, urgent referral, LADO, mental health and specialist safeguarding contact details for Bristol families and professionals.",
    lastReviewed: "2026-12-01",
    fileUrl: "/assets/documents/welcomepack/safeguarding-contacts.pdf",
    fileSizeBytes: 359826,
    sections: [
      {
        heading: "Immediate & Urgent Concerns",
        bullets: [
          "Immediate risk to a child: Call Police on 999.",
          "Urgent referral (children’s social care): First Response — 0117 903 6444.",
          "Out of Hours Referrals: Emergency Duty Team — 01454 615 165.",
          "Prevent Duty (radicalisation concerns): 01278 647 466 · PreventSW@avonandsomerset.police.uk.",
          "Lighthouse Safeguarding Unit (Avon & Somerset Police): 01278 649 228 · LighthouseBristol@avonandsomerset.police.uk.",
        ],
      },
      {
        heading: "Advice, Professionals & Support",
        bullets: [
          "Families in Focus (Targeted Support): South 0117 903 7770 · East Central 0117 357 6460 · North 0117 352 1499.",
          "Local Authority Designated Officer (LADO): 0117 903 7795.",
          "Safeguarding in Education Team: 0117 922 2710 · Safeguardingineducationteam@bristol.gov.uk.",
          "NSPCC Whistleblowing Hotline: 0800 028 0285 · help@nspcc.org.uk.",
          "NSPCC FGM Helpline: 0800 028 3550 · fgmhelp@nspcc.org.uk.",
          "Avon & Wiltshire Mental Health 24/7 Crisis Line: 0800 953 1919.",
        ],
      },
    ],
  },
];

function inferCategory(title: string, explicit?: PolicyCategory): PolicyCategory {
  if (explicit) return explicit;
  const low = title.toLowerCase();
  if (low.includes("safeguard")) return "safeguarding";
  if (
    low.includes("admission") ||
    low.includes("gdpr") ||
    low.includes("privacy") ||
    low.includes("complaint")
  ) {
    return "admissions";
  }
  if (
    low.includes("outing") ||
    low.includes("sleep") ||
    low.includes("settling") ||
    low.includes("partnership")
  ) {
    return "daily-care";
  }
  return "health-safety";
}

function normalizeTitleKey(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function mergePolicyItems(sanityDocs: PolicyDocument[]): PolicyItem[] {
  if (!sanityDocs || sanityDocs.length === 0) {
    return defaultPolicyItems;
  }

  const fromSanity: PolicyItem[] = sanityDocs
    .filter((doc) => !/\btest\b/i.test(doc.title))
    .map((doc) => ({
      id: doc._id,
      title: doc.title,
      category: inferCategory(doc.title, doc.category),
      shortDescription:
        doc.shortDescription ?? "View details or download the full PDF policy.",
      lastReviewed: doc.lastReviewed,
      fileUrl: doc.fileUrl,
      fileSizeBytes: doc.fileSize,
      portableContent: doc.content,
    }));

  const seenKeys = new Set(fromSanity.map((p) => normalizeTitleKey(p.title)));
  const mergedDefaults = defaultPolicyItems.filter(
    (p) => !seenKeys.has(normalizeTitleKey(p.title))
  );

  return [...mergedDefaults, ...fromSanity];
}

export function getCategoryMeta(id: PolicyCategory): PolicyCategoryMeta {
  return (
    POLICY_CATEGORIES.find((c) => c.id === id) ?? POLICY_CATEGORIES[1]
  );
}

export function formatPolicyDate(value?: string): string {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
