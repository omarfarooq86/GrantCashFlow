const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const ROOT = path.join(__dirname, "..");

// Exercise billing handlers without a database, credentials, or real payments.
function handler(file, { session = null, organization = null, stripe: stripeOverrides = {}, prisma: prismaOverrides = {}, env = {}, request } = {}) {
  const source = ts.transpileModule(fs.readFileSync(path.join(ROOT, file), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;

  const calls = { stripe: [], prisma: [] };

  const stripe = {
    billingPortal: {
      sessions: {
        create: async (params) => {
          calls.stripe.push(["billingPortal.sessions.create", params]);
          return { url: "https://billing.stripe.com/session/test" };
        },
      },
    },
    checkout: {
      sessions: {
        create: async (params) => {
          calls.stripe.push(["checkout.sessions.create", params]);
          return { url: "https://checkout.stripe.com/c/pay/test" };
        },
      },
    },
    subscriptions: { retrieve: async () => ({ items: { data: [{ price: { id: "price_monthly" }, current_period_end: 1800000000 }] } }) },
    webhooks: { constructEvent: () => { throw new Error("no signature stub"); } },
    ...stripeOverrides,
  };

  // Merged per namespace rather than spread wholesale, so a test can override
  // one method without losing the call tracking on the others.
  const prisma = {
    organization: {
      findFirst: async () => organization,
      ...(prismaOverrides.organization || {}),
    },
    subscription: {
      findUnique: async () => null,
      update: async (args) => { calls.prisma.push(["subscription.update", args]); return {}; },
      ...(prismaOverrides.subscription || {}),
    },
    stripeEvent: {
      create: async (args) => { calls.prisma.push(["stripeEvent.create", args]); return {}; },
      delete: async () => ({}),
      ...(prismaOverrides.stripeEvent || {}),
    },
  };

  const imports = {
    "next/server": { NextResponse: { json: (body, init = {}) => ({ body, status: init.status || 200, headers: init.headers }) } },
    "@/lib/auth": { auth: async () => session },
    "@/lib/db": { prisma },
    "@/lib/stripe": {
      // Routes call getStripe() lazily; hand back the same stub instance.
      getStripe: () => stripe,
      // Mirror the real helpers closely enough to drive the routes.
      planTierToPriceId: (tier) => (env.STRIPE_MONTHLY_PRICE_ID || env.STRIPE_YEARLY_PRICE_ID ? (tier === "monthly" ? env.STRIPE_MONTHLY_PRICE_ID : env.STRIPE_YEARLY_PRICE_ID) ?? null : null),
      stripePriceIdToPlanTier: (priceId) => (priceId === env.STRIPE_MONTHLY_PRICE_ID ? "monthly" : priceId === env.STRIPE_YEARLY_PRICE_ID ? "yearly" : null),
      isStripeTestMode: () => String(env.STRIPE_SECRET_KEY || "").startsWith("sk_test_"),
    },
  };

  const exports = {};
  vm.runInNewContext(source, {
    exports,
    require: (name) => {
      assert.ok(name in imports, `Unexpected dependency: ${name}`);
      return imports[name];
    },
    process: { env },
    console,
    URL,
    fetch: async () => { throw new Error("Unexpected network call"); },
  });
  return { exports, calls, request };
}

function fakeRequest({ body, origin = "https://app.test", signature = null } = {}) {
  return {
    url: `${origin}/api/test`,
    headers: {
      get: (key) => {
        const name = key.toLowerCase();
        if (name === "origin") return origin;
        if (name === "stripe-signature") return signature;
        return null;
      },
    },
    json: async () => body,
    text: async () => (typeof body === "string" ? body : JSON.stringify(body ?? {})),
  };
}

async function main() {
  let checks = 0;

  // ── Unpaid upgrades must stay refused ──────────────────────────────
  for (const route of ["src/app/api/organization/upgrade-self/route.ts", "src/app/api/organization/[id]/upgrade/route.ts"]) {
    assert.equal((await handler(route).exports.POST()).status, 401); checks++;
    const session = { user: { id: "test-user" } };
    assert.equal((await handler(route, { session }).exports.POST()).status, 409); checks++;
  }

  // ── Billing portal ─────────────────────────────────────────────────
  const portal = "src/app/api/portal/route.ts";
  const req = fakeRequest();
  assert.equal((await handler(portal, { request: req }).exports.POST(req)).status, 401); checks++;

  const session = { user: { id: "test-user" } };
  const org = { id: "org_1", subscription: { stripeCustomerId: null } };
  const noCustomer = await handler(portal, { session, organization: org, request: req }).exports.POST(req);
  assert.equal(noCustomer.status, 409); checks++;
  assert.match(noCustomer.body.error, /contact@grantcashflow.com/);
  checks++;

  const withCustomer = handler(portal, {
    session,
    organization: { id: "org_1", subscription: { stripeCustomerId: "cus_test" } },
    request: req,
  });
  const portalResponse = await withCustomer.exports.POST(req);
  assert.equal(portalResponse.status, 200); checks++;
  assert.equal(portalResponse.headers["Cache-Control"], "no-store"); checks++;
  // Compared field-by-field: objects built inside the vm have a different
  // prototype, so deepEqual would fail on identity rather than on content.
  const portalParams = withCustomer.calls.stripe[0][1];
  assert.equal(portalParams.customer, "cus_test"); checks++;
  assert.equal(portalParams.return_url, "https://app.test/dashboard/settings"); checks++;

  const portalFailure = await handler(portal, {
    session,
    organization: { id: "org_1", subscription: { stripeCustomerId: "cus_test" } },
    stripe: { billingPortal: { sessions: { create: async () => { throw new Error("Stripe down"); } } } },
    request: req,
  }).exports.POST(req);
  assert.equal(portalFailure.status, 502); checks++;
  assert.match(portalFailure.body.error, /contact@grantcashflow.com/); checks++;

  // ── Checkout session ───────────────────────────────────────────────
  const checkout = "src/app/api/stripe/checkout/route.ts";
  const priceEnv = { STRIPE_MONTHLY_PRICE_ID: "price_monthly", STRIPE_YEARLY_PRICE_ID: "price_yearly" };

  assert.equal((await handler(checkout, { request: fakeRequest({ body: { plan: "monthly" } }), env: priceEnv }).exports.POST(fakeRequest({ body: { plan: "monthly" } }))).status, 401); checks++;

  const badPlan = await handler(checkout, { session, env: priceEnv, request: fakeRequest({ body: { plan: "lifetime" } }) }).exports.POST(fakeRequest({ body: { plan: "lifetime" } }));
  assert.equal(badPlan.status, 400); checks++;

  const noPrice = await handler(checkout, { session, env: {}, request: fakeRequest({ body: { plan: "monthly" } }) }).exports.POST(fakeRequest({ body: { plan: "monthly" } }));
  assert.equal(noPrice.status, 503); checks++;

  const noOrg = await handler(checkout, { session, env: priceEnv, organization: null, request: fakeRequest({ body: { plan: "monthly" } }) }).exports.POST(fakeRequest({ body: { plan: "monthly" } }));
  assert.equal(noOrg.status, 409); checks++;

  const checkoutOrg = { id: "org_1", subscription: { stripeCustomerId: null } };
  const ok = handler(checkout, { session, env: priceEnv, organization: checkoutOrg, request: fakeRequest({ body: { plan: "yearly" } }) });
  const okResponse = await ok.exports.POST(fakeRequest({ body: { plan: "yearly" } }));
  assert.equal(okResponse.status, 200); checks++;
  assert.match(okResponse.body.url, /^https:\/\/checkout\.stripe\.com\//); checks++;

  const params = ok.calls.stripe[0][1];
  // The server, not the browser, decides which organization is paying.
  assert.equal(params.client_reference_id, "org_1"); checks++;
  assert.equal(params.metadata.organizationId, "org_1"); checks++;
  assert.equal(params.subscription_data.metadata.organizationId, "org_1"); checks++;
  assert.equal(params.line_items[0].price, "price_yearly"); checks++;
  assert.equal(params.mode, "subscription"); checks++;
  // The card-free app trial must not become a Stripe trial.
  assert.equal(params.trial_period_days, undefined); checks++;

  const existingCustomer = handler(checkout, {
    session,
    env: priceEnv,
    organization: { id: "org_1", subscription: { stripeCustomerId: "cus_existing" } },
    request: fakeRequest({ body: { plan: "monthly" } }),
  });
  await existingCustomer.exports.POST(fakeRequest({ body: { plan: "monthly" } }));
  assert.equal(existingCustomer.calls.stripe[0][1].customer, "cus_existing"); checks++;

  // ── Webhook guards ─────────────────────────────────────────────────
  const webhook = "src/app/api/stripe/webhook/route.ts";

  const unconfigured = await handler(webhook, { env: {}, request: fakeRequest({ body: "{}" }) }).exports.POST(fakeRequest({ body: "{}" }));
  assert.equal(unconfigured.status, 500); checks++;

  const unsigned = await handler(webhook, { env: { STRIPE_WEBHOOK_SECRET: "whsec_test" }, request: fakeRequest({ body: "{}" }) }).exports.POST(fakeRequest({ body: "{}" }));
  assert.equal(unsigned.status, 400); checks++;

  const secretEnv = { STRIPE_WEBHOOK_SECRET: "whsec_test" };
  const signed = fakeRequest({ body: "{}", signature: "t=1,v1=stub" });
  const badSignature = await handler(webhook, { env: secretEnv, request: signed }).exports.POST(signed);
  assert.equal(badSignature.status, 400); checks++;

  // A redelivered event must be dismissed as a duplicate, not reprocessed.
  let stripeEventCreated = false;
  const duplicate = await handler(webhook, {
    env: secretEnv,
    stripe: { webhooks: { constructEvent: () => ({ id: "evt_1", type: "customer.subscription.updated", data: { object: {} } }) } },
    prisma: { stripeEvent: { create: async () => { stripeEventCreated = true; const e = new Error("unique"); e.code = "P2002"; throw e; }, delete: async () => ({}) } },
  });
  const duplicateResponse = await duplicate.exports.POST(signed);
  assert.equal(duplicateResponse.status, 200); checks++;
  assert.equal(duplicateResponse.body.duplicate, true); checks++;
  assert.ok(stripeEventCreated); checks++;

  // A canceled subscription returns the org to the free tier (100 -> 10 usage).
  const canceled = handler(webhook, {
    env: secretEnv,
    stripe: { webhooks: { constructEvent: () => ({ id: "evt_2", type: "customer.subscription.deleted", data: { object: { id: "sub_1", status: "canceled", customer: "cus_1", cancel_at_period_end: false, metadata: { organizationId: "org_1" }, items: { data: [] } } } }) } },
    prisma: { subscription: { findUnique: async () => ({ organizationId: "org_1" }) } },
  });
  const canceledResponse = await canceled.exports.POST(signed);
  assert.equal(canceledResponse.status, 200); checks++;
  const canceledUpdate = canceled.calls.prisma.find(([name]) => name === "subscription.update");
  assert.ok(canceledUpdate, "expected a subscription update"); checks++;
  assert.equal(canceledUpdate[1].data.planTier, "free"); checks++;
  assert.equal(canceledUpdate[1].data.status, "canceled"); checks++;

  // ── Static checks: Paddle is fully retired ─────────────────────────
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  for (const banned of ["@paddle/paddle-js", "@paddle/paddle-node-sdk"]) {
    assert.equal(deps[banned], undefined, `${banned} should be uninstalled`); checks++;
  }

  const envExample = fs.readFileSync(path.join(ROOT, ".env.example"), "utf8");
  assert.ok(envExample.includes("STRIPE_SECRET_KEY"), ".env.example must document Stripe"); checks++;
  assert.ok(!/PADDLE_/.test(envExample), ".env.example must not still document Paddle"); checks++;

  // ── Production must never run on a test key ────────────────────────
  const prodKey = process.env.STRIPE_SECRET_KEY;
  if (process.env.NODE_ENV === "production" && prodKey) {
    assert.ok(!prodKey.startsWith("sk_test_"), "refusing to run in production with a Stripe TEST key"); checks++;
  }

  console.log(`${checks} billing safety checks passed; no external requests or database writes.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
