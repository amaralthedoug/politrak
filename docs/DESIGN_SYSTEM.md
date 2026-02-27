# POLITRACK DESIGN SYSTEM — Complete Reference

> **DNA:** Twitter/X flat design · Pill-shaped CTAs · Semantic political data colors
> **Framework:** Next.js 15 + Tailwind CSS + Radix UI + CVA
> **Font:** Inter (Variable) · 15px base (Twitter default)

---

## Design System Files

```
design-system/
├── tokens/
│   └── design-tokens.json          ← Source of truth (JSON W3C format)
├── styles/
│   ├── globals.css                 ← CSS custom properties + base styles
│   └── tailwind.config.ts          ← Tailwind consuming CSS vars
├── components/
│   ├── utils.ts                    ← cn(), formatBRL(), political categories
│   ├── Button.tsx                  ← Button (6 variants × 6 sizes)
│   ├── Modal.tsx                   ← Modal/Dialog (4 sizes)
│   ├── FormControls.tsx            ← Input, SearchInput, Textarea, Toggle, Checkbox, Select
│   └── UIKit.tsx                   ← Badge, Avatar, Card, Tabs, Tooltip, Skeleton,
│                                      Toast, DropdownMenu, Calendar, DatePicker
└── docs/
    └── DESIGN_SYSTEM.md            ← This file
```

### Required Dependencies

```bash
# Core
npm install tailwindcss @tailwindcss/container-queries tailwindcss-animate
npm install class-variance-authority clsx tailwind-merge

# Radix UI (headless, accessible)
npm install @radix-ui/react-dialog @radix-ui/react-tabs
npm install @radix-ui/react-tooltip @radix-ui/react-switch
npm install @radix-ui/react-checkbox @radix-ui/react-select
npm install @radix-ui/react-dropdown-menu @radix-ui/react-popover
npm install @radix-ui/react-slot

# Icons (stroke style per DNA spec)
npm install lucide-react

# Date
npm install react-day-picker date-fns
```

---

## 1. COLORS — Complete System

### 1.1 Primitives (9 scales × 10 shades)

Each scale ranges from 50 (lightest) to 900 (darkest):

| Scale | Base Hex (400) | Primary Use |
|-------|---------------|-------------|
| **Gray** | `#AAB8C2` | Text, borders, backgrounds, dividers |
| **Blue** | `#1D9BF0` | Brand, primary CTAs, links, info |
| **Green** | `#00BA7C` | Success, positive data, "Like", profit, approved |
| **Red** | `#F91880` | Error, negative data, "Dislike", expense, rejected |
| **Yellow** | `#FFB300` | Warning, pending, under review |
| **Orange** | `#FF9800` | "Expense" category in posts |
| **Purple** | `#A855F7` | "Vote" category in posts |

### 1.2 Semantic Tokens

```
Usage in components → DO NOT use primitives directly

✅ bg-brand          (resolves to blue-400)
✅ text-success-text (resolves to green-700)
✅ border-error      (resolves to red-200)

❌ bg-blue-400       (direct primitive — avoid)
❌ text-green-700    (direct primitive — avoid)
```

| Token | Light | Purpose |
|-------|-------|---------|
| `brand` | `#1D9BF0` | Primary CTAs, links, active tabs |
| `brand-subtle` | `#E8F5FD` | Hover background on links/badges |
| `success` | `#00BA7C` | Positive data, approval, "Like" |
| `success-subtle` | `#E6F9ED` | Background for success badges/alerts |
| `error` | `#F91880` | Negative data, rejection, "Dislike" |
| `error-subtle` | `#FDE8EC` | Background for error badges/alerts |
| `warning` | `#FFB300` | Pending, attention, under review |
| `warning-subtle` | `#FFF8E1` | Background for warning badges/alerts |
| `info` | `#1D9BF0` | Informational, notifications |

### 1.3 Political Categories (Politrack-exclusive)

