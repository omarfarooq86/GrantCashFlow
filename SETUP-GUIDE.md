# 🚀 GrantFlow AI — Complete Setup Guide for Beginners

> **No experience needed.** This guide walks through every step, every click, every copy-paste.  
> Estimated time: 60-90 minutes to get everything running.

---

## Before You Start

You'll need:
- A web browser (Chrome recommended)
- A Google/Gmail account
- A credit/debit card (for Stripe, Anthropic, Resend — most have free tiers)
- The GrantFlow project folder (already created at `c:\Users\PROBOOK\OneDrive\Desktop\newidea\grantflow`)
- VS Code or any code editor

No coding experience is required. This guide tells you exactly what to do.

---

## Step 1: Set Up Supabase (Database) — 10 min

Supabase gives you a free PostgreSQL database. This is where all your users, grants, proposals, and documents will be stored.

### 1.1 Create an Account
1. Open your browser and go to **[https://supabase.com](https://supabase.com)**
2. Click the **"Start your project"** button (green, top right)
3. Click **"Sign in with GitHub"** or **"Sign in with Google"** 
4. Create a password when prompted

### 1.2 Create a New Project
1. After logging in, you'll see a dashboard. Click the **"New project"** button (green)
2. Fill in:
   - **Name:** `grantflow` (or anything you like)
   - **Database Password:** Click "Generate a password" and **SAVE IT SOMEWHERE** (you'll need it)
   - **Region:** Choose the one closest to you (e.g., East US)
   - **Pricing Plan:** Choose **Free** ($0/month)
3. Click **"Create new project"** — wait 1-2 minutes while it sets up

### 1.3 Get Your Database URL
1. Once your project is ready, you'll see the Supabase dashboard
2. At the top of the page, click the **"Connect"** button (it's in the top bar, near your project name)
3. A modal window will pop up showing connection options
4. Select the **"Direct connection"** tab (this gives you the raw PostgreSQL URL)
5. You'll see a connection string like:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxxxxxxxxx.supabase.co:5432/postgres
   ```
6. Click the **Copy** button to copy it
7. **IMPORTANT:** The copied string has `[YOUR-PASSWORD]` as a placeholder. Replace it with the actual password you generated in step 1.2

> **💡 Tip:** If you forget your database password, go to **Project Settings → Database** and click **"Reset database password"**. You'll need to update your connection string with the new password.

### 1.4 Update Your .env File
1. Open VS Code (or any text editor)
2. In VS Code, go to **File → Open Folder** → select `c:\Users\PROBOOK\OneDrive\Desktop\newidea\grantflow`
3. In the file list on the left, find `.env` and click it
4. Find the line that says:
   ```
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT].supabase.co:5432/postgres"
   ```
5. Replace the entire `DATABASE_URL` value with the connection string you copied
6. For `DIRECT_URL`, paste the same connection string
7. Save the file (Ctrl+S)

✅ **Done!** Your database is set up.

---

## Step 2: Create Database Tables — 5 min

### 2.1 Run Prisma DB Push
1. Open a terminal:
   - In VS Code: **Terminal → New Terminal** (top menu)
   - Or: Press `Ctrl+Shift+` ` (backtick key)
   - Or: Open PowerShell from the Start menu

2. Navigate to your project folder:
   ```
   cd "c:\Users\PROBOOK\OneDrive\Desktop\newidea\grantflow"
   ```

3. Run this command to create all your database tables:
   ```
   npx prisma db push
   ```

4. You should see output like:
   ```
   Your database is now in sync with your schema.
   ✔ Generated Prisma Client
   ```

✅ **Done!** All 9 database tables are created. You can verify by going to Supabase dashboard → Table Editor (left sidebar) and you'll see tables like `User`, `Organization`, `Proposal`, etc.

---

## Step 3: Set Up Google OAuth (Login) — 15 min

This lets users sign in with their Google account (Gmail).

### 3.1 Create a Google Cloud Project
1. Go to **[https://console.cloud.google.com](https://console.cloud.google.com)**
2. Sign in with your Google account
3. At the very top, click on the project dropdown (it might say "Select a project")
4. In the popup, click **"NEW PROJECT"** (top right corner)
5. Name it: `grantflow-auth` → Click **"CREATE"**
6. Wait a few seconds — the page will switch to your new project

> **💡 Tip:** You can also go directly to **[https://console.cloud.google.com/apis/credentials](https://console.cloud.google.com/apis/credentials)** after creating the project to skip navigation.

### 3.2 Enable the OAuth Consent Screen
1. In the left sidebar, click **☰** (hamburger menu) → **"APIs & Services"** → **"OAuth consent screen"**
2. Select **"External"** (for anyone with a Google account) → Click **"CREATE"**
3. Fill in:
   - **App name:** `GrantFlow AI`
   - **User support email:** your Gmail address
   - **Developer contact email:** your Gmail address (same)
4. Click **"SAVE AND CONTINUE"** (bottom)
5. Skip the "Scopes" page — just click **"SAVE AND CONTINUE"**
6. Skip the "Test users" page — click **"SAVE AND CONTINUE"**
7. Click **"BACK TO DASHBOARD"**

### 3.3 Create OAuth Credentials
1. In the left sidebar, click **"Credentials"**
2. Click **"+ CREATE CREDENTIALS"** (top) → **"OAuth client ID"**
3. Fill in:
   - **Application type:** Web application
   - **Name:** `GrantFlow Web`
   - **Authorized redirect URIs:** Click **"+ ADD URI"** and enter:
     ```
     http://localhost:3000/api/auth/callback/google
     ```
4. Click **"CREATE"**
5. A popup will show your **Client ID** and **Client Secret**. Copy both!

### 3.4 Update Your .env File
1. Back in VS Code, open `.env`
2. Find these lines:
   ```
   AUTH_GOOGLE_ID="[your-google-oauth-client-id]"
   AUTH_GOOGLE_SECRET="[your-google-oauth-client-secret]"
   ```
3. Replace with the Client ID and Client Secret you just copied
4. Save (Ctrl+S)

### 3.5 Generate Auth Secret
1. In the terminal, run:
   ```
   npx auth secret
   ```
2. This automatically adds a secret key to your `.env` file

✅ **Done!** Users can now sign in with Google.

---

## Step 4: Set Up Stripe (Payments) — 15 min

Stripe handles credit card payments and subscriptions.

### 4.1 Create a Stripe Account
1. Go to **[https://stripe.com](https://stripe.com)**
2. Click **"Start now"** or **"Sign up"**
3. Enter your email, name, country, and password
4. **Skip** the questionnaire by clicking "Skip for now" at the bottom
5. You're now in **Test Mode** — perfect for development (no real money)

### 4.2 Create Products & Prices
You need to create 2 subscription plans.

1. In the Stripe dashboard, click **"More"** in the top bar, then **"Product catalog"**
2. Click **"+ Add product"** (top right)
3. Create each plan:

**Plan 1 — Monthly:**
- Name: `GrantCashFlow Monthly`
- Description: `Unlimited AI proposal drafts and grant matching`
- Price: Click "Recurring" → Amount: `18` → Currency: USD → Interval: Monthly
- Click "Add product"

**Plan 2 — Yearly:**
- Click "Add product" again
- Name: `GrantCashFlow Yearly`
- Description: `Same as monthly, billed annually — save $72`
- Price: Recurring → `144` USD yearly
- Click "Add product"

Do **not** add a Stripe trial period. The 14-day trial is handled by the app
itself and requires no card; subscribing charges immediately.

### 4.3 Get API Keys
1. In the top right, click **"Developers"** (the `</>` icon)
2. In the left sidebar, click **"API keys"**
3. You'll see:
   - **Publishable key** (starts with `pk_test_`)
   - **Secret key** (starts with `sk_test_`)
4. Click **"Reveal test key"** for the secret key, then copy both keys

### 4.4 Get Price IDs
1. Go back to **"Product catalog"** (More → Product catalog)
2. Click on each plan and note down the **API ID** (starts with `price_`)
   - It shows right under the price name
   - Monthly price ID: `price_XXXXXXXXXXXXX`
   - Yearly price ID: `price_XXXXXXXXXXXXX`

### 4.5 Set Up Webhook (for local testing)
1. Install the Stripe CLI: Open a NEW terminal window and run:
   ```
   npm install -g stripe-cli
   ```
   If that doesn't work, download from https://stripe.com/docs/stripe-cli

2. After installing, in your terminal run:
   ```
   stripe login
   ```
   (This opens a browser — click "Allow access")

3. Then run:
   ```
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```
4. You'll see a webhook signing secret (starts with `whsec_`). Copy it.
5. **Keep this terminal running** in the background while developing.

### 4.6 Update Your .env File
Open `.env` and update:
```
STRIPE_SECRET_KEY="sk_test_xxxxxxxxxxxxx"      ← your secret key
STRIPE_WEBHOOK_SECRET="whsec_xxxxxxxxxxxxx"     ← from stripe listen
STRIPE_MONTHLY_PRICE_ID="price_xxxxxxxxxxxxx"   ← from product catalog
STRIPE_YEARLY_PRICE_ID="price_xxxxxxxxxxxxx"    ← from product catalog
```
Save (Ctrl+S).

No publishable key is needed: checkout is a server-created Stripe Checkout
Session that redirects the browser to Stripe, so no card fields are rendered
by this app.

✅ **Done!** Payments are set up. Customers can subscribe and you'll receive test payments.

---

## Step 5: Set Up Resend (Email) — 5 min

Resend sends transactional emails (welcome, password resets, deadline reminders).

> **⚠️ Important (2026):** Resend requires domain verification to send to anyone. For development, you can send **only to your own email address** using the test sender `onboarding@resend.dev`. When you're ready for real users, you'll need to add and verify a domain (e.g., grantflow.ai) in the Resend dashboard.

### 5.1 Create Account
1. Go to **[https://resend.com](https://resend.com)**
2. Click **"Get Started"** → Sign in with Google or GitHub
3. On the "Add your domain" page, click **"Skip for now"** at the bottom
4. You'll land on the dashboard

### 5.2 Get API Key
1. In the left sidebar, click **"API Keys"**
2. Click **"+ Create API Key"**
3. Name it: `grantflow-dev`
4. Permission: **Sending access**
5. Click **"Create"**
6. **Copy the key immediately** — it only shows once (starts with `re_`)

### 5.3 Update .env
```
RESEND_API_KEY="re_xxxxxxxxxxxxx"
EMAIL_FROM="GrantFlow <onboarding@resend.dev>"
```
Save (Ctrl+S).

✅ **Done!** Test emails work. Free tier: 100 emails/day. Later, verify your domain to send to real users.

---

## Step 6: Get Anthropic API Key (AI) — 5 min

This powers the AI proposal writer using Claude (Sonnet model for drafts, Opus for final polish).

> **⚠️ Important (2026):** Anthropic does NOT offer a free tier. You MUST add a payment method before API calls work. New accounts may receive a small one-time credit (~$5), but do not rely on it. You need to pre-pay at least $20.

### 6.1 Create Account
1. Go to **[https://console.anthropic.com](https://console.anthropic.com)**
2. Click **"Sign up"** → Create account with your email
3. Verify your phone number when prompted

### 6.2 Add Payment Method (REQUIRED)
1. In the left sidebar, click **"Billing"** (or **"Plans & Billing"**)
2. Click **"Add payment method"** — enter credit/debit card
3. Click **"Add funds"** → Add **$20** minimum
4. Current pricing (July 2026): Claude Sonnet costs ~$3 per million input tokens, ~$15 per million output tokens. A full grant proposal draft costs roughly **$0.05–0.15**.

### 6.3 Get API Key
1. In the left sidebar, click **"API Keys"**
2. Click **"+ Create Key"**
3. Name it: `grantflow-dev`
4. Click **"Create"**
5. **Copy the key immediately** — it only shows once (starts with `sk-ant-`)

### 6.4 Update .env
```
ANTHROPIC_API_KEY="sk-ant-xxxxxxxxxxxxx"
```
Save (Ctrl+S).

✅ **Done!** AI grant writing is powered up. Your $20 will last for hundreds of proposals.

---

## Step 7: Run the App Locally — 5 min

### 7.1 Final Check — .env file
Make sure your `.env` file now has values for ALL of these (none should still have `[brackets]`):

```
DATABASE_URL="postgresql://postgres:..."
DIRECT_URL="postgresql://postgres:..."
AUTH_SECRET="..."              (auto-generated by npx auth secret)
AUTH_GOOGLE_ID="..."           (from Google Cloud)
AUTH_GOOGLE_SECRET="..."       (from Google Cloud)
ANTHROPIC_API_KEY="sk-ant-..." (from Anthropic)
STRIPE_SECRET_KEY="sk_test_..." (from Stripe)
STRIPE_WEBHOOK_SECRET="whsec_..." (from Stripe CLI)
STRIPE_MONTHLY_PRICE_ID="price_..."
STRIPE_YEARLY_PRICE_ID="price_..."
RESEND_API_KEY="re_..."        (from Resend)
```

### 7.2 Push Database Schema (if you haven't already)
In terminal:
```
npx prisma db push
```

### 7.3 Start the App
In terminal:
```
npm run dev
```

### 7.4 Open in Browser
1. Open **[http://localhost:3000](http://localhost:3000)**
2. You should see the GrantFlow AI landing page!
3. Click **"Start Free Trial"** → You'll go to the register page
4. Click **"Continue with Google"** → Sign in
5. Complete the 3-step onboarding wizard
6. You're now in the dashboard!

### 7.5 Test the AI Proposal Writer
1. Click **"Discover Grants"** in the sidebar
2. Browse grants, click **"Start Proposal"** on one
3. Fill in the 10 questions about your program
4. Click **"Generate Proposal"**
5. Claude will write a complete grant proposal in ~30 seconds
6. You'll be taken to the editor where you can review and edit

✅ **Your SaaS is LIVE locally!** 🎉

---

## Step 8: Deploy to the Internet (Vercel) — 15 min

Vercel makes your app accessible to anyone on the internet. Free tier is generous.

### 8.1 Push Code to GitHub
1. Go to **[https://github.com](https://github.com)** and sign in/create account
2. Click **"+ New"** (top left, green) → **"New repository"**
3. Name: `grantflow`
4. **Do NOT check** "Add a README file" (you already have files)
5. Click **"Create repository"**
6. GitHub will show commands to push. In your terminal, run:

```bash
cd "c:\Users\PROBOOK\OneDrive\Desktop\newidea\grantflow"
git init
git add .
git commit -m "Initial commit: GrantFlow AI SaaS"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/grantflow.git
git push -u origin main
```

(Replace `YOUR-USERNAME` with your GitHub username)

### 8.2 Connect to Vercel
1. Go to **[https://vercel.com](https://vercel.com)**
2. Click **"Sign Up"** → Sign in with GitHub
3. Click **"New Project"**
4. Find `grantflow` in the list → Click **"Import"**
5. In the configuration screen:
   - **Framework Preset:** Should auto-detect "Next.js"
   - **Root Directory:** `./` (leave as is)
   - **Build Command:** `npm run build` (leave as is)
6. Under **"Environment Variables"**, copy-paste EVERY line from your `.env` file
   - Click each field, paste the key, paste the value
   - Do this for ALL variables (DATABASE_URL, AUTH_SECRET, etc.)
7. Click **"Deploy"**
8. Wait 2-3 minutes while it builds

### 8.3 Update Auth Redirects
1. Once deployed, Vercel gives you a URL like `https://grantflow-xxxxx.vercel.app`
2. Copy this URL
3. Go back to **[Google Cloud Console](https://console.cloud.google.com)** → APIs & Services → Credentials
4. Click on your OAuth 2.0 Client ID
5. Under "Authorized redirect URIs", click **"+ ADD URI"**
6. Enter: `https://YOUR-VERCEL-URL.vercel.app/api/auth/callback/google`
7. Click **"SAVE"**

### 8.4 Update .env for Production
1. In your Vercel dashboard → Project Settings → Environment Variables
2. Update `AUTH_URL` to: `https://YOUR-VERCEL-URL.vercel.app`
3. Click "Save" → Vercel will auto-redeploy

### 8.5 Set Up Real Stripe Webhook
1. In your **[Stripe Dashboard](https://dashboard.stripe.com)**, go to Developers → Webhooks
2. Click **"+ Add endpoint"**
3. URL: `https://YOUR-VERCEL-URL.vercel.app/api/stripe/webhook`
4. Events to send: Select `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
5. Click "Add endpoint"
6. Copy the **Signing secret** (starts with `whsec_`)
7. Update this in your Vercel environment variables (replace the local one)

✅ **Your SaaS is LIVE on the internet!** 🚀 Share the URL with anyone.

---

## Quick Reference: What Each Service Does

| Service | Purpose | Cost |
|---------|---------|------|
| **Supabase** | Database (stores users, grants, proposals) | **Free** (500MB) |
| **Google Cloud** | User login (Sign in with Google) | **Free** |
| **Stripe** | Accept payments (subscriptions) | **Free** until you have real customers |
| **Resend** | Send emails (welcome, notifications) | **Free** (100 emails/day) |
| **Anthropic** | AI proposal writer (Claude Sonnet/Opus) | **~$20** for hundreds of drafts |
| **Vercel** | Hosting (make it accessible online) | **Free** (100GB bandwidth) |
| **GitHub** | Store your code | **Free** |

**Total cost to run:** $20 (Anthropic API credits only — everything else is free tier)

---

## Troubleshooting

**"Prisma db push failed"**
→ Make sure your DATABASE_URL in `.env` is correct. The password might have special characters — try URL-encoding them or use the Supabase "Connection pooling" string instead.

**"Can't sign in with Google"**
→ Check that `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` are correctly copied. Make sure `http://localhost:3000/api/auth/callback/google` is in the authorized redirect URIs.

**"Stripe checkout not working"**
→ Make sure `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` starts with `pk_test_` (test mode). In production, switch to `pk_live_`.

**"AI proposal generation fails"**
→ Check ANTHROPIC_API_KEY starts with `sk-ant-`. Check that you've added funds to your Anthropic account. Go to console.anthropic.com → Billing to verify.

**"npm run dev says port already in use"**
→ Run: `npx kill-port 3000` then try again.

**"Stripe checkout not working"**
→ Confirm `STRIPE_SECRET_KEY` starts with `sk_test_` while testing. The price IDs
  and the webhook signing secret are **different** in live mode, so switching to
  live means replacing all four Stripe values, not just the key.

**"Module not found" errors**
→ Run: `npm install` then try again.

---

## Next Steps After Setup

1. **Customize the landing page** — update testimonials, stats, and copy in `src/app/page.tsx`
2. **Buy a domain** — Namecheap or GoDaddy, then connect to Vercel (Settings → Domains)
3. **Switch to live mode** — When ready for real customers, switch Stripe from test to live keys
4. **Add more grant sources** — Update the `SAMPLE_GRANTS` array in `src/app/api/grants/route.ts`
5. **Set up analytics** — PostHog is already installed, just create an account and add the key

---

> All set? Go get your first customers! 🎯
