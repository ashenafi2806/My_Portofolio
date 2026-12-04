import { defineField, defineType } from "sanity";

export const profileType = defineType({
  name: "profile",
  title: "Profile & Settings",
  type: "document",
  fields: [
    defineField({ name: "fullName", title: "Full Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "roleEyebrow", title: "Role Eyebrow", type: "string" }),
    defineField({ name: "headline", title: "Hero Headline", type: "string", validation: (r) => r.required() }),
    defineField({ name: "subheadline", title: "Hero Subheadline", type: "text", rows: 3 }),
    defineField({ name: "availabilityLabel", title: "Availability Badge", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string", validation: (r) => r.required() }),
    defineField({ name: "githubUrl", title: "GitHub URL", type: "url" }),
    defineField({ name: "linkedinUrl", title: "LinkedIn URL", type: "url" }),
    defineField({ name: "leetcodeUrl", title: "LeetCode URL", type: "url" }),
    defineField({ name: "codeforcesUrl", title: "Codeforces URL", type: "url" }),
    defineField({ name: "aboutTitle", title: "About Headline", type: "string" }),
    defineField({ name: "aboutBio", title: "About Bio", type: "text", rows: 5 }),
    defineField({ name: "avatar", title: "Profile Photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "cvFile", title: "CV PDF", type: "file", options: { accept: "application/pdf" } }),
  ],
});
