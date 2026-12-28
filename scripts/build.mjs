import { execSync } from 'node:child_process';

// Workers Builds invokes the same package script for previews and production.
const command =
  process.env.WORKERS_CI === '1' ? 'opennextjs-cloudflare build' : 'next build';
execSync(command, { stdio: 'inherit' });
