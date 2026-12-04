import { defineQuery } from "next-sanity";

export const PROFILE_QUERY = defineQuery(`*[_type == "profile"][0]{
  fullName,
  roleEyebrow,
  headline,
  subheadline,
  availabilityLabel,
  location,
  email,
  githubUrl,
  linkedinUrl,
  leetcodeUrl,
  codeforcesUrl,
  aboutTitle,
  aboutBio,
  "avatarUrl": avatar.asset->url,
  "cvUrl": cvFile.asset->url
}`);

export const PROJECTS_QUERY = defineQuery(`*[_type == "project"] | order(order asc){
  "slug": slug.current,
  title,
  badge,
  category,
  featured,
  order,
  isPrivateRepo,
  role,
  platforms,
  summary,
  problem,
  solution,
  impactHighlight,
  architectureSteps,
  architectureNote,
  decisions,
  modules,
  stack,
  "coverImageUrl": coverImage.asset->url,
  "gallery": gallery[]{
    "url": asset->url,
    caption
  },
  repoUrl,
  liveUrl
}`);

export const PROJECT_BY_SLUG_QUERY = defineQuery(`*[_type == "project" && slug.current == $slug][0]{
  "slug": slug.current,
  title,
  badge,
  category,
  featured,
  order,
  isPrivateRepo,
  role,
  platforms,
  summary,
  problem,
  solution,
  impactHighlight,
  architectureSteps,
  architectureNote,
  decisions,
  modules,
  stack,
  "coverImageUrl": coverImage.asset->url,
  "gallery": gallery[]{
    "url": asset->url,
    caption
  },
  repoUrl,
  liveUrl
}`);

export const SKILLS_QUERY = defineQuery(`*[_type == "skill"] | order(order asc){
  group,
  items,
  order
}`);

export const EXPERIENCES_QUERY = defineQuery(`*[_type == "experience"] | order(order asc){
  company,
  role,
  location,
  period,
  highlights,
  order
}`);

export const EDUCATION_QUERY = defineQuery(`*[_type == "education"] | order(order asc){
  institution,
  program,
  period,
  description,
  order
}`);

export const CERTIFICATES_QUERY = defineQuery(`*[_type == "certificate"] | order(order asc){
  title,
  issuer,
  description,
  link,
  order
}`);
