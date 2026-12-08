import Img from './Img.jsx';

// Embed de protótipo do Figma. Exige link público de visualização (Compartilhar → "Qualquer pessoa com o link").
// Sem link: mostra a prévia estática e o aviso. Com link: iframe carregado só quando o usuário toca (economiza peso no mobile).
import { useState } from 'react';

export default function FigmaEmbed({ url, previa, alt, titulo = 'Protótipo navegável · Figma' }) {
  const [ativo, setAtivo] = useState(false);
  const embed = url ? `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}` : null;
  return (
    <div className="navegador">
      <div className="navegador__barra">
        <span>{titulo}</span>
        {url ? <a href={url} target="_blank" rel="noopener noreferrer">Abrir em tela cheia ↗</a> : <span>Abrir em tela cheia ↗</span>}
      </div>
      <div className="navegador__corpo">
        {embed && ativo ? (
          <iframe src={embed} title={alt} allowFullScreen loading="lazy" />
        ) : (
          <>
            <Img src={previa} alt={alt} className="navegador__previa" />
            <div className="navegador__aviso">
              {embed ? (
                <button type="button" className="botao" onClick={() => setAtivo(true)}>Carregar protótipo</button>
              ) : (
                <>
                  <strong>Embed do Figma entra aqui</strong>
                  <span>Falta o link público de visualização do protótipo.</span>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
