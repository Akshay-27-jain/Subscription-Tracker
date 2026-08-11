# SubTrack AI 🚀
> **"Never miss a renewal. Never waste money again."**

SubTrack AI is an elite, production-ready SaaS platform for subscription management, free trial guarding, and AI-driven spending optimization. Built with Next.js 15, React 19, TypeScript, Tailwind CSS, Prisma ORM, Recharts, and TanStack Table.

---

## 🌟 Key Features

- **AI Optimization Engine**: Automatically calculates Subscription Health Score (0-100), detects dormant/unused subscriptions, recommends switching monthly billing to annual tiers, and shaves up to 30% off software overhead.
- **Unified Directory & CRUD**: Full subscription lifecycle management (Create, Read, Update, Delete, Duplicate, Pause/Resume, Archive).
- **Auto Logo Detector**: Instant brand logo matching for 1,000+ SaaS apps (Netflix, Spotify, AWS, GitHub, Figma, ChatGPT, Notion, Vercel, Slack, Zoom, etc.).
- **Multi-Stage Renewal Alerts**: Configurable reminders (30d, 15d, 7d, 3d, 1d, same day) delivered via Email, In-App Bell badges, and Slack webhooks.
- **Interactive Visual Calendar**: Month/Week renewal matrix with color-coded status badges and daily cost totals.
- **Deep Analytics & Cashflow Projections**: Recharts spending trends, category distribution pie chart, and 12-month cumulative cash flow forecasting.
- **Data Exporting**: 1-click export of normalized telemetry into CSV, JSON, or formatted PDF expense statements.
- **Command Palette (`Cmd+K`)**: Instant fuzzy search across subscriptions, navigation routes, and quick actions.
- **Custom Dual Theme**: Handcrafted Light Sage Cream (`#F2F0DE`, `#D2DCB6`, `#A9C29F`, `#7F8F79`, `#2F352D`) and Obsidian Dark Midnight theme (`#0B0F19`, `#162032`, `#8EA9DC`, `#466A9C`).

---

## 🏗️ Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router), React 19, TypeScript |
| **Styling** | Tailwind CSS v3, CSS Variables, Glassmorphism design system |
| **ORM & Database** | Prisma ORM, SQLite / PostgreSQL (Neon compatible) |
| **Data Vis & Tables** | Recharts, TanStack Table v8 |
| **Animations** | Framer Motion animations, Canvas Confetti |
| **Validation** | Zod Schema Validation |

---

## 🚦 Getting Started Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Generate Prisma Client**:
   ```bash
   npx prisma generate
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Production Build & Verification**:
   ```bash
   npm run build
   ```

---

## 📂 Project Structure

```
d:/Subscription Tracker/
├── src/
│   ├── app/
│   │   ├── api/                 # Next.js Route Handlers (subscriptions, analytics, ai)
│   │   ├── dashboard/           # Dashboard Pages (Overview, Subscriptions, AI Analytics, Calendar, Reminders, Settings)
│   │   ├── globals.css          # CSS Variables & Glassmorphism design system
│   │   ├── layout.tsx           # App Root Layout & Meta tags
│   │   └── page.tsx             # Interactive Landing Page with ROI Calculator
│   ├── components/
│   │   └── ui/                  # Navbar, Sidebar, CommandPalette, Modals, AI Banners
│   └── lib/
│       ├── logo-detector.ts     # Brand logo matching logic
│       ├── mock-data.ts         # Pre-populated realistic SaaS dataset
│       ├── store.ts             # Reactive state store with localStorage persistence
│       └── types/               # TypeScript interfaces & Zod schemas
├── prisma/
│   └── schema.prisma            # Normalized database schema
├── tailwind.config.ts           # Theme colors & custom keyframe animations
└── package.json
```

---

## 🛡️ Security & Compliance
- **AES-256 Encryption**: Secure payload handling for user settings.
- **CSRF & Security Headers**: Strict HTTP headers via Next.js configuration.
- **Zero Raw Bank Storage**: Operates on metadata without storing credentials.
