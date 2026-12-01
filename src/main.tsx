import React from 'react';
import ReactDOM from 'react-dom/client';
import { ProvedorAutenticacao } from './core/autenticacao/ContextoAutenticacao';
import { ProvedorTema } from './core/tema/ContextoTema';
import { repositorioUsuarios } from './data/repositorios';
import { AutenticacaoAdapterEmMemoria } from './data/autenticacao/AutenticacaoAdapterEmMemoria';
import App from './App';

const autenticacao = new AutenticacaoAdapterEmMemoria(repositorioUsuarios);

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ProvedorTema>
      <ProvedorAutenticacao autenticacao={autenticacao}>
        <App />
      </ProvedorAutenticacao>
    </ProvedorTema>
  </React.StrictMode>
);
