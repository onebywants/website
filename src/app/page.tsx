import Link from 'next/link';

import { ApiIcon } from '@/components/ApiIcon';

import styles from './page.module.css';
import { apiOrigin, pageMetadata, publicApis, siteOrigin, type PublicApi } from './site';

export const metadata = pageMetadata(
  'home',
  'OneByWants | PriShare and APIs for AI agents',
  'Protect sensitive details in photos with PriShare. Explore OneByWants APIs for apps and AI agents with examples and OpenAPI documentation.',
);

const structuredData = (apis: PublicApi[]) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': siteOrigin + '/#organization',
      name: 'OneByWants',
      alternateName: '원바이원츠',
      url: siteOrigin + '/',
      logo: siteOrigin + '/brand/onebywants-symbol.svg',
    },
    {
      '@type': 'WebSite',
      name: 'OneByWants',
      url: siteOrigin + '/',
      publisher: { '@id': siteOrigin + '/#organization' },
      mentions: apis.map(({ name, description, url, version }) => ({
        '@type': 'WebAPI',
        name,
        description,
        url,
        documentation: { '@type': 'CreativeWork', url, version },
        provider: { '@id': siteOrigin + '/#organization' },
      })),
    },
  ],
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const principles = [
  {
    number: '01',
    title: 'Simple first',
    description: 'Start with a clear problem and solve it cleanly.',
  },
  {
    number: '02',
    title: 'Useful in real life',
    description: 'We focus on tools people can actually use.',
  },
  {
    number: '03',
    title: 'Built to last',
    description: 'Small products, but thoughtfully made.',
  },
];

export default async function HomePage() {
  const apis = await publicApis();
  const featured = apis.find(api => api.id === 'web-table-query');
  const orderedApis = featured ? [featured, ...apis.filter(api => api !== featured)] : apis;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(apis)).replace(/</g, '\\u003c'),
        }}
      />
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>INDEPENDENT SOFTWARE COMPANY</p>
            <h1 className={styles.headline}>
              One want
              <br />
              at a time.
            </h1>
            <p className={styles.heroDescription}>
              We make small, practical software products for real everyday needs
              — one clear problem at a time.
            </p>
            <Link className={styles.secondaryAction} href="/about">
              About OneByWants
            </Link>
          </div>
          <div className={styles.symbolAccent}>
            <img
              alt=""
              className={styles.heroSymbol}
              src={`${basePath}/brand/onebywants-symbol.svg`}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="products-heading" className={styles.products}>
        <div className={styles.productsInner}>
          <div className={styles.sectionHeading}>
            <h2 id="products-heading">Products</h2>
            <p>Software products by OneByWants.</p>
          </div>
          <Link
            aria-label="PriShare 자세히 보기"
            className={styles.productCard}
            href="/products/prishare"
          >
            <div className={styles.productCopy}>
              <h3>PriShare</h3>
              <p>
                Detect sensitive content on your photos and share a safer copy
                — without changing the original.
              </p>
              <span className={styles.productLink}>Learn more&nbsp; →</span>
            </div>
            <img
              alt=""
              className={styles.productMark}
              src={`${basePath}/brand/prishare-mark.svg`}
            />
          </Link>
          <Link className={styles.sectionLink} href="/products">All products&nbsp; →</Link>
        </div>
      </section>

      <section aria-labelledby="api-heading" className={styles.products}>
        <div className={styles.productsInner}>
          <div className={styles.sectionHeading}>
            <h2 id="api-heading">API</h2>
            <p>APIs for AI agents and applications.</p>
          </div>
          <div className={styles.apiGrid}>
            {orderedApis.map(api => (
              <a key={api.id} className={styles.productCard} href={api.url}>
                <div className={styles.productCopy}>
                  <h3>{api.name}</h3>
                  <p>{api.description}</p>
                  <span className={styles.productLink}>Read the API guide&nbsp; →</span>
                </div>
                <ApiIcon id={api.id} className={styles.productMark} />
              </a>
            ))}
          </div>
          <a className={styles.sectionLink} href={apiOrigin + '/'}>All APIs&nbsp; →</a>
        </div>
      </section>

      <section aria-labelledby="how-we-build-heading" className={styles.principles}>
        <div className={styles.principlesInner}>
          <h2 id="how-we-build-heading">How we build</h2>
          <div className={styles.principleGrid}>
            {principles.map((principle, index) => (
              <article className={styles.principle} key={principle.number}>
                <p
                  className={
                    index === 1 ? styles.principleNumberOrange : styles.principleNumber
                  }
                >
                  {principle.number}
                </p>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
