import { defineField, defineType } from "sanity";

export const projectType = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "badge", title: "Badge Label", type: "string" }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Full-Stack & ERP", value: "erp" },
          { title: "Backend & APIs", value: "backend" },
          { title: "Mobile (Flutter)", value: "mobile" },
          { title: "Frontend & AI", value: "frontend" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "featured", title: "Featured on Home", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "Sort Order", type: "number", initialValue: 10 }),
    defineField({ name: "isPrivateRepo", title: "Private / Client System", type: "boolean", initialValue: false }),
    defineField({ name: "role", title: "My Role", type: "string" }),
    defineField({ name: "platforms", title: "Platforms", type: "string" }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "problem", title: "The Problem", type: "text", rows: 4 }),
    defineField({ name: "solution", title: "The Solution", type: "text", rows: 4 }),
    defineField({ name: "impactHighlight", title: "Impact Highlight (e.g. -2 min/post)", type: "string" }),
    defineField({
      name: "architectureSteps",
      title: "Architecture Flow Steps",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "architectureNote", title: "Architecture Caption", type: "string" }),
    defineField({
      name: "decisions",
      title: "Key Engineering Decisions",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "modules",
      title: "Modules / Highlights",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "stack",
      title: "Tech Stack Tags",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "coverImage", title: "Cover Image", type: "image", options: { hotspot: true } }),
    defineField({
      name: "gallery",
      title: "Gallery Screenshots",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "caption", title: "Caption", type: "string" })],
        },
      ],
    }),
    defineField({ name: "repoUrl", title: "GitHub Repo URL", type: "url" }),
    defineField({ name: "liveUrl", title: "Live Demo URL", type: "url" }),
  ],
  orderings: [
    {
      title: "Sort Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});
