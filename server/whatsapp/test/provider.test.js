import assert from "node:assert/strict";
import test from "node:test";

process.env.IIS_CONNECT_BASE_URL = "https://provider.test/api/v1";
process.env.IIS_CONNECT_EMAIL = "test@example.invalid";
process.env.IIS_CONNECT_PASSWORD = "not-a-real-password";

const { ProviderError, whatsappService } = await import("../whatsapp.service.js");

test("provider authentication caches tokens and re-authenticates after 401", async () => {
  const originalFetch = globalThis.fetch;
  const requests = [];
  let loginCount = 0;
  let providerCount = 0;
  globalThis.fetch = async (url, options) => {
    requests.push({ url, options });
    if (url.endsWith("/auth/login")) {
      loginCount += 1;
      return Response.json({ token: `token-${loginCount}` });
    }
    providerCount += 1;
    if (providerCount === 1) {
      return Response.json({ message: "expired" }, { status: 401 });
    }
    return Response.json({ ok: true });
  };

  try {
    assert.equal(await whatsappService.login(), true);
    const result = await whatsappService.providerRequest("/wa/get_wa_templates");
    assert.deepEqual(result, { ok: true });
    assert.equal(loginCount, 2);
    assert.equal(
      requests.filter(({ url }) => url.endsWith("/auth/login")).length,
      2
    );
    assert.equal(
      requests[1].options.headers.Authorization,
      "Bearer token-1"
    );
    assert.equal(
      requests[3].options.headers.Authorization,
      "Bearer token-2"
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("provider does not retry a non-idempotent request after an ambiguous 401", async () => {
  const originalFetch = globalThis.fetch;
  let attempts = 0;
  globalThis.fetch = async (url) => {
    if (url.endsWith("/auth/login")) return Response.json({ token: "safe-retry-test" });
    attempts += 1;
    return Response.json({ message: "unauthorized" }, { status: 401 });
  };
  try {
    await assert.rejects(
      whatsappService.providerRequest("/wa/example", { method: "POST", body: { value: "test" } }),
      (error) => error instanceof ProviderError && error.code === "PROVIDER_UNAUTHORIZED"
    );
    assert.equal(attempts, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("provider text send uses IIS CONNECT portal endpoint and payload", async () => {
  const originalFetch = globalThis.fetch;
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push({ url, options });
    if (url.endsWith("/auth/login")) return Response.json({ token: "test-token" });
    return Response.json({ messages: [{ id: "provider-message-1" }] });
  };
  try {
    const result = await whatsappService.sendText({
      to: "+91 91801-29834",
      text: "Hello from the test",
    });
    const sent = requests.find(({ url }) => url.endsWith("/whatsapp/send"));
    assert.equal(sent.options.method, "POST");
    assert.match(sent.options.headers.Authorization, /^Bearer .+/);
    assert.deepEqual(JSON.parse(sent.options.body), {
      wa_id: "919180129834",
      message_body: "Hello from the test",
    });
    assert.equal(result.messageId, "provider-message-1");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("provider validates text-send input before making a request", async () => {
  await assert.rejects(
    whatsappService.sendText({ to: "", text: "hello" }),
    /to must be a WhatsApp phone number/
  );
  await assert.rejects(
    whatsappService.sendText({ to: "+919180129834", text: "  " }),
    /text must contain/
  );
});

test("provider reports timeout and malformed JSON without exposing response content", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    const error = new Error("transport detail");
    error.name = "TimeoutError";
    throw error;
  };
  try {
    await assert.rejects(whatsappService.login(), (error) =>
      error instanceof ProviderError &&
      /authentication timed out/i.test(error.message)
    );
  } finally {
    globalThis.fetch = originalFetch;
  }

  globalThis.fetch = async () =>
    new Response("{invalid", {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  try {
    await assert.rejects(whatsappService.login(), (error) =>
      error instanceof ProviderError &&
      error.message === "IIS CONNECT returned invalid JSON"
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});
