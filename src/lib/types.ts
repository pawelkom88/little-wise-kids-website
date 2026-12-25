import type { PortableTextBlock } from "@portabletext/types";

export interface Address {
  organisation: string;
  line1: string;
  line2?: string;
  city: string;
  postcode: string;
  shortLocation: string;
  mapUrl: string;
}

export interface PhoneEntry {
  label: string;
  number: string;
}

export interface AgeRange {
  minimum: number;
  maximum: number;
  displayOverride?: string;
}

export interface SocialProfiles {
  facebookUrl?: string;
  instagramUrl?: string;
}

export interface FooterTagline {
  prefix: string;
  purplePhrase: string;
  separatorOne: string;
  greenPhrase: string;
  bluePhrase: string;
  suffix: string;
  connector?: string;
}

export interface BusinessDetails {
  organizationName: string;
  ogImage?: {
    url: string;
    altText?: string;
    width?: number;
    height?: number;
    mimeType?: string;
  };
  publicEmail: string;
  primaryPhone: PhoneEntry;
  secondaryPhone?: PhoneEntry;
  address: Address;
  openingDays: string;
  openingTime: string;
  closingTime: string;
  morningSessionEnd: string;
  afternoonSessionStart: string;
  weeksOpen: number;
  minimumAttendanceDays: number;
  ageRange: AgeRange;
  languages: string[];
  social?: SocialProfiles;
  availabilityMessage: string;
  footerBusinessCopy: string;
  footerCtaLabel: string;
  socialHeading: string;
  socialIntroduction: string;
  footerTagline: FooterTagline;
  legalName?: string;
  ofstedRegistrationType?: string;
  ofstedUrn?: string;
  ofstedRecordUrl?: string;
  latitude?: number;
  longitude?: number;
  approvedAreaServed?: string[];
}

export interface InlineBusinessDetail {
  _type: "inlineBusinessDetail";
  field: string;
}

export interface ContentImage {
  _type: "contentImage";
  asset: { _ref: string; _type: "reference" };
  isDecorative?: boolean;
  altText?: string;
  caption?: string;
}

export interface StrictImage {
  _type: "strictImage";
  asset: { _ref: string; _type: "reference" };
  altText: string;
  caption?: string;
}

export interface HeroHeading {
  introduction: string;
  purplePhrase: string;
  greenPhrase: string;
  bluePhrase: string;
}

export interface ValuesIntroHeading {
  prefix: string;
  purplePhrase: string;
  greenPhrase: string;
  bluePhrase: string;
  connector?: string;
}

export interface VisitHeading {
  lineOnePrefix: string;
  accentedPhrase: string;
  lineTwo: string;
}

export interface FaqHeading {
  prefix: string;
  accentedPhrase: string;
}

export interface FaqItem {
  question: string;
  answer: PortableTextBlock[];
}

export interface CardSlot {
  title: string;
  description: string;
}

export interface FeatureSlot {
  title: string;
  description: string;
}

export interface StepSlot {
  title: string;
  description: string;
  image?: ContentImage;
  alt?: string;
}

export interface DailyRhythmSlot {
  startTime: string;
  endTime: string;
  title: string;
  description: string;
}

export interface HomePage {
  heroEyebrow?: string;
  heroHeading: HeroHeading;
  heroSubtitle: string;
  heroParagraphs: PortableTextBlock[];
  heroImage?: ContentImage;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  valuesIntroHeading: ValuesIntroHeading;
  valuesIntroParagraphs: PortableTextBlock[];
  valuesDifferenceTitle: string;
  screenFreeCard: CardSlot;
  multilingualCard: CardSlot;
  indoorOutdoorCard: CardSlot;
  childLedCard: CardSlot;
  nutritionCard: CardSlot;
  familySettingCard: CardSlot;
  visitHeading: VisitHeading;
  visitParagraphs: PortableTextBlock[];
  visitCtaLabel: string;
  visitImage: ContentImage;
  testimonialQuote: string;
  testimonialAttribution: string;
  faqHeading: FaqHeading;
  faqIntro: string;
  faqs: FaqItem[];
  helpPanelTitle: string;
  helpPanelCopy: string;
  helpPanelCtaLabel: string;
  galleryIntroTitle: string;
  galleryIntro: string;
  galleryImages?: StrictImage[];
}

