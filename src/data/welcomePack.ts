import type { WelcomePackDocument, WelcomePackGroup } from "../lib/types";

export const DOCUMENTS_EMAIL = "documents@littlewisekids.co.uk";
export const DOCUMENTS_EMAIL_SUBJECT = "Completed Welcome Pack Documents";
export const DOCUMENTS_MAILTO = `mailto:${DOCUMENTS_EMAIL}?subject=${encodeURIComponent(DOCUMENTS_EMAIL_SUBJECT)}`;
export const WELCOME_PACK_ZIP_URL =
  "/assets/documents/welcomepack/little-wise-kids-welcome-pack.zip";
export const WELCOME_PACK_ZIP_SIZE = "21.5 MB";

export interface WelcomePackItem {
  id: string;
  title: string;
  group: WelcomePackGroup;
  shortDescription: string;
  versionLabel?: string;
  isOptional?: boolean;
  fileUrl: string;
  fileSizeBytes?: number;
  isLargeFile?: boolean;
}

export const defaultWelcomePackItems: WelcomePackItem[] = [
  // Group A: Complete & Return (Action Required)
  {
    id: "registration-agreement",
    title: "Registration & Agreement Form",
    group: "return-forms",
    shortDescription:
      "Your child's core details, emergency contacts, authorised collectors and nursery agreement.",
    fileUrl: "/assets/documents/welcomepack/registration-and-agreement-form.pdf",
    fileSizeBytes: 562601,
  },
  {
    id: "childcare-contract",
    title: "Childcare Contract",
    group: "return-forms",
    shortDescription:
      "Terms and conditions, booked sessions, fees, notice periods and holiday closures.",
    versionLabel: "Jan 2027",
    fileUrl: "/assets/documents/welcomepack/childcare-contract-jan-2027.pdf",
    fileSizeBytes: 247823,
  },
  {
    id: "eyr01-declaration",
    title: "EYR01 Parent Declaration Form",
    group: "return-forms",
    shortDescription:
      "Required for government-funded childcare hours and Bristol City Council funding claims.",
    versionLabel: "Jan 2027",
    fileUrl:
      "/assets/documents/welcomepack/eyr01-parent-declaration-form-jan-2027.pdf",
    fileSizeBytes: 667543,
  },
  {
    id: "consent-permissions",
    title: "Consent & Permissions Form",
    group: "return-forms",
    shortDescription:
      "Permissions for outings, first aid, sun cream, photography and daily care routines.",
    fileUrl: "/assets/documents/welcomepack/consent-and-permissions-form.pdf",
    fileSizeBytes: 579161,
  },
  {
    id: "sleep-care-plan",
    title: "Sleep Care Plan",
    group: "return-forms",
    shortDescription:
      "Individual sleep routine, settling preferences and comfort guidance for your child.",
    isOptional: true,
    fileUrl: "/assets/documents/welcomepack/sleep-care-plan.pdf",
    fileSizeBytes: 291822,
  },

  // Group B: Essential Guides (Read First)
  {
    id: "parents-guide",
    title: "A Parent’s Guide to Starting at Little Wise Kids",
    group: "guides",
    shortDescription:
      "Everything to know before your child's first day, from settling in to daily rhythms.",
    fileUrl: "/assets/documents/welcomepack/parents-guide-starting-lwk.pdf",
    fileSizeBytes: 15328423,
    isLargeFile: true,
  },
  {
    id: "family-handbook",
    title: "Family Handbook",
    group: "guides",
    shortDescription:
      "Our complete reference guide covering routines, nutrition, communication and expectations.",
    versionLabel: "Dec 2026",
    fileUrl: "/assets/documents/welcomepack/family-handbook-dec-2026.pdf",
    fileSizeBytes: 1065366,
  },
  {
    id: "helpful-guidelines",
    title: "Helpful Information & Guidelines",
    group: "guides",
    shortDescription:
      "Quick practical tips on what to bring, clothing, drop-off, collection and sickness.",
    fileUrl:
      "/assets/documents/welcomepack/helpful-information-and-guidelines.pdf",
    fileSizeBytes: 319430,
  },
  {
    id: "poster-for-parents",
    title: "Poster for Parents",
    group: "guides",
    shortDescription:
      "Printable summary poster with key reminders and setting information for home.",
    fileUrl: "/assets/documents/welcomepack/poster-for-parents.pdf",
    fileSizeBytes: 2324412,
  },
];

export function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${Math.round(bytes / 1024)} KB`;
}

export function mergeWelcomePackItems(
  sanityDocs: WelcomePackDocument[]
): WelcomePackItem[] {
  if (!sanityDocs || sanityDocs.length === 0) {
    return defaultWelcomePackItems;
  }

  return sanityDocs.map((doc) => ({
    id: doc._id,
    title: doc.title,
    group: doc.group,
    shortDescription: doc.shortDescription ?? "",
    versionLabel: doc.versionLabel,
    isOptional: doc.isOptional,
    fileUrl: doc.fileUrl,
    fileSizeBytes: doc.fileSize,
    isLargeFile: typeof doc.fileSize === "number" && doc.fileSize > 8 * 1024 * 1024,
  }));
}
