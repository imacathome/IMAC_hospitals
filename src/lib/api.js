export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "https://imac-hospitals-backend.onrender.com"
).replace(/\/$/, "");

export async function publicFetch(path, options = {}) {
  const { method = "GET", body, timeoutMs = 12000, revalidate = 60, cache } = options;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const fetchOpts = {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      signal: controller.signal,
    };

    if (body !== undefined) {
      fetchOpts.body = typeof body === "string" ? body : JSON.stringify(body);
    }

    if (cache) {
      fetchOpts.cache = cache;
    } else if (typeof window === "undefined" && method === "GET") {
      fetchOpts.next = { revalidate };
    }

    const res = await fetch(`${API_BASE_URL}${path}`, fetchOpts);
    const data = await res.json().catch(() => null);

    if (!res.ok) {
      throw new Error(data?.message || `Request failed (${res.status})`);
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export async function submitPublicLead(payload) {
  return publicFetch("/api/public/leads", {
    method: "POST",
    body: payload,
    timeoutMs: 25000,
  });
}

export async function triggerExotelCall(payload) {
  return publicFetch("/api/public/exotel/click-to-call", {
    method: "POST",
    body: payload,
    timeoutMs: 25000,
  });
}

export async function fetchPublicSiteData() {
  try {
    const res = await publicFetch("/api/public/site-data", { timeoutMs: 8000 });
    return res?.response || null;
  } catch {
    return null;
  }
}

export async function fetchPublicBlogs({ category = "All", search = "" } = {}) {
  const qs = new URLSearchParams();
  if (category && category !== "All") qs.set("category", category);
  if (search) qs.set("search", search);
  const suffix = qs.toString() ? `?${qs.toString()}` : "";
  const res = await publicFetch(`/api/public/blogs${suffix}`, {
    timeoutMs: 12000,
    cache: "no-store",
  });
  return res?.response || [];
}

export async function fetchPublicBlogBySlug(slug) {
  const res = await publicFetch(`/api/public/blogs/${encodeURIComponent(slug)}`, {
    timeoutMs: 12000,
    cache: "no-store",
  });
  return {
    post: res?.response || null,
    related: res?.related || [],
  };
}

export async function fetchPublicServices() {
  const res = await publicFetch("/api/public/services", { timeoutMs: 8000 });
  return res?.response || [];
}

export async function fetchPublicAreas() {
  const res = await publicFetch("/api/public/areas", { timeoutMs: 8000 });
  return res?.response || [];
}

export async function fetchPublicTestimonials() {
  try {
    const res = await publicFetch("/api/public/testimonials", { timeoutMs: 8000 });
    return Array.isArray(res?.response) ? res.response : [];
  } catch {
    return [];
  }
}
