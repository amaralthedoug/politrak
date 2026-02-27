# PROMPT — Paste into Claude Code CLI

Copy EVERYTHING below the line (from "STOP" to the end):

---

STOP. The current UI does not follow the design spec. I'm giving you a pixel-perfect reference prototype.

## STEP 1 — Read the reference prototype

Read file: docs/REFERENCE_UI.jsx

This file is a working React component that shows EXACTLY how the Politrack UI must look. It uses inline styles with the correct design tokens. Your job is to convert this into proper Next.js components using Tailwind CSS classes.

DO NOT change the visual output. The rendered result must be identical to the prototype.

## STEP 2 — Extract the patterns from the prototype

Study these patterns in the reference file:

### Layout (3-column fixed)
- Sidebar: `fixed left-0 top-0 bottom-0 w-[275px]` with `border-r border-[#EFF3F4]` on white bg
- Center: `ml-[275px] mr-[350px]` with `border-r border-[#EFF3F4]`, content scrolls
- Aside: `fixed right-0 top-0 bottom-0 w-[350px]` on white bg, content scrolls

### Colors (from the prototype's T object)
```
--surface-page: #FFFFFF
--surface-card: #FFFFFF
--surface-hover: rgba(0,0,0,0.015)
--surface-divider: #EFF3F4
--surface-secondary: #F7F9FA
--text-primary: #0F1419
--text-secondary: #536471
--text-tertiary: #6E767D
--text-placeholder: #AAB8C2
--brand-primary: #1D9BF0
--brand-hover: #1A8CD8
--brand-subtle: #E8F5FD
--success: #00BA7C / --success-text: #006A46 / --success-bg: #E6F9ED
--error: #F91880 / --error-text: #9A0C35 / --error-bg: #FDE8EC
--political-voto: #A855F7 / --political-voto-bg: #F3E8FD / --political-voto-text: #6B21A8
--political-gasto: #FF9800 / --political-gasto-bg: #FFF3E0 / --political-gasto-text: #F57C00
--political-projeto: #1D9BF0 / --political-projeto-bg: #E8F5FD / --political-projeto-text: #1D9BF0
```

