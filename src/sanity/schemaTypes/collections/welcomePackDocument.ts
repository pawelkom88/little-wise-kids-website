import { defineType, defineField } from "sanity";
import { DocumentIcon } from "@sanity/icons/Document";

const WELCOME_PACK_GROUPS = [
  { title: "Complete & Return (Action Required)", value: "return-forms" },
  { title: "Essential Guides (Read First)", value: "guides" },
] as const;

export const welcomePackDocument = defineType({
  name: "welcomePackDocument",
  title: "Welcome Pack Document",
  type: "document",
  icon: DocumentIcon,
  fields: [
    defineField({
      name: "title",
      title: "Document Title",
      description: "Clear title shown to parents on the Welcome Pack page.",
      type: "string",
      validation: (rule) => [
        rule.required().error("Document title is required."),
        rule.max(80).warning("Keep the title under 80 characters."),
      ],
    }),
    defineField({
      name: "group",
      title: "Section Group",
      description:
        "Choose whether parents need to fill and return this form, or read it as a guide.",
      type: "string",
      options: {
        list: [...WELCOME_PACK_GROUPS],
        layout: "radio",
      },
      initialValue: "return-forms",
      validation: (rule) => rule.required().error("Section group is required."),
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      description: "One short sentence explaining what this document is for.",
      type: "text",
      rows: 2,
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: "versionLabel",
      title: "Version / Date Label",
      description: "Optional badge label, e.g. 'January 2027' or 'December 2026'.",
      type: "string",
    }),
    defineField({
      name: "isOptional",
      title: "Optional Form?",
      description:
        "Turn on if this form only applies to some families (e.g. Sleep Care Plan).",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "file",
      title: "PDF File",
      description: "Upload the PDF document here.",
      type: "file",
      options: { accept: "application/pdf" },
      validation: (rule) => [
        rule.required().error("A PDF file is required."),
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
      description: "Lower numbers appear first inside each group.",
      type: "number",
      initialValue: 50,
      validation: (rule) => rule.required().integer(),
    }),
  ],
  preview: {
    select: {
      title: "title",
      group: "group",
      versionLabel: "versionLabel",
    },
    prepare(selection) {
      const { title, group, versionLabel } = selection;
      const groupLabel =
        group === "return-forms" ? "Complete & Return" : "Essential Guide";
      return {
        title,
        subtitle: [groupLabel, versionLabel].filter(Boolean).join(" · "),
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
