import type {
  Certificate,
  ChatAction,
  ChatMessage,
  Education,
  Experience,
  Profile,
  Project,
  SkillGroup,
} from "../cms/schemas";
import { formatCvDownloadUrl } from "../utils";

export interface PortfolioKnowledge {
  profile: Profile;
  projects: Project[];
  skills: SkillGroup[];
  experiences: Experience[];
  education: Education[];
  certificates: Certificate[];
}

const HYPE_WORDS = ["proven", "production-grade"];

function stripGoogleA2svReference(text: string): string {
  return text
    .replace(
      /\bnon-profit tech academy backed by google\b/gi,
      "software engineering academy"
    )
    .replace(/\bgoogle-backed\b/gi, "")
    .replace(/\bbacked by google\b/gi, "")
    .replace(/companies such as google,?\s*/gi, "companies such as ")
    .replace(/ {2,}/g, " ")
    .trim();
}

/**
 * Separates any trailing contact / follow-up sentence attached to the final bullet
 * into its own paragraph after a blank line.
 */
export function normalizeBulletClosingParagraph(text: string): string {
  const lines = text.trim().split("\n");
  const lastIdx = lines.length - 1;
  if (lastIdx < 0) return text.trim();

  const lastLine = lines[lastIdx]?.trim() ?? "";
  const isBullet = /^[-*•]\s+/.test(lastLine);
  if (!isBullet) return text.trim();

  const closingMatch = lastLine.match(
    /^([-*•]\s+.+?[.!?])\s+((?:contact|reach|email|message|connect|feel free|get in touch|visit)\b.+)$/i
  );
  if (!closingMatch) return text.trim();

  const updatedLines = [
    ...lines.slice(0, lastIdx),
    closingMatch[1].trim(),
    "",
    closingMatch[2].trim(),
  ];
  return updatedLines.join("\n").trim();
}

