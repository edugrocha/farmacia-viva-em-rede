import React from 'react';
import ReactDOM from 'react-dom/client';
import { ProvedorAutenticacao } from './core/autenticacao/ContextoAutenticacao';
import { ProvedorTema } from './core/tema/ContextoTema';
import App from './App';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ProvedorTema>
      <ProvedorAutenticacao>
        <App />
      </ProvedorAutenticacao>
    </ProvedorTema>
  </React.StrictMode>
);
