export const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

type FetchOptions = RequestInit & { query?: Record<string, any> };

async function apiFetch(path: string, options: FetchOptions = {}) {
  try {
    const url = new URL(path, API_BASE);
    if (options.query) {
      Object.entries(options.query).forEach(([k, v]) => {
        if (v !== undefined && v !== null) url.searchParams.append(k, String(v));
      });
    }

    const res = await fetch(url.toString(), {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });

    const text = await res.text();
    const data = text ? JSON.parse(text) : null;

    if (!res.ok) {
      const err = new Error(data?.message || res.statusText || 'API error');
      throw err;
    }

    return data;
  } catch (error) {
    // Silently fail and return null when backend is not available
    console.warn('API call failed (backend not available):', path);
    return null;
  }
}

export type Topic = {
  id: string | number;
  title: string;
  author: string;
  category: string;
  replies?: number;
  views?: number;
  likes?: number;
  lastReply?: string;
  excerpt?: string;
};

export async function fetchTopics(page = 1, limit = 8) {
  // expects { data: Topic[], total, page, limit } or plain Topic[]
  const res = await apiFetch('/forum', { method: 'GET', query: { page, limit } });
  if (Array.isArray(res)) return { data: res, total: res.length, page, limit };
  return res;
}

export async function createTopic(payload: Partial<Topic>) {
  return apiFetch('/forum', { method: 'POST', body: JSON.stringify(payload) });
}

export async function likeTopic(id: string | number) {
  return apiFetch(`/forum/${id}/like`, { method: 'POST' });
}

// Articles / News
export type Article = {
  id: string | number;
  category?: string;
  title: string;
  excerpt?: string;
  date?: string;
  readTime?: string;
};

export async function fetchArticles(page = 1, limit = 12) {
  const res = await apiFetch('/articles', { method: 'GET', query: { page, limit } });
  if (Array.isArray(res)) return { data: res, total: res.length, page, limit };
  return res;
}

// Edukasi modules
export type Module = {
  id?: string | number;
  title: string;
  description?: string;
  topics?: string[];
  image?: string;
  link?: string;
};

export async function fetchModules() {
  const res = await apiFetch('/edukasi', { method: 'GET' });
  if (Array.isArray(res)) return { data: res };
  return res;
}

// Contact
export async function submitContact(payload: { name: string; email: string; subject: string; message: string }) {
  return apiFetch('/kontak', { method: 'POST', body: JSON.stringify(payload) });
}