### Component DNA (copy exactly from prototype)
- **Nav items**: `flex items-center gap-5 px-3.5 py-3 rounded-full` hover:bg-black/5, active = font-bold + blue icon
- **Feed tabs**: equal flex, border-bottom, active = font-bold + 4px blue underline bar centered (w-14)
- **Sticky header**: `sticky top-0 bg-white/85 backdrop-blur-[12px] z-10`
- **PostCard**: `px-4 py-3 border-b border-[#EFF3F4]` hover:bg-black/[0.015], flex with 40px avatar + content
- **FactBox**: `border border-[#EFF3F4] rounded-2xl overflow-hidden` with gray-50 header row + white body
- **Vote bar**: 8px height, rounded-full, green gradient + red gradient + gray remainder
- **Value display**: `rounded-xl bg-[#F7F9FA] px-3.5 py-2.5` flex justify-between
- **Reaction buttons**: `rounded-full px-2.5 py-1.5` hover changes color (heart=pink, thumbdown=blue, bookmark=blue, share=green)
- **Search pill**: `rounded-full bg-[#F7F9FA] px-4 py-3` with focus:ring-2 focus:ring-blue-400 focus:bg-white
- **Trend card**: `rounded-2xl border border-[#EFF3F4]` NO shadow, items hover:bg-black/[0.03]
- **Follow card**: same border style, Follow button = `rounded-full bg-[#0F1419] text-white font-bold px-5 py-2`
- **Avatar**: 40px circle with colored gradient background + white initials
- **Badges**: `rounded-full px-2.5 py-0.5 text-xs font-semibold` with category colors
- **Loading spinner**: 28px circle, border-3, border-[#EFF3F4] border-t-[#1D9BF0], animate-spin

### Typography
- Logo: text-[26px] font-extrabold text-[#1D9BF0] tracking-tighter
- Page title: text-xl font-extrabold tracking-tight
- Section title (Trends, Who to follow): text-xl font-extrabold tracking-tight
- Post author: text-[15px] font-bold
- Post handle/meta: text-[13px] text-[#536471]
- Post body: text-[15px] leading-relaxed
- FactBox body: text-sm text-[#536471] leading-relaxed
- Trend topic: text-[15px] font-bold
- Trend meta: text-[13px] text-[#536471]
- Footer links: text-xs text-[#AAB8C2]

## STEP 3 — Rewrite these files completely

Delete the current content and rewrite from scratch:

### 3a. app/globals.css
Add ALL the CSS custom properties listed above. Include:
- Light mode defaults on :root
- Dark mode on .dark (invert surfaces, keep brand colors)
- prefers-reduced-motion
- focus-visible ring: `outline: 2px solid #1D9BF0; outline-offset: 2px;`
- Base font: Inter 15px
- Scrollbar styling (thin, gray)

### 3b. tailwind.config.ts
Map all CSS vars to Tailwind. Add the animations (fade-in, slide-up, scale-in, skeleton, spin).

### 3c. app/(main)/layout.tsx — THE 3-COLUMN SHELL
Rewrite completely. Must produce this exact structure:
```tsx
<div className="min-h-screen bg-white">
  {/* Sidebar - fixed left */}
  <nav className="fixed left-0 top-0 bottom-0 w-[275px] border-r border-[var(--surface-divider)] bg-white flex flex-col p-2 overflow-y-auto z-20">
    {/* Logo */}
    {/* Nav items with rounded-full hover */}
    {/* User card at bottom with mt-auto */}
  </nav>

  {/* Center - scrollable feed area */}
  <main className="ml-[275px] mr-[350px] min-h-screen border-r border-[var(--surface-divider)]">
    {children}
  </main>

  {/* Aside - fixed right */}
  <aside className="fixed right-0 top-0 bottom-0 w-[350px] px-6 py-2 overflow-y-auto bg-white z-20">
    {/* Search pill */}
    {/* Trends card */}
    {/* Who to follow card */}
    {/* Footer */}
  </aside>
</div>
```

On mobile (< lg breakpoint): hide sidebar and aside, show top bar (53px) with logo + avatar, show bottom bar (53px) with 5 nav icons. Content becomes full width.

### 3d. components/navigation/sidebar.tsx
Extract sidebar as component. Nav items from prototype: Feed, Explore, Notifications, Saved, Account. Each with Lucide icon (strokeWidth 1.75), rounded-full hover, active state = bold + blue icon.

### 3e. components/navigation/aside-bar.tsx
Extract aside as component. Contains: SearchInput (pill), TrendsCard, WhoToFollowCard, footer links.

### 3f. components/feed/post-card.tsx
This is the most important component. Convert the PostCard from the prototype exactly:
- Avatar + meta row (name bold, @handle, party-state, time)
- Title text
- FactBox with category header (icon + badge + result badge) on gray-50 bg
- FactBox body with summary text
- Vote bar (for type=vote) OR value display (for type=expense/bill)
- Source line
- Reaction buttons row (heart, thumbdown, bookmark, share)

### 3g. components/feed/fact-box.tsx
The FactBox interior — reusable across post types:
- Header row: category icon circle + category badge + optional result badge
- Body: summary paragraph
- Optional: vote bar visualization
- Optional: key-value display row
- Source attribution

### 3h. components/ui/badge.tsx
Variants: vote (purple), expense (orange), bill (blue), success (green), error (red), warning (yellow), default (gray). All rounded-full. Optional dot indicator.

### 3i. components/ui/avatar.tsx
Circle with gradient background (hash name to pick color from 5 options). White bold initials. Sizes: xs(24), sm(32), md(40), lg(48), xl(64).

### 3j. Update all page placeholders
Keep the placeholder pages but make sure they render inside the new shell correctly with centered empty states.

## STEP 4 — Verify

After rewriting:
1. Run `pnpm dev`
2. Open localhost:3000/feed
3. The layout must show: sidebar left (275px) | feed center | aside right (350px)
4. No overlap, no clipping, white background, #EFF3F4 borders
5. All hover states working
6. Confirm zero errors in terminal

Report what you changed when done. If ANY part is unclear, ask me before coding.
