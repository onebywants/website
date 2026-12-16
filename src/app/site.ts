import type { Metadata } from 'next';

export const siteOrigin = 'https://onebywants.com';
export const webTableQueryUrl = 'https://api.onebywants.com/api/web-table-query';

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
