import { readFileSync, writeFileSync } from 'node:fs';

// 1. Llegeix el tokens.json (dues carpetes amunt)
const tokens = JSON.parse(
  readFileSync(new URL('../../docs/disseny/tokens.json', import.meta.url), 'utf8')
);

// 2. Passa els noms a minúscules amb guions: onPrimary -> on-primary
const kebab = (nom) =>
  nom.replace(/[A-Z]/g, (lletra) => '-' + lletra.toLowerCase());

// 3. Converteix cada color en una variable CSS
const linies = Object.entries(tokens.color).map(
  ([nom, valor]) => `  --color-${kebab(nom)}: ${valor};`
);

// 4. Genera el fitxer tokens.css amb la configuració de Tailwind 4
const css = `/* Generat per scripts/tokens-css.mjs. No l'editis a mà. */
@theme {
${linies.join('\n')}
}
`;

writeFileSync(new URL('../src/tokens.css', import.meta.url), css);

console.log(`tokens.css generat amb ${linies.length} colors`);
