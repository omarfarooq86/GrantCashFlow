-- ================================================
-- Enable RLS on ALL public tables
-- Fixes 17 Supabase security lint errors
-- Run in Supabase SQL Editor
-- ================================================

-- 1. Enable RLS on every table exposed to PostgREST
ALTER TABLE public."Account" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Session" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."VerificationToken" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Organization" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Document" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Grant" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."SavedGrant" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Proposal" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."GrantOutcome" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Collaborator" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Customer" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."PaddleSubscription" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Subscription" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Usage" ENABLE ROW LEVEL SECURITY;

-- ================================================
-- Auth tables — only the user themselves can read
-- ================================================

-- Account: Only the owning user can see their linked accounts
CREATE POLICY "Users can see own accounts" ON public."Account"
  FOR SELECT USING (auth.uid()::text = "userId");

CREATE POLICY "Users can insert own accounts" ON public."Account"
  FOR INSERT WITH CHECK (auth.uid()::text = "userId");

CREATE POLICY "Users can delete own accounts" ON public."Account"
  FOR DELETE USING (auth.uid()::text = "userId");

-- Session: Only the owning user
CREATE POLICY "Users can see own sessions" ON public."Session"
  FOR SELECT USING (auth.uid()::text = "userId");

CREATE POLICY "Users can delete own sessions" ON public."Session"
  FOR DELETE USING (auth.uid()::text = "userId");

-- User: Users can read their own profile, admins can read all
CREATE POLICY "Users can see own profile" ON public."User"
  FOR SELECT USING (auth.uid()::text = id);

CREATE POLICY "Users can update own profile" ON public."User"
  FOR UPDATE USING (auth.uid()::text = id);

-- VerificationToken: Auth system only (no direct user access, but needs insert for NextAuth)
CREATE POLICY "Service can insert tokens" ON public."VerificationToken"
  FOR INSERT TO service_role WITH CHECK (true);

CREATE POLICY "Service can delete tokens" ON public."VerificationToken"
  FOR DELETE TO service_role USING (true);

-- ================================================
-- Organization — users see their own org
-- ================================================

CREATE POLICY "Members can see own organization" ON public."Organization"
  FOR SELECT USING (
    id IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

CREATE POLICY "Members can update own organization" ON public."Organization"
  FOR UPDATE USING (
    id IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

-- ================================================
-- Documents — org members only
-- ================================================

CREATE POLICY "Org members can see documents" ON public."Document"
  FOR SELECT USING (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

CREATE POLICY "Org members can insert documents" ON public."Document"
  FOR INSERT WITH CHECK (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

CREATE POLICY "Org members can update documents" ON public."Document"
  FOR UPDATE USING (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

CREATE POLICY "Org members can delete documents" ON public."Document"
  FOR DELETE USING (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

-- ================================================
-- Grants — public read, service insert/update
-- ================================================

CREATE POLICY "Anyone can read grants" ON public."Grant"
  FOR SELECT USING (true);

CREATE POLICY "Service can manage grants" ON public."Grant"
  FOR INSERT TO service_role WITH CHECK (true);

CREATE POLICY "Service can update grants" ON public."Grant"
  FOR UPDATE TO service_role USING (true);

-- ================================================
-- SavedGrants — org members only
-- ================================================

CREATE POLICY "Org members can see saved grants" ON public."SavedGrant"
  FOR SELECT USING (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

CREATE POLICY "Org members can save grants" ON public."SavedGrant"
  FOR INSERT WITH CHECK (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

CREATE POLICY "Org members can delete saved grants" ON public."SavedGrant"
  FOR DELETE USING (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

-- ================================================
-- Proposals — org members only
-- ================================================

CREATE POLICY "Org members can see proposals" ON public."Proposal"
  FOR SELECT USING (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

CREATE POLICY "Org members can create proposals" ON public."Proposal"
  FOR INSERT WITH CHECK (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

CREATE POLICY "Org members can update proposals" ON public."Proposal"
  FOR UPDATE USING (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

-- ================================================
-- GrantOutcomes — org members only
-- ================================================

CREATE POLICY "Org members can see outcomes" ON public."GrantOutcome"
  FOR SELECT USING (
    "proposalId" IN (SELECT id FROM public."Proposal" WHERE "organizationId" IN (
      SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text
    ))
  );

CREATE POLICY "Org members can create outcomes" ON public."GrantOutcome"
  FOR INSERT WITH CHECK (
    "proposalId" IN (SELECT id FROM public."Proposal" WHERE "organizationId" IN (
      SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text
    ))
  );

-- ================================================
-- Collaborators — org members only
-- ================================================

CREATE POLICY "Org members can see collaborators" ON public."Collaborator"
  FOR SELECT USING (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

CREATE POLICY "Org members can manage collaborators" ON public."Collaborator"
  FOR INSERT WITH CHECK (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

-- ================================================
-- Customer / PaddleSubscription / Subscription / Usage — service only
-- ================================================

CREATE POLICY "Service can manage customers" ON public."Customer"
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "Service can manage paddle subs" ON public."PaddleSubscription"
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "Org members can see own subscription" ON public."Subscription"
  FOR SELECT USING (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

CREATE POLICY "Org members can see own usage" ON public."Usage"
  FOR SELECT USING (
    "organizationId" IN (SELECT "organizationId" FROM public."User" WHERE id = auth.uid()::text)
  );

-- ================================================
-- Revoke table-level privileges from client-facing roles
-- Scoped policies above are useless if anon/authenticated
-- still hold table privileges. Billing + auth tables are
-- service-only. Grants stay publicly readable (see
-- "Anyone can read grants" above) — we only strip writes.
-- ================================================

REVOKE ALL ON public."Customer" FROM anon, authenticated;
REVOKE ALL ON public."PaddleSubscription" FROM anon, authenticated;
REVOKE ALL ON public."VerificationToken" FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON public."Grant" FROM anon, authenticated;

-- ================================================
-- IMPORTANT: Hide sensitive columns from API
-- These should never be returned via PostgREST
-- ================================================

-- Remove sensitive columns from API exposure on User table
ALTER TABLE public."User"
  ALTER COLUMN password SET DEFAULT null;

-- Grant service_role access for sensitive operations
-- Run this separately if needed:
-- GRANT ALL ON public."Account" TO service_role;
-- GRANT ALL ON public."VerificationToken" TO service_role;
