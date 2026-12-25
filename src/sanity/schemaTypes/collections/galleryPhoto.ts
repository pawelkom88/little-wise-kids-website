import { defineType, defineField } from "sanity";
import { ImageIcon } from "@sanity/icons/Image";

export const galleryPhoto = defineType({
  name: "galleryPhoto",
  title: "Gallery Photo",
  type: "document",
  icon: ImageIcon,
  fields: [
    defineField({
      name: "internalTitle",
      title: "Internal Title",
      description: "For internal CMS organization only. E.g., 'Messy play Aug 2026'.",
      type: "string",
      validation: (rule) => rule.required().error("Internal title is required for CMS organisation."),
    }),
    defineField({ 
      name: "image", 
      title: "Image", 
      description: "The photo to display in the gallery. Alt text is strictly required.",
      type: "strictImage",
      validation: (rule) => rule.required().assetRequired().error("Upload a gallery photograph.")
    }),
    defineField({
      name: "category",
      title: "Category",
      description: "The category for this photo in the gallery.",
      type: "string",
      options: {
        list: [
          { title: "Outdoor Learning Experience", value: "outdoor-learning-experience" },
          { title: "Indoor Learning Experience", value: "indoor-learning-experience" },
          { title: "Language Immersion", value: "language-immersion" },
          { title: "Nutrition and Mealtimes", value: "nutrition-and-mealtimes" },
          { title: "Creative Play", value: "creative-play" },
          { title: "Sensory Exploration", value: "sensory-exploration" },
          { title: "Nature and Gardening", value: "nature-and-gardening" },
          { title: "Celebrations and Community", value: "celebrations-and-community" },
        ],
      },
      validation: (rule) => rule.required().error("Category is required."),
    }),
    defineField({
      name: "showOnHomepage",
      title: "Show On Homepage",
      description:
        "Legacy field (hidden in Studio). Homepage gallery photos are managed directly in Home Page → Gallery Images.",
      type: "boolean",
      initialValue: false,
      hidden: true,
    }),
    defineField({
      name: "homepageDisplayOrder",
      title: "Homepage Display Order",
      description:
        "Legacy field (hidden in Studio). Homepage gallery photos are managed directly in Home Page → Gallery Images.",
      type: "number",
      hidden: true,
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: "publicCaption",
      title: "Public Caption",
      description: "Legacy field (hidden in Studio). Full Gallery cards display the Category label.",
      type: "string",
      hidden: true,
      validation: (rule) => rule.max(80),
    }),
    defineField({
      name: "displayOrder",
      title: "Full Gallery Display Order",
      description: "Lower numbers appear first on the full Gallery page.",
      type: "number",
      validation: (rule) => rule.required().integer().min(0).error("Display order is required."),
    }),
  ],
  preview: {
    select: {
      title: "internalTitle",
      subtitle: "category",
      media: "image",
    },
  },
  orderings: [
    {
      title: "Full Gallery Order",
      name: "fullGalleryOrder",
      by: [{ field: "displayOrder", direction: "asc" }],
    },
  ],
});
