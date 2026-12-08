// Lista tudo que só o Matheus resolve. Pronto para V1 quando a lista estiver vazia.
import fs from 'node:fs';
import path from 'node:path';

const padrao = /\[(PREENCHER|VALOR|CRIAR|CONFERIR|ANO|Pleno ou Sênior)[^\]]*\]|V1:[^<"]*/g;
const achados = [];
function andar(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) andar(p);
    else if (/\.(jsx?|json)$/.test(f)) {
      fs.readFileSync(p, 'utf8').split('\n').forEach((l, i) => {
        if (l.trim().startsWith('//')) return;
        for (const m of l.matchAll(padrao)) achados.push(`${p}:${i + 1}  ${m[0].trim()}`);
      });
    }
  }
}
andar('src');
console.log(achados.join('\n') || 'Nenhuma lacuna.');
console.log(`\n${achados.length} lacuna(s).`);
if (process.argv.includes('--strict') && achados.length) process.exit(1);
