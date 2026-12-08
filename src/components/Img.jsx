import tamanhos from '../content/imagens.json';

// Caminho com o base path do Vite: funciona em "/" (site de usuário) e em "/repo/" (site de projeto).
export const asset = (p) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;

export default function Img({ src, alt, eager = false, className, style }) {
  const t = tamanhos[src];
  // Abaixo de 800 px (baixa resolução): limita a 1,5x o tamanho original para não pixelar.
  const baixa = t && t[0] < 800;
  const classes = [className, baixa && 'img-baixa'].filter(Boolean).join(' ') || undefined;
  const estilo = baixa ? { '--nat': `${Math.round(t[0] * 1.5)}px`, ...style } : style;
  return (
    <img
      src={asset(src)}
      alt={alt}
      width={t?.[0]}
      height={t?.[1]}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={classes}
      style={estilo}
    />
  );
}
