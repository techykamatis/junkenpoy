// Builds index.html, assets/app.js and assets/img/ from src/.
//   npm install && npm run build
import { build, transform } from 'esbuild';
import sharp from 'sharp';
import * as lucide from 'lucide';
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';

const read = (f) => readFile(f, 'utf8');
const hash = (b) => createHash('sha256').update(b).digest('hex').slice(0, 8);

// Photos: same pixels, WebP. The logo and hands are line art, so they stay lossless.
await mkdir('assets/img', { recursive: true });
const used = {};
const sources = ['Header', 'Hero', 'Sections', 'Contact', 'Footer', 'Site'].map((n) => `src/${n}.jsx`);
const code = (await Promise.all([...sources, 'src/design-system.js'].map(read))).join('\n');
for (const f of (await readdir('src/images')).sort()) {
  const [id, ext] = f.split('.');
  if (!new RegExp(`\\b${id}\\b`).test(code)) continue; // kept in src/, not shipped
  const buf = await sharp(`src/images/${f}`).rotate()
    .webp(ext === 'png' ? { lossless: true, effort: 6 } : { quality: 78, effort: 6 }).toBuffer();
  await writeFile(`assets/img/${id}.webp`, buf);
  used[id] = `/assets/img/${id}.webp?v=${hash(buf)}`;
}

// Icons: only the ones the components name.
const pascal = (s) => s.replace(/(^|-)([a-z0-9])/g, (_, _d, c) => c.toUpperCase());
const icons = [...new Set([...code.matchAll(/['"]([a-z][a-z0-9]*(?:-[a-z0-9]+)*)['"]/g)].map((m) => pascal(m[1])))]
  .filter((n) => n !== 'Icons' && Array.isArray(lucide[n])).sort();
const iconJs = (await build({
  stdin: { contents: `import { createIcons, ${icons.join(', ')} } from 'lucide';
window.lucide = { createIcons: () => createIcons({ icons: { ${icons.join(', ')} } }) };`, resolveDir: '.' },
  bundle: true, minify: true, write: false, format: 'iife', target: 'es2019',
})).outputFiles[0].text;

// Each component file keeps its own scope and shares through window.KIT, as before.
const jsx = await Promise.all([...sources, 'src/mount.js'].map(async (f) =>
  (await transform(await read(f), { loader: 'jsx', minify: true, format: 'iife', target: 'es2019' })).code));
const ds = (await transform(await read('src/design-system.js'), { minify: true, target: 'es2019' })).code;
const app = [await read('src/vendor/react.js'), await read('src/vendor/react-dom.js'), iconJs,
  `window.__resources=${JSON.stringify(used)};`, ds, ...jsx].join('\n;');
await writeFile('assets/app.js', app);

const css = (await transform(await read('src/site.css'), { loader: 'css', minify: true })).code.trim();
const html = (await read('src/index.html'))
  .replace('{{css}}', () => css)
  .replace('{{app}}', `/assets/app.js?v=${hash(app)}`)
  .replace(/\{\{img:(\w+)\}\}/g, (_, id) => { if (!used[id]) throw new Error(`no image ${id}`); return used[id]; });
await writeFile('index.html', html);
console.log(`index.html ${html.length}B, app.js ${app.length}B, ${Object.keys(used).length} images, icons: ${icons.join(' ')}`);
