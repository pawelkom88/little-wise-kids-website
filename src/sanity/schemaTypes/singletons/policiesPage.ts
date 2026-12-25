import { defineType, defineField } from "sanity";

export const policiesPage = defineType({
  name: "policiesPage",
  title: "Policies & Procedures Page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero" },
    { name: "explorer", title: "Policies Library Intro" },
    { name: "callout", title: "Bottom Callout" },
  ],
  fields: [
    // Hero
    defineField({
      name: "heroEyebrow",
      title: "Hero Eyebrow",
      description: "Optional small text above the title (e.g. 'Transparent & Ofsted-Ready').",
      type: "string",
      group: "hero",
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: "heroTitleLineOne",
      title: "Hero Title - Line One",
      description: "First line of main heading (e.g. 'Policies').",
      type: "string",
      group: "hero",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "heroTitleLineTwo",
      title: "Hero Title - Line Two",
      description: "Second line of main heading (e.g. '& Procedures').",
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

    // Policies Explorer Header
    defineField({
      name: "explorerEyebrow",
      title: "Policies Library Eyebrow",
      description: "Eyebrow above the policies grid heading (e.g. 'Clear & Accessible').",
      type: "string",
      group: "explorer",
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: "explorerHeading",
      title: "Policies Library Heading",
      description: "Main H2 heading above the interactive policy filter.",
      type: "string",
      group: "explorer",
      validation: (rule) => rule.max(80),
    }),
    defineField({
      name: "explorerLead",
      title: "Policies Library Lead Copy",
      description: "Short instruction text explaining how to filter and read policies.",
      type: "text",
      rows: 3,
      group: "explorer",
      validation: (rule) => rule.max(240),
    }),

    // Bottom Callout
    defineField({
      name: "calloutEyebrow",
      title: "Callout Eyebrow",
      description: "Small label above the callout heading (e.g. 'Onboarding & Forms').",
      type: "string",
      group: "callout",
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: "calloutTitle",
      title: "Callout Heading",
      description: "Heading for the bottom Welcome Pack callout box.",
      type: "string",
      group: "callout",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "calloutCopy",
      title: "Callout Copy",
      description:
        "Supporting copy shown in the callout box (the documents email link is appended automatically if omitted).",
      type: "text",
      rows: 3,
      group: "callout",
      validation: (rule) => rule.required().max(260),
    }),
    defineField({
      name: "calloutCtaLabel",
      title: "Callout CTA Label",
      description: "Button text for the bottom callout (e.g. 'Go to Welcome Pack →').",
      type: "string",
      group: "callout",
      validation: (rule) => rule.required().max(50),
    }),
    defineField({
      name: "calloutCtaHref",
      title: "Callout CTA Link",
      description: "Destination path or URL (defaults to '/welcome-pack').",
      type: "string",
      group: "callout",
      validation: (rule) => rule.max(120),
    }),
  ],
});