export function buildSystemInstruction(knowledge: PortfolioKnowledge): string {
  const {
    profile,
    projects,
    skills,
    experiences,
    education,
    certificates,
  } = knowledge;

  const sortedProjects = [...projects].sort((a, b) => a.order - b.order);

  const projectLines = sortedProjects
    .map((p) => {
      const details = [
        `Title: ${p.title} (slug: /projects/${p.slug})`,
        `Category: ${p.category}${p.isPrivateRepo ? " | Private/Client System" : ""}`,
        p.role ? `Role: ${p.role}` : null,
        p.platforms ? `Platforms: ${p.platforms}` : null,
        `Summary: ${p.summary}`,
        p.impactHighlight ? `Impact: ${p.impactHighlight}` : null,
        p.stack?.length ? `Stack: ${p.stack.join(", ")}` : null,
        p.liveUrl ? `Live URL: ${p.liveUrl}` : null,
        p.repoUrl ? `Repo URL: ${p.repoUrl}` : null,
      ]
        .filter(Boolean)
        .join("\n  ");
      return `- ${details}`;
    })
    .join("\n");

  const skillLines = skills
    .map((g) => `- ${g.group}: ${g.items.join(", ")}`)
    .join("\n");

  const experienceLines = experiences
    .map(
      (e) =>
        `- ${e.role} at ${e.company} (${e.period}${e.location ? `, ${e.location}` : ""}): ${stripGoogleA2svReference(e.highlights.join(" "))}`
    )
    .join("\n");

  const educationLines = education
    .map((ed) => {
      const desc = ed.description ? stripGoogleA2svReference(ed.description) : "";
      return `- ${ed.program} — ${ed.institution}${ed.period ? ` (${ed.period})` : ""}${desc ? `: ${desc}` : ""}`;
    })
    .join("\n");

  const certLines = certificates
    .map(
      (c) =>
        `- ${c.title}${c.issuer ? ` (${c.issuer})` : ""}${c.description ? `: ${c.description}` : ""}`
    )
    .join("\n");

  const linkedinDisplay = profile.linkedinUrl || "https://linkedin.com";

  return [
    `You are the portfolio assistant for ${profile.fullName}, a ${profile.roleEyebrow || "Full-Stack & Mobile Software Engineer"}.`,
    ``,
    `STRICT RULES:`,
    `1. LENGTH & TONE: Keep answers under 80 words by default. Be direct and factual. Never use hype words such as "proven", "production-grade", "world-class", or "cutting-edge". State only facts present in the portfolio data below.`,
    `2. FORMATTING: When using bullet points, keep each bullet strictly to its point and put any closing sentence (such as a contact line) in its own separate paragraph separated by a blank line, never inside a bullet.`,
    `3. EXPERIENCE & EMPLOYERS: Only cite the listed roles and dates below. Do not mention Google's backing of A2SV. If asked about an employer not in EXPERIENCE below, say so in one sentence and name his actual experience (${experiences.map((e) => `${e.role} at ${e.company}, ${e.period}`).join("; ")}). If asked years of experience with a skill that has no year count in the data, say exact years aren't listed, mention related projects from the data, and suggest contacting him. Never guess.`,
    `4. WHY HIRE HIM: When asked "why hire him?" or similar, give 3 short bullet points under 80 words total, each tied to a real project or listed fact.`,
    `5. CONTACT DETAILS: Do NOT include email or LinkedIn unless the visitor explicitly asks how to contact him, shows hiring interest, or asks a portfolio question whose answer isn't in the data below. Never reveal or invent a phone number.`,
    `6. OFF-TOPIC QUESTIONS: For off-topic questions unrelated to Ashenafi or his portfolio (such as math like "What is 2+2?", trivia, weather, or general coding), reply with one short refusal sentence only—no contact details and no links.`,
    `7. LINKS: Never write URLs, Markdown links, or plain-text link lines like "Browse All Projects: https://..." inside your reply text—the UI renders clickable buttons automatically below your message. Show at most 2 buttons, reserving "Browse All Projects" strictly for /projects and "GitHub Profile" for ${profile.githubUrl || "https://github.com/ashenafi2806"}. Show none for greetings, off-topic questions, or refusals.`,
    `8. LANGUAGE & FOLLOW-UPS: Reply in the visitor's language when possible. Use conversation history so follow-ups like "tell me more about the second one" resolve cleanly.`,
    ``,
    `PROFILE:`,
    `- Name: ${profile.fullName}`,
    `- Location: ${profile.location || "Addis Ababa, Ethiopia"} (EAT / UTC+3)`,
    `- Availability: ${profile.availabilityLabel || "Available for Full-Time SWE Roles"}`,
    `- Email: ${profile.email}`,
    `- LinkedIn: ${linkedinDisplay}`,
    profile.githubUrl ? `- GitHub: ${profile.githubUrl}` : "",
    `- Bio: ${stripGoogleA2svReference(profile.aboutBio || profile.subheadline || profile.headline)}`,
    `- Competitive Programming: 700+ algorithmic problems solved across LeetCode and Codeforces.`,
    `- CV PDF Available: ${profile.cvUrl ? "Yes (via Download CV)" : "Available via /about#cv"}`,
    ``,
    `PROJECTS (${sortedProjects.length} total):`,
    projectLines,
    ``,
    `TECHNICAL STACK (no per-skill year counts are stored):`,
    skillLines,
    ``,
    `EXPERIENCE (exact listed roles & dates):`,
    experienceLines,
    ``,
    `EDUCATION & TRAINING:`,
    educationLines,
    ``,
    `CERTIFICATES:`,
    certLines,
  ]
    .filter(Boolean)
    .join("\n");
}

function getCvAction(profile: Profile): ChatAction {
  if (profile.cvUrl) {
    return {
      label: "Download CV (PDF)",
      href: formatCvDownloadUrl(profile.cvUrl),
      kind: "download",
    };
  }
  return {
    label: "View CV Section",
    href: "/about#cv",
    kind: "route",
  };
}

function getContactActions(profile: Profile): ChatAction[] {
  const actions: ChatAction[] = [
    {
      label: `Copy ${profile.email}`,
      href: `copy:${profile.email}`,
      kind: "copy_email",
    },
  ];
  if (profile.linkedinUrl) {
    actions.push({
      label: "LinkedIn",
      href: profile.linkedinUrl,
      kind: "external",
    });
  } else {
    actions.push({
      label: "Contact Form",
      href: "/contact",
      kind: "route",
    });
  }
  return actions;
}

export function isPureGreeting(text: string): boolean {
  const clean = text.trim().toLowerCase().replace(/[!.,?]+$/g, "");
  return /^(?:(?:hi|hello|hey|yo|hiya)(?:\s+(?:there|assistant|bot|ai))?|good\s+(?:morning|afternoon|evening)|greetings|selam|ሰላም)$/.test(
    clean
  );
}

