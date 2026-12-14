import { execSync } from 'node:child_process';

try {
  execSync('pkill -f "next dev" || true', { stdio: 'ignore', shell: true });
} catch {
  /* ignore */
}