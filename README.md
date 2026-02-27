# Politrack

Brazilian parliamentary monitoring platform with a read-only social media UX (Twitter/X style).

Citizens follow politicians — votes, expenses, bills, news — in a consumable feed format. No content creation. No replies. Accessible political transparency.

## Stack

- **Frontend:** Next.js 15 (App Router, RSC) + TypeScript strict
- **Styling:** Tailwind CSS v4 + CVA + Radix UI
- **Auth:** Clerk (Google, Apple, Meta, X)
- **Database:** Supabase PostgreSQL + Drizzle ORM
- **Cache:** Upstash Redis
- **Deploy:** Vercel
- **Icons:** Lucide React
- **Font:** Inter

## Getting Started

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example apps/web/.env.local
# Fill in your Clerk keys in .env.local

# Run in development
pnpm dev
```

## Structure

```
apps/web/          → Next.js 15 (frontend)
packages/db/       → Drizzle ORM (schema + migrations)
docs/              → Specs and design system
design-system/     → Design tokens
```

## License

Private — all rights reserved.