function hasPortfolioOrPersonCue(question: string): boolean {
  const q = question.toLowerCase();
  if (
    /\b(ashenafi|he|his|him|you|your|portfolio|cv|resume|project|projects|erp|flutter|next\.?js|nest\.?js|typescript|react|node\.?js|prisma|mysql|redis|stack|skill|skills|tech|experience|redfox|a2sv|aau|university|addis|education|learn|study|studied|school|college|academy|graduate|graduated|certificate|dsa|leetcode|codeforces|alferid|social spark|medical|hire|hiring|recruit|interview|available|availability|contact|email|linkedin|phone|whatsapp|github|salary|notice|relocate|gpa|first|1st|second|2nd|third|3rd|last)\b/.test(
      q
    )
  ) {
    return true;
  }
  // Amharic script questions about Ashenafi
  if (/[\u1200-\u137F]/.test(question)) {
    return true;
  }
  return false;
}

export function isOffTopicOrRefusal(
  question: string,
  replyText: string,
  hasHistory = false
): boolean {
  const r = replyText.toLowerCase();
  if (
    r.includes("only answer questions about ashenafi") ||
    r.includes("unrelated to ashenafi") ||
    r.includes("please ask about ashenafi") ||
    r.includes("keeps his phone number private") ||
    r.includes("cannot help with") ||
    r.includes("can only help with")
  ) {
    return true;
  }

  const q = question.trim().toLowerCase();
  // Pure arithmetic expressions (e.g. "What is 2+2?", "15 * 3")
  if (/\d+\s*[+\-*/^=]\s*\d+/.test(q) && !hasPortfolioOrPersonCue(q)) {
    return true;
  }

  const explicitOffTopic =
    /\b(weather|forecast|recipe|cook|joke|poem|capital of|homework|equation|bitcoin|stock price|football|soccer|movie|music|song|president|planet)\b/;
  if (explicitOffTopic.test(q) && !hasPortfolioOrPersonCue(q)) {
    return true;
  }

  const isFollowUpPhrase =
    hasHistory &&
    /\b(more|elaborate|explain|details|it|that|them|one|second|first|third|last|why)\b/.test(
      q
    );

  // Non-greeting single questions with zero link to Ashenafi, pronouns, or portfolio terms
  if (
    q.length > 0 &&
    !isPureGreeting(question) &&
    !hasPortfolioOrPersonCue(question) &&
    !isFollowUpPhrase
  ) {
    return true;
  }

  return false;
}

function allowsContactDetails(
  question: string,
  replyText: string,
  knowledge: PortfolioKnowledge
): boolean {
  if (isPureGreeting(question) || isOffTopicOrRefusal(question, replyText)) {
    return false;
  }

  const q = question.toLowerCase();
  const r = replyText.toLowerCase();

  // Explicit contact ask or hiring / interview intent
  if (
    /\b(contact|email|e-mail|linkedin|reach|get in touch|hire|hiring|recruit|interview|available|availability|open to|why him|why ashenafi)\b/.test(
      q
    )
  ) {
    return true;
  }

  // Missing-in-data portfolio questions (e.g. unknown skill years or unlisted personal detail)
  if (
    /\b(isn't listed|not listed|not specified|not mentioned|no figure|don't have|do not have|not included|not provided|unavailable in the portfolio)\b/.test(
      r
    ) ||
    /\b(how many years|years of experience|how long has|years with|years using)\b/.test(
      q
    )
  ) {
    return true;
  }

  // Unlisted employer? Rule 2 says 1 sentence + actual experience (no extra contact unless asked)
  if (detectUnlistedEmployer(question, knowledge.experiences, knowledge.skills)) {
    return false;
  }

  return false;
}

function stripUnrequestedContact(
  text: string,
  profile: Profile
): string {
  const escapedEmail = profile.email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const lines = text.split("\n");
  const filteredLines = lines.filter((line) => {
    const l = line.toLowerCase();
    const mentionsContact =
      new RegExp(escapedEmail, "i").test(line) ||
      l.includes("linkedin.com") ||
      /\b(?:contact|reach|email)\s+(?:him|ashenafi|me)\b/.test(l);
    return !mentionsContact;
  });

  const joined = filteredLines.join("\n").trim();
  if (joined.length > 0) {
    return joined.replace(/\n{3,}/g, "\n\n").trim();
  }

  // Fallback if contact was inline in a single paragraph
  return text
    .replace(
      new RegExp(
        `[^.!?\\n]*(?:${escapedEmail}|linkedin\\.com|(?:contact|reach|email)\\s+(?:him|ashenafi))[^.!?\\n]*[.!?]?`,
        "gi"
      ),
      ""
    )
    .replace(/ {2,}/g, " ")
    .trim();
}

