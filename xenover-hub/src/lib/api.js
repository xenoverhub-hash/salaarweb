import { cloneDefaultContent } from "./defaultContent";

const API_URL = "/.netlify/functions/site-content";

export async function fetchSiteContent() {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error(`Failed to load content (${response.status})`);
    }

    return await response.json();
  } catch (error) {
    console.warn("Falling back to local default content:", error);
    return cloneDefaultContent();
  }
}

export async function saveSiteContent(content, token) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(content)
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Failed to save content");
  }

  return await response.json();
}