| Category | Color | Badge | Use |
|----------|-------|-------|-----|
| **Votação** (Vote) | Purple `#A855F7` | `<Badge variant="voto">` | Vote posts in the feed |
| **Gasto** (Expense) | Orange `#FF9800` | `<Badge variant="gasto">` | Expense/CEAP posts |
| **Projeto** (Bill) | Blue `#1D9BF0` | `<Badge variant="projeto">` | Legislative bill posts |
| **Notícia** (News) | Gray `#536471` | `<Badge variant="noticia">` | Clipping/news posts |

### 1.4 Surfaces and Text

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| `surface-page` | `#FFFFFF` | `#000000` | Page background |
| `surface-card` | `#FFFFFF` | `#0F1419` | Card background |
| `surface-divider` | `#EFF3F4` | `#1C2733` | Dividers (DNA spec) |
| `surface-hover` | `rgba(15,20,25,0.04)` | `rgba(231,233,234,0.04)` | Item hover state |
| `text-primary` | `#0F1419` | `#F7F9FA` | Primary text |
| `text-secondary` | `#536471` | `#AAB8C2` | Metadata, timestamps |
| `text-tertiary` | `#AAB8C2` | `#6E767D` | Placeholders, disabled |

---

## 2. TYPOGRAPHY — Tokens and Scale

### 2.1 Font Stack

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### 2.2 Size Scale

| Token | Size | Line Height | Use |
|-------|------|-------------|-----|
| `2xs` | 10px | 1.15 | Micro labels, overlines |
| `xs` | 12px | 1.375 | Captions, badges, timestamps |
| `sm` | 13px | 1.375 | Metadata, secondary body |
| `base` | **15px** | 1.5 | **Primary body (Twitter default)** |
| `md` | 16px | 1.375 | Inputs, labels |
| `lg` | 18px | 1.25 | Subtitles |
| `xl` | 20px | 1.25 | Section titles |
| `2xl` | 24px | 1.25 | Page titles |
| `3xl` | 30px | 1.15 | Hero numbers (stats) |
| `4xl` | 36px | 1.15 | Large display |

### 2.3 Composite Tokens (use as CSS classes)

```html
<!-- Headings -->
<h1 class="text-display-lg">R$ 1.2M in expenses</h1>        <!-- 36px extrabold -->
<h2 class="text-display-sm">Deputado Profile</h2>            <!-- 24px bold -->
<h3 class="text-heading-lg">Recent Votes</h3>                <!-- 20px bold -->
<h4 class="text-heading-md">Expenses by Category</h4>        <!-- 18px semibold -->

<!-- Body -->
<p class="text-body-lg">Primary post text...</p>             <!-- 15px regular -->
<p class="text-body-md">Metadata and details...</p>          <!-- 13px regular -->
<span class="text-caption">12 Jan 2026</span>                <!-- 12px gray -->

<!-- Labels -->
<label class="text-label-lg">Name</label>                    <!-- 15px semibold -->
<span class="text-label-sm">VOTAÇÃO</span>                   <!-- 12px medium, wide -->
<span class="text-overline">CATEGORY</span>                  <!-- 10px semibold, uppercase -->
```

---

## 3. COMPONENTS — Usage Reference

### 3.1 Button

```tsx
import { Button } from "@/components/ui/Button";

// Variants
<Button variant="primary">Seguir</Button>           // Blue, pill shape
<Button variant="secondary">Entrar</Button>          // Black
<Button variant="outline">Filtrar</Button>            // Border
<Button variant="ghost">Cancelar</Button>             // Transparent
<Button variant="success">Confirmar</Button>          // Green
<Button variant="error">Excluir Conta</Button>        // Red

// Sizes
<Button size="sm">Small</Button>                      // h-8
<Button size="md">Default</Button>                    // h-9
<Button size="lg">Large</Button>                      // h-[52px]
<Button size="icon"><Heart /></Button>                 // h-9 w-9
<Button size="icon-sm"><X /></Button>                  // h-8 w-8

// States
<Button loading>Saving...</Button>                    // Spinner + disabled
<Button disabled>Unavailable</Button>
<Button fullWidth>Create Account</Button>             // w-full

// With icons
<Button leftIcon={<UserPlus />}>Seguir</Button>
<Button rightIcon={<ExternalLink />}>Share</Button>
```

