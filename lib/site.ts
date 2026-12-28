/** Set NEXT_PUBLIC_SITE_URL to your real domain (for example https://example.com) before deploying. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const PAGES = ["", "/services", "/work", "/founders", "/about", "/faq", "/privacy", "/terms"];
