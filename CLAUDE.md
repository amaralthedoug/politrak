# CLAUDE.md — Politrack Persistent Context

> **This file is automatically read by Claude Code at every session.**
> It is the project map. Never delete, always update.

## WHAT IS POLITRACK

Brazilian parliamentary monitoring web platform with read-only social media UX (Twitter/X style). Citizens follow politicians — votes, expenses, bills, news — in a consumable feed format. No content creation. No replies. No social dynamics.

**Current phase:** MVP (Feed + Follow + Explore)
**Dev:** Solo (Doug) + Claude Code
**Budget:** Bootstrapped (R$ 0/month — free tiers only)

## REFERENCE DOCUMENTS

| File | When to consult |
|------|----------------|
| `docs/Regras_de_Negocio.md` | Business rules — source of truth |
| `docs/DESIGN_SYSTEM.md` | Colors, typography, components, a11y |
| `design-system/tokens/design-tokens.json` | JSON tokens |
| `docs/TYPES.md` | Domain TypeScript interfaces |

## STACK

Next.js 15 (App Router, RSC) · TypeScript strict · Tailwind CSS v4 · CVA · Radix UI
Clerk (auth) · Supabase + Drizzle ORM · Upstash Redis · Vercel
Lucide React (strokeWidth=1.75) · Inter font · date-fns (pt-BR)

## INVIOLABLE RULES (never ignore)

### Design DNA (Twitter/X)
- Buttons: `rounded-full` (pill shape) — ALWAYS
- Cards/Modals/Menus: `rounded-lg` (16px) — ALWAYS
- Shadows: ZERO (flat design) — exception: modal and dropdown
- Borders: `border-[var(--surface-divider)]` (#EFF3F4)
- Icons: Lucide, stroke, strokeWidth={1.75}
- Font: Inter, 15px base
- `cursor-pointer` on EVERY clickable element
- NO Lorem Ipsum — use real or simulated political data

### Product
- Feed is READ-ONLY (no posts, replies, internal shares)
- Reactions: only Like/Dislike + "Report inconsistency"
- Following/Saved are PRIVATE (no community access)
- Notifications AGGREGATED (5 events = 1 notification)
- Search with SEPARATE SCOPES (Politicians vs Votes)
- Trends: fixed TOP 50 (no infinite scroll)
- Geofencing: prioritize user's UF (state)

### Code
- Server Components by default, `'use client'` only when necessary
- Server Actions for mutations (follow, react, save)
- Semantic tokens (bg-brand, text-success) — never primitives (bg-blue-400)
- RLS on Supabase for private data (follows, saved, notifications)
- Rate limiting via Upstash on all API routes
- WCAG AA: contrast 4.5:1, focus ring, touch target 44px, reduced-motion

### Naming
```
Components:      PascalCase       (PostCard.tsx)
Hooks:           camelCase + use  (useFollow.ts)
Utilities:       camelCase        (formatCurrency.ts)
Types:           PascalCase + T/I (TPolitician)
Constants:       SCREAMING_SNAKE  (MAX_FOLLOWS_FREE)
Routes:          kebab-case       (/api/politicians/[slug])
DB tables:       snake_case       (saved_items)
DB columns:      snake_case       (politician_id)
CSS vars:        kebab-case       (--brand-primary)
```

## STRUCTURE

```
apps/web/app/(main)/     — 3-column layout + routes: feed, explorar, perfil/[slug], salvos, notificacoes, conta
apps/web/app/(auth)/     — Login, Register
apps/web/components/     — ui/ (button, modal, form-controls, ui-kit, avatar, badge)
                           feed/ (post-card, fact-box)
                           navigation/ (sidebar, aside-bar, top-bar, bottom-bar)
packages/db/             — Drizzle schema
docs/                    — Specs (Regras_de_Negocio, DESIGN_SYSTEM, TYPES)
design-system/tokens/    — design-tokens.json
```

## COMMANDS

```bash
pnpm dev          # Dev server
pnpm lint         # ESLint + Prettier
pnpm type-check   # TypeScript strict
```

## MVP STATUS

### Built (with bugs — see MEMORY.md)
- Monorepo (pnpm + Turborepo + Next.js 15 + TS + Tailwind v4)
- Base design system (Button, Modal, FormControls, Avatar, Badge, UiKit)
- Navigation shell (Sidebar, AsideBar, TopBar, BottomBar, MobileTopBar, MobileBottomBar)
- Feed with tabs Tudo/Seguindo/Noticias + PostCard + FactBox (hardcoded data)
- Clerk auth (conditional — placeholder keys)
- Stub pages: explorar, notificacoes, salvos, conta, perfil/[slug], login, cadastro

### Pending (full audit done — must fix before moving forward)
- Fix Tailwind v4 (@theme + @import) — globals.css uses v3 syntax
- Remove duplicate code (layout.tsx and feed/page.tsx have inline copies of components/)
- Fix Design System deviations (rounded-2xl→lg, strokeWidth, touch targets, aria-labels)
- Add `noticia` type to feed components
- Add "Report inconsistency" button

### Backlog
- Supabase schema + Drizzle + RLS
- Python ETL (Camara + Senado) + seed
- Follow/Unfollow + ReactionBar (server actions)
- Explore (Trends Top 50 + Search)
- Politician profile [slug] complete
- Saved items (private folders)
- Notifications (aggregated)
- SEO + Performance audit

## FUTURE (not in MVP, but architecture must not conflict)

AI (Claude Sonnet) · Comparator · Premium (Stripe/MercadoPago) · FastAPI microservice