### 3.2 Modal

```tsx
import { Modal, ModalTrigger, ModalContent, ModalHeader,
         ModalTitle, ModalDescription, ModalBody, ModalFooter,
         ModalClose } from "@/components/ui/Modal";

<Modal>
  <ModalTrigger asChild>
    <Button variant="error">Delete Account</Button>
  </ModalTrigger>
  <ModalContent size="sm">
    <ModalHeader>
      <ModalTitle>Delete your account?</ModalTitle>
      <ModalDescription>
        This action is irreversible. All your data will be erased.
      </ModalDescription>
    </ModalHeader>
    <ModalBody>
      <Input label="Enter your current password" type="password" />
    </ModalBody>
    <ModalFooter>
      <ModalClose asChild>
        <Button variant="outline">Cancel</Button>
      </ModalClose>
      <Button variant="error">Delete permanently</Button>
    </ModalFooter>
  </ModalContent>
</Modal>
```

Sizes: `sm` (400px) · `md` (540px) · `lg` (680px) · `full`

### 3.3 Form Controls

```tsx
import { Input, SearchInput, Textarea, Toggle, Checkbox,
         Select, SelectTrigger, SelectContent, SelectItem,
         SelectValue } from "@/components/ui/FormControls";

// Input with validation
<Input label="Full name" placeholder="João Silva" />
<Input label="Email" error="Invalid email" />
<Input label="Search party" leftIcon={<Search />} />

// Search (pill-shaped, DNA spec)
<SearchInput placeholder="Search politicians, parties..." />

// Textarea
<Textarea label="Report inconsistency" hint="Maximum 500 characters" />

// Toggle (for notification preferences)
<Toggle label="Expenses" description="Alerts for new parliamentary expenses" />
<Toggle label="Votes" defaultChecked />

// Checkbox
<Checkbox label="I have read and accept the Terms of Use" />

// Select
<Select>
  <SelectTrigger label="State (UF)">
    <SelectValue placeholder="Select your state" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="SC">Santa Catarina</SelectItem>
    <SelectItem value="SP">São Paulo</SelectItem>
    <SelectItem value="RJ">Rio de Janeiro</SelectItem>
  </SelectContent>
</Select>
```

### 3.4 Badge

```tsx
import { Badge } from "@/components/ui/UIKit";

// Semantic status
<Badge variant="success">Approved</Badge>
<Badge variant="error">Rejected</Badge>
<Badge variant="warning">Under review</Badge>

// Political categories (Politrack core)
<Badge variant="voto">Votação</Badge>
<Badge variant="gasto">Gasto</Badge>
<Badge variant="projeto">Projeto de Lei</Badge>
<Badge variant="noticia">Notícia</Badge>

// With dot indicator
<Badge variant="success" dot>Present</Badge>
<Badge variant="error" dot>Absent</Badge>

// Sizes
<Badge size="sm">PT</Badge>          // Party
<Badge size="md">SC</Badge>          // UF (State)
<Badge size="lg">Deputado Federal</Badge>
```

### 3.5 Tabs (Feed)

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/UIKit";

<Tabs defaultValue="tudo">
  <TabsList>
    <TabsTrigger value="tudo">All</TabsTrigger>
    <TabsTrigger value="seguindo">Following</TabsTrigger>
    <TabsTrigger value="noticias">News</TabsTrigger>
  </TabsList>
  <TabsContent value="tudo">
    {/* Mixed feed: followed + trending */}
  </TabsContent>
  <TabsContent value="seguindo">
    {/* Pure chronological, no algorithm */}
  </TabsContent>
  <TabsContent value="noticias">
    {/* 1 Top News + 6 secondary */}
  </TabsContent>
</Tabs>
```

### 3.6 DatePicker

```tsx
import { DatePicker } from "@/components/ui/UIKit";