function isAllProjectsQuery(text: string): boolean {
  const q = text.toLowerCase();
  return /\b(all\s+(?:of\s+)?(?:his\s+|the\s+)?projects|list\s+(?:all\s+|his\s+)?projects|what\s+projects\s+(?:has|did)\s+he|show\s+(?:me\s+)?(?:all\s+)?projects|projects\s+archive)\b/.test(
    q
  );
}

function isProjectsArchiveUrl(url: string): boolean {
  const clean = url.trim().toLowerCase().replace(/\/+$/, "");
  return (
    clean === "/projects" ||
    clean === "https://my-portofolio-five-pink.vercel.app/projects"
  );
}

/**
 * Ensures "Browse All Projects" is reserved solely for the /projects page and
 * any GitHub link is labelled "GitHub Profile".
 */
export function normalizeProjectLinks(text: string): string {
  // 1. Rewrite mislabeled GitHub links, and remove redundant inline/plain-text
  //    "Browse All Projects: https://..." lines (shown as clickable pill below).
  let cleaned = text.replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (fullMatch, rawLabel: string, rawUrl: string) => {
      const label = rawLabel.trim();
      const url = rawUrl.trim();
      const lowerUrl = url.toLowerCase();

      if (lowerUrl.includes("github.com/")) {
        if (
          /^browse all projects$/i.test(label) ||
          /github\.com\/ashenafi2806\/?$/i.test(url)
        ) {
          return `[GitHub Profile](${url})`;
        }
        return fullMatch;
      }

      if (/^browse all projects$/i.test(label)) {
        return isProjectsArchiveUrl(url) ? "" : `[View Project](${url})`;
      }

      return fullMatch;
    }
  );

  // Strip plain-text lines like "Browse All Projects: https://..."
  cleaned = cleaned
    .replace(
      /(?:^|\n)\s*(?:[-*•]\s*)?Browse All Projects\s*[:\-–]\s*(?:https?:\/\/[^\s\n]+|\/projects\/?)\s*/gi,
      "\n"
    )
    .replace(
      /\bBrowse All Projects\s*[:\-–]\s*(?:https?:\/\/[^\s]+|\/projects\/?)/gi,
      ""
    )
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return cleaned;
}

function finalizeActions(actions: ChatAction[]): ChatAction[] {
  return actions.slice(0, 2).map((action) => {
    const lowerHref = action.href.toLowerCase();
    if (lowerHref.includes("github.com")) {
      return {
        ...action,
        label: "GitHub Profile",
        kind: "external",
      };
    }
    if (
      /^browse all projects$/i.test(action.label) &&
      !isProjectsArchiveUrl(action.href)
    ) {
      return {
        ...action,
        label: "View Project",
      };
    }
    return action;
  });
}

