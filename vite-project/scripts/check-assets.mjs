// Verifica que cada asset local referenciado por el código React exista en
// public/ con el case exacto (Linux distingue mayúsculas; Windows no).
// Sin dependencias: node scripts/check-assets.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'src');
const publicDir = path.join(root, 'public');

const refs = new Set();
const assetPattern = /\/(?:images|Boletinespdf)\/[^"'`)\s]+/g;

function collectFiles(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return collectFiles(full, exts);
    // exts vacío = todos los archivos
    return !exts.length || exts.includes(path.extname(e.name)) ? [full] : [];
  });
}

// 1) Literales en JSX/JS de src (páginas, componentes, datos auxiliares).
//    Los template literals dinámicos (${...}) se resuelven aparte.
for (const file of collectFiles(srcDir, ['.jsx', '.js'])) {
  const text = fs.readFileSync(file, 'utf8');
  for (const match of text.matchAll(assetPattern)) {
    if (!match[0].includes('${')) refs.add(match[0]);
  }
}

// 2) Strings en los JSON editoriales (data/*.json), recursivamente.
function walkJson(value) {
  if (typeof value === 'string') {
    if (/^\/(?:images|Boletinespdf)\//.test(value)) refs.add(value);
  } else if (Array.isArray(value)) {
    value.forEach(walkJson);
  } else if (value && typeof value === 'object') {
    // imageBasePath es un directorio base, no un archivo publicado.
    for (const [key, v] of Object.entries(value)) {
      if (key !== 'imageBasePath') walkJson(v);
    }
  }
}
for (const file of collectFiles(path.join(srcDir, 'data'), ['.json'])) {
  walkJson(JSON.parse(fs.readFileSync(file, 'utf8')));
}

// 3) Referencias construidas con template literals conocidas:
//    /images/aliados/${name}.png a partir del array ALLIES de HomePage.
const home = path.join(srcDir, 'pages', 'HomePage.jsx');
if (fs.existsSync(home)) {
  const text = fs.readFileSync(home, 'utf8');
  const allies = text.match(/const ALLIES = \[([^\]]+)\]/);
  if (allies) {
    for (const m of allies[1].matchAll(/"([^"]+)"/g)) {
      refs.add(`/images/aliados/${m[1]}.png`);
    }
  }
}
//    /images/Fotos_diplomados/<folder>/<file> desde diplomados.json.
const diplFile = path.join(srcDir, 'data', 'diplomados.json');
if (fs.existsSync(diplFile)) {
  const data = JSON.parse(fs.readFileSync(diplFile, 'utf8'));
  for (const d of Object.values(data.diplomados)) {
    for (const f of d.files) refs.add(`${data.imageBasePath}/${d.folder}/${f}`);
  }
}
//    /Boletinespdf/<file> desde boletines.json.
const bulletinFile = path.join(srcDir, 'data', 'boletines.json');
if (fs.existsSync(bulletinFile)) {
  const data = JSON.parse(fs.readFileSync(bulletinFile, 'utf8'));
  for (const bulletin of data.boletines) refs.add(`/Boletinespdf/${bulletin.file}`);
}

// Mapa de archivos publicados: ruta relativa exacta y minúsculas.
const actual = new Map();
const actualLower = new Map();
for (const file of collectFiles(publicDir, [])) {
  const rel = '/' + path.relative(publicDir, file).split(path.sep).join('/');
  actual.set(rel, true);
  actualLower.set(rel.toLowerCase(), rel);
}

const errors = [];
for (const ref of refs) {
  const clean = decodeURIComponent(ref);
  if (actual.has(clean)) continue;
  const caseHit = actualLower.get(clean.toLowerCase());
  errors.push(caseHit
    ? `CASE distinto: ${clean} (en disco: ${caseHit})`
    : `FALTA: ${clean}`);
}

if (errors.length) {
  console.error('Referencias de assets rotas:\n' + errors.map((e) => '  ' + e).join('\n'));
  process.exit(1);
}
console.log(`OK: ${refs.size} referencias de assets verificadas en public/.`);
