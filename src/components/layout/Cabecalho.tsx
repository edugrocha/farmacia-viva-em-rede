/**
 * Cabeçalho de navegação principal: barra superior fixa com logo, menu hambúrguer,
 * seletor de tema, avatar do usuário e navegação.
 */

import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usarAutenticacao } from '../../core/autenticacao/ContextoAutenticacao';
import { usarTema } from '../../core/tema/ContextoTema';
import { usarCores } from '../../core/tema/usarCores';
import { ROTULOS_PAPEIS } from '../../core/autenticacao/permissoes';
import { RAIO_BORDA, SOMBRAS, FONTES } from '../../core/tema/tokens';
import { useIsMobile } from '../../core/tema/useMediaQuery';
import { Cracha } from '../ui/Cracha';

interface ItemMenu {
  caminho: string;
  rotulo: string;
}

const ITENS_MENU: ItemMenu[] = [
  { caminho: '/', rotulo: 'Início' },
  { caminho: '/jardins', rotulo: 'Jardins e Mapeamento' },
  { caminho: '/forum', rotulo: 'Fórum Interativo' },
  { caminho: '/assistente', rotulo: 'Assistente de IA' },
  { caminho: '/sobre', rotulo: 'Sobre' },
];

export const Cabecalho: React.FC = () => {
  const localizacao = useLocation();
  const isMobile = useIsMobile();
  const { usuarioAtivo, perfisPreConfigurados, autenticarPorId, encerrarSessao } = usarAutenticacao();
  const { modo, alternarTema } = usarTema();
  const CORES = usarCores();

  const [menuAberto, setMenuAberto] = useState(false);
  const [dropdownAberto, setDropdownAberto] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function aoClicarFora(evento: MouseEvent) {
      const alvo = evento.target as Node;
      if (menuRef.current && !menuRef.current.contains(alvo)) setMenuAberto(false);
      if (dropdownRef.current && !dropdownRef.current.contains(alvo)) setDropdownAberto(false);
    }
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === 'Escape') {
        setMenuAberto(false);
        setDropdownAberto(false);
      }
    }
    document.addEventListener('mousedown', aoClicarFora);
    document.addEventListener('keydown', aoTeclar);
    return () => {
      document.removeEventListener('mousedown', aoClicarFora);
      document.removeEventListener('keydown', aoTeclar);
    };
  }, []);

  useEffect(() => {
    setMenuAberto(false);
    setDropdownAberto(false);
  }, [localizacao.pathname]);

  const alternarMenu = () => {
    setMenuAberto((aberto) => !aberto);
    setDropdownAberto(false);
  };

  const alternarDropdown = () => {
    setDropdownAberto((aberto) => !aberto);
    setMenuAberto(false);
  };

  const estiloItemMenu = (ativo: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    padding: '0.6rem 0.85rem',
    minHeight: '44px',
    borderRadius: RAIO_BORDA,
    textDecoration: 'none',
    fontFamily: FONTES.corpo,
    fontSize: '0.9rem',
    fontWeight: ativo ? 700 : 600,
    color: ativo ? CORES.primaria : CORES.textoPrincipal,
    backgroundColor: ativo ? CORES.primariaSuave : 'transparent',
    transition: 'background-color 0.15s ease',
    whiteSpace: 'nowrap',
  });

  const marcaItemAtivo = (ativo: boolean) => (
    <span
      aria-hidden="true"
      style={{
        width: '7px',
        height: '7px',
        borderRadius: '50%',
        flexShrink: 0,
        backgroundColor: ativo ? CORES.primaria : 'transparent',
      }}
    />
  );

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: CORES.superficie,
        borderBottom: `1px solid ${CORES.bordaSuave}`,
        boxShadow: SOMBRAS.suave,
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: isMobile ? '0.75rem 1rem' : '0.85rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          aria-label="Farmácia Viva em Rede — início"
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}
        >
          <img
            src="/assets/brand/logo.png"
            alt=""
            style={{ height: '40px', width: 'auto', objectFit: 'contain' }}
          />
          <span
            style={{
              fontFamily: FONTES.titulos,
              fontWeight: 700,
              fontSize: isMobile ? '0.95rem' : '1.15rem',
              color: CORES.primaria,
              whiteSpace: 'nowrap',
            }}
          >
            Farmácia Viva em Rede
          </span>
        </Link>

        {/* Navegação horizontal (apenas desktop) */}
        {!isMobile && (
          <nav
            aria-label="Navegação principal"
            style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}
          >
            {ITENS_MENU.map((item) => {
              const ativo = localizacao.pathname === item.caminho;
              return (
                <Link
                  key={item.caminho}
                  to={item.caminho}
                  aria-current={ativo ? 'page' : undefined}
                  style={estiloItemMenu(ativo)}
                >
                  {marcaItemAtivo(ativo)}
                  {item.rotulo}
                </Link>
              );
            })}
          </nav>
        )}

        {/* Ações: tema + avatar/login + hambúrguer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {/* Seletor de tema */}
          <button
            type="button"
            onClick={alternarTema}
            aria-label={modo === 'claro' ? 'Ativar modo escuro' : 'Ativar modo claro'}
            title={modo === 'claro' ? 'Modo escuro' : 'Modo claro'}
            style={{
              all: 'unset',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: RAIO_BORDA,
              backgroundColor: CORES.primariaSuave,
              border: `1px solid ${CORES.bordaSuave}`,
              color: CORES.primaria,
              cursor: 'pointer',
              transition: 'background-color 0.15s ease',
            }}
          >
            {modo === 'claro' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>

          {/* Avatar do usuário / botão entrar */}
          {usuarioAtivo ? (
            <div ref={dropdownRef} style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={alternarDropdown}
                aria-expanded={dropdownAberto}
                aria-haspopup="menu"
                aria-label="Abrir menu da conta"
                style={{
                  all: 'unset',
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: CORES.primariaSuave,
                  border: `2px solid ${CORES.primaria}`,
                  color: CORES.primaria,
                  cursor: 'pointer',
                  fontFamily: FONTES.titulos,
                  fontWeight: 700,
                  fontSize: '1rem',
                  transition: 'background-color 0.15s ease',
                }}
              >
                {usuarioAtivo.nome.charAt(0).toUpperCase()}
              </button>

              {dropdownAberto && (
                <div
                  role="menu"
                  aria-label="Detalhes da conta"
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 0.5rem)',
                    right: 0,
                    minWidth: '260px',
                    maxWidth: 'calc(100vw - 2rem)',
                    backgroundColor: CORES.superficie,
                    border: `1px solid ${CORES.bordaSuave}`,
                    borderRadius: RAIO_BORDA,
                    boxShadow: SOMBRAS.elevada,
                    padding: '0.5rem',
                    zIndex: 1001,
                  }}
                >
                  <div style={{ padding: '0.75rem', borderBottom: `1px solid ${CORES.bordaSuave}`, marginBottom: '0.5rem' }}>
                    <div style={{ fontFamily: FONTES.titulos, fontWeight: 700, fontSize: '0.95rem', color: CORES.textoPrincipal }}>
                      {usuarioAtivo.nome}
                    </div>
                    <div style={{ fontFamily: FONTES.corpo, fontSize: '0.8rem', color: CORES.textoSuave, marginTop: '0.2rem', wordBreak: 'break-all' }}>
                      {usuarioAtivo.email}
                    </div>
                    <div style={{ marginTop: '0.5rem' }}>
                      <Cracha variante="primaria">{ROTULOS_PAPEIS[usuarioAtivo.tipo_usuario].titulo}</Cracha>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {perfisPreConfigurados.map((perfil) => {
                      const ativo = perfil.id === usuarioAtivo.id;
                      return (
                        <button
                          key={perfil.id}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            autenticarPorId(perfil.id);
                            setDropdownAberto(false);
                          }}
                          style={{
                            all: 'unset',
                            boxSizing: 'border-box',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            width: '100%',
                            padding: '0.55rem 0.75rem',
                            borderRadius: RAIO_BORDA,
                            fontFamily: FONTES.corpo,
                            fontSize: '0.85rem',
                            fontWeight: ativo ? 600 : 500,
                            color: ativo ? CORES.primaria : CORES.textoPrincipal,
                            backgroundColor: ativo ? CORES.primariaSuave : 'transparent',
                            cursor: 'pointer',
                            textAlign: 'left',
                            transition: 'background-color 0.15s ease',
                          }}
                        >
                          <span style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: CORES.primariaSuave, display: 'flex', alignItems: 'center', justifyContent: 'center', color: CORES.primaria, fontFamily: FONTES.titulos, fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 }}>
                            {perfil.nome.charAt(0).toUpperCase()}
                          </span>
                          <span style={{ flex: 1 }}>{perfil.nome}</span>
                          {ativo && (
                            <span style={{ fontSize: '0.7rem', color: CORES.primaria, fontWeight: 600 }}>Atual</span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ borderTop: `1px solid ${CORES.bordaSuave}`, marginTop: '0.5rem', paddingTop: '0.5rem' }}>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        encerrarSessao();
                        setDropdownAberto(false);
                      }}
                      style={{
                        all: 'unset',
                        boxSizing: 'border-box',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        width: '100%',
                        padding: '0.55rem 0.75rem',
                        borderRadius: RAIO_BORDA,
                        fontFamily: FONTES.corpo,
                        fontSize: '0.85rem',
                        fontWeight: 500,
                        color: CORES.erro,
                        backgroundColor: CORES.erroSuave,
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'background-color 0.15s ease',
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                      </svg>
                      Sair da conta
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0.5rem 1rem',
                borderRadius: RAIO_BORDA,
                textDecoration: 'none',
                fontFamily: FONTES.corpo,
                fontSize: '0.85rem',
                fontWeight: 600,
                color: CORES.textoSobrePrimaria,
                backgroundColor: CORES.primaria,
                transition: 'filter 0.15s ease',
              }}
            >
              Entrar
            </Link>
          )}

          {/* Botão hambúrguer interativo (apenas mobile) */}
          {isMobile && (
          <div ref={menuRef} style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={alternarMenu}
              aria-expanded={menuAberto}
              aria-controls="menu-navegacao"
              aria-label={menuAberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              style={{
                all: 'unset',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '5px',
                width: '40px',
                height: '40px',
                borderRadius: RAIO_BORDA,
                backgroundColor: menuAberto ? CORES.primaria : CORES.primariaSuave,
                border: `1px solid ${menuAberto ? CORES.primaria : CORES.bordaSuave}`,
                cursor: 'pointer',
                transition: 'background-color 0.15s ease, border-color 0.15s ease',
              }}
            >
              {['top', 'mid', 'bot'].map((linha) => {
                const cor = menuAberto ? CORES.textoSobrePrimaria : CORES.primaria;
                const transformacao =
                  linha === 'top'
                    ? menuAberto
                      ? 'translateY(7px) rotate(45deg)'
                      : 'none'
                    : linha === 'bot'
                      ? menuAberto
                        ? 'translateY(-7px) rotate(-45deg)'
                        : 'none'
                      : 'none';
                return (
                  <span
                    key={linha}
                    style={{
                      display: 'block',
                      width: '18px',
                      height: '2.5px',
                      borderRadius: '2px',
                      backgroundColor: cor,
                      opacity: linha === 'mid' && menuAberto ? 0 : 1,
                      transform: transformacao,
                      transition: 'transform 0.2s ease, opacity 0.2s ease, background-color 0.15s ease',
                    }}
                  />
                );
              })}
            </button>

            {/* Painel de navegação */}
            {menuAberto && (
              <nav
                id="menu-navegacao"
                aria-label="Navegação principal"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 0.5rem)',
                  right: 0,
                  width: isMobile ? 'calc(100vw - 2rem)' : 'min(300px, calc(100vw - 2rem))',
                  backgroundColor: CORES.superficie,
                  border: `1px solid ${CORES.bordaSuave}`,
                  borderRadius: RAIO_BORDA,
                  boxShadow: SOMBRAS.elevada,
                  padding: '0.5rem',
                  zIndex: 1001,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.15rem',
                }}
              >
                {ITENS_MENU.map((item) => {
                  const ativo = localizacao.pathname === item.caminho;
                  return (
                    <Link
                      key={item.caminho}
                      to={item.caminho}
                      aria-current={ativo ? 'page' : undefined}
                      style={estiloItemMenu(ativo)}
                    >
                      {marcaItemAtivo(ativo)}
                      {item.rotulo}
                    </Link>
                  );
                })}
              </nav>
            )}
          </div>
          )}
        </div>
      </div>
    </header>
  );
};