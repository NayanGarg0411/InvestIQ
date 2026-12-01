// ============================================================
// InvestIQ — API Service Abstraction
// ============================================================
// Fetches real-time market data from the FastAPI backend (Yahoo Finance + DB).
// Gracefully falls back to offline data only if backend is unreachable.
// ============================================================

export const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function apiGet<T>(endpoint: string, fallback: T): Promise<T> {
  try {
    const url = endpoint.startsWith('http') ? endpoint : `${API_BASE}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      cache: 'no-store'
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      console.warn(`API returned ${response.status} for ${url}, falling back`);
      return fallback;
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn(`API call failed for ${endpoint}, using fallback data:`, error);
    return fallback;
  }
}

export async function apiPost<T>(endpoint: string, body: unknown, fallback: T): Promise<T> {
  try {
    const url = endpoint.startsWith('http') ? endpoint : `${API_BASE}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      console.warn(`API returned ${response.status} for ${url}, falling back`);
      return fallback;
    }
    return await response.json();
  } catch (error) {
    console.warn(`API call failed for ${endpoint}, using fallback data:`, error);
    return fallback;
  }
}
