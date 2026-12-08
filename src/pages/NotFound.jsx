import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="pg">
      <main className="nao-encontrada">
        <p className="rotulo rotulo--cinza">Erro 404</p>
        <h1 className="case-h1">Página não encontrada<span className="ponto">.</span></h1>
        <p className="case-lead">O endereço pode ter mudado ou nunca ter existido.</p>
        <Link to="/" className="abrir">Ver todos os projetos →</Link>
      </main>
    </div>
  );
}
