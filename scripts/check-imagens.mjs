// Regras do plano: nenhuma imagem > 300 KB; aponta as que estão abaixo de 800 px de largura (baixa resolução, exportar de novo do Figma).
import fs from 'node:fs';
import tamanhos from '../src/content/imagens.json' with { type: 'json' };

let erros = 0;
for (const [p, [w, h]] of Object.entries(tamanhos)) {
  const kb = Math.round(fs.statSync(`public/${p}`).size / 1024);
  const avisos = [];
  if (kb > 300) { avisos.push(`${kb} KB > 300 KB`); erros++; }
  if (w < 800) avisos.push(`baixa: ${w}×${h}`);
  console.log(`${avisos.length ? '⚠' : '✓'} ${p}  ${w}×${h}  ${kb} KB  ${avisos.join(' · ')}`);
}
process.exit(erros ? 1 : 0);
