import { defineType, defineField } from "sanity";
import { BookIcon } from "@sanity/icons/Book";

const POLICY_CATEGORIES = [
  { title: "Admissions & Onboarding", value: "admissions" },
  { title: "Health & Safety", value: "health-safety" },
  { title: "Safeguarding", value: "safeguarding" },
  { title: "Daily Care & Outings", value: "daily-care" },
] as const;

export const policyDocument = defineType({
  name: "policyDocument",
  title: "Policy Document",
  type: "document",
  icon: BookIcon,
  fields: [
    defineField({
      name: "title",
      title: "Policy Title",
      description: "The name of the policy document.",
      type: "string",
      validation: (rule) => [
        rule.required().error("Policy title is required."),
        rule.max(80).warning("Keep the title under 80 characters."),
      ],
    }),
    defineField({
      name: "category",
      title: "Category",
      description:
        "Choose which filter tab this policy appears under on the Policies & Procedures page.",
      type: "string",
      options: {
        list: [...POLICY_CATEGORIES],
        layout: "dropdown",
      },
      initialValue: "health-safety",
      validation: (rule) => rule.required().error("Category is required."),
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      description:
        "A brief summary shown on the collapsed policy card (1–2 sentences).",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(220),
    }),
    defineField({
      name: "content",
      title: "Inline Policy Content",
      description:
        "Optional rich text displayed inside the expandable panel when parents open this policy card.",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading", value: "h3" },
            { title: "Subheading", value: "h4" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
            ],
          },
        },
      ],
    }),
    defineField({
      name: "file",
      title: "Policy PDF File",
      description:
        "Optional downloadable PDF document for parents who want a printable copy.",
      type: "file",
      options: { accept: "application/pdf" },
      validation: (rule) => [
        rule.custom(
          async (
            fileValue: import("sanity").FileValue | undefined,
            context
          ) => {
            if (!fileValue || !fileValue.asset || !fileValue.asset._ref) {
              return true;
            }
            const client = context.getClient({ apiVersion: "2024-01-01" });
            const asset = await client.fetch(
              `*[_id == $id][0]{ mimeType }`,
              { id: fileValue.asset._ref }
            );
            if (asset && asset.mimeType !== "application/pdf") {
              return "Uploaded file must be a PDF document.";
            }
            return true;
          }
        ),
      ],
    }),
    defineField({
      name: "displayOrder",
      title: "Display Order",
      description:
        "Controls the order of policies. Lower numbers appear first.",
      type: "number",
      initialValue: 50,
      validation: (rule) => rule.required().integer(),
    }),
    defineField({
      name: "lastReviewed",
      title: "Last Reviewed Date",
      description: "The date this policy was last updated or reviewed.",
      type: "date",
      validation: (rule) => rule.required().error("Review date is required."),
    }),
  ],
  preview: {
    select: { title: "title", date: "lastReviewed", category: "category" },
    prepare(selection) {
      const { title, date, category } = selection;
      const categoryLabel =
        POLICY_CATEGORIES.find((c) => c.value === category)?.title ?? category;
      return {
        title,
        subtitle: [
          categoryLabel,
          date ? `Reviewed: ${date}` : "Not reviewed yet",
        ]
          .filter(Boolean)
          .join(" · "),
      };
    },
  },
  orderings: [
    {
      title: "Display Order, Asc",
      name: "orderAsc",
      by: [{ field: "displayOrder", direction: "asc" }],
    },
  ],
});