export interface AboutPage {
  heroEyebrow?: string;
  heroTitleLineOne: string;
  heroTitleLineTwo: string;
  heroParagraphs: PortableTextBlock[];
  heroImage?: ContentImage;
  approachLabel: string;
  approachHeading: string;
  approachParagraphs: PortableTextBlock[];
  approachChildLed: string;
  approachCalmRhythm: string;
  approachLearning: string;
  approachExploration: string;
  approachConfidence: string;
  approachRelationships: string;
  commitmentLabel: string;
  commitmentHeading: string;
  commitmentParagraphs: PortableTextBlock[];
  commitmentImage: ContentImage;
  environmentLabel: string;
  environmentHeading: string;
  environmentParagraphs: PortableTextBlock[];
  environmentImage: ContentImage;
  programmesLabel: string;
  programmesHeading: string;
  programmesParagraphs: PortableTextBlock[];
  foundationCommunication: string;
  foundationEmpathy: string;
  foundationIndependence: string;
  foundationCreativity: string;
  foundationCriticalThinking: string;
  educatorsLabel: string;
  educatorsHeading: string;
  educatorsParagraphs: PortableTextBlock[];
  educatorsImage: ContentImage;
  leadershipLabel: string;
  leadershipHeading: string;
  leadershipParagraphs: PortableTextBlock[];
  leadershipImage: ContentImage;
  founderName?: string;
  founderRole?: string;
  founderQuote?: string;
  founderTestimonial?: string;
}

export interface MultilingualPage {
  heroEyebrow?: string;
  heroTitleLineOne: string;
  heroTitleLineTwo: string;
  heroParagraphs: PortableTextBlock[];
  heroImage?: ContentImage;
  philosophyLabel: string;
  philosophyHeading: string;
  philosophyParagraphs: PortableTextBlock[];
  childrenEnjoyHeading: string;
  philosophyPoints: string[];
  philosophyImage?: ContentImage;
  philosophyDiscoveryNote: string;
  languageConnectionLabel: string;
  languageConnectionHeading: string;
  languageConnectionParagraphs: PortableTextBlock[];
  languageConnectionNote: string;
  eyfsLabel: string;
  eyfsHeading: string;
  eyfsParagraphs: PortableTextBlock[];
  eyfsCommunication: { title: string; description?: string };
  eyfsPhysical: { title: string; description?: string };
  eyfsPersonal: { title: string; description?: string };
  eyfsLiteracy: { title: string; description?: string };
  eyfsMaths: { title: string; description?: string };
  eyfsUnderstanding: { title: string; description?: string };
  eyfsArts: { title: string; description?: string };
  eyfsClosingNote: string;
  screenFreeLabel: string;
  screenFreeHeading: string;
  screenFreeParagraphs: PortableTextBlock[];
  screenFreeBenefitsHeading: string;
  screenFreeBenefits: string[];
  screenFreeImage?: ContentImage;
  closingNote?: string;
}

export interface SanityImageField {
  _type: string;
  asset: { _ref: string; _type: "reference" };
  altText?: string;
  crop?: { top: number; bottom: number; left: number; right: number };
  hotspot?: { x: number; y: number; height: number; width: number };
}

export interface HoursNutritionPage {
  heroEyebrow?: string;
  heroTitleLineOne: string;
  heroTitleLineTwo: string;
  heroParagraphs: PortableTextBlock[];
  heroImage?: ContentImage;
  operatingHoursLabel: string;
  operatingHoursHeading: string;
  operatingHoursParagraphs: PortableTextBlock[];
  minAttendancePanelTitle: string;
  minAttendancePanelCopy: string;
  availabilityCtaLabel: string;
  nutritionLabel: string;
  nutritionHeading: string;
  nutritionStatement: string;
  nutritionParagraphs: PortableTextBlock[];
  nutritionChecklist: { title: string; text: string }[];
  nurseryChefLabel: string;
  freshlyPreparedHeading: string;
  nurseryChefImage?: SanityImageField;
  mealGallery?: ContentImage[];
  chefNote: string;
  chefHighlights: { title: string; text: string }[];
  dietaryContactCopy: string;
  dietaryContactCtaLabel: string;
  typicalDayLabel: string;
  typicalDayHeading: string;
  typicalDayLead: string;
  welcomeAndFreePlay: DailyRhythmSlot;
  learningAndExploration: DailyRhythmSlot;
  morningSnack: DailyRhythmSlot;
  outdoorAdventures: DailyRhythmSlot;
  lunch: DailyRhythmSlot;
  restAndQuietTime: DailyRhythmSlot;
  afternoonPlayAndHome: DailyRhythmSlot;
}

