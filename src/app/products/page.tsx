import Link from 'next/link';
import { Fragment } from 'react';

import { pageMetadata, publicApis } from '@/app/site';
import { TableIcon } from '@/components/TableIcon';

import styles from './page.module.css';

export const metadata = pageMetadata(
  'products',
  'Products and APIs',
  'Explore PriShare for Android and the complete list of OneByWants APIs. Read Markdown quick starts and OpenAPI schemas for each service.',
);

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default async function ProductsPage() {
  const apis = await publicApis();
  return <>
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <p className={styles.kicker}>PRODUCTS</p>
        <h1>Small software.<br />Clear purpose.</h1>
        <p className={styles.introduction}>
          Focused products built around everyday needs — each designed to do one job well.
        </p>
      </div>
    </section>

    <section className={styles.products} aria-label="OneByWants 제품">
      <div className={styles.productsInner}>
        <div className={styles.divider} />
        <article className={styles.productRow}>
          <p className={styles.productNumber}>01</p>
          <img
            alt=""
            className={styles.productMark}
            src={`${basePath}/brand/prishare-mark.svg`}
          />
          <div className={styles.productCopy}>
            <div className={styles.productTitle}>
              <h2>PriShare</h2>
              <span>In development</span>
            </div>
            <p>
              Privacy-first photo sharing for everyday use. Detect sensitive areas on-device and share safer copies without changing the original.
            </p>
            <ul className={styles.productMeta} aria-label="PriShare product details">
              <li>Privacy</li>
              <li>On-device</li>
              <li>Android</li>
            </ul>
          </div>
          <Link className={styles.productLink} href="/products/prishare">
            View PriShare&nbsp; →
          </Link>
        </article>
        {apis.map((api, index) => (
          <Fragment key={api.id}>
            <div className={styles.divider} />
            <article className={styles.productRow}>
              <p className={styles.productNumber}>{String(index + 2).padStart(2, '0')}</p>
              {api.id === 'web-table-query' ? (
                <TableIcon className={styles.productMark} />
              ) : (
                <span className={styles.apiMark} aria-hidden="true">{'{ }'}</span>
              )}
              <div className={styles.productCopy}>
                <div className={styles.productTitle}>
                  <h2>{api.name}</h2>
                  <span>REST API</span>
                </div>
                <p>
                  {api.description}
                  {api.id === 'web-table-query' && ' Filter rows, sort values or request a sum or average as JSON.'}
                </p>
                <ul className={styles.resources} aria-label={api.name + ' resources'}>
                  <li><a href={api.url + '.md'}>Markdown quick start</a></li>
                  <li><a href={api.url + '/openapi.json'}>OpenAPI 3.1</a></li>
                </ul>
              </div>
              <a className={styles.productLink} href={api.url} aria-label={api.name + ' API documentation'}>
                API documentation&nbsp; →
              </a>
            </article>
          </Fragment>
        ))}
        <div className={styles.divider} />
        <div className={styles.futureNote}>
          <p>More products will appear here as they are ready.</p>
          <p>One want at a time.</p>
        </div>
      </div>
    </section>
  </>;
}
