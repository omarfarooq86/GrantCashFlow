const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");

// Exercise billing handlers without a database, credentials, or real payments.
function handler(file, { session = null, subscription = null, fetch, env = {} } = {}) {
  const source = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  const imports = {
    "next/server": { NextResponse: { json: (body, init = {}) => ({ body, status: init.status || 200, headers: init.headers }) } },
    "@/lib/auth": { auth: async () => session },
    "@/lib/db": { prisma: { organization: { findFirst: async (query) => {
      assert.equal(query.where.users.some.id, "test-user");
      return { subscription };
    } } } },
  };
  vm.runInNewContext(source, { exports, require: name => {
    assert.ok(name in imports, `Unexpected dependency: ${name}`);
    return imports[name];
  }, process: { env }, fetch, console });
  return exports.POST;
}

async function main() {
  let checks = 0;
  const session = { user: { id: "test-user" } };
  for (const route of ["src/app/api/organization/upgrade-self/route.ts", "src/app/api/organization/[id]/upgrade/route.ts"]) {
    assert.equal((await handler(route)()).status, 401); checks++;
    assert.equal((await handler(route, { session })()).status, 409); checks++;
  }
  const route = "src/app/api/portal/route.ts";
  assert.equal((await handler(route)()).status, 401); checks++;
  assert.equal((await handler(route, { session })()).status, 409); checks++;
  const opts = { session, subscription: { paddleCustomerId: "ctm_test" }, env: { PADDLE_API_KEY: "test-only", NEXT_PUBLIC_PADDLE_ENV: "sandbox" } };
  const response = await handler(route, { ...opts, fetch: async (url, options) => {
    assert.equal(url, "https://sandbox-api.paddle.com/customers/ctm_test/portal-sessions");
    assert.equal(options.method, "POST");
    assert.equal(options.cache, "no-store");
    return { ok: true, json: async () => ({ data: { urls: { general: { overview: "https://sandbox-customer-portal.paddle.com/test" } } } }) };
  } })();
  assert.equal(response.status, 200);
  assert.equal(response.body.url, "https://sandbox-customer-portal.paddle.com/test");
  assert.equal(response.headers["Cache-Control"], "no-store"); checks++;
  for (const fetch of [async () => ({ ok: false }), async () => ({ ok: true, json: async () => ({ data: {} }) }), async () => { throw new Error("Network failed"); }]) {
    const failed = await handler(route, { ...opts, fetch })();
    assert.equal(failed.status, 502);
    assert.match(failed.body.error, /contact@grantcashflow.com/); checks++;
  }
  console.log(`${checks} billing safety checks passed; no external requests or database writes.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
