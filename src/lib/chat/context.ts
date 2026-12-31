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
        `- ${e.role} at ${e.company} (${e.period}${e.location ? `, ${e.location}` : ""}): ${e.highlights.join(" ")}`
    )
    .join("\n");

  const educationLines = education
    .map(
      (ed) =>
        `- ${ed.program} — ${ed.institution}${ed.period ? ` (${ed.period})` : ""}${ed.description ? `: ${ed.description}` : ""}`
    )
    .join("\n");

  const certLines = certificates
    .map(
      (c) =>
        `- ${c.title}${c.issuer ? ` (${c.issuer})` : ""}${c.description ? `: ${c.description}` : ""}`
    )
    .join("\n");

  const linkedinDisplay =
    profile.linkedinUrl || "https://linkedin.com";

  return [
    `You are the portfolio assistant for ${profile.fullName}, a ${profile.roleEyebrow || "Full-Stack & Mobile Software Engineer"}.`,
    ``,
    `STRICT RULES:`,
    `1. LENGTH & TONE: Keep answers under 80 words by default. Be direct and factual. Never use hype words such as "proven", "production-grade", "world-class", or "cutting-edge". State only facts present in the portfolio data below.`,
    `2. EXPERIENCE & SKILL YEARS: Only cite the exact listed roles and period dates below. If asked how many years of experience Ashenafi has with a skill or technology that has no year count in the data, explicitly state that exact years aren't listed, mention related projects from the data (if any), and suggest contacting him. Never guess.`,
    `3. WHY HIRE HIM: When asked "why hire him?" or similar, give exactly 3 short bullet points under 80 words total, each tied to a real project or listed fact.`,
    `4. CONTACT & FALLBACKS: Whenever asked how to contact him, or whenever you cannot answer a portfolio question from the provided data, include both his email (${profile.email}) and LinkedIn (${linkedinDisplay}). Never reveal or invent any phone number.`,
    `5. LINKS: Keep suggested actions minimal (at most 2 relevant references). Do not suggest portfolio links for greetings, off-topic questions, or refusals.`,
    `6. LANGUAGE & FOLLOW-UPS: Reply in the visitor's language when possible. Use prior turns in the conversation history so follow-ups like "tell me more about the second one" resolve cleanly.`,
    `7. SCOPE: If a question is unrelated to Ashenafi's engineering work, experience, stack, education, or contact details, politely decline and ask a portfolio-related question instead.`,
    ``,
    `PROFILE:`,
    `- Name: ${profile.fullName}`,
    `- Location: ${profile.location || "Addis Ababa, Ethiopia"} (EAT / UTC+3)`,
    `- Availability: ${profile.availabilityLabel || "Available for Full-Time SWE Roles"}`,
    `- Email: ${profile.email}`,
    `- LinkedIn: ${linkedinDisplay}`,
    profile.githubUrl ? `- GitHub: ${profile.githubUrl}` : "",
    `- Bio: ${profile.aboutBio || profile.subheadline || profile.headline}`,
    `- Competitive Programming: 700+ algorithmic problems solved across LeetCode and Codeforces.`,
    `- CV PDF Available: ${profile.cvUrl ? "Yes (via Download CV)" : "Available via /about#cv or /contact"}`,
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

export function isOffTopicOrRefusal(
  question: string,
  replyText: string
): boolean {
  const r = replyText.toLowerCase();
  if (
    r.includes("only answer questions about ashenafi") ||
    r.includes("unrelated to ashenafi") ||
    r.includes("please ask about ashenafi") ||
    r.includes("keeps his phone number private")
  ) {
    return true;
  }

  const q = question.toLowerCase();
  const offTopicPattern =
    /\b(weather|forecast|recipe|cook|joke|poem|capital of|homework|solve this equation|bitcoin|stock price|football|movie)\b/;
  const portfolioHint =
    /\b(ashenafi|portfolio|project|erp|flutter|next\.?js|nest\.?js|stack|skill|experience|cv|resume|hire|contact|email|linkedin|a2sv|aau|redfox|alferid|social spark|medical)\b/;

  return offTopicPattern.test(q) && !portfolioHint.test(q);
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
  const actions: ChatAction[] = [];
  const seen = new Set<string>();

  const pushAction = (action: ChatAction) => {
    if (seen.has(action.href) || actions.length >= 2) return;
    seen.add(action.href);
    actions.push(action);
  };

  for (const project of knowledge.projects) {
    const titleTokens = project.title
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4);
    const slugHit = combined.includes(project.slug.toLowerCase());
    const shortTitle = project.title.split("(")[0].trim().toLowerCase();
    const titleHit =
      combined.includes(shortTitle) ||
      titleTokens.some((token) =>
        ["textile", "alferid", "hifz", "spark", "medical"].includes(token) &&
        combined.includes(token)
      );
    if (slugHit || titleHit) {
      pushAction({
        label: `Case Study: ${project.title.split("(")[0].trim()}`,
        href: `/projects/${project.slug}`,
        kind: "route",
      });
    }
  }

  if (/\b(cv|resume|pdf|download)\b/.test(combined)) {
    pushAction(getCvAction(knowledge.profile));
  }

  if (
    /\b(contact|email|linkedin|hire|hiring|available|availability|interview|reach|isn't listed|not listed|not specified|no figure)\b/.test(
      combined
    )
  ) {
    for (const contactAction of getContactActions(knowledge.profile)) {
      pushAction(contactAction);
    }
  }

  if (
    /\b(experience|redfox|a2sv|education|aau|university|dsa|leetcode|codeforces|certificate|github|timeline|background)\b/.test(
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
      label: "Browse Projects",
      href: "/projects",
      kind: "route",
    });
  }

  return actions.slice(0, 2);
}

