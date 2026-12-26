import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const file = readdirSync(process.env.MAKEFUN_INPUT_DIR ?? '/input')[0];
let text = readFileSync((process.env.MAKEFUN_INPUT_DIR ?? '/input') + '/' + file, 'utf8');
if (text && !text.endsWith('\n')) text += '\n';
writeFileSync((process.env.MAKEFUN_OUTPUT_DIR ?? '/output') + '/' + file.slice(0, -3) + '.out', text.split('\n').map((line) => [...line].reverse().join('')).join('\n'));
