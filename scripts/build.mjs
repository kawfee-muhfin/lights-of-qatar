import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const srcPath = resolve(rootDir, 'index.html');
const distDir = resolve(rootDir, 'dist');
const outPath = resolve(distDir, 'index.html');

const html = readFileSync(srcPath, 'utf8');

// Production preflight checks
const requiredGenerators = ['sampleCornicheTier', 'sampleMinaPortTier', 'sampleMiaParkTier', 'sampleNmoqTier'];
for (const fn of requiredGenerators) {
  if (!html.includes(`function ${fn}(`)) {
    throw new Error(`Missing streetlight particle generator: ${fn}`);
  }
}

const forbiddenPatterns = [
  { label: 'Local file URL', re: /file:\/\//i },
  { label: 'Localhost URL', re: /https?:\/\/(?:localhost|127\.0\.0\.1)/i },
  { label: 'Temporary VM path', re: /\/working_dir\/|user_uploaded_files\//i },
  { label: 'Console statement', re: /console\.(?:log|debug|warn|error)\s*\(/ },
  { label: 'Potential API key', re: /AIza[0-9A-Za-z\-_]{35}|sk-[0-9A-Za-z]{20,}/ }
];

for (const check of forbiddenPatterns) {
  if (check.re.test(html)) {
    throw new Error(`Production audit failed: detected ${check.label}`);
  }
}

const customAttrs = [...html.matchAll(/attribute\s+\w+\s+(\w+);/g)].map((m) => m[1]);
const totalAttrs = customAttrs.length + 1; // + built-in position
if (totalAttrs > 16) {
  throw new Error(`WebGL1 attribute limit exceeded: ${totalAttrs}/16`);
}

mkdirSync(distDir, { recursive: true });
writeFileSync(outPath, html, 'utf8');

const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Build succeeded: dist/index.html (${kb} KB)`);
console.log(`Verified 4 streetlight designs (${requiredGenerators.length}/4) & ${totalAttrs}/16 WebGL vertex attributes.`);