export interface ParentsPage {
  heroEyebrow?: string;
  heroTitleLineOne: string;
  heroTitleLineTwo: string;
  heroParagraphs: PortableTextBlock[];
  heroImage?: ContentImage;
  startingSchoolLabel: string;
  startingSchoolHeading: string;
  startingSchoolParagraphs: PortableTextBlock[];
  schoolSupportHeading: string;
  schoolSupport: string[];
  feesFundingLabel: string;
  feesFundingHeading: string;
  feesFundingParagraphs: PortableTextBlock[];
  howFundingWorksLabel: string;
  howFundingWorksHeading: string;
  howFundingWorksParagraphs: PortableTextBlock[];
  fundingExamplesHeading: string;
  fundingExamples: { entitlement: string; equivalent: string }[];
  fundingAdditionalFeesNote: string;
  fundingSupportLabel: string;
  fundingSupportHeading: string;
  fundingSupportParagraphs: PortableTextBlock[];
  fundingGuidanceUrl: string;
  taxFreeLabel: string;
  taxFreeHeading: string;
  taxFreeParagraphs: PortableTextBlock[];
  taxFreeGuidanceUrl: string;
  weeklyFeesLabel: string;
  weeklyFeesHeading: string;
  weeklyFeesParagraphs: PortableTextBlock[];
  weeklyFeesFactors: string[];
  fullDayRate: string;
  halfDayRate: string;
  fundedHourDeductions: string;
  additionalCharges: string;
  exampleWeeklyCosts: string;
  subsidyFaqsLabel: string;
  subsidyFaqsHeading: string;
  subsidyFaqsParagraphs: PortableTextBlock[];
  subsidyFaqs: { question: string; answer: string }[];
  partnershipLabel: string;
  partnershipHeading: string;
  partnershipParagraphs: PortableTextBlock[];
  partnershipHighlights: { title: string; description: string }[];
  settlingInLabel: string;
  settlingInHeading: string;
  settlingInParagraphs: PortableTextBlock[];
  settlingPartnershipHeading: string;
  settlingPartnershipParagraphs: PortableTextBlock[];
  settlingStrategiesHeading: string;
  settlingStrategiesIntro: string;
  settlingStrategies: string[];
  policiesHeading: string;
  policiesIntro: PortableTextBlock[];
  policiesSupportingNote: string;
}

export interface GalleryPage {
  heroEyebrow?: string;
  heroTitleLineOne: string;
  heroTitleLineTwo: string;
  heroParagraphs: PortableTextBlock[];
  heroImage?: ContentImage;
  heroCtaLabel?: string;
  galleryIntroLabel: string;
  galleryIntroHeading: string;
  galleryIntroCopy: PortableTextBlock[];
  finalCtaHeading?: string;
  finalCtaCopy?: PortableTextBlock[];
  finalCtaLabel?: string;
}

export interface FeeDriverItem {
  title: string;
  description: string;
}

