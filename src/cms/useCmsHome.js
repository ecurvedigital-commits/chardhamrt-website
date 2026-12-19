import { useEffect, useState } from 'react';

export const CMS_URL = (import.meta.env.VITE_CMS_URL || '').replace(/\/$/, '');
const API_KEY = import.meta.env.VITE_CMS_API_KEY || '';
const CACHE_KEY = 'cdrt-cms-home-cache';

let cachedData = null;
let inflightPromise = null;
const listeners = new Set();

function readStorageCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeStorageCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable */
  }
}

function notify(data) {
  for (const fn of listeners) {
    fn(data);
  }
}

export function isRealCmsMedia(url) {
  return Boolean(
    url &&
      typeof url === 'string' &&
      (url.startsWith('/uploads/') ||
        url.startsWith('http://') ||
        url.startsWith('https://') ||
        url.startsWith('data:'))
  );
}

export function formatDuration(duration, compact = false) {
  if (!duration) return '';
  if (typeof duration === 'string') return duration;
  if (typeof duration === 'object') {
    const days = duration.days ?? '';
    const nights = duration.nights ?? '';
    if (compact) {
      if (nights && days) return `${nights}N | ${days}D`;
      if (days) return `${days}D`;
      if (nights) return `${nights}N`;
      return '';
    }
    if (days && nights) return `${days} Days / ${nights} Nights`;
    if (days) return `${days} Days`;
    if (nights) return `${nights} Nights`;
  }
  return '';
}

export function resolveCmsMedia(url) {
  if (!url || typeof url !== 'string') return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/uploads/')) {
    return `${CMS_URL}${url}`;
  }
  if (url.startsWith('/')) {
    return url;
  }
  return `/${url}`;
}

export function fetchCmsHome() {
  if (!CMS_URL || !API_KEY) return Promise.resolve(null);
  if (inflightPromise) return inflightPromise;

  inflightPromise = fetch(`${CMS_URL}/api/public/home`, {
    headers: { 'x-api-key': API_KEY },
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((json) => {
      if (json?.data) {
        cachedData = json.data;
        writeStorageCache(json.data);
        notify(json.data);
        return json.data;
      }
      return cachedData;
    })
    .catch(() => cachedData)
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}

/**
 * Shared hook returning the live `/api/public/home` payload from the CMS.
 * Deduplicates network calls so the entire website makes ONE request.
 */
export function useCmsHome() {
  const [data, setData] = useState(() => cachedData || readStorageCache());

  useEffect(() => {
    let active = true;
    const onUpdate = (next) => {
      if (active) setData(next);
    };
    listeners.add(onUpdate);

    fetchCmsHome().then((fresh) => {
      if (active && fresh) setData(fresh);
    });

    return () => {
      active = false;
      listeners.delete(onUpdate);
    };
  }, []);

  return data;
}
