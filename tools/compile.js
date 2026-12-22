// Used by build.py: compile the bundle's scripts into one file, printed to stdout.
//   node tools/compile.js parts.json      parts = [{jsx, code}] in page order
// Babel and lucide come out of the bundle itself, so there is nothing to install.
const fs = require("fs");
const load = (code) => { const m = { exports: {} }; new Function("module", "exports", code)(m, m.exports); return m.exports; };
const parts = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const isBabel = (p) => !p.jsx && /\bBabel\s*=\s*\{\}/.test(p.code.slice(0, 600));
const isLucide = (p) => !p.jsx && /@license lucide/.test(p.code.slice(0, 200));
const Babel = load(parts.find(isBabel).code), lucide = load(parts.find(isLucide).code);

// every icon whose kebab-case name appears as a string in the site's own code
const own = parts.filter((p) => p.jsx || /@ds-bundle/.test(p.code.slice(0, 200))).map((p) => p.code).join("\n");
const icons = {};
for (const [, name] of own.matchAll(/["'`]([a-z][a-z0-9]*(?:-[a-z0-9]+)*)["'`]/g)) {
  const key = name.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
  if (lucide.icons[key]) icons[name] = lucide.icons[key];
}
// same job as lucide.createIcons(): swap each <i data-lucide> for its svg
const mini = `window.lucide={createIcons(){const I=${JSON.stringify(icons)},N="http://www.w3.org/2000/svg";
document.querySelectorAll("[data-lucide]").forEach(e=>{const n=e.getAttribute("data-lucide"),d=I[n];if(!d||e.tagName==="svg")return;
const s=document.createElementNS(N,"svg"),A={xmlns:N,width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"};
for(const k in A)s.setAttribute(k,A[k]);for(const a of e.attributes)s.setAttribute(a.name,a.value);
s.setAttribute("class",("lucide lucide-"+n+" "+(e.getAttribute("class")||"")).trim());
d.forEach(([t,a])=>{const c=document.createElementNS(N,t);for(const k in a)c.setAttribute(k,a[k]);s.appendChild(c)});e.replaceWith(s)})}};`;

const minify = (code, presets) => Babel.transform(code, { presets, minified: true, comments: false, compact: true, sourceType: "script" }).code;
// The JSX gets Babel's plain "env", as in the browser before: ServiceDeck reads a const above
// its declaration, which only works once const has become var.
const env = ["env", { targets: { safari: "14", chrome: "87" }, modules: false }];
process.stdout.write(parts.filter((p) => !isBabel(p)).map((p) =>
  isLucide(p) ? minify(mini, [env])
    : p.jsx ? minify(`(function(){${p.code}\n})();`, ["env", "react"])    // own scope: each file declares NS, R, …
      : /@license React/.test(p.code) ? p.code
        : minify(p.code, [env])).join("\n;") + "\n");
