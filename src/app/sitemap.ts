import type { MetadataRoute } from 'next';

import { pagePaths, siteOrigin } from './site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pagePaths).map((path) => ({ url: siteOrigin + path }));
}