<DatePicker
  label="Filter by date"
  placeholder="Select a date"
  date={selectedDate}
  onDateChange={setSelectedDate}
/>
```

### 3.7 Toast

```tsx
import { Toast } from "@/components/ui/UIKit";

<Toast variant="success" onClose={dismiss}>
  Politician followed successfully!
</Toast>

<Toast variant="error" onClose={dismiss}>
  Error saving item. Please try again.
</Toast>

<Toast variant="info" onClose={dismiss}>
  5 Monitored Politicians voted on PEC 45
</Toast>
```

### 3.8 DropdownMenu

```tsx
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
         DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/UIKit";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" size="icon"><MoreHorizontal /></Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem><Bookmark /> Save post</DropdownMenuItem>
    <DropdownMenuItem><Share2 /> Share link</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem destructive><Flag /> Report inconsistency</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

### 3.9 Skeleton (Loading States)

```tsx
import { Skeleton } from "@/components/ui/UIKit";

// Post card loading
<div className="flex gap-3 p-4">
  <Skeleton className="h-10 w-10 rounded-full" />     {/* Avatar */}
  <div className="flex-1 space-y-2">
    <Skeleton className="h-4 w-[140px]" />              {/* Name */}
    <Skeleton className="h-3 w-[100px]" />              {/* Metadata */}
    <Skeleton className="h-16 w-full rounded-lg" />     {/* Fact Box */}
  </div>
</div>
```

---

## 4. ACCESSIBILITY — Mandatory Rules

### 4.1 Contrast (WCAG AA)

