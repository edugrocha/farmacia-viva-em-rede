/**
 * Carrossel de fotos da espécie. Mobile: swipe horizontal com paginação.
 * Desktop (≥ 768px): grid de 2 colunas. Imagens lazy-load com placeholder de fallback.
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FONTES, RAIO_BORDA, SOMBRAS } from '../../core/tema/tokens';
import { usarCores } from '../../core/tema/usarCores';

const BREAKPOINT_DESKTOP = 768;
const ASPECT_RATIO = '4/3';

interface Props {
  fotos: string[];
  nomePopular: string;
}

export const CarrosselFotosEspecie: React.FC<Props> = ({ fotos, nomePopular }) => {
  if (!fotos || fotos.length === 0) return null;

  const CORES = usarCores();
  const [atual, setAtual] = useState(0);
  const [erros, setErros] = useState<Set<string>>(new Set());
  const [arrastando, setArrastando] = useState(false);
  const [ponteiroX, setPonteiroX] = useState(0);
  const [scrollInicio, setScrollInicio] = useState(0);
  const [isDesktop, setIsDesktop] = useState(typeof window !== 'undefined' && window.innerWidth >= BREAKPOINT_DESKTOP);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const atualizar = () => setIsDesktop(window.innerWidth >= BREAKPOINT_DESKTOP);
    window.addEventListener('resize', atualizar, { passive: true });
    return () => window.removeEventListener('resize', atualizar);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = () => setPrefersReducedMotion(media.matches);
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);

  const lidarErro = useCallback((src: string) => setErros(prev => new Set(prev).add(src)), []);

  const indicePorScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el || isDesktop) return 0;
    return Math.max(0, Math.min(fotos.length - 1, Math.round(el.scrollLeft / el.clientWidth)));
  }, [fotos.length, isDesktop]);

  const aoRolar = useCallback(() => {
    setAtual(indicePorScroll());
  }, [indicePorScroll]);

  const irPara = useCallback(
    (index: number) => {
      const alvo = Math.max(0, Math.min(fotos.length - 1, index));
      setAtual(alvo);
      const el = containerRef.current;
      if (el && !isDesktop) el.scrollTo({ left: alvo * el.clientWidth, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    },
    [fotos.length, isDesktop, prefersReducedMotion],
  );

  const aoPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      setArrastando(true);
      setPonteiroX(e.clientX);
      setScrollInicio(containerRef.current?.scrollLeft ?? 0);
      containerRef.current?.setPointerCapture(e.pointerId);
    },
    [],
  );

  const aoPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!arrastando || !containerRef.current) return;
      e.preventDefault();
      const dx = e.clientX - ponteiroX;
      containerRef.current.scrollLeft = scrollInicio - dx;
    },
    [arrastando, ponteiroX, scrollInicio],
  );

  const aoPointerUp = useCallback(() => setArrastando(false), []);

  const aoKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowLeft') irPara(atual - 1);
      else if (e.key === 'ArrowRight') irPara(atual + 1);
    },
    [atual, irPara],
  );

  if (isDesktop) {
    return (
      <section aria-label={`Fotos de ${nomePopular}`} style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
          {fotos.map((src, idx) => (
            <div
              key={src}
              role="img"
              aria-label={`Foto ${idx + 1} de ${nomePopular}`}
              aria-roledescription="imagem"
              style={{
                position: 'relative',
                aspectRatio: ASPECT_RATIO,
                borderRadius: RAIO_BORDA,
                overflow: 'hidden',
                backgroundColor: CORES.fundo,
              }}
            >
              {erros.has(src) ? (
                <PlaceholderFoto label={`Foto ${idx + 1}`} />
              ) : (
                <img
                  src={src}
                  alt={`Foto ${idx + 1} de ${nomePopular}`}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  onError={() => lidarErro(src)}
                />
              )}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section aria-label={`Fotos de ${nomePopular}`} style={{ marginBottom: '1rem' }}>
      <div
        ref={containerRef}
        onPointerDown={aoPointerDown}
        onPointerMove={aoPointerMove}
        onPointerUp={aoPointerUp}
        onPointerCancel={aoPointerUp}
        onKeyDown={aoKeyDown}
        onScroll={aoRolar}
        style={{
          display: 'flex',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollBehavior: prefersReducedMotion ? 'auto' : 'smooth',
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
          touchAction: arrastando ? 'none' : 'pan-y',
          gap: '0.5rem',
          padding: '0 0.25rem 0.5rem',
        }}
      >
        {fotos.map((src, idx) => (
          <div
            key={src}
            style={{
              flex: '0 0 auto',
              width: '100%',
              scrollSnapAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              role="img"
              aria-label={`Foto ${idx + 1} de ${nomePopular}`}
              aria-roledescription="imagem"
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: ASPECT_RATIO,
                borderRadius: RAIO_BORDA,
                overflow: 'hidden',
                backgroundColor: CORES.fundo,
                boxShadow: SOMBRAS.suave,
              }}
            >
              {erros.has(src) ? (
                <PlaceholderFoto label={`Foto ${idx + 1}`} />
              ) : (
                <img
                  src={src}
                  alt={`Foto ${idx + 1} de ${nomePopular}`}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  onError={() => lidarErro(src)}
                />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Paginação */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem', marginTop: '0.5rem' }}>
        {fotos.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Foto ${idx + 1}`}
            aria-pressed={atual === idx}
            onClick={() => irPara(idx)}
            style={{
              all: 'unset',
              boxSizing: 'border-box',
              width: 20,
              height: 6,
              borderRadius: RAIO_BORDA,
              backgroundColor: atual === idx ? CORES.primaria : CORES.bordaSuave,
              cursor: 'pointer',
              transition: prefersReducedMotion ? 'none' : 'all 0.2s ease',
              padding: 0,
            }}
          />
        ))}
      </div>

      {fotos.length > 1 && (
        <p style={{
          fontSize: '0.7rem',
          color: CORES.textoSuave,
          textAlign: 'center',
          margin: '0.4rem 0 0',
          fontFamily: FONTES.corpo,
        }}>
          {atual + 1} de {fotos.length}
        </p>
      )}
    </section>
  );
};

const PlaceholderFoto: React.FC<{ label: string }> = ({ label }) => {
  const CORES = usarCores();
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: CORES.primariaSuave,
        color: CORES.primaria,
        fontSize: '0.7rem',
        fontFamily: FONTES.corpo,
        gap: '0.25rem',
        textAlign: 'center',
        padding: '0.25rem',
      }}
    >
      <span style={{ fontSize: '1.5rem' }}>Foto indisponível</span>
      {label}
    </div>
  );
};
