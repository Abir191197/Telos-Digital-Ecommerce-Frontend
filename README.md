# Telos Cart — Digital & Retail E-Commerce Frontend

<div align="center">

![Telos Cart Banner](./public/images/readme-banner.jpg)

[![Next.js](https://img.shields.io/badge/Next.js-16.3.4-09090B?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-18181B?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-18181B?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-18181B?style=for-the-badge&logo=tailwind-css&logoColor=38B2AC)](https://tailwindcss.com/)
[![State](https://img.shields.io/badge/State-Zustand_%2B_RTK_Query-F59E0B?style=for-the-badge)](https://github.com/pmndrs/zustand)

**Authorized hardware & retail storefront with an integrated admin command center, built with Next.js App Router, React 19, and Tailwind CSS v4.**

[Live Storefront](https://www.teloscart.website/) · [Admin Dashboard](https://www.teloscart.website/dashboard) · [Telos Digital](https://www.telosdigital.agency/) · [Design System & UI Rules](./AGENTS.md) · [License](./LICENSE)

</div>

---

## Overview

**Telos Cart** is the frontend application for Telos Digital's consumer tech and retail e-commerce platform, tailored for the Bangladesh (`BDT ৳`) market. It pairs an ISR-backed, zero-CLS public storefront with an authenticated customer account hub and a role-protected admin dashboard.

---

## Key Features

### Public Storefront (`src/app/(public)`)
- **ISR-Backed Homepage & Catalog**: Pre-fetched server data (`server-fetch.ts`) for instant initial render with client-side RTK Query stale-while-revalidate.
- **Navigation & Discovery**: Mega-menu category browser, brand stores (`/brands`), flash deals (`/flash-deals`, `/deals`), live product search, and mobile bottom navigation dock.
- **Product & Cart Experience**: Multi-variant product pages (`/products/[slug]`), slide-over cart drawer, persistent wishlist (`/wishlist`), coupon support, and checkout (`/checkout`).
- **Authentication**: Email/phone + password login, registration, forgot/reset password, and Google OAuth (`@react-oauth/google`), plus one-click demo customer/admin login on `/login`.
- **Customer Account Hub (`/account`)**: Order history and live order tracking (`/track-order`), saved addresses, vouchers, reviews, returns, and responsive mobile account menu.

### Admin Command Center (`src/app/(protected)`)
- **Dashboard (`/dashboard`)**: Sales analytics, order volume, and operational KPIs.
- **Catalog, Deals & Content**: Product/SKU management, flash deal curation, brand/category governance, and storefront banners.
- **Operations & Reporting**: Order fulfillment lifecycle, client management (`/clients`), payments (`/payments`), notifications (`/notifications`), reports (`/reports`), and settings (`/settings`).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js `16.3.4` (App Router, Turbopack, RSC + ISR) |
| **Runtime & Language** | React `19.2`, TypeScript `6.0` |
| **Styling & Theming** | Tailwind CSS `v4.3`, `next-themes` (Light / Dark mode), `class-variance-authority` |
| **Client State** | Zustand `5` (persisted cart, wishlist, auth session, UI state) |
| **Server State & API** | Redux Toolkit + RTK Query (`src/services/api`) |
| **Forms & Validation** | React Hook Form `7` + Zod `3` (`@hookform/resolvers`) |
| **Auth** | JWT + cookies, `src/proxy.ts` route protection, `@react-oauth/google` |
| **Animation & Icons** | Framer Motion `13`, `tailwindcss-animate`, Lucide React |

---

## Project Structure

```text
src/
├── app/
│   ├── (public)/          # Storefront routes: home, products, brands, categories,
│   │                      # flash-deals, cart, checkout, track-order, account, (auth)
│   ├── (protected)/       # Admin routes: dashboard, clients, payments,
│   │                      # notifications, reports, settings, profile
│   ├── globals.css        # Tailwind v4 tokens, storefront-card/surface utilities
│   └── layout.tsx         # Root layout, fonts (Outfit, Inter, JetBrains Mono), providers
├── components/
│   ├── account/           # Customer account hub, sidebar, mobile menu, tabs
│   ├── admin/             # Admin layout, sidebar, tables, flash deal & catalog tools
│   ├── auth/              # LoginForm, RegisterForm, GoogleAuthButton
│   ├── cart/              # Slide-over CartDrawer and line items
│   ├── common/            # Atomic UI primitives (buttons, badges, logo, inputs)
│   ├── deals/             # FlashDealCard, FlashDealsView, skeletons
│   ├── home/              # Storefront sections (Hero, FlashDeals, OfficialBrands, etc.)
│   ├── layouts/           # Header, Footer, MobileBottomNav
│   └── shared/            # SectionHeader, ProductImageDisplay, timers, action links
├── constants/             # Typed route map (routes.ts) and app constants
├── features/              # Feature-level logic
├── hooks/                 # Custom React hooks
├── lib/                   # Helpers, formatters, server-fetch, auth/cart utilities
├── providers/             # Redux, Theme, Auth, and OAuth providers
├── services/              # RTK Query base API and domain endpoints
├── stores/                # Zustand client stores (auth, cart, wishlist, etc.)
├── types/                 # Shared TypeScript interfaces
├── validations/           # Zod schemas
└── proxy.ts               # Next.js 16 request proxy for route/session handling
```

---

## Getting Started

### 1. Prerequisites
- **Node.js** `20.x` or higher
- **npm** (or `pnpm` / `yarn`)

### 2. Install Dependencies
```bash
git clone https://github.com/Abir191197/Telos-Digital-Ecommerce-Frontend.git
cd Telos-Digital-Ecommerce-Frontend
npm install
```

### 3. Configure Environment
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Available variables in `.env.example`:
```env
# Cloud backend (no local backend required) or local server on port 5001
NEXT_PUBLIC_API_URL=https://api-telos-digital-ecommerce-backend.vercel.app/api/v1
# NEXT_PUBLIC_API_URL=http://localhost:5001/api/v1

NEXT_PUBLIC_APP_NAME="Telos Cart"
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_GOOGLE_CLIENT_ID="your_google_client_id"
```

### 4. Run Development Server
```bash
npm run dev
```
- Storefront: [http://localhost:3000](http://localhost:3000)
- Admin Dashboard: [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

---

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server with Turbopack |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint (`next lint`) |
| `npx tsc --noEmit` | Run TypeScript type-checking |

---

## Design System

All UI work follows the **60–30–10 Architecture** defined in [`AGENTS.md`](./AGENTS.md):
- **60% Dominant Canvas & Surfaces**: Matte Pearl (`#F2F3F5`) / Deep Obsidian (`#09090B`) + elevated `.storefront-surface` / `.storefront-card` containers.
- **30% Ink, Borders & Editorial Graphite**: Zinc typography, 1px hairline borders, and `#18181B` Anodized Graphite anchor blocks.
- **10% Signal Amber & Semantic States**: `#F59E0B` (`bg-amber-500 text-zinc-950`) strictly for primary conversion CTAs and active indicators.

---

## License & Maintainer

- **Agency**: [Telos Digital](https://www.telosdigital.agency/)
- **Live Storefront**: [teloscart.website](https://www.teloscart.website/)
- **Maintainer**: [Abir191197](https://github.com/Abir191197)
- **License**: See [`LICENSE`](./LICENSE)
