import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LayoutBase } from './components/layout/LayoutBase';
import { PaginaInicio } from './pages/PaginaInicio';
import { PaginaJardins } from './pages/PaginaJardins';
import { PaginaForum } from './pages/PaginaForum';
import { PaginaAgendarVisita } from './pages/PaginaAgendarVisita';
import { PaginaAssistenteIA } from './pages/PaginaAssistenteIA';
import { PaginaJardimDetalhes } from './pages/PaginaJardimDetalhes';
import { PaginaSobre } from './pages/PaginaSobre';

/**
 * Componente raiz: roteamento multi-pagina com react-router-dom.
 * Provedores de tema e autenticação são injetados em main.tsx.
 */
export function App() {
  return (
    <BrowserRouter>
      <LayoutBase>
        <Routes>
          <Route path="/" element={<PaginaInicio />} />
          <Route path="/jardins" element={<PaginaJardins />} />
          <Route path="/jardim/:id" element={<PaginaJardimDetalhes />} />
          <Route path="/forum" element={<PaginaForum />} />
          <Route path="/agendar-visita" element={<PaginaAgendarVisita />} />
          <Route path="/assistente" element={<PaginaAssistenteIA />} />
          <Route path="/sobre" element={<PaginaSobre />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </LayoutBase>
    </BrowserRouter>
  );
}

export default App;