import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { LayoutBase } from './components/layout/LayoutBase';
import { PaginaInicio } from './pages/PaginaInicio';
import { PaginaJardins } from './pages/PaginaJardins';
import { PaginaForum } from './pages/PaginaForum';
import { PaginaAgendarVisita } from './pages/PaginaAgendarVisita';
import { PaginaAssistenteIA } from './pages/PaginaAssistenteIA';
import { PaginaPublicacoes } from './pages/PaginaPublicacoes';
import { PaginaJardimDetalhes } from './pages/PaginaJardimDetalhes';
import { PaginaSobre } from './pages/PaginaSobre';

function RolarParaTopo() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Roteamento da aplicação. Tema e autenticação são injetados em main.tsx.
export function App() {
  return (
    <BrowserRouter>
      <RolarParaTopo />
      <LayoutBase>
        <Routes>
          <Route path="/" element={<PaginaInicio />} />
          <Route path="/jardins" element={<PaginaJardins />} />
          <Route path="/jardim/:id" element={<PaginaJardimDetalhes />} />
          <Route path="/forum" element={<PaginaForum />} />
          <Route path="/agendar-visita" element={<PaginaAgendarVisita />} />
          <Route path="/assistente" element={<PaginaAssistenteIA />} />
          <Route path="/publicacoes" element={<PaginaPublicacoes />} />
          <Route path="/sobre" element={<PaginaSobre />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </LayoutBase>
    </BrowserRouter>
  );
}

export default App;