export function inferActionsForContext(
  question: string,
  replyText: string,
  knowledge: PortfolioKnowledge
): ChatAction[] {
  if (isPureGreeting(question) || isOffTopicOrRefusal(question, replyText)) {
    return [];
  }

  const combined = `${question}\n${replyText}`.toLowerCase();
  const githubAction: ChatAction | null =
    combined.includes("github.com") && knowledge.profile.githubUrl
      ? {
          label: "GitHub Profile",
          href: knowledge.profile.githubUrl,
          kind: "external",
        }
      : null;

  if (isAllProjectsQuery(question)) {
    const listActions: ChatAction[] = [
      {
        label: "Browse All Projects",
        href: "/projects",
        kind: "route",
      },
    ];
    if (githubAction) {
      listActions.push(githubAction);
    }
    return finalizeActions(listActions);
  }

  const actions: ChatAction[] = [];
  const seen = new Set<string>();

  const pushAction = (action: ChatAction) => {
    if (seen.has(action.href) || actions.length >= 2) return;
    seen.add(action.href);
    actions.push(action);
  };

  let matchedProjectCount = 0;
  for (const project of knowledge.projects) {
    const titleTokens = project.title
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4);
    const slugHit = combined.includes(project.slug.toLowerCase());
    const shortTitle = project.title.split("(")[0].trim().toLowerCase();
    const titleHit =
      combined.includes(shortTitle) ||
      titleTokens.some(
        (token) =>
          ["textile", "alferid", "hifz", "spark", "medical"].includes(token) &&
          combined.includes(token)
      );
    if (slugHit || titleHit) {
      matchedProjectCount += 1;
      pushAction({
        label: `Case Study: ${project.title.split("(")[0].trim()}`,
        href: `/projects/${project.slug}`,
        kind: "route",
      });
    }
  }

  if (matchedProjectCount >= 3) {
    const listActions: ChatAction[] = [
      {
        label: "Browse All Projects",
        href: "/projects",
        kind: "route",
      },
    ];
    if (githubAction) {
      listActions.push(githubAction);
    }
    return finalizeActions(listActions);
  }

  if (/\b(cv|resume|pdf|download)\b/.test(combined)) {
    pushAction(getCvAction(knowledge.profile));
  }

  if (allowsContactDetails(question, replyText, knowledge)) {
    for (const contactAction of getContactActions(knowledge.profile)) {
      pushAction(contactAction);
    }
  }

  if (githubAction) {
    pushAction(githubAction);
  }

  if (
    /\b(experience|redfox|a2sv|education|aau|university|dsa|leetcode|codeforces|certificate|timeline|background|has not worked)\b/.test(
      combined
    )
  ) {
    pushAction({
      label: "About & Experience",
      href: "/about",
      kind: "route",
    });
  }

  if (
    /\b(project|projects|erp|backend|flutter|mobile|web|stack|skill)\b/.test(
      combined
    ) &&
    actions.length === 0
  ) {
    pushAction({
      label: "Browse All Projects",
      href: "/projects",
      kind: "route",
    });
  }

  return finalizeActions(actions);
}

export function sanitizeReplyText(text: string): string {
  let cleaned = stripGoogleA2svReference(text);
  for (const hype of HYPE_WORDS) {
    const regex = new RegExp(`\\b${hype}\\b`, "gi");
    cleaned = cleaned.replace(regex, "").replace(/ {2,}/g, " ");
  }
  cleaned = normalizeProjectLinks(cleaned);
  return normalizeBulletClosingParagraph(cleaned);
}

export function finalizeAssistantReply(
  question: string,
  rawReply: string,
  knowledge: PortfolioKnowledge
): { reply: string; actions: ChatAction[] } {
  if (isOffTopicOrRefusal(question, rawReply)) {
    return {
      reply:
        "I can only answer questions about Ashenafi's projects, experience, skills, education, or hiring details.",
      actions: [],
    };
  }

  let reply = sanitizeReplyText(rawReply);
  const canShowContact = allowsContactDetails(question, reply, knowledge);
  if (!canShowContact) {
    reply = stripUnrequestedContact(reply, knowledge.profile);
  }

  return {
    reply,
    actions: inferActionsForContext(question, reply, knowledge),
  };
}

function findReferencedProjectsInHistory(
  messages: ChatMessage[],
  projects: Project[]
): Project[] {
  const ordered = [...projects].sort((a, b) => a.order - b.order);
  for (let i = messages.length - 2; i >= 0; i -= 1) {
    const text = messages[i]?.content.toLowerCase() ?? "";
    const hits: { project: Project; idx: number }[] = [];
    for (const p of ordered) {
      const shortName = p.title.split("(")[0].trim().toLowerCase();
      const idx = text.indexOf(shortName);
      if (idx !== -1) {
        hits.push({ project: p, idx });
      }
    }
    if (hits.length > 0) {
      hits.sort((a, b) => a.idx - b.idx);
      return hits.map((h) => h.project);
    }
  }
  return ordered;
}