| Type | Minimum Ratio | Validation |
|------|--------------|------------|
| Normal text (< 18px) | **4.5:1** | `text-primary` on `surface-page` = 16.75:1 |
| Large text (>= 18px or >= 14px bold) | **3:1** | All headings pass |
| UI components and icons | **3:1** | `gray-300`+ borders on white = 3.2:1 |
| Brand text on white | **3.1:1** | `blue-400` (#1D9BF0) on white = 3.1:1 (borderline — use bold/large) |

**Rule:** Text in `brand` (blue) on white background is only allowed for large or bold text. For normal text, use `blue-600` (#1471AE) which has 5.8:1.

### 4.2 Visible Focus (WCAG 2.4.7)

```css
/* EVERY interactive element MUST have a visible focus ring */
:focus-visible {
  outline: 2px solid var(--focus-ring-color);  /* blue-400 */
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}

/* Mouse clicks DO NOT show the ring — keyboard only */
:focus:not(:focus-visible) {
  outline: none;
}
```

### 4.3 Touch Targets (WCAG 2.5.8)

```
MINIMUM: 44px × 44px for ANY clickable element

✅ Buttons: min-h-touch (44px) defined in base variant
✅ IconButtons: min-w-touch min-h-touch
✅ Toggle: 44px wide switch area
✅ Checkbox: clickable label expands area
✅ Dropdown items: py-2.5 ensures ~40px+ height

❌ NEVER create a button/link smaller than 44×44 on mobile
```

### 4.4 Motion / Animations (WCAG 2.3.3)

```css
/* ALL animations respect prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 4.5 Required ARIA Patterns

| Component | ARIA |
|-----------|------|
| **Button loading** | `aria-busy="true"` + `aria-disabled="true"` |
| **Modal** | `aria-labelledby` (title) + `aria-describedby` (description) + focus trap |
| **Input error** | `aria-invalid="true"` + `aria-describedby` pointing to error message |
| **Toggle** | `role="switch"` (native Radix) + associated label |
| **Tabs** | `role="tablist/tab/tabpanel"` (native Radix) |
| **Toast** | `role="alert"` + `aria-live="polite"` |
| **Skeleton** | `aria-hidden="true"` |
| **Icon-only buttons** | Descriptive `aria-label` (e.g., `aria-label="Close"`) |
| **Images** | `alt` always present, empty (`alt=""`) if decorative |

### 4.6 Keyboard Navigation

| Key | Action |
|-----|--------|
| `Tab` | Navigate between focusable elements |
| `Enter/Space` | Activate button/link/toggle |
| `Escape` | Close modal/dropdown/popover |
| `Arrow Keys` | Navigate within select/dropdown/tabs |
| `Home/End` | First/last item in lists |

### 4.7 Screen Reader

```
- Use hierarchical headings (h1 → h2 → h3)
- Explicit labels on ALL inputs
- Descriptive alt text on avatars
- Announce dynamic changes via aria-live regions
- Decorative content: aria-hidden="true"
- Skip navigation link at the top of the page
```

---

## 5. SPACING AND LAYOUT

### 5.1 Spacing Scale (base 4px)

| Token | Value | Common Use |
|-------|-------|------------|
| `0.5` | 2px | Micro gaps |
| `1` | 4px | Icon-to-text |
| `1.5` | 6px | Compact padding |
| `2` | 8px | Badge padding |
| `3` | 12px | Card internal gap |
| `4` | 16px | Standard padding (card, modal) |
| `5` | 20px | Section gap |
| `6` | 24px | Large padding |
| `8` | 32px | Section spacing |
| `12` | 48px | Page sections |
| `16` | 64px | Hero spacing |

### 5.2 3-Column Layout (Desktop >= 1024px)

```
┌──────────┬───────────────────┬──────────┐
│ Sidebar  │      Feed         │  Aside   │
│  275px   │   max 600px       │  350px   │
│  (fixed) │   (flex center)   │  (fixed) │
│          │                   │          │
│  Nav     │  Tabs + Posts     │  Search  │
│  items   │  Infinite scroll  │  Trends  │
│          │                   │  Suggest. │
└──────────┴───────────────────┴──────────┘
```

### 5.3 Mobile Layout (< 1024px)

```
┌─────────────────────────────┐
│  Top Bar (53px)             │
│  Logo        Avatar/Menu    │
├─────────────────────────────┤
│                             │
│  Feed (full width)          │
│  Tabs + Posts               │
│  Infinite scroll            │
│                             │
├─────────────────────────────┤
│  Bottom Bar (53px)          │
│  🏠  🔍  🔔  💾  👤       │
└─────────────────────────────┘
```

---

## 6. ICON RULES

```
Library: Lucide React
Stroke Width: 1.75 (midpoint of the 1.5-2px DNA spec range)
Style: Stroke (outlined), NEVER filled by default

Sizes:
- xs: 14px (inside badges)
- sm: 16px (inline with text)
- md: 20px (buttons, nav items)
- lg: 24px (emphasis)
- xl: 32px (empty states)

Example:
<Heart className="h-5 w-5" strokeWidth={1.75} />
```

---

## 7. DARK MODE

Activated via `.dark` class on `<html>`:

```tsx
// Implement with next-themes
import { ThemeProvider } from "next-themes";

<ThemeProvider attribute="class" defaultTheme="system">
  {children}
</ThemeProvider>
```

All semantic colors switch automatically via CSS variables. No manual conditional `dark:` classes needed in components (everything resolves via `var(--token)`).

---

## 8. CHECKLIST FOR CLAUDE CODE

Before implementing any component, verify:

- [ ] Uses semantic tokens (not direct primitives)
- [ ] `cursor-pointer` on every clickable element
- [ ] `rounded-full` on buttons (pill shape)
- [ ] `rounded-lg` on cards/modals/menus (16px)
- [ ] Zero drop-shadows (except modal and dropdown)
- [ ] Borders using `surface-divider` (#EFF3F4)
- [ ] Visible focus ring on `:focus-visible`
- [ ] Touch target >= 44px on mobile
- [ ] `aria-label` on icon-only buttons
- [ ] `aria-invalid` + `aria-describedby` on inputs with errors
- [ ] Animations respect `prefers-reduced-motion`
- [ ] No Lorem Ipsum — real or simulated data on topic
- [ ] Skeleton loading for every async state
- [ ] Tested in both light + dark mode

---

*Politrack Design System v1.0.0 — Generated on 02/27/2026*
