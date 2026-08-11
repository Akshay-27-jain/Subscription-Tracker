# SubTrack AI - Deployment Guide 🚀

This guide walks through deploying **SubTrack AI** to production using Vercel, Neon PostgreSQL, and Clerk Authentication.

---

## 1. Prerequisites

- A [Vercel](https://vercel.com) account
- A [Neon PostgreSQL](https://neon.tech) database
- A [Clerk](https://clerk.com) application project (optional for production SSO)
- A [Resend](https://resend.com) API Key (optional for transactional emails)

---

## 2. Neon PostgreSQL Setup

1. Create a new PostgreSQL database on Neon.
2. Retrieve the pooled connection string:
   ```env
   DATABASE_URL="postgresql://user:password@ep-cool-db-123456.us-east-2.aws.neon.tech/subtrack?sslmode=require"
   ```
3. Update `prisma/schema.prisma` provider to `postgresql`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
4. Push migrations to Neon:
   ```bash
   npx prisma db push
   ```

---

## 3. Environment Variables Configuration

Set up the following environment variables in your Vercel Project Settings:

```env
# Database
DATABASE_URL="postgresql://..."

# Auth (Clerk)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."

# Email (Resend)
RESEND_API_KEY="re_..."

# App URL
NEXT_PUBLIC_APP_URL="https://subtrack-ai.vercel.app"
```

---

## 4. Vercel One-Click Deployment

1. Import your Git repository into Vercel.
2. Framework Preset: **Next.js**
3. Build Command: `npm run build`
4. Deploy!

Vercel will execute `prisma generate` and compile your server routes into high-performance Edge & Serverless Functions.
