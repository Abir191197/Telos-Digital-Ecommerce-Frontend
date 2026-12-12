---
description: Telos Cart UI/UX Design System, 60-30-10 Color Palette, Spatial Rules, and Mandatory Pre/Post UI Audit Checklist
---

# Telos Cart — UI/UX Design System & Mandatory Enforcement Rules

> **MANDATORY RULE:** Before making **any** UI, layout, CSS, or component change in this repository, you MUST check the proposed change against every applicable section below. After editing, self-audit mobile (`360px–430px`), tablet (`640px–1024px`), desktop (`1280px–1440px`), Light Mode, and Dark Mode against the **UI Audit Checklist** at the bottom of this file.

---

## 1. Color System — Strict 60–30–10 Architecture

Telos Cart is an authorized hardware & retail flagship storefront (**Anodized Graphite + Matte Pearl + Signal Amber**). Never drift into random hues, neon gradients, or purple/cyan "AI slop" palettes.

### Allocation Rule (Per Viewport)
- **60% — Dominant Neutral Canvas & Surfaces:** Matte Pearl (light) or Deep Obsidian (dark) + elevated cards & image wells. Product photography is the visual hero.
- **30% — Secondary Structure, Ink & Editorial Graphite:** Typography ink, hairline borders, and `#18181B` Anodized Graphite anchor blocks (campaigns, voucher, support strip, footer).
- **10% — Signal Amber & Semantic States:** Strictly reserved for primary conversion CTAs, active indicators, promo codes, eyebrows, and functional status. **Never** use Signal Amber as a full-section background or decorative wash.

### Canonical Token Reference

| Role | Light Mode | Dark Mode | Tailwind / CSS Token | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **60% Page Canvas** | `#F2F3F5` | `#09090B` | `bg-background` | Main page backdrop (avoids `#FFFFFF` glare) |
| **60% Card Surface** | `#FAFBFD` | `#121215` | `bg-card` + `storefront-surface` / `storefront-card` | Product cards, brand cards, modals, drawers |
| **60% Recessed Well** | `#E7E9EE` | `#1E1E22` | `bg-secondary` / `bg-muted` | Product image stages, neutral chips, inputs |
| **30% Primary Ink** | `#111318` | `#F8FAFC` | `text-foreground` | Headlines, prices, primary labels |
| **30% Secondary Ink** | `#525866` | `#A1A1AA` | `text-muted-foreground` / `text-zinc-600 dark:text-zinc-400` | Descriptions, subtitles, helper text |
| **30% Hairline Border** | `#DCE0E7` | `rgba(255,255,255,0.09)` | `border-border` / `border-white/10` | 1px structural dividers & input strokes |
| **30% Editorial Graphite** | `#18181B` | `#18181B` | `bg-[#18181b]` | Campaign banners, voucher ticket, support hub |
| **30% Graphite Panel / Well** | `#202024` / `#111114` | `#202024` / `#111114` | `bg-[#202024]` / `bg-black/35` | Voucher stub, code plates, timer segments |
| **10% Signal Amber CTA** | `#F59E0B` (hover `#FBBF24`) | `#F59E0B` (hover `#FBBF24`) | `bg-amber-500 hover:bg-amber-400 text-zinc-950` | Primary conversion buttons only |
| **10% Amber Text Accent** | `#B45309` | `#FBBF24` | `text-amber-700 dark:text-amber-400` | Eyebrows, promo codes, active text accents |
| **Semantic Success** | `#047857` | `#34D399` | `text-emerald-700 dark:text-emerald-400` | In-stock, verified warranty, copied state |
| **Semantic Danger** | `#B91C1C` | `#F87171` | `text-red-700 dark:text-red-400` | Errors, out-of-stock, destructive actions |
| **Semantic Info** | `#1D4ED8` | `#60A5FA` | `text-blue-700 dark:text-blue-400` | Order tracking & delivery status notices |

---

## 2. Color Theory & WCAG Contrast Law

1. **Minimum Contrast Ratios:**
   - Body copy & UI labels: **>= 4.5:1 (WCAG AA)**.
   - Large headings (`>= 24px` or `>= 18.6px` bold) & icons: **>= 3:1**.
   - Primary prices & CTAs: aim for **>= 7:1 (AAA)**.
