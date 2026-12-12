import { readdirSync, readFileSync } from 'node:fs';

const folder = new URL('../components/', import.meta.url);

/** Lê components/*.md: título, regras, exemplo em HTML e, se houver, o script que o liga. */
export const components = readdirSync(folder)
  .filter((file) => file.endsWith('.md'))
  .map((file) => {
    const source = readFileSync(new URL(file, folder), 'utf8').replaceAll('\r\n', '\n');
    const block = (language) =>
      source.match(new RegExp(`\`\`\`${language}\\n([\\s\\S]*?)\\n\`\`\``))?.[1];
    return {
      id: file.slice(0, -3),
      source,
      title: source.match(/^# (.+)/)[1],
      summary: source.split('\n\n')[1],
      html: block('html'),
      js: block('js') ?? '',
    };
  });
