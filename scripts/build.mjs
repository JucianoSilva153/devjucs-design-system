// Gera css/tokens.css, css/tailwind.css, css/devjucs.css e index.html a partir de tokens.json.
// `node scripts/build.mjs --check` falha se os ficheiros gerados estiverem desactualizados.
import { readFileSync, writeFileSync } from 'node:fs';
import { page } from './page.mjs';

const at = (path) => new URL(`../${path}`, import.meta.url);
const read = (path) => readFileSync(at(path), 'utf8').replaceAll('\r\n', '\n');

const tokens = JSON.parse(read('tokens.json'));
const [base, ...others] = tokens.color.themes;
const line = (name, value) => `  --${name}: ${value};`;
const colors = (theme) =>
  tokens.color.tokens.map(({ name, value }) => line(name, value[theme] ?? value[base.id]));
const sizes = ['spacing', 'radius', 'duration', 'easing'].flatMap((family) =>
  tokens[family].tokens.map(({ name, value }) => line(name, value)),
);
const families = Object.entries(tokens.type.families).map(([key, value]) =>
  line(`font-${key}`, value),
);
const styles = tokens.type.groups.flatMap((group) =>
  group.styles.map(
    (style) =>
      `.${style.name} {\n  font: ${style.fontWeight} ${style.fontSize}/${style.lineHeight} var(--font-${group.family});\n}`,
  ),
);
const faces = tokens.type.fonts.map(
  ({ family, file, weight }) =>
    `@font-face {\n  font-family: '${family}';\n  font-weight: ${weight};\n  font-display: swap;\n  src: url('../${file}') format('woff2');\n}`,
);
const note = '/* Gerado por scripts/build.mjs a partir de tokens.json. Não editar à mão. */';

const tokensCss = [
  note,
  ...faces,
  `:root,\n[data-theme='${base.id}'] {\n${colors(base.id).join('\n')}\n}`,
  ...others.map(
    ({ id }) => `[data-theme='${id}'] {\n  color-scheme: dark;\n${colors(id).join('\n')}\n}`,
  ),
  `:root {\n${[...sizes, ...families].join('\n')}\n}`,
  ...styles,
].join('\n\n');

// Tailwind 4: dá nomes às utilidades (bg-primary, text-label, font-display) sem repetir valores.
const tailwindCss = [
  note,
  `@theme inline reference {\n${[
    ...tokens.color.tokens
      .filter(({ name }) => name.startsWith('color-'))
      .map(({ name }) => line(name, `var(--${name})`)),
    ...Object.keys(tokens.type.families).map((key) => line(`font-${key}`, `var(--font-${key})`)),
  ].join('\n')}\n}`,
].join('\n\n');

const files = {
  'css/tokens.css': `${tokensCss}\n`,
  'css/tailwind.css': `${tailwindCss}\n`,
  'css/devjucs.css': `${tokensCss}\n\n${read('css/components.css')}`,
  'index.html': page(tokens),
};

const stale = [];
for (const [path, content] of Object.entries(files)) {
  if (process.argv.includes('--check')) {
    let current = '';
    try {
      current = read(path);
    } catch {
      // Ainda não foi gerado.
    }
    if (current !== content) stale.push(path);
  } else {
    writeFileSync(at(path), content);
  }
}
if (stale.length) {
  console.error(`Desactualizado: ${stale.join(', ')}. Corre "npm run build".`);
  process.exit(1);
}
console.log(Object.keys(files).join('\n'));
