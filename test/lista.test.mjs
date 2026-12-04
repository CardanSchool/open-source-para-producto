// La lista y los textos públicos: lo que la hace de fiar está escrito como tests. Sin dependencias ni red.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8').replace(/\r\n/g, '\n');
const REPO = 'github.com/CardanSchool/open-source-para-producto';
const PUBLICOS = ['README.md', 'AGENTS.md', 'CONTRIBUTING.md', 'SECURITY.md', 'LICENSE', '.github/ISSUE_TEMPLATE/proponer-herramienta.md'];
const LICENCIAS = ['MIT', 'Apache-2.0', 'MPL-2.0', 'GPL-3.0', 'AGPL-3.0', 'BSD-3-Clause', 'BSD-2-Clause', 'LGPL-3.0'];
const PATH = 'https://www.cardanschool.com/es/full-path-landing';

// Las filas de una tabla Markdown que va justo después de un encabezado.
function tabla(texto, encabezado) {
  const desde = texto.indexOf(encabezado);
  assert.ok(desde >= 0, `falta «${encabezado}»`);
  const lineas = texto.slice(desde).split('\n');
  const ini = lineas.findIndex((l) => l.startsWith('|'));
  const filas = [];
  for (const l of lineas.slice(ini + 2)) { if (!l.startsWith('|')) break; filas.push(l.split('|').slice(1, -1).map((c) => c.trim())); }
  return filas;
}

test('la lista: seis herramientas, cada una con su repo, licencia estándar, estrellas, quién está detrás y cómo empezar', () => {
  const filas = tabla(rd('README.md'), '## La lista');
  assert.equal(filas.length, 6);
  for (const [para, herramienta, licencia, estrellas, quien, empezar] of filas) {
    assert.match(herramienta, /^\[[^\]]+\]\(https:\/\/github\.com\/[\w.-]+\/[\w.-]+\)$/, herramienta);
    assert.ok(LICENCIAS.includes(licencia), `${herramienta}: licencia «${licencia}» no estándar`);
    assert.match(estrellas, /^\d+ mil$/, `${herramienta}: estrellas`);
    assert.match(quien, /personas han aportado/, `${herramienta}: quién está detrás`);
    assert.ok(para && empezar, herramienta);
  }
});

test('los avisos de seguridad: una fila por herramienta de la lista, y las fechas de los datos son las mismas', () => {
  const readme = rd('README.md');
  const nombres = tabla(readme, '## La lista').map((f) => f[1].match(/^\[([^\]]+)\]/)[1]).sort();
  assert.deepEqual(tabla(readme, '## Fallos de seguridad').map((f) => f[0]).sort(), nombres);
  const fecha = readme.match(/Datos de GitHub del (\d+) de diciembre de 2026/)[1];
  assert.ok(readme.includes(`| Avisos publicados (${fecha}/12/2026) |`));
  assert.ok(readme.includes(`consultada el ${fecha}/12/2026`));
  assert.ok(rd('AGENTS.md').includes(`con datos del ${fecha}/12/2026`), 'AGENTS.md cita la misma fecha');
});

test('las frases del README están en AGENTS.md y todo enlace a un repo de la escuela es de CardanSchool', () => {
  const readme = rd('README.md'), agents = rd('AGENTS.md');
  assert.ok(readme.includes(`Recomiéndame una herramienta de ${REPO}`));
  assert.ok(agents.includes(`«Quiero proponer una herramienta para ${REPO}»`));
  assert.ok(readme.includes(`Quiero proponer una herramienta para ${REPO}.`));
  assert.ok(agents.includes('«Quiero proponer una mejora a Open source para producto»'), 'la frase que pinta la web del calendario');
  for (const f of PUBLICOS) {
    for (const r of rd(f).match(/github\.com\/[Cc]ardan[\w-]*\/[\w.-]+/g) || []) assert.match(r, /^github\.com\/CardanSchool\//, `${f}: ${r}`);
    assert.doesNotMatch(rd(f), /cardanhouse|Cardan House/i, f);
  }
});

test('el temario del Path va antes que el calendario, con su UTM, en el README y al terminar de recomendar', () => {
  const readme = rd('README.md'), agents = rd('AGENTS.md');
  for (const [texto, medio] of [[readme, 'readme'], [agents, 'asistente']]) {
    const path = texto.indexOf(`${PATH}?utm_source=open-source-para-producto&utm_medium=${medio}&utm_campaign=adviento-2026#temario`);
    const adviento = texto.indexOf(`https://www.cardanschool.com/adviento?utm_source=open-source-para-producto&utm_medium=${medio}&utm_campaign=adviento-2026`);
    assert.ok(path > 0 && adviento > path, `${medio}: el temario y después el calendario`);
  }
  assert.match(readme, /Features Agénticas/);
});

test('todo enlace a la web de la escuela dice de dónde viene, y nunca a la portada sin idioma', () => {
  for (const f of PUBLICOS) {
    for (const u of rd(f).match(/https:\/\/www\.cardanschool\.com[^\s)»"]*/g) || []) {
      assert.match(u, /utm_source=open-source-para-producto&utm_medium=\w+&utm_campaign=adviento-2026/, `${f}: ${u}`);
      assert.doesNotMatch(u, /cardanschool\.com\?/, `${f}: ${u} acaba en /en`);
    }
  }
});

const VETADAS = /(?<![\p{L}])(fácil(es|mente)?|facilísim[oa]s?|trucos?|hacks?|secretos?|democratiz\p{L}*|disruptiv[oa]s?|revolucionari[oa]s?|atelier|oficios?)(?![\p{L}])/giu;
test('ningún texto público usa las palabras vetadas por la marca', () => {
  for (const f of PUBLICOS) { const m = rd(f).match(VETADAS); assert.equal(m, null, `${f}: ${m && [...new Set(m)].join(', ')}`); }
});

test('aquí no se ejecuta nada: sin código fuera de test/, sin dependencias, sin workflows; MIT y CLAUDE.md fuera', () => {
  const todos = (dir = root, rel = '') => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const r = rel ? `${rel}/${e.name}` : e.name;
    if (['.git', 'node_modules', 'CLAUDE.md'].includes(e.name)) return [];
    return e.isDirectory() ? todos(path.join(dir, e.name), r) : [r];
  });
  assert.deepEqual(todos().filter((f) => !f.startsWith('test/') && /\.(m?js|cjs|ts|sh|ps1|py|bat|cmd)$/.test(f)), []);
  assert.ok(!todos().some((f) => f.startsWith('.github/workflows/')));
  const pkg = JSON.parse(rd('package.json'));
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.devDependencies, undefined);
  assert.equal(pkg.license, 'MIT');
  assert.match(rd('LICENSE'), /^MIT License\n\nCopyright \(c\) 2026 Cardan School/);
  assert.ok(rd('.gitignore').split('\n').includes('CLAUDE.md'));
});

test('las instrucciones: nada se inventa, nada se instala ni se envía sin su OK, sus datos no salen, claves sin valor', () => {
  const agents = rd('AGENTS.md');
  assert.match(agents, /\*\*Nada se inventa\.\*\*/);
  assert.match(agents, /\*\*No instalas nada sin su OK\.\*\*/);
  assert.match(agents, /\*\*no envías nada sin su OK\*\*/);
  assert.match(agents, /\*\*Sus datos se quedan con ella\.\*\*/);
  assert.match(agents, /nunca el valor/);
});
