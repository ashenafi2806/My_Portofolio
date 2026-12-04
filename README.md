# Ashenafi Bizuwork — Software Engineer Portfolio

Full-stack portfolio built with **Next.js 16 (App Router + Cache Components)**, **TypeScript**, **Tailwind CSS**, and **embedded Sanity Studio (`/studio`)**, designed around a **$0/month free-tier stack** on Vercel Hobby.

## Stack & Free-Tier Infrastructure
- **Frontend & Server Actions:** Next.js 16.5, React 19, TypeScript, Tailwind CSS v4
- **Theme & Icons:** `next-themes` (dark default + light toggle, Electric Emerald `#10B981`), `lucide-react`
- **CMS & Media CDN:** Sanity v3 (`next-sanity` embedded at `/studio`) with Zod schema validation & on-demand `revalidateTag` webhook
- **Contact Pipeline:** React Hook Form + Zod + Honeypot + IP Rate Limit + Cloudflare Turnstile + Resend email delivery
- **Testing & CI:** Vitest, ESLint, TypeScript, GitHub Actions

## Local Development

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open:
- Public site: `http://localhost:3000`
- Embedded CMS Studio: `http://localhost:3000/studio`

*(The site automatically runs with built-in CV seed data and project screenshots until `NEXT_PUBLIC_SANITY_PROJECT_ID` is configured in `.env.local`.)*

## Connecting Free Sanity CMS
1. Create a free project at [sanity.io/manage](https://www.sanity.io/manage).
2. Add `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET=production` to `.env.local`.
3. Add `http://localhost:3000` (and your Vercel domain) in Sanity **API → CORS origins** with **Allow credentials** checked.
4. *(Optional)* Add a Sanity webhook pointing to `https://your-domain/api/revalidate` with header `x-sanity-secret: <SANITY_REVALIDATE_SECRET>` so content updates refresh without redeploying.

## Verification Commands
```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```
