import tamanhos from '../content/imagens.json';

// Caminho com o base path do Vite: funciona em "/" (site de usuário) e em "/repo/" (site de projeto).
export const asset = (p) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;

export default function Img({ src, alt, eager = false, className, style }) {
  const t = tamanhos[src];
  return (
    <img
      src={asset(src)}
      alt={alt}
      width={t?.[0]}
      height={t?.[1]}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
      style={style}
    />
  );
}
