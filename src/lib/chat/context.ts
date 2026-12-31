import type {
  Certificate,
  ChatAction,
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

export function buildSystemInstruction(knowledge: PortfolioKnowledge): string {
  const {
    profile,
    projects,
    skills,
    experiences,
    education,
    certificates,
  } = knowledge;

  const projectLines = [...projects]
    .sort((a, b) => a.order - b.order)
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

  return [
    `You are the portfolio assistant for ${profile.fullName}, a ${profile.roleEyebrow || "Full-Stack & Mobile Software Engineer"}.`,
    `Answer visitor and recruiter questions concisely (2 to 4 clear sentences, or up to 3 short bullet points) grounded ONLY in the verified portfolio facts below.`,
    ``,
    `STRICT RULES:`,
    `1. Never invent metrics, employers, testimonials, client names, or unverified technologies.`,
    `2. NEVER provide or guess any phone number. If asked for a phone number or WhatsApp, politely explain that Ashenafi prefers initial contact via email (${profile.email}) or the contact form (/contact).`,
    `3. If asked something unrelated to Ashenafi's engineering work, background, stack, or hiring/contact, politely redirect back to his portfolio.`,
    `4. Keep answers direct, factual, and free of hype.`,
    ``,
    `PROFILE:`,
    `- Name: ${profile.fullName}`,
    `- Location: ${profile.location || "Addis Ababa, Ethiopia"} (EAT / UTC+3)`,
    `- Availability: ${profile.availabilityLabel || "Available for Full-Time SWE Roles"}`,
    `- Email: ${profile.email}`,
    `- Bio: ${profile.aboutBio || profile.subheadline || profile.headline}`,
    `- Competitive Programming: 700+ algorithmic problems solved across LeetCode and Codeforces.`,
    `- CV PDF Available: ${profile.cvUrl ? "Yes (downloadable via the Download CV button)" : "Available upon request via /contact or /about#cv"}`,
    profile.githubUrl ? `- GitHub: ${profile.githubUrl}` : "",
    profile.linkedinUrl ? `- LinkedIn: ${profile.linkedinUrl}` : "",
    ``,
    `PROJECTS (${projects.length} total):`,
    projectLines,
    ``,
    `TECHNICAL STACK:`,
    skillLines,
    ``,
    `EXPERIENCE:`,
    experienceLines,
    ``,
    `EDUCATION & TRAINING:`,
    educationLines,
    ``,
    `CERTIFICATES:`,
    certLines,
  ]
    .filter((line) => line !== undefined)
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

export function inferActionsForContext(
  combinedText: string,
  knowledge: PortfolioKnowledge
): ChatAction[] {
  const q = combinedText.toLowerCase();
  const actions: ChatAction[] = [];
  const seen = new Set<string>();

  const pushAction = (action: ChatAction) => {
    if (seen.has(action.href) || actions.length >= 3) return;
    seen.add(action.href);
    actions.push(action);
  };

  for (const project of knowledge.projects) {
    const titleTokens = project.title
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4);
    const slugHit = q.includes(project.slug.toLowerCase());
    const tokenHit = titleTokens.some((token) => q.includes(token));
    if (slugHit || tokenHit) {
      pushAction({
        label: `Case Study: ${project.title.split("(")[0].trim()}`,
        href: `/projects/${project.slug}`,
        kind: "route",
      });
    }
  }

  if (
    /\b(cv|resume|pdf|download)\b/.test(q)
  ) {
    pushAction(getCvAction(knowledge.profile));
  }

  if (
    /\b(contact|email|hire|hiring|available|availability|interview|reach|phone|call|whatsapp|location|timezone)\b/.test(
      q
    )
  ) {
    pushAction({
      label: "Open Contact Form",
      href: "/contact",
      kind: "route",
    });
    pushAction({
      label: `Copy ${knowledge.profile.email}`,
      href: `copy:${knowledge.profile.email}`,
      kind: "copy_email",
    });
  }

  if (
    /\b(experience|redfox|a2sv|education|aau|university|dsa|leetcode|codeforces|certificate|github|about)\b/.test(
      q
    )
  ) {
    pushAction({
      label: "About & Experience",
      href: "/about",
      kind: "route",
    });
  }

  if (
    /\b(project|erp|backend|flutter|mobile|web|stack|skill|build)\b/.test(q) &&
    actions.length < 2
  ) {
    pushAction({
      label: "Browse All Projects",
      href: "/projects",
      kind: "route",
    });
  }

  if (actions.length === 0) {
    pushAction({
      label: "Explore Projects",
      href: "/projects",
      kind: "route",
    });
    pushAction(getCvAction(knowledge.profile));
  }

  return actions;
}

export function buildFallbackReply(
  question: string,
  knowledge: PortfolioKnowledge
): { reply: string; actions: ChatAction[] } {
  const q = question.toLowerCase();
  const { profile, projects, skills, experiences, education } = knowledge;

  if (/\b(phone|whatsapp|mobile number|telephone|call me|text me)\b/.test(q)) {
    return {
      reply: `Ashenafi keeps his phone number private on the public site. You can reach him directly by email at ${profile.email} or send an inquiry through the contact form—he responds quickly in EAT (UTC+3).`,
      actions: inferActionsForContext("contact email", knowledge),
    };
  }

  // Specific project match scored by relevance + featured/flagship priority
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
  ]);
  const keywords = q
    .split(/[^a-z0-9+]+/)
    .filter((w) => w.length >= 3 && !stopWords.has(w));

  const scoredProjects = projects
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
      return { project: p, score: hits > 0 ? hits + flagshipBoost + featuredBoost : 0 };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.project);

  if (
    /\b(erp|textile|factory|alferid|hifz|social spark|medical|a2sv portal|application platform|flutter|mobile|backend)\b/.test(
      q
    ) &&
    scoredProjects.length > 0
  ) {
    const top = scoredProjects[0];
    const cleanSummary = `${top.summary.trim().replace(/[.!?]+$/, "")}.`;
    const stackList = (top.stack || []).slice(0, 5).join(", ");
    const others = scoredProjects.slice(1, 3).map((p) => p.title.split("(")[0].trim());
    const reply =
      `${top.title} (${top.role || top.category}): ${cleanSummary}` +
      (stackList ? ` Built with ${stackList}.` : "") +
      (others.length > 0 ? ` Related systems: ${others.join(", ")}.` : "");
    return {
      reply,
      actions: inferActionsForContext(`${q} ${top.slug} ${scoredProjects.slice(0, 2).map((p) => p.slug).join(" ")}`, knowledge),
    };
  }

  if (/\b(cv|resume|pdf)\b/.test(q)) {
    return {
      reply: profile.cvUrl
        ? `You can download Ashenafi's latest CV directly as a PDF using the button below, or browse his full timeline and credentials on the About page.`
        : `You can view Ashenafi's full experience timeline, education, and certificates on the About page, or request his PDF CV via the contact form.`,
      actions: inferActionsForContext("cv about", knowledge),
    };
  }

  if (/\b(available|availability|hire|hiring|open to|role|contact|email|location|timezone|where)\b/.test(q)) {
    return {
      reply: `${profile.availabilityLabel || "Ashenafi is open to full-time Software Engineer roles"} (local & remote) from ${profile.location || "Addis Ababa, Ethiopia"} (EAT / UTC+3). You can email ${profile.email} or use the contact form for role or project discussions.`,
      actions: [
        { label: "Open Contact Form", href: "/contact", kind: "route" },
        {
          label: `Copy ${profile.email}`,
          href: `copy:${profile.email}`,
          kind: "copy_email",
        },
        getCvAction(profile),
      ],
    };
  }

  if (/\b(experience|work history|redfox|a2sv|education|university|aau|degree|dsa|leetcode|codeforces|certificate|background)\b/.test(q)) {
    const expSummary = experiences
      .slice(0, 2)
      .map((e) => `${e.role} at ${e.company} (${e.period})`)
      .join(" and ");
    const eduSummary = education[0]
      ? `${education[0].program} at ${education[0].institution}`
      : "Computer Science at Addis Ababa University";
    return {
      reply: `Ashenafi has worked as ${expSummary}. He holds/is completing a ${eduSummary}, trained with Google-backed A2SV, and has solved 700+ algorithmic problems across LeetCode and Codeforces.`,
      actions: [
        { label: "About & Full Timeline", href: "/about", kind: "route" },
        getCvAction(profile),
      ],
    };
  }

  if (/\b(stack|skills|tech|technologies|languages|frameworks|tools|frontend|backend)\b/.test(q)) {
    const summary = skills
      .map((g) => `${g.group}: ${g.items.slice(0, 5).join(", ")}`)
      .join(". ");
    return {
      reply: `Core technical stack — ${summary}.`,
      actions: [
        { label: "Browse All Projects", href: "/projects", kind: "route" },
        { label: "About & Experience", href: "/about", kind: "route" },
      ],
    };
  }

  return {
    reply: `${profile.fullName} is a Full-Stack & Mobile Software Engineer based in ${profile.location || "Addis Ababa, Ethiopia"}, specializing in TypeScript, Next.js, NestJS, and Flutter across ${projects.length} shipped projects including the Textile Factory ERP Ecosystem, AlFerid, and Social Spark. Ask about a specific project, his tech stack, experience, or how to contact him.`,
    actions: [
      { label: "Browse All Projects", href: "/projects", kind: "route" },
      getCvAction(profile),
      { label: "Open Contact Form", href: "/contact", kind: "route" },
    ],
  };
}