export interface FeesFundingPage {
  heroEyebrow?: string;
  heroTitleLineOne: string;
  heroTitleLineTwo: string;
  heroParagraphs: PortableTextBlock[];
  heroImage?: ContentImage;
  basicsLabel: string;
  basicsHeading: string;
  basicsLead?: string;
  feeDrivers: FeeDriverItem[];
  promiseLabel: string;
  promiseHeading: string;
  promiseCopy: string;
  promisePoints?: string[];
  optionsLabel?: string;
  optionsHeading?: string;
  welcomePackCardHeading?: string;
  welcomePackCardCopy?: string;
  welcomePackCardCtaLabel?: string;
  ctaEyebrow?: string;
  ctaHeading: string;
  ctaCopy: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export interface PoliciesPage {
  heroEyebrow?: string;
  heroTitleLineOne: string;
  heroTitleLineTwo: string;
  heroParagraphs: PortableTextBlock[];
  heroImage?: ContentImage;
  explorerEyebrow?: string;
  explorerHeading?: string;
  explorerLead?: string;
  calloutEyebrow?: string;
  calloutTitle: string;
  calloutCopy: string;
  calloutCtaLabel: string;
  calloutCtaHref?: string;
}

export interface OnboardingStepItem {
  title: string;
  description: string;
}

export interface WelcomePackPage {
  heroEyebrow?: string;
  heroTitleLineOne: string;
  heroTitleLineTwo: string;
  heroParagraphs: PortableTextBlock[];
  heroImage?: ContentImage;
  introEyebrow?: string;
  introHeading?: string;
  introLead?: string;
  downloadAllLabel: string;
  downloadAllZip?: { asset: { _ref: string; _type: "reference" } };
  downloadAllZipUrl?: string;
  downloadAllZipSize?: number;
  jumpToFormsLabel?: string;
  onboardingSteps?: OnboardingStepItem[];
  returnCardEyebrow?: string;
  contactEmail?: string;
  contactNote: string;
  formsSectionBadge?: string;
  formsSectionHeading?: string;
  formsSectionIntro?: string;
  guidesSectionBadge?: string;
  guidesSectionHeading?: string;
  guidesSectionIntro?: string;
  policiesBannerEyebrow?: string;
  policiesBannerHeading?: string;
  policiesBannerCopy?: string;
  policiesBannerCtaLabel?: string;
}

export interface ContactPage {
  heroEyebrow?: string;
  heroTitleLineOne: string;
  heroTitleLineTwo: string;
  heroParagraphs: PortableTextBlock[];
  heroImage?: ContentImage;
  sectionLabel: string;
  sectionHeading: string;
  introduction: PortableTextBlock[];
  nextStepsLabel: string;
  nextStepsHeading: string;
  nextStepsParagraphs?: PortableTextBlock[];
  receiveEnquiryStep: StepSlot;
  getInTouchStep: StepSlot;
  helpWithNextStepsStep: StepSlot;
  locationLabel?: string;
  locationHeading?: string;
  locationLead?: string;
  welcomeHeading?: string;
  welcomeText?: string;
  findBuildingStep?: StepSlot;
  turnStreetStep?: StepSlot;
  lookForSignStep?: StepSlot;
}

export interface ThankYouPage {
  heroEyebrow?: string;
  heroTitleLineOne: string;
  heroTitleLineTwo: string;
  heroParagraphs: PortableTextBlock[];
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  nextStepsEyebrow?: string;
  nextStepsHeading: string;
  nextStepsBody: PortableTextBlock[];
}

export interface BlogPage {
  heroEyebrow?: string;
  heroTitleLineOne: string;
  heroTitleLineTwo: string;
  heroParagraphs: PortableTextBlock[];
  heroImage?: ContentImage;
  latestArticlesEyebrow?: string;
  latestArticlesHeading: string;
  latestArticlesIntroduction?: PortableTextBlock[];
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  _updatedAt: string;
  featured?: boolean;
  category: string;
  excerpt: string;
  featuredImage: StrictImage;
  imageUrl?: string;
  body: PortableTextBlock[];
  authorName?: string;
  authorRole?: string;
}

export interface GalleryPhoto {
  _id: string;
  internalTitle?: string;
  image: StrictImage;
  category?: string;
  showOnHomepage?: boolean;
  homepageDisplayOrder?: number;
  publicCaption?: string;
  displayOrder?: number;
}

export type PolicyCategory =
  | "admissions"
  | "health-safety"
  | "safeguarding"
  | "daily-care";

export interface PolicyDocument {
  _id: string;
  title: string;
  category?: PolicyCategory;
  shortDescription?: string;
  content?: PortableTextBlock[];
  fileUrl?: string;
  fileSize?: number;
  file?: { asset: { _ref: string; _type: "reference" } };
  displayOrder: number;
  lastReviewed: string;
}

export type WelcomePackGroup = "return-forms" | "guides";

export interface WelcomePackDocument {
  _id: string;
  title: string;
  group: WelcomePackGroup;
  shortDescription?: string;
  versionLabel?: string;
  isOptional?: boolean;
  fileUrl: string;
  fileSize?: number;
  displayOrder: number;
}

export interface BlogCategory {
  id: string;
  label: string;
  icon: string;
}
