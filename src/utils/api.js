/**
 * Smart API Fetch helper
 * Uses same-origin `/api/...` by default (production & proxied Vite dev).
 * If running on a local Vite dev port whose proxy wasn't restarted yet (returning non-JSON 404/500),
 * automatically retries against the local Express backend on http://localhost:5000.
 */
export async function apiFetch(path, options = {}) {
  const isLocalAltPort =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') &&
    window.location.port !== '5000' &&
    window.location.port !== '5174';

  try {
    const res = await fetch(path, options);
    const contentType = res.headers.get('content-type') || '';
    if (
      isLocalAltPort &&
      (res.status === 404 || res.status >= 500) &&
      !contentType.includes('application/json')
    ) {
      return await fetch(`http://localhost:5000${path}`, options);
    }
    return res;
  } catch (err) {
    if (isLocalAltPort) {
      return await fetch(`http://localhost:5000${path}`, options);
    }
    throw err;
  }
}
