import { getStore } from "@netlify/blobs";
import { cloneDefaultContent } from "../../src/lib/defaultContent.js";

const STORE_NAME = "xenover-hub";
const KEY = "site-content";

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    },
    body: JSON.stringify(body)
  };
}

function getUserFromContext(context) {
  try {
    const raw = context?.clientContext?.custom?.netlify;
    if (!raw) return null;
    const netlifyContext = Buffer.from(raw, "base64").toString("utf-8");
    const parsed = JSON.parse(netlifyContext);
    return parsed?.user || null;
  } catch {
    return null;
  }
}

function hasAdminRole(user) {
  const roles = user?.app_metadata?.authorization?.roles || [];
  return Array.isArray(roles) && roles.includes("admin");
}

export const handler = async (event, context) => {
  const store = getStore(STORE_NAME);

  if (event.httpMethod === "GET") {
    const stored = await store.get(KEY, { type: "json" });
    const payload = stored || cloneDefaultContent();

    if (!stored) {
      await store.setJSON(KEY, payload);
    }

    return json(200, payload);
  }

  if (event.httpMethod === "POST") {
    const user = getUserFromContext(context);

    if (!user || !hasAdminRole(user)) {
      return json(403, {
        message: "Admin authorization required. Make sure your Netlify Identity user has the admin role."
      });
    }

    try {
      const payload = JSON.parse(event.body || "{}");
      await store.setJSON(KEY, payload);
      return json(200, payload);
    } catch (error) {
      return json(400, { message: error.message || "Invalid JSON payload." });
    }
  }

  return json(405, { message: "Method not allowed." });
};