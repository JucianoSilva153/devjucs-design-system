import { components } from './components.mjs';

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const inline = (text) => escape(text).replace(/`([^`]+)`/g, '<code>$1</code>');

const ORDER = [
  'NomeComCota',
  'Pilha',
  'Botao',
  'Folha',
  'Etiqueta',
  'Estado',
  'Campo',
  'Menu',
  'TituloSeccao',
  'Parentese',
  'LinhaDoTempo',
  'Regua',
  'Mira',
];
const position = ({ id }) => (ORDER.includes(id) ? ORDER.indexOf(id) : ORDER.length);

/** Página de demonstração, com os mesmos exemplos de components/*.md. */
export function page(tokens) {
  const number = (index) => String(index).padStart(3, '0');
  const title = (text, index) =>
    `<div class="dj-section-title"><h2>${text}</h2><span aria-hidden="true">[ ${number(index)} ]</span></div>`;
  const sorted = [...components].sort((a, b) => position(a) - position(b));

  return `<!doctype html>
<!-- Gerado por scripts/build.mjs. Não editar à mão. -->
<html lang="pt">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Design system DevJucs</title>
    <link rel="icon" href="logo/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="css/devjucs.css" />
    <style>
      body { margin: 0; }
      header { position: sticky; top: 0; z-index: 10; background: var(--color-surface); border-bottom: 1px solid var(--color-outline); }
      header > div:first-child { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 12px 24px; }
      main { max-width: 1100px; margin: 0 auto; padding: 48px 24px 96px; display: flex; flex-direction: column; gap: 56px; }
      section { display: flex; flex-direction: column; gap: 24px; }
      section > p { margin: 0; max-width: 78ch; color: var(--color-on-surface-variant); }
      pre { margin: 0; padding: 16px; overflow-x: auto; font-size: 13px; background: var(--color-surface); border: 1px solid var(--color-outline-variant); }
      summary { cursor: pointer; font-size: 14px; color: var(--color-label); min-height: 32px; }
      .swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 16px; }
      .swatch { display: flex; gap: 12px; font-size: 12px; color: var(--color-on-surface-variant); }
      .swatch i { flex: 0 0 48px; height: 48px; border: 1px solid var(--color-outline); }
      .swatch strong { display: block; font-size: 14px; color: var(--color-on-surface); }
      .logos { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
      .logos div { display: flex; align-items: center; justify-content: center; gap: 32px; min-height: 180px; border: 1px solid var(--color-outline); }
    </style>
    <script type="module">
      import * as devjucs from './js/devjucs.js';
      const { restoreTheme, theme, reveal, scrollProgress, crosshair, stack, DRAWINGS } = devjucs;
      restoreTheme();
      document.querySelector('#tema').addEventListener('click', () =>
        theme(theme() === 'planta' ? 'papel' : 'planta'),
      );
      reveal();
      scrollProgress(document.querySelector('header'));
${sorted
  .filter(({ js }) => js)
  .map(({ js }) => `      {\n${js.replace(/^/gm, '        ')}\n      }`)
  .join('\n')}
    </script>
  </head>
  <body class="dj-page">
    <header>
      <div>
        <strong class="dj-text-card-title">Design system DevJucs</strong>
        <button type="button" class="dj-tag" id="tema">Mudar tema</button>
      </div>
      <div class="dj-ruler" aria-hidden="true"></div>
    </header>
    <main>
      <section>
        ${title('Logo', 1)}
        <div class="logos">
          <div style="background: #f8fafc"><img src="logo/horizontal-papel.svg" alt="DevJucs" height="64" /></div>
          <div style="background: #14233a"><img src="logo/horizontal-planta.svg" alt="DevJucs" height="64" /></div>
          <div style="background: #f8fafc"><img src="logo/simbolo-papel.svg" alt="" height="96" /><img src="logo/simbolo-papel.svg" alt="" height="32" /><img src="logo/simbolo-papel.svg" alt="" height="16" /></div>
          <div style="background: #f8fafc"><img src="logo/icone-app.svg" alt="" height="112" /><img src="logo/simbolo-preto.svg" alt="" height="64" /></div>
        </div>
      </section>
      <section>
        ${title('Cores', 2)}
        <div class="swatches">
${tokens.color.tokens.map(({ name, usage }) => `          <div class="swatch"><i style="background: var(--${name})"></i><span><strong>${name}</strong>${inline(usage)}</span></div>`).join('\n')}
        </div>
      </section>
      <section>
        ${title('Tipografia', 3)}
${tokens.type.groups
  .flatMap(({ styles }) => styles)
  .map(
    ({ name, sample, usage }) =>
      `        <div><div class="${name}">${sample}</div><span class="dj-text-ui-label" style="color: var(--color-label)">${name}. ${inline(usage)}</span></div>`,
  )
  .join('\n')}
      </section>
${sorted
  .map(
    ({ title: name, summary, html, js }, index) => `      <section class="dj-reveal">
        ${title(name, index + 4)}
        <p>${inline(summary)}</p>
        <div>
${html}
        </div>
        <details>
          <summary>Código</summary>
          <pre><code>${escape(html + (js ? `\n\n${js}` : ''))}</code></pre>
        </details>
      </section>`,
  )
  .join('\n')}
    </main>
  </body>
</html>
`;
}
