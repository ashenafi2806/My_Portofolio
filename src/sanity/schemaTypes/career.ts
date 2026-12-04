import { defineField, defineType } from "sanity";

export const skillType = defineType({
  name: "skill",
  title: "Skill Group",
  type: "document",
  fields: [
    defineField({ name: "group", title: "Group Title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "items",
      title: "Skills",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "order", title: "Order", type: "number", initialValue: 1 }),
  ],
});

export const experienceType = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    defineField({ name: "company", title: "Company", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Role", type: "string", validation: (r) => r.required() }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "period", title: "Date Range", type: "string", validation: (r) => r.required() }),
    defineField({ name: "highlights", title: "Highlights", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "order", title: "Order", type: "number", initialValue: 1 }),
  ],
});

export const educationType = defineType({
  name: "education",
  title: "Education",
  type: "document",
  fields: [
    defineField({ name: "institution", title: "Institution", type: "string", validation: (r) => r.required() }),
    defineField({ name: "program", title: "Program", type: "string", validation: (r) => r.required() }),
    defineField({ name: "period", title: "Date Range", type: "string" }),
    defineField({ name: "description", title: "Description / Coursework", type: "text", rows: 3 }),
    defineField({ name: "order", title: "Order", type: "number", initialValue: 1 }),
  ],
});

export const certificateType = defineType({
  name: "certificate",
  title: "Certificate",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "issuer", title: "Issuer", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
    defineField({ name: "link", title: "Credential URL", type: "url" }),
    defineField({ name: "order", title: "Order", type: "number", initialValue: 1 }),
  ],
});

export const contactMessageType = defineType({
  name: "contactMessage",
  title: "Contact Message",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", readOnly: true }),
    defineField({ name: "email", title: "Email", type: "string", readOnly: true }),
    defineField({ name: "subject", title: "Subject", type: "string", readOnly: true }),
    defineField({ name: "message", title: "Message", type: "text", readOnly: true }),
    defineField({ name: "receivedAt", title: "Received At", type: "datetime", readOnly: true }),
  ],
});
