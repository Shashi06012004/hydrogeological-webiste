const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

export class ApiClientError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("gw_admin_token");
  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(!isFormData ? { "Content-Type": "application/json" } : {}),
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: "include",
    headers,
  });

  const payload = await response.json().catch(() => ({
    success: false,
    message: "Invalid server response",
  }));

  if (!response.ok) {
    throw new ApiClientError(response.status, payload.message || "Request failed", payload.details);
  }

  return payload;
}

export function resolveMediaUrl(url) {
  if (!url) return "";
  if (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("/placeholders/") ||
    url.startsWith("/images/")
  ) {
    return url;
  }
  if (url.startsWith("/uploads/")) {
    const base = API_BASE.replace(/\/api\/?$/, "");
    return base ? `${base}${url}` : url;
  }
  return url;
}