function matchProjectsByQuery(query: string, projects: Project[]): Project[] {
  const stopWords = new Set([
    "the",
    "and",
    "for",
    "with",
    "what",
    "how",
    "did",
    "does",
    "his",
    "has",
    "built",
    "build",
    "projects",
    "project",
    "systems",
    "system",
    "about",
    "tell",
    "which",
    "years",
    "experience",
    "many",
  ]);
  const keywords = query
    .toLowerCase()
    .split(/[^a-z0-9+.#]+/)
    .filter((w) => w.length >= 2 && !stopWords.has(w));

  return projects
    .map((p) => {
      const searchable = [
        p.slug,
        p.title,
        p.category,
        p.platforms || "",
        p.summary,
        ...(p.stack || []),
      ]
        .join(" ")
        .toLowerCase();
      const hits = keywords.reduce(
        (acc, kw) => (searchable.includes(kw) ? acc + 1 : acc),
        0
      );
      const flagshipBoost = p.slug === "textile-erp-ecosystem" ? 1.5 : 0;
      const featuredBoost = p.featured ? 0.5 : 0;
      return {
        project: p,
        score: hits > 0 ? hits + flagshipBoost + featuredBoost : 0,
      };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.project);
}

function detectUnlistedEmployer(
  question: string,
  experiences: Experience[],
  skills: SkillGroup[]
): string | null {
  const match = question.match(
    /\b(?:work(?:ed|ing)?\s+(?:at|for)|experience\s+at|employed\s+(?:at|by)|intern(?:ed|ship)?\s+at)\s+([a-z0-9&.'\-\s]{2,40}?)(?=[?!.,]|$|\s+(?:before|or|and|as|in|on)\b)/i
  );
  if (!match?.[1]) return null;
  const candidate = match[1].trim();
  const normalized = candidate.toLowerCase();

  const knownTech = skills.some((g) =>
    g.items.some((item) => item.toLowerCase() === normalized)
  );
  if (
    knownTech ||
    /^(?:a|an|the|any|some|that|this)\s/.test(normalized) ||
    /^(?:startup|company|companies|erp|backend|frontend|mobile|web)$/.test(
      normalized
    )
  ) {
    return null;
  }

  const isListed = experiences.some((e) => {
    const company = e.company.toLowerCase();
    return (
      company.includes(normalized) ||
      normalized.includes("redfox") ||
      normalized.includes("a2sv") ||
      normalized.includes("africa to silicon valley")
    );
  });

  return isListed ? null : candidate;
}

export function buildFallbackReply(
  messagesOrQuestion: ChatMessage[] | string,
  knowledge: PortfolioKnowledge
): { reply: string; actions: ChatAction[] } {
  const messages: ChatMessage[] =
    typeof messagesOrQuestion === "string"
      ? [{ role: "user", content: messagesOrQuestion }]
      : messagesOrQuestion;

  const latestQuestion =
    messages[messages.length - 1]?.content?.trim() || "";
  const q = latestQuestion.toLowerCase();
  const { profile, projects, skills, experiences, education } = knowledge;
  const linkedin = profile.linkedinUrl || "https://linkedin.com";

  // 1. Greeting -> zero links, zero contact details
  if (isPureGreeting(latestQuestion)) {
    const isAmharic = /[\u1200-\u137F]/.test(latestQuestion) || q === "selam";
    return {
      reply: isAmharic
        ? "ሰላም! ስለ አሸናፊ ፕሮጀክቶች፣ የቴክኖሎጂ ልምድ ወይም እንዴት ማግኘት እንደሚችሉ ይጠይቁ።"
        : `Hi! Ask about Ashenafi's projects, technical stack, work experience, or CV.`,
      actions: [],
    };
  }

  // 2. Phone privacy refusal -> one short refusal, zero links
  if (/\b(phone|whatsapp|mobile number|telephone|call me|text me)\b/.test(q)) {
    return {
      reply: `Ashenafi keeps his phone number private.`,
      actions: [],
    };
  }

  // 3. Off-topic question ("What is 2+2?", etc.) -> one short refusal only, zero contact text, zero links
  if (isOffTopicOrRefusal(latestQuestion, "", messages.length > 1)) {
    return {
      reply: `I can only answer questions about Ashenafi's portfolio, projects, experience, and hiring details.`,
      actions: [],
    };
  }

  // 4. Unlisted employer check -> single sentence naming actual experience, no Google-A2SV mention, no contact links
  const unlistedEmployer = detectUnlistedEmployer(
    latestQuestion,
    experiences,
    skills
  );
  if (unlistedEmployer) {
    const actualExp = experiences
      .slice(0, 2)
      .map((e) => `${e.role} at ${e.company} (${e.period})`)
      .join(" and ");
    return {
      reply: sanitizeReplyText(
        `Ashenafi has not worked at ${unlistedEmployer}; his listed experience is ${actualExp}.`
      ),
      actions: [{ label: "About & Experience", href: "/about", kind: "route" }],
    };
  }

  // 5. Follow-up references ("tell me more about the second one")
  const ordinalMatch = q.match(/\b(first|1st|second|2nd|third|3rd|last)\b/);
  if (ordinalMatch && messages.length > 1) {
    const referenced = findReferencedProjectsInHistory(messages, projects);
    const ord = ordinalMatch[1];
    const index =
      ord === "first" || ord === "1st"
        ? 0
        : ord === "second" || ord === "2nd"
          ? 1
          : ord === "third" || ord === "3rd"
            ? 2
            : referenced.length - 1;
    const chosen = referenced[index] ?? referenced[0];
    if (chosen) {
      const cleanSummary = `${chosen.summary.trim().replace(/[.!?]+$/, "")}.`;
      const stack = (chosen.stack || []).slice(0, 4).join(", ");
      const reply = sanitizeReplyText(
        `${chosen.title} (${chosen.role || chosen.category}): ${cleanSummary}${stack ? ` Stack: ${stack}.` : ""}`
      );
      return {
        reply,
        actions: [
          {
            label: `Case Study: ${chosen.title.split("(")[0].trim()}`,
            href: `/projects/${chosen.slug}`,
            kind: "route",
          },
        ],
      };
    }
  }

  // 6. "Why hire him?" -> 3 concise bullets + closing contact line in its own separate paragraph
  if (
    /\b(?:why\s+(?:should\s+(?:we|i|you)\s+)?hire|why\s+ashenafi|why\s+him|strengths|stand\s+out|strong\s+candidate)\b/.test(
      q
    )
  ) {
    const reply = sanitizeReplyText(
      [
        `- Built the Textile Factory ERP Ecosystem (NestJS, MySQL, Redis, Flutter) and AlFerid Hifz system.`,
        `- Worked as Full Stack Developer at RedFox ICT Solutions PLC (11/2025 – 05/2026) and Web Developer Intern at A2SV (06/2025 – 08/2025).`,
        `- Studying B.Sc. Computer Science at Addis Ababa University with 700+ solved problems on LeetCode and Codeforces.`,
        ``,
        `Contact him at ${profile.email} or LinkedIn (${linkedin}) to discuss a role.`,
      ].join("\n")
    );
    return {
      reply,
      actions: [
        {
          label: "Case Study: Textile Factory ERP Ecosystem",
          href: "/projects/textile-erp-ecosystem",
          kind: "route",
        },
        ...getContactActions(profile).slice(0, 1),
      ],
    };
  }

  // 7. Skill-years question where no figure exists in data -> allowed to suggest contact
  if (
    /\b(how many years|years of experience|how long has|years with|years using)\b/.test(
      q
    )
  ) {
    const matched = matchProjectsByQuery(latestQuestion, projects);
    const projectMention =
      matched.length > 0
        ? ` Related work in his portfolio: ${matched
            .slice(0, 2)
            .map((p) => p.title.split("(")[0].trim())
            .join(", ")}.`
        : "";
    const reply = sanitizeReplyText(
      `Exact years for that skill aren't listed in the portfolio data (his listed roles are RedFox ICT Solutions PLC, 11/2025 – 05/2026, and A2SV, 06/2025 – 08/2025).${projectMention} Contact him at ${profile.email} or ${linkedin} for details.`
    );
    const actions: ChatAction[] = [];
    if (matched[0]) {
      actions.push({
        label: `Case Study: ${matched[0].title.split("(")[0].trim()}`,
        href: `/projects/${matched[0].slug}`,
        kind: "route",
      });
    }
    actions.push({
      label: `Copy ${profile.email}`,
      href: `copy:${profile.email}`,
      kind: "copy_email",
    });
    return { reply, actions: actions.slice(0, 2) };
  }

  // 8. List all projects -> concise summary + ONE "Browse All Projects" link
  if (isAllProjectsQuery(latestQuestion)) {
    const sorted = [...projects].sort((a, b) => a.order - b.order);
    const names = sorted
      .map((p) => p.title.split("(")[0].trim())
      .join(", ");
    return {
      reply: sanitizeReplyText(
        `Ashenafi's portfolio includes ${sorted.length} projects: ${names}.`
      ),
      actions: [
        {
          label: "Browse All Projects",
          href: "/projects",
          kind: "route",
        },
      ],
    };
  }

  // 9. Specific project / domain query -> no contact text/links
  const matchedProjects = matchProjectsByQuery(latestQuestion, projects);
  if (
    /\b(erp|textile|factory|alferid|hifz|social spark|medical|a2sv portal|application platform|flutter|mobile|backend)\b/.test(
      q
    ) &&
    matchedProjects.length > 0
  ) {
    const top = matchedProjects[0];
    const second = matchedProjects[1];
    const cleanSummary = `${top.summary.trim().replace(/[.!?]+$/, "")}.`;
    const stackList = (top.stack || []).slice(0, 4).join(", ");
    const reply = sanitizeReplyText(
      `${top.title} (${top.role || top.category}): ${cleanSummary}${
        stackList ? ` Stack: ${stackList}.` : ""
      }${
        second
          ? `\n\nNext related system: ${second.title.split("(")[0].trim()}.`
          : ""
      }`
    );
    const actions: ChatAction[] = [
      {
        label: `Case Study: ${top.title.split("(")[0].trim()}`,
        href: `/projects/${top.slug}`,
        kind: "route",
      },
    ];
    if (second) {
      actions.push({
        label: `Case Study: ${second.title.split("(")[0].trim()}`,
        href: `/projects/${second.slug}`,
        kind: "route",
      });
    }
    return { reply, actions };
  }

  // 10. CV / Resume -> no contact text/links
  if (/\b(cv|resume|pdf)\b/.test(q)) {
    return {
      reply: profile.cvUrl
        ? `You can download Ashenafi's CV (PDF) below or view his experience timeline on the About page.`
        : `Ashenafi's CV section and timeline are listed on the About page.`,
      actions: [
        getCvAction(profile),
        { label: "About & Experience", href: "/about", kind: "route" },
      ],
    };
  }

  // 11. Contact / Hiring / Availability -> show email + LinkedIn
  if (
    /\b(available|availability|hire|hiring|interview|open to|role|contact|email|e-mail|linkedin|location|timezone|reach|recruit)\b/.test(
      q
    )
  ) {
    return {
      reply: `${profile.availabilityLabel || "Open to full-time SWE roles"} from ${profile.location || "Addis Ababa, Ethiopia"} (EAT / UTC+3). Contact Ashenafi at ${profile.email} or LinkedIn (${linkedin}).`,
      actions: getContactActions(profile),
    };
  }

  // 12. Experience / Education / DSA -> no Google/A2SV mention, no unrequested contact text/links
  if (
    /\b(experience|work history|redfox|a2sv|education|university|aau|degree|learn|study|studied|school|college|academy|graduate|graduated|dsa|leetcode|codeforces|certificate|background)\b/.test(
      q
    )
  ) {
    const expSummary = experiences
      .slice(0, 2)
      .map((e) => `${e.role} at ${e.company} (${e.period})`)
      .join("; ");
    const eduSummary = education
      .slice(0, 2)
      .map((ed) => `${ed.program} at ${ed.institution}${ed.period ? ` (${ed.period})` : ""}`)
      .join("; ");
    const isEducationQuery = /\b(education|university|aau|degree|learn|study|studied|school|college|academy|graduate|graduated)\b/.test(q);
    return {
      reply: sanitizeReplyText(
        isEducationQuery
          ? `Education: ${eduSummary}. Also solved 700+ problems on LeetCode and Codeforces.`
          : `Experience: ${expSummary}. Education: ${eduSummary}, plus 700+ solved problems on LeetCode and Codeforces.`
      ),
      actions: [{ label: "About & Experience", href: "/about", kind: "route" }],
    };
  }

  // 13. Skills / Stack -> no contact text/links
  if (
    /\b(stack|skills|tech|technologies|languages|frameworks|tools|frontend|backend)\b/.test(
      q
    )
  ) {
    const summary = skills
      .map((g) => `${g.group}: ${g.items.slice(0, 4).join(", ")}`)
      .join(". ");
    return {
      reply: sanitizeReplyText(`Listed stack — ${summary}.`),
      actions: [{ label: "Browse All Projects", href: "/projects", kind: "route" }],
    };
  }

  // 14. Portfolio question whose answer isn't in the portfolio data -> give email + LinkedIn
  return {
    reply: sanitizeReplyText(
      `That detail isn't listed in the portfolio data. For more information, contact Ashenafi at ${profile.email} or LinkedIn (${linkedin}).`
    ),
    actions: getContactActions(profile),
  };
}
