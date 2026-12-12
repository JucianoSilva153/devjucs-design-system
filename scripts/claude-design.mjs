// Prepara em build/claude-design os ficheiros do design system no Claude Design.
// Os logótipos são enviados à parte, como imagens.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { components } from './components.mjs';

const at = (path) => new URL(`../${path}`, import.meta.url);
const read = (path) => readFileSync(at(path), 'utf8').replaceAll('\r\n', '\n');
const write = (path, content) => {
  const file = at(`build/claude-design/project/${path}`);
  mkdirSync(new URL('.', file), { recursive: true });
  writeFileSync(file, content);
};

const GROUPS = {
  Botao: 'Acções',
  Etiqueta: 'Acções',
  Menu: 'Acções',
  Campo: 'Formulários',
  Folha: 'Conteúdo',
  Estado: 'Conteúdo',
  LinhaDoTempo: 'Conteúdo',
  Parentese: 'Conteúdo',
  TituloSeccao: 'Conteúdo',
  NomeComCota: 'Assinatura',
  Pilha: 'Assinatura',
  Mira: 'Assinatura',
  Regua: 'Assinatura',
};
const HEIGHTS = { Pilha: 620, LinhaDoTempo: 260, Mira: 240, Folha: 190, NomeComCota: 140 };

rmSync(at('build/claude-design'), { recursive: true, force: true });

const script = read('js/devjucs.js');
const names = [...script.matchAll(/^export (?:function|const) (\w+)/gm)].map(([, name]) => name);
write(
  'components/bundle.js',
  `/* @ds-bundle: {"format":4,"namespace":"DevJucs","components":[]} */\n(() => {\n${script.replace(/^export /gm, '')}\nwindow.DevJucs = { ${names.join(', ')} };\n})();\n`,
);
write('components/bundle.css', read('css/components.css'));

const tokens = JSON.parse(read('tokens.json'));
// No Claude Design os estilos de texto são classes próprias; as famílias extra ficam iguais.
write('tokens.json', JSON.stringify(tokens, null, 2));
write('README.md', read('MARCA.md'));
cpSync(at('fonts'), at('build/claude-design/project/fonts'), {
  recursive: true,
  filter: (source) => !source.endsWith('.txt'),
});

for (const { id, source, html, js } of components) {
  write(`components/${id}/README.md`, source);
  write(
    `components/${id}/preview.html`,
    `<!-- @dsCard group="${GROUPS[id] ?? 'Conteúdo'}" height=${HEIGHTS[id] ?? 120} -->
<div class="dj-page" style="padding: 24px; min-height: 100vh">
${html}
</div>
<script>
${js ? `(() => {\nconst { ${names.join(', ')} } = window.DevJucs;\n${js}\n})();` : ''}
</script>
`,
  );
}

write(
  'components/Cover/preview.html',
  `<!-- @dsCard height=300 -->
<style>
  .cover { position: relative; width: 960px; height: 300px; overflow: hidden; background: var(--color-background); }
  .cover svg { position: absolute; inset: 0; }
  .ink { fill: var(--color-primary); }
  .accent { fill: var(--color-secondary); }
  .sheet { fill: var(--color-surface-container); stroke: var(--color-primary); }
  .rule { stroke: var(--color-outline); stroke-width: 1; }
  .cover div { position: absolute; left: 40px; bottom: 40px; width: 420px; }
  .cover h1 { margin: 0; font: 600 96px/0.95 var(--font-display); color: var(--color-on-surface); }
  .cover p { margin: 12px 0 0; font: 400 14px/1.5 var(--font-body); color: var(--color-label); }
</style>
<div class="cover">
  <!--
    Blocos: color-primary 200x200, color-secondary 160x240, color-surface-container 120x120
    Disposição: folhas deslocadas, a da frente tapa a de trás, uma sai pela direita
    Padrão: linhas de cota a atravessar os blocos ("medir, não enfeitar")
    Escalas: grid-step 40, radius-none
  -->
  <svg viewBox="0 0 960 300" aria-hidden="true">
    <path class="accent" d="M560 60H720V300H560Z" />
    <path class="ink" d="M680 20H880V220H680Z" />
    <path class="accent" d="M840 180H960V300H840Z" />
    <path class="sheet" d="M520 140H640V260H520Z" />
    <path class="rule" d="M500 40H960M500 34V46M680 34V46M880 34V46M500 280H960M520 274V286M640 274V286" />
  </svg>
  <div>
    <h1>DevJucs</h1>
    <p>Código com a precisão de uma planta técnica.</p>
  </div>
</div>
`,
);
console.log(`${components.length} componentes em build/claude-design`);
