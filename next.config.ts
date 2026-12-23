import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // Keep tracing scoped to this standalone project, not a parent folder.
  outputFileTracingRoot: path.resolve(process.cwd()),
  // The Playwright development server uses this local origin.
  allowedDevOrigins: ['127.0.0.1'],
};

export default nextConfig;
