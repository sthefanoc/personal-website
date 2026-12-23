import { defineCloudflareConfig } from '@opennextjs/cloudflare';

export default {
  ...defineCloudflareConfig(),
  // Invoke Next directly so the adapter never calls the build dispatcher again.
  buildCommand: 'pnpm exec next build',
};
