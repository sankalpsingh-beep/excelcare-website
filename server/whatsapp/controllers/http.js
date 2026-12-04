import { timingSafeEqual } from "node:crypto";
import { ProviderError } from "../whatsapp.service.js";
import { whatsappConfig } from "../whatsapp.config.js";

export class HttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function safeTokenEqual(expected, actual) {
  if (!expected || !actual) return false;
  const left = Buffer.from(expected);
  const right = Buffer.from(actual);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function createHttpUtilities() {
  function requireAdmin(req, res, next) {
    if (!whatsappConfig.adminToken) {
      return res.status(503).json({
        success: false,
        error: {
          code: "ADMIN_AUTH_NOT_CONFIGURED",
          message: "WhatsApp admin access is not configured",
        },
      });
    }
    const authorization = req.get("authorization") || "";
    const bearer = authorization.startsWith("Bearer ")
      ? authorization.slice(7)
      : "";
    const token = req.get("x-admin-token") || bearer;
    if (!safeTokenEqual(whatsappConfig.adminToken, token)) {
      return res.status(401).json({
        success: false,
        error: { code: "UNAUTHORIZED", message: "Authentication required" },
      });
    }
    next();
  }

  function requireWebhookSecret(req, res, next) {
    if (!whatsappConfig.webhookSecret) {
      return res.status(503).json({
        success: false,
        error: {
          code: "WEBHOOK_VERIFICATION_NOT_CONFIGURED",
          message: "Webhook verification has not been configured",
        },
      });
    }
    if (
      !safeTokenEqual(
        whatsappConfig.webhookSecret,
        req.get("x-webhook-secret")
      )
    ) {
      return res.status(401).json({
        success: false,
        error: { code: "UNAUTHORIZED", message: "Invalid webhook credentials" },
      });
    }
    next();
  }

  function rateLimit({ windowMs = 60_000, max = 60 } = {}) {
    const buckets = new Map();
    return (req, res, next) => {
      const now = Date.now();
      const key = req.ip || req.socket.remoteAddress || "unknown";
      let bucket = buckets.get(key);
      if (!bucket || now >= bucket.expiresAt) {
        bucket = { count: 0, expiresAt: now + windowMs };
        buckets.set(key, bucket);
      }
      bucket.count += 1;
      if (buckets.size > 2000) {
        for (const [bucketKey, entry] of buckets) {
          if (now >= entry.expiresAt) buckets.delete(bucketKey);
        }
      }
      if (bucket.count > max) {
        return res.status(429).json({
          success: false,
          error: { code: "RATE_LIMITED", message: "Too many requests" },
        });
      }
      next();
    };
  }

  function asyncHandler(handler) {
    return (req, res, next) => {
      Promise.resolve(handler(req, res, next)).catch(next);
    };
  }

  function requireObjectBody(body) {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new HttpError(400, "INVALID_REQUEST", "A JSON object is required");
    }
  }

  function requireString(value, name) {
    if (typeof value !== "string" || !value.trim()) {
      throw new HttpError(400, "INVALID_REQUEST", `${name} is required`);
    }
    return value.trim();
  }

  function paginate(query) {
    const limit = Number(query.limit || 50);
    const offset = Number(query.offset || 0);
    if (
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > 100 ||
      !Number.isInteger(offset) ||
      offset < 0
    ) {
      throw new HttpError(
        400,
        "INVALID_REQUEST",
        "limit must be 1-100 and offset must be a non-negative integer"
      );
    }
    return { limit, offset };
  }

  function success(res, data, message = "Request processed successfully", status = 200) {
    return res.status(status).json({ success: true, data, message });
  }

  function errorHandler(error, _req, res, next) {
    if (res.headersSent) return next(error);
    const isExpected = error instanceof HttpError || error instanceof TypeError;
    const isProviderError = error instanceof ProviderError;
    const status = error instanceof HttpError
      ? error.status
      : isProviderError
        ? error.status === 503
          ? 503
          : 502
        : isExpected
          ? 400
          : 500;
    const code = error instanceof HttpError
      ? error.code
      : isProviderError
        ? error.code
        : isExpected
          ? "INVALID_REQUEST"
          : error.code || "INTERNAL_ERROR";
    if (isProviderError) {
      console.error("WhatsApp provider request failed", { code, status });
    } else if (!isExpected) {
      console.error("WhatsApp request failed", { code, name: error.name });
    }
    return res.status(status).json({
      success: false,
      error: {
        code,
        message: isExpected
          ? error.message
          : isProviderError
            ? "Provider request failed"
            : "The request could not be completed",
      },
    });
  }

  return {
    adminMiddleware: requireAdmin,
    webhookMiddleware: requireWebhookSecret,
    rateLimit,
    asyncHandler,
    requireObjectBody,
    requireString,
    paginate,
    success,
    errorHandler,
  };
}
