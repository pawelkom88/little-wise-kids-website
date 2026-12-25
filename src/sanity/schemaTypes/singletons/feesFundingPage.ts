import { defineType, defineField } from "sanity";

export const feesFundingPage = defineType({
  name: "feesFundingPage",
  title: "Fees & Funding Page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero" },
    { name: "basics", title: "The Basics" },
    { name: "promise", title: "Our Promise" },
    { name: "options", title: "Explore Options" },
    { name: "cta", title: "Bottom CTA" },
  ],
  fields: [
    // Hero
    defineField({
      name: "heroEyebrow",
      title: "Hero Eyebrow",
      description: "Optional small text above the title (e.g. 'Transparent Pricing').",
      type: "string",
      group: "hero",
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: "heroTitleLineOne",
      title: "Hero Title - Line One",
      description: "First line of main heading (e.g. 'Understanding').",
      type: "string",
      group: "hero",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "heroTitleLineTwo",
      title: "Hero Title - Line Two",
      description: "Second line of main heading (e.g. 'Fees & Funding').",
      type: "string",
      group: "hero",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "heroParagraphs",
      title: "Hero Paragraphs",
      description: "Introductory copy shown in the hero banner.",
      type: "minimalPortableText",
      group: "hero",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroImage",
      title: "Hero Background Image",
      description:
        "Optional desktop hero banner photograph. Leave blank to use the built-in default.",
      type: "contentImage",
      group: "hero",
    }),

    // The Basics
    defineField({
      name: "basicsLabel",
      title: "Basics Section Eyebrow",
      description: "Eyebrow label above the Basics heading (e.g. 'The Basics').",
      type: "string",
      group: "basics",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "basicsHeading",
      title: "Basics Section Heading",
      description: "Main heading for the fee drivers section.",
      type: "string",
      group: "basics",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "basicsLead",
      title: "Basics Section Lead Copy",
      description: "Short introductory sentence below the Basics heading.",
      type: "text",
      rows: 3,
      group: "basics",
      validation: (rule) => rule.max(260),
    }),
    defineField({
      name: "feeDrivers",
      title: "Fee Drivers Cards",
      description:
        "Three cards explaining what determines nursery fees (icons and colours are applied automatically).",
      type: "array",
      group: "basics",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Card Title",
              type: "string",
              validation: (rule) => rule.required().max(60),
            }),
            defineField({
              name: "description",
              title: "Card Description",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required().max(220),
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "description" },
          },
        },
      ],
      validation: (rule) =>
        rule
          .required()
          .min(1)
          .max(6)
          .warning("Three cards fit best in the desktop grid."),
    }),

    // Our Promise Band
    defineField({
      name: "promiseLabel",
      title: "Promise Band Eyebrow",
      description: "Eyebrow label (e.g. 'Our Promise').",
      type: "string",
      group: "promise",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "promiseHeading",
      title: "Promise Band Heading",
      description: "Heading for the transparency promise band.",
      type: "string",
      group: "promise",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "promiseCopy",
      title: "Promise Band Copy",
      description: "Explanation of your transparent pricing commitment.",
      type: "text",
      rows: 3,
      group: "promise",
      validation: (rule) => rule.required().max(320),
    }),
    defineField({
      name: "promisePoints",
      title: "Promise Bullet Points",
      description: "Short bullet points highlighted beside the promise copy.",
      type: "array",
      group: "promise",
      of: [{ type: "string", validation: (rule) => rule.required().max(80) }],
      validation: (rule) => rule.min(1).max(6),
    }),

    // Explore Your Options Section
    defineField({
      name: "optionsLabel",
      title: "Options Section Eyebrow",
      description: "Eyebrow label (e.g. 'Further Reading').",
      type: "string",
      group: "options",
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: "optionsHeading",
      title: "Options Section Heading",
      description: "Heading above the 3 childcare options cards.",
      type: "string",
      group: "options",
      validation: (rule) => rule.max(80),
    }),
    defineField({
      name: "welcomePackCardHeading",
      title: "Welcome Pack Card Heading",
      description:
        "Heading for the third card in the options grid (e.g. 'Welcome Pack & Admissions').",
      type: "string",
      group: "options",
      validation: (rule) => rule.max(60),
    }),
    defineField({
      name: "welcomePackCardCopy",
      title: "Welcome Pack Card Copy",
      description: "Description text inside the Welcome Pack card.",
      type: "text",
      rows: 3,
      group: "options",
      validation: (rule) => rule.max(240),
    }),
    defineField({
      name: "welcomePackCardCtaLabel",
      title: "Welcome Pack Card Link Label",
      description: "Link text for the Welcome Pack card (e.g. 'Open Welcome Pack →').",
      type: "string",
      group: "options",
      validation: (rule) => rule.max(50),
    }),

    // Bottom CTA
    defineField({
      name: "ctaEyebrow",
      title: "Bottom CTA Eyebrow",
      description: "Eyebrow above the bottom CTA heading (e.g. 'Personalised Help').",
      type: "string",
      group: "cta",
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: "ctaHeading",
      title: "Bottom CTA Heading",
      description: "Main heading for the bottom call-to-action band.",
      type: "string",
      group: "cta",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "ctaCopy",
      title: "Bottom CTA Copy",
      description: "Supporting copy below the bottom CTA heading.",
      type: "text",
      rows: 3,
      group: "cta",
      validation: (rule) => rule.required().max(260),
    }),
    defineField({
      name: "ctaLabel",
      title: "Primary CTA Button Label",
      description: "Label for the primary action button.",
      type: "string",
      group: "cta",
      validation: (rule) => rule.required().max(50),
    }),
    defineField({
      name: "ctaHref",
      title: "Primary CTA Button Link",
      description: "Destination path or URL (e.g. '/contact#contact-form').",
      type: "string",
      group: "cta",
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: "secondaryCtaLabel",
      title: "Secondary CTA Button Label",
      description: "Label for the secondary button (e.g. 'Back to Parents’ Information').",
      type: "string",
      group: "cta",
      validation: (rule) => rule.max(50),
    }),
    defineField({
      name: "secondaryCtaHref",
      title: "Secondary CTA Button Link",
      description: "Destination path or URL (e.g. '/parents-information').",
      type: "string",
      group: "cta",
      validation: (rule) => rule.max(120),
    }),
  ],
});