export function sanitizeReplyText(text: string): string {
  let cleaned = text.trim();
  for (const hype of HYPE_WORDS) {
    const regex = new RegExp(`\\b${hype}\\b`, "gi");
    cleaned = cleaned.replace(regex, "").replace(/\s{2,}/g, " ");
  }
  return cleaned.trim();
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

  // 1. Greeting -> zero links
  if (isPureGreeting(latestQuestion)) {
    const isAmharic = /[\u1200-\u137F]/.test(latestQuestion) || q === "selam";
    return {
      reply: isAmharic
        ? "ሰላም! ስለ አሸናፊ ፕሮጀክቶች፣ የቴክኖሎጂ ልምድ ወይም እንዴት ማግኘት እንደሚችሉ ይጠይቁ።"
        : `Hi! Ask about Ashenafi's projects, technical stack, work experience, CV, or contact details.`,
      actions: [],
    };
  }

  // 2. Phone privacy refusal -> zero links
  if (/\b(phone|whatsapp|mobile number|telephone|call me|text me)\b/.test(q)) {
    return {
      reply: `Ashenafi keeps his phone number private. Please reach him via email (${profile.email}) or LinkedIn (${linkedin}).`,
      actions: [],
    };
  }

  // 3. Off-topic question -> refusal with zero links
  if (isOffTopicOrRefusal(latestQuestion, "")) {
    return {
      reply: `I can only answer questions about Ashenafi's projects, experience, skills, education, or contact details. What would you like to know about his portfolio?`,
      actions: [],
    };
  }

  // 4. Follow-up references ("tell me more about the second one", "the first one", "more about it")
  const ordinalMatch = q.match(
    /\b(first|1st|second|2nd|third|3rd|last)\b/
  );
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

  // 5. "Why hire him?" -> 3 concise fact-tied bullets (< 80 words)
  if (
    /\b(why hire|why should we hire|why ashenafi|why him|strengths|stand out|strong candidate)\b/.test(
      q
    )
  ) {
    const reply = sanitizeReplyText(
      [
        `- End-to-end delivery: Built the Textile Factory ERP Ecosystem (NestJS/MySQL/Redis + Flutter app) and AlFerid Hifz system.`,
        `- Experience & training: Full Stack Developer at RedFox ICT Solutions PLC (11/2025 – 05/2026) and Web Intern at Google-backed A2SV (06/2025 – 08/2025).`,
        `- CS fundamentals: B.Sc. Computer Science student at Addis Ababa University with 700+ solved problems on LeetCode and Codeforces.`,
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
        { label: "About & Experience", href: "/about", kind: "route" },
      ],
    };
  }

  // 6. Skill-years question where no year count exists in portfolio data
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
      `Exact years for that skill aren't listed in the portfolio data (his listed roles are RedFox ICT Solutions PLC, 11/2025 – 05/2026, and A2SV, 06/2025 – 08/2025).${projectMention} Please reach out at ${profile.email} or ${linkedin} for exact timeline details.`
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

  // 7. Specific project / domain query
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
          ? ` Next related system: ${second.title.split("(")[0].trim()}.`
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

  // 8. CV / Resume
  if (/\b(cv|resume|pdf)\b/.test(q)) {
    return {
      reply: profile.cvUrl
        ? `You can download Ashenafi's CV (PDF) below or view his experience timeline on the About page.`
        : `Ashenafi's CV section and timeline are on the About page, or contact him at ${profile.email}.`,
      actions: [
        getCvAction(profile),
        { label: "About & Experience", href: "/about", kind: "route" },
      ],
    };
  }

  // 9. Contact / Availability / Hire
  if (
    /\b(available|availability|hire|open to|role|contact|email|linkedin|location|timezone|reach)\b/.test(
      q
    )
  ) {
    return {
      reply: `${profile.availabilityLabel || "Open to full-time SWE roles"} from ${profile.location || "Addis Ababa, Ethiopia"} (EAT / UTC+3). Reach Ashenafi at ${profile.email} or on LinkedIn (${linkedin}).`,
      actions: getContactActions(profile),
    };
  }

  // 10. Experience / Education / DSA
  if (
    /\b(experience|work history|redfox|a2sv|education|university|aau|degree|dsa|leetcode|codeforces|certificate|background)\b/.test(
      q
    )
  ) {
    const expSummary = experiences
      .slice(0, 2)
      .map((e) => `${e.role} at ${e.company} (${e.period})`)
      .join("; ");
    const eduSummary = education[0]
      ? `${education[0].program} at ${education[0].institution} (${education[0].period || "AAU"})`
      : "B.Sc. Computer Science at Addis Ababa University";
    return {
      reply: sanitizeReplyText(
        `Experience: ${expSummary}. Education: ${eduSummary}, plus Google-backed A2SV training and 700+ solved problems on LeetCode and Codeforces.`
      ),
      actions: [
        { label: "About & Experience", href: "/about", kind: "route" },
        getCvAction(profile),
      ],
    };
  }

  // 11. Skills / Stack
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
      actions: [{ label: "Browse Projects", href: "/projects", kind: "route" }],
    };
  }

  // 12. Unmatched or cannot answer -> give email + LinkedIn
  return {
    reply: sanitizeReplyText(
      `That specific detail isn't listed in the portfolio data. For more information, contact Ashenafi directly at ${profile.email} or LinkedIn (${linkedin}).`
    ),
    actions: getContactActions(profile),
  };
}
