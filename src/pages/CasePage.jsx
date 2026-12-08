import { useParams } from 'react-router-dom';
import NotFound from './NotFound.jsx';
import Suprahealth from './cases/Suprahealth.jsx';
import Otimiza from './cases/Otimiza.jsx';
import FiaRebrand from './cases/FiaRebrand.jsx';
import Sabesp from './cases/Sabesp.jsx';
import FiaMensais from './cases/FiaMensais.jsx';
import Evento from './cases/Evento.jsx';

// Cada case tem narrativa própria (D14): um componente por case, partes comuns em CaseLayout.
const paginas = {
  suprahealth: Suprahealth,
  'otimiza-relancamento': Otimiza,
  'fia-proposta-rebrand': FiaRebrand,
  sabesp: Sabesp,
  'fia-campanhas-mensais': FiaMensais,
  'otimiza-evento-lps': Evento,
};

export default function CasePage() {
  const { slug } = useParams();
  const Pagina = paginas[slug];
  return Pagina ? <Pagina /> : <NotFound />;
}
