import { whatsappConfig } from "./whatsapp.config.js";

let accessToken = null;
let tokenExpiresAt = 0;
let loginPromise = null;

export class ProviderError extends Error {
  constructor(message, { status = 502, code = "PROVIDER_ERROR" } = {}) {
    super(message);
    this.name = "ProviderError";
    this.status = status;
    this.code = code;
  }
}

async function readResponse(response) {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    try {
      return await response.json();
    } catch {
      throw new ProviderError("IIS CONNECT returned invalid JSON");
    }
  }
  return response.text();
}

async function login() {
  if (!whatsappConfig.username || !whatsappConfig.password) {
    throw new ProviderError("IIS CONNECT credentials are not configured", {
      status: 503,
      code: "PROVIDER_NOT_CONFIGURED",
    });
  }

  if (loginPromise) return loginPromise;
  loginPromise = (async () => {
    let response;
    try {
      response = await fetch(`${whatsappConfig.baseURL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        body: new URLSearchParams({
          // IIS CONNECT's login form uses `email` and `password`.
          email: whatsappConfig.username,
          password: whatsappConfig.password,
        }),
        signal: AbortSignal.timeout(whatsappConfig.timeout),
      });
    } catch (error) {
      throw new ProviderError(
        error.name === "TimeoutError"
          ? "IIS CONNECT authentication timed out"
          : "IIS CONNECT authentication request failed"
      );
    }

    console.info("IIS CONNECT authentication response", {
      status: response.status,
    });
    const result = await readResponse(response);
    if (!response.ok) {
      throw new ProviderError(
        `IIS CONNECT authentication failed (${response.status})`
      );
    }

    const token = result?.token || result?.data?.token || result?.access_token;
    if (typeof token !== "string" || !token) {
      throw new ProviderError(
        "IIS CONNECT login response did not contain a token"
      );
    }

    accessToken = token;
    tokenExpiresAt = Date.now() + 50 * 60 * 1000;
    return true;
  })();

  try {
    return await loginPromise;
  } finally {
    loginPromise = null;
  }
}

async function getToken() {
  if (!accessToken || Date.now() >= tokenExpiresAt) {
    await login();
  }
  return accessToken;
}

async function requestWithToken(endpoint, options, token) {
  let response;
  try {
    response = await fetch(`${whatsappConfig.baseURL}${endpoint}`, {
      method: options.method || "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
        ...(options.body
          ? { "Content-Type": "application/json" }
          : {}),
        ...(options.headers || {}),
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: AbortSignal.timeout(whatsappConfig.timeout),
    });
  } catch (error) {
    throw new ProviderError(
      error.name === "TimeoutError"
        ? "IIS CONNECT request timed out"
        : "IIS CONNECT request failed"
    );
  }

  console.info("IIS CONNECT request completed", {
    method: options.method || "GET",
    endpoint,
    status: response.status,
  });
  const result = await readResponse(response);
  if (!response.ok) {
    throw new ProviderError(`IIS CONNECT API error (${response.status})`, {
      status: response.status,
      code:
        response.status === 401
          ? "PROVIDER_UNAUTHORIZED"
          : "PROVIDER_HTTP_ERROR",
    });
  }
  return result;
}

async function providerRequest(endpoint, options = {}) {
  if (
    typeof endpoint !== "string" ||
    !endpoint.startsWith("/") ||
    endpoint.startsWith("//")
  ) {
    throw new TypeError("endpoint must be a provider-relative path");
  }

  const token = await getToken();
  try {
    return await requestWithToken(endpoint, options, token);
  } catch (error) {
    if (
      !(error instanceof ProviderError) ||
      error.code !== "PROVIDER_UNAUTHORIZED" ||
      (options.method || "GET").toUpperCase() !== "GET"
    ) {
      throw error;
    }
    accessToken = null;
    await login();
    return requestWithToken(endpoint, options, accessToken);
  }
}

async function getTemplates() {
  return providerRequest("/wa/get_wa_templates");
}

async function getBalance() {
  return providerRequest("/user/balance", { method: "POST" });
}

function assertLiveSendingUnavailable() {
  throw new ProviderError(
    "This IIS CONNECT message operation is not verified and is disabled",
    { status: 503, code: "PROVIDER_SEND_NOT_CONFIGURED" }
  );
}

async function sendText({ to, text }) {
  if (typeof to !== "string" || !to.trim() || to.length > 32) {
    throw new TypeError("to must be a WhatsApp phone number");
  }
  if (typeof text !== "string" || !text.trim() || text.length > 4096) {
    throw new TypeError("text must contain between 1 and 4096 characters");
  }

  // The IIS CONNECT portal's own chat client sends the recipient as wa_id,
  // without punctuation, and the message in message_body.
  const waId = to.replace(/\D/g, "");
  if (!waId) throw new TypeError("to must contain a phone number");
  const response = await providerRequest("/whatsapp/send", {
    method: "POST",
    body: { wa_id: waId, message_body: text },
  });
  const messageId =
    response?.messages?.[0]?.id || response?.message_id || response?.id || null;
  return {
    messageId,
    status: response?.status || "sent",
  };
}

export const whatsappService = {
  login,
  getToken,
  providerRequest,
  getTemplates,
  getBalance,
  sendText,
  sendTemplate: assertLiveSendingUnavailable,
  sendMedia: assertLiveSendingUnavailable,
};
