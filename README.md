# Design system DevJucs

Cores, tipografia, movimento, componentes e logo da marca DevJucs. CSS e JavaScript simples, sem dependências: serve para Angular, React, Blazor ou HTML. As regras da marca estão em [MARCA.md](MARCA.md).

## Ver

Os módulos JavaScript precisam de um servidor, por isso não basta abrir o ficheiro:

```
npx serve .
```

## Usar noutro projecto

```
npm install https://github.com/JucianoSilva153/devjucs-design-system/archive/refs/tags/v1.1.0.tar.gz
```

O endereço fixa a versão e não precisa de Git, por exemplo numa imagem Docker. Para actualizar, instalar o da versão nova.

```css
@import '@devjucs/design-system/css';
```

```js
import { restoreTheme, reveal, scrollProgress } from '@devjucs/design-system';

restoreTheme();
reveal();
scrollProgress();
```

Sem npm (Blazor, por exemplo), copiar `css/devjucs.css`, `js/devjucs.js` e `fonts/`, mantendo as pastas.

**Tailwind 4:** importar o CSS numa camada, para as utilidades poderem ajustar os componentes, e o mapa de nomes, para ter `bg-primary`, `text-label`, `font-display`…

```css
@import 'tailwindcss';
@import '@devjucs/design-system/css' layer(components);
@import '@devjucs/design-system/tailwind';
```

**Tema:** `<html data-theme="planta">`, ou `theme('planta')` em JavaScript. Sem nada, é `papel`.

## Estrutura

| Onde | O quê |
| --- | --- |
| `tokens.json` | A única fonte de cores, tamanhos e tempos |
| `css/components.css` | Componentes (`.dj-…`) |
| `js/devjucs.js` | Tema, entradas ao rolar, régua, mira e pilha |
| `components/*.md` | Regras e exemplo de cada componente |
| `motion/apresentacao.html` | Animação de apresentação; o vídeo exportado não vai para o Git |
| `logo/`, `fonts/` | Logo em SVG e PNG; fontes com a licença OFL |

## Alterar

1. Editar `tokens.json`, `css/components.css` ou `components/*.md`.
2. `npm run build` gera `css/tokens.css`, `css/tailwind.css`, `css/devjucs.css` e `index.html`. Não editar esses à mão.
3. `npm run check` confirma que estão em dia.
4. Subir a versão em `package.json`, fazer commit e marcar com a etiqueta (`git tag v1.2.0`).

`npm run claude-design` prepara em `build/claude-design` os ficheiros do design system no Claude Design.