2. **Forbidden Pairings (NEVER USE):**
   - **NEVER** put white text (`text-white`) on `bg-amber-500` or `bg-amber-400` (contrast is ~2.1:1 — FAILS WCAG). Always use `text-zinc-950` (`#111318`, 9.5:1 AAA).
   - **NEVER** use `text-amber-400` or `text-amber-500` directly on light backgrounds (`bg-background` / `bg-card`, contrast ~1.6–2.1:1). Always pair `text-amber-700 dark:text-amber-400`.
   - **NEVER** use `bg-white` blazing full-width buttons inside `#18181b` graphite cards when `bg-amber-500 text-zinc-950` is the brand's primary CTA.
   - **NEVER** mix `bg-zinc-950`, `bg-neutral-900`, and `bg-[#18181b]` inconsistently across dark editorial cards on the same page — standardize on `bg-[#18181b]`.
3. **Neutral Discipline:** Use **one** neutral family (`zinc`) for dark surfaces/text and semantic tokens (`background`, `card`, `foreground`, `muted-foreground`, `border`) for light/dark adaptive components. Do not mix `gray`, `slate`, `neutral`, and `stone` arbitrarily.
4. **Functional Status Only:** Emerald, red, and blue are strictly semantic (stock, errors, verified warranty, tracking). Never use them as decorative card backgrounds or rainbow badges.

---

## 3. Spacing, Padding & Gapping (8pt Spatial System)

Every margin, padding, and gap must follow the **4px / 8px spatial grid**:

- **Page Section Rhythm:** `space-y-10 sm:space-y-14` (`40px` mobile / `56px` desktop) between major storefront sections.
- **Section Header → Content:** `mb-5 sm:mb-6` (`20px–24px`).
- **Container Horizontal Padding:** Uses `.container` (`16px` mobile / `24px` `sm` / `32px` `lg`, max-width `1400px`).
- **Card Padding:**
  - Compact product/brand cards: `p-3 sm:p-4` (`12px–16px`).
  - Editorial / campaign / support cards: **`p-6 sm:p-8 lg:p-10`** (`24px` min on mobile so buttons and text always breathe — avoid cramped `p-4` on dark editorial blocks).
- **Grid Gaps:** `gap-3 sm:gap-4` (`12px–16px`) for product/brand grids; `gap-4` (`16px`) for dual-offer & bento layouts.
- **Internal Stack Rhythm (Law of Proximity):**
  - Tightly related text (eyebrow → title → subtitle): `space-y-1.5` to `space-y-2.5` (`6px–10px`).
  - Distinct groups inside a card (copy block → divider/specs → CTA bar): `gap-5` to `gap-6` (`20px–24px`).
  - Never use `justify-between` on a short right-hand panel next to a tall left-hand panel if it creates a hollow vertical void in the middle — use `justify-center gap-3.5` instead.

---

## 4. Alignment, Layout & Responsive Rules

