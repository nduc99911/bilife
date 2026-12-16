import { execSync } from 'node:child_process';
import { existsSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = process.cwd();
const distDir = resolve(rootDir, 'dist');

if (!existsSync(distDir)) {
  console.error('Error: dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

const remoteUrl = execSync('git remote get-url origin', { cwd: rootDir, encoding: 'utf8' }).trim();

// Bypass Jekyll on GitHub Pages for instant static asset serving
writeFileSync(resolve(distDir, '.nojekyll'), '');

const distGit = resolve(distDir, '.git');
if (existsSync(distGit)) {
  rmSync(distGit, { recursive: true, force: true });
}

try {
  execSync('git init', { cwd: distDir, stdio: 'inherit' });
  execSync('git config user.name "nduc99911"', { cwd: distDir, stdio: 'inherit' });
  execSync('git config user.email "nduc99911@users.noreply.github.com"', {
    cwd: distDir,
    stdio: 'inherit',
  });
  execSync('git checkout -B gh-pages', { cwd: distDir, stdio: 'inherit' });
  execSync('git add -A', { cwd: distDir, stdio: 'inherit' });
  execSync('git commit -m "Deploy BiLife Complete v2.0 PWA to GitHub Pages"', {
    cwd: distDir,
    stdio: 'inherit',
  });
  execSync(`git push -f "${remoteUrl}" gh-pages:gh-pages`, { cwd: distDir, stdio: 'inherit' });
  console.log('Successfully deployed dist/ to gh-pages branch!');
} finally {
  if (existsSync(distGit)) {
    rmSync(distGit, { recursive: true, force: true });
  }
}
