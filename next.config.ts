import type { NextConfig } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';

import { loadPublicApis } from './src/app/site';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default async function nextConfig(phase: string): Promise<NextConfig> {
  // Next loads the config again in child processes. Share this build's public catalog with them.
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.PUBLIC_API_SNAPSHOT) {
    process.env.PUBLIC_API_SNAPSHOT = JSON.stringify(await loadPublicApis());
  }
  return {
    basePath,
    output: 'export',
    trailingSlash: true,
  };
}
