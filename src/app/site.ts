import type { Metadata } from 'next';

export const siteOrigin = 'https://onebywants.com';
export const apiOrigin = 'https://api.onebywants.com';

export type PublicApi = {
  id: string;
  name: string;
  description: string;
  version: string;
  url: string;
};

// Build static links only from a complete public catalog. A failed build leaves the last site live.
export async function publicApis(): Promise<PublicApi[]> {
  const snapshot = process.env.PUBLIC_API_SNAPSHOT;
  return snapshot ? JSON.parse(snapshot) : loadPublicApis();
}

export async function loadPublicApis(): Promise<PublicApi[]> {
  const base = process.env.LOCAL_API_ORIGIN || apiOrigin;
  if (base !== apiOrigin && !/^http:\/\/127\.0\.0\.1:\d{1,5}$/.test(base)) {
    throw new Error('LOCAL_API_ORIGIN must point to a local development server');
  }
  const response = await fetch(base + '/v1/services', {
    redirect: 'error',
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok || response.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    throw new Error('Cannot read the public API catalog (HTTP ' + response.status + ')');
  }
  const { data } = await response.json();
  if (!Array.isArray(data)) throw new Error('Invalid API catalog');
  const ids = new Set<string>();
  const apis: PublicApi[] = [];
  for (const { id, lifecycle, name, description, version } of data) {
    if (typeof id !== 'string' || id.length > 64 || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id) ||
        ids.has(id) || !['active', 'example', 'deprecated'].includes(lifecycle)) {
      throw new Error('Invalid or duplicate API catalog entry');
    }
    ids.add(id);
    if (lifecycle !== 'active') continue;
    if (typeof name !== 'string' || !name.trim() || typeof description !== 'string' ||
        !description.trim() || typeof version !== 'string' || !/^\d+\.\d+\.\d+$/.test(version)) {
      throw new Error('Invalid public metadata for ' + id);
    }
    apis.push({ id, name, description, version, url: apiOrigin + '/api/' + id });
  }
  if (!apis.length) throw new Error('No active APIs in the catalog');
  return apis.sort((a, b) => a.id.localeCompare(b.id, 'en'));
}

export const pagePaths = {
  home: '/',
  products: '/products/',
  priShare: '/products/prishare/',
  privacy: '/privacy/prishare/',
  about: '/about/',
  contact: '/contact/',
};

export function pageMetadata(
  page: keyof typeof pagePaths,
  title: string,
  description: string,
): Metadata {
  const url = siteOrigin + pagePaths[page];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: 'OneByWants',
      title,
      description,
      url,
      images: [{ url: siteOrigin + '/brand/onebywants-symbol.svg', alt: 'OneByWants' }],
    },
  };
}
