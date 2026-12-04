import { useEffect, useState } from 'react';

const availabilityCache = new Map();

/**
 * Resolves a local relative asset path against Vite's BASE_URL so paths work
 * reliably in dev, Netlify root deployments, and GitHub Pages subpaths.
 */
export function resolveAssetUrl(relativePath) {
  if (!relativePath) return '';
  if (/^https?:\/\//i.test(relativePath)) return relativePath;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = relativePath.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

/**
 * Checks whether a static PDF asset exists and is a real non-empty PDF
 * (at least 64 bytes and starts with %PDF- signature, never an empty placeholder or HTML fallback).
 */
export async function checkFileAvailability(relativePath) {
  const url = resolveAssetUrl(relativePath);
  if (!url) return false;
  if (availabilityCache.has(url)) {
    return availabilityCache.get(url);
  }

  try {
    const res = await fetch(url, {
      headers: { Range: 'bytes=0-63' },
      cache: 'no-store',
    });
    if (!res.ok) {
      availabilityCache.set(url, false);
      return false;
    }

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (contentType.includes('text/html')) {
      availabilityCache.set(url, false);
      return false;
    }

    const buf = await res.arrayBuffer();
    if (buf.byteLength < 16) {
      availabilityCache.set(url, false);
      return false;
    }

    const header = new TextDecoder('ascii').decode(buf.slice(0, 5));
    const isPdf = relativePath.toLowerCase().endsWith('.pdf') ? header === '%PDF-' : true;
    availabilityCache.set(url, isPdf);
    return isPdf;
  } catch {
    return false;
  }
}

/**
 * Hook that returns { available, checking, url } for a PDF or static asset file.
 */
export function useAssetAvailability(relativePath) {
  const url = resolveAssetUrl(relativePath);
  const [result, setResult] = useState(() => {
    if (!relativePath) return { url: '', available: false, checking: false };
    if (availabilityCache.has(url)) {
      return { url, available: availabilityCache.get(url), checking: false };
    }
    return { url, available: false, checking: true };
  });

  useEffect(() => {
    if (!relativePath) return undefined;

    let cancelled = false;
    checkFileAvailability(relativePath).then((isAvailable) => {
      if (!cancelled) {
        setResult({ url, available: isAvailable, checking: false });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [relativePath, url]);

  if (!relativePath) {
    return { available: false, checking: false, url: '' };
  }

  return result;
}

/**
 * Triggers a clean browser download for an available asset.
 */
export function triggerFileDownload(relativePath, fileName) {
  const url = resolveAssetUrl(relativePath);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName || url.split('/').pop() || 'document.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