1. **Single Clean Left Axis:** Avoid floating `40px–56px` left icon boxes beside multi-line mobile text blocks — they create a dead vertical gutter underneath the icon and misalign text from buttons below. On `< sm`, put the icon inline in the eyebrow row so eyebrow, title, subtitle, and buttons all share one flush-left edge.
2. **Unified Section Headers:** Every storefront section uses [SectionHeader.tsx](file:///d:/2026-%20PROJECTS/TELOS%20ECOMMERCE/src/components/shared/SectionHeader.tsx) (or mirrors its exact flush-left eyebrow + title + right-aligned `SectionActionLink` geometry). Never leave `View All ↗` stranded in the bottom-right corner below a wrapped mobile block.
3. **Mobile CTA Row Discipline (`360px` Budget = `~280px` usable inner width):**
   - Two buttons in a card should sit cleanly on **one single row** (`flex flex-nowrap items-center gap-2.5`), with Primary `flex-1 md:flex-initial` and Secondary `shrink-0`, both `whitespace-nowrap`.
   - Keep editorial card buttons sleek: **`h-9 sm:h-10 rounded-full`** (or `h-10 rounded-xl` in ticket stubs), never overly tall chunky `h-11+` blocks on compact mobile cards.
   - Verify text fits at `360px` viewport without wrapping or clipping (shorten secondary mobile copy via `<span className="hidden sm:inline">View </span>` when needed).
4. **No Orphan Separators:** Never place literal `·` separators between flex-wrapped items that wrap on mobile (which leaves dangling dots at line ends). Use inline item markers (`h-1.5 w-1.5 rounded-full`) inside each `<li>`, or keep mobile lists to items that fit cleanly on one row.
5. **Campaign Cards on Mobile (`< lg`):**
   - **Never hide campaign photography on mobile** (`hidden sm:flex` on hero/offer visuals is forbidden). Show the product visual as a compact top showcase (`order-first lg:order-last`, `180px–210px` tall) above the copy.
   - On desktop, balance grid columns to actual copy width (e.g., `lg:grid-cols-12` with `5 + 7` instead of capping a `60%` column to `max-w-lg` and creating a black chasm in the middle).

---

## 5. Typography & Hierarchy

- **Font Stack:** `Outfit` (`font-heading`, automatically applied to `h1–h6`) + `Inter` (`font-sans`, body/UI) + `JetBrains Mono` (`font-mono`, promo codes, SKUs, countdown timers).
- **Numeric Alignment:** Always apply `tabular-nums` to prices (`৳`), discounts, countdown timers, ratings, and item counts.
- **Eyebrow Standard:** `text-[11px] font-bold uppercase tracking-wider` with a `14px` (`h-3.5 w-3.5`) icon, colored `text-amber-700 dark:text-amber-400`.
- **Headline Line-Height & Widows:** Headings use `leading-tight` / `leading-[1.12]` and `tracking-tight`. Keep mobile headlines concise so a single word or price (`৳5,000`) never orphans onto a second line.
- **Hierarchy Limit:** At most 3 distinct visual weights/sizes per card (Eyebrow → Headline → Body/Meta).

---

## 6. Elevation, Surfaces, Radius & Performance (Zero-CLS)

1. **Concentric Border Radii:** Follow `R_inner = R_outer - padding`.
   - Outer campaign/section card: `rounded-3xl` (`24px`).
   - Inner stage / recessed plate: `rounded-2xl` (`16px`).
   - Inner button / nested control: `rounded-xl` (`12px`) or `rounded-full` (pill).
   - Never mix boxy `rounded-xl` and pill `rounded-full` buttons on the same action row.
2. **Unified Elevation:** Use `.storefront-surface` (static cards) and `.storefront-card` (interactive cards) from `globals.css`. Avoid stacking heavy drop shadows + bright borders.
3. **Notched / Cutout Cards:** Never put a visible `border` on an `overflow-hidden` wrapper that contains edge-cutout notches — it seals the flat edge of the semicircle with a 1px hairline. Use `border-0 storefront-surface`.
4. **Dark Studio Photography Blending:** Pure `#000000` studio hardware renders on `#18181b` cards use `mix-blend-lighten` + `[mask-image:radial-gradient(closest-side,black_70%,transparent_100%)]` for zero visible edges.
5. **Zero-CLS & ISR Rule:** Public storefront pages must pre-fetch primary and below-the-fold data via ISR (`server-fetch.ts` + `revalidate`) or render height-matched skeletons. Never let a mid-page section render `null` (0px) and pop in after scroll, and never place auto-expanding infinite scroll above featured sections.

---

## 7. Clean UI Mindset & Anti-Slop Rules

- **One Primary Action Per Zone:** Every card or stub has **one** unmistakable primary CTA (`bg-amber-500 text-zinc-950`). Secondary actions must be quiet (`bg-white/[0.06] border border-white/12` on dark, or `bg-secondary` on light).
- **Zero Redundant Controls:** Never place two identical actions or duplicate icons in the same card (e.g., an inner Copy icon right above a Copy button).
- **No AI Slop:** No purple/indigo/pink decorative gradients, no pulsing glowing orbs/blobs, no emoji UI labels, no `"New ✨"` badges, no gradient-filled headline text.
- **Restraint Over Decoration:** If an element (extra pill badge, repeated price condition, decorative divider, floating icon box) doesn't improve scanability or conversion, remove it.

---

## 8. Mandatory UI Change Checklist (Run On Every UI Request)

Before finalizing any UI edit, verify every item:

- [ ] **60-30-10 & Tokens:** Uses canonical canvas, `#18181b` graphite, and `<= 10%` Signal Amber; no random colors or gradients.
- [ ] **WCAG Contrast:** No white text on amber; no `amber-400/500` text on light backgrounds; all text >= 4.5:1 in both Light and Dark mode.
- [ ] **8pt Spacing & Breathing Room:** Card padding `>= p-5`/`p-6` on editorial blocks; consistent `gap` & `space-y`; no cramped edges or hollow `justify-between` voids.
- [ ] **Mobile (`360px–430px`) Check:** Visuals visible (never hidden), single left axis (no orphan icon gutter), 2-button rows fit cleanly on one line with `h-9/h-10` sleek pills, no orphan `·` dots or single-word widows.
- [ ] **Clean Hierarchy:** One primary CTA per card, zero duplicate icons/buttons, concentric radii, `tabular-nums` on numbers.
- [ ] **Zero-CLS & Build:** No late-popping sections on scroll; `npx tsc --noEmit` passes cleanly.
