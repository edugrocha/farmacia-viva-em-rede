// Mapa Leaflet com marcadores de jardins, posição do usuário e popups.

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { JardimMedicinal } from '../../core/modelos/entidades';
import { FONTES, RAIO_BORDA, SOMBRAS } from '../../core/tema/tokens';
import { usarCores } from '../../core/tema/usarCores';
import { useIsMobile } from '../../core/tema/useMediaQuery';
import { Botao } from '../ui/Botao';
import { Cracha } from '../ui/Cracha';
import { useNavigate } from 'react-router-dom';

interface ComponenteAjusteVisaoProps {
  coordenadas: [number, number];
}

const ComponenteAjusteVisao: React.FC<ComponenteAjusteVisaoProps> = ({ coordenadas }) => {
  const mapa = useMap();
  useEffect(() => {
    mapa.setView(coordenadas, 14);
  }, [coordenadas, mapa]);
  return null;
};

// Torna o mapa operável por teclado: o container recebe foco e as setas movem a vista.
const ComponenteTeclado: React.FC<{ rotulo: string }> = ({ rotulo }) => {
  const mapa = useMap();
  useEffect(() => {
    const el = mapa.getContainer();
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', rotulo);

    const aoTeclar = (evento: KeyboardEvent) => {
      const passo = evento.shiftKey ? 120 : 60;
      if (evento.key === 'ArrowUp') mapa.panBy([0, passo]);
      else if (evento.key === 'ArrowDown') mapa.panBy([0, -passo]);
      else if (evento.key === 'ArrowLeft') mapa.panBy([passo, 0]);
      else if (evento.key === 'ArrowRight') mapa.panBy([-passo, 0]);
      else return;
      evento.preventDefault();
    };

    el.addEventListener('keydown', aoTeclar);
    return () => el.removeEventListener('keydown', aoTeclar);
  }, [mapa, rotulo]);
  return null;
};

export interface MapaLeafletProps {
  jardins: JardimMedicinal[];
  coordenadasUsuario?: { latitude: number; longitude: number } | null;
  altura?: string;
  aoSolicitarVisita?: (jardimId: number) => void;
}

export const MapaLeaflet: React.FC<MapaLeafletProps> = ({
  jardins,
  coordenadasUsuario = null,
  altura = '420px',
  aoSolicitarVisita,
}) => {
  const navegar = useNavigate();
  const isMobile = useIsMobile();
  const [carregandoLocalizacao, setCarregandoLocalizacao] = useState(false);
  const CORES = usarCores();

  const iconeUsuario = L.divIcon({
    className: 'icone-usuario-leaft',
    html: `<div style="width: 18px; height: 18px; background-color: ${CORES.primaria}; border: 3px solid ${CORES.superficie}; border-radius: 50%; box-shadow: 0 0 0 6px rgba(12, 92, 62, 0.25);"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });

  const iconeJardim = L.divIcon({
    className: 'icone-jardim-leaft',
    html: `<div style="width: 30px; height: 30px; background-color: ${CORES.primaria}; border: 3px solid ${CORES.superficie}; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); box-shadow: 0 2px 8px rgba(46, 64, 69, 0.25); display: flex; align-items: center; justify-content: center;"><div style="width: 10px; height: 10px; background-color: ${CORES.acao}; border-radius: 50%; transform: rotate(45deg);"></div></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 28],
  });

  const iconeJardimColheita = L.divIcon({
    className: 'icone-jardim-colheita-leaft',
    html: `<div style="width: 32px; height: 32px; background-color: ${CORES.acao}; border: 3px solid ${CORES.superficie}; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); box-shadow: 0 2px 8px rgba(46, 64, 69, 0.25); display: flex; align-items: center; justify-content: center;"><div style="width: 10px; height: 10px; background-color: ${CORES.primaria}; border-radius: 50%; transform: rotate(45deg);"></div></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 30],
  });

  const coordenadasCentral: [number, number] = coordenadasUsuario
    ? [coordenadasUsuario.latitude, coordenadasUsuario.longitude]
    : [-8.1620, -34.9435];

  const limitesMapa = L.latLngBounds(
    jardins.map((jardim) => [jardim.latitude, jardim.longitude] as [number, number])
  );

  useEffect(() => {
    if (!coordenadasUsuario && navigator.geolocation) {
      setCarregandoLocalizacao(true);
      const timeoutId = setTimeout(() => setCarregandoLocalizacao(false), 10000);
      return () => clearTimeout(timeoutId);
    }
    return () => undefined;
  }, [coordenadasUsuario]);

  return (
    <div
      style={{
        position: 'relative',
        height: isMobile ? '380px' : altura,
        width: '100%',
            borderRadius: RAIO_BORDA,
        overflow: 'hidden',
        border: `1px solid ${CORES.bordaSuave}`,
      }}
    >
      <MapContainer
        center={coordenadasCentral}
        zoom={14}
        scrollWheelZoom={false}
        keyboard={false}
        style={{ height: '100%', width: '100%' }}
        bounds={jardins.length > 0 ? limitesMapa : undefined}
        boundsOptions={{ padding: [40, 40] }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> colaboradores'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ComponenteAjusteVisao coordenadas={coordenadasCentral} />
        <ComponenteTeclado rotulo="Mapa de jardins medicinais. Use as setas do teclado para mover o mapa." />

        {coordenadasUsuario && (
          <Marker position={[coordenadasUsuario.latitude, coordenadasUsuario.longitude]} icon={iconeUsuario}>
            <Popup>
              <div style={{ fontFamily: FONTES.corpo, maxWidth: '220px' }}>
                <strong style={{ color: CORES.primaria }}>Sua Localização</strong>
                <div style={{ fontSize: '0.8rem', marginTop: '0.25rem', color: CORES.textoSuave }}>
                  Coordenadas obtidas via GPS
                </div>
              </div>
            </Popup>
          </Marker>
        )}

        {jardins.map((jardim) => (
          <Marker
            key={jardim.id}
            position={[jardim.latitude, jardim.longitude]}
            icon={jardim.aviso_colheita_ativo ? iconeJardimColheita : iconeJardim}
          >
            <Popup>
              <div
                style={{
                  fontFamily: FONTES.corpo,
                  minWidth: isMobile ? '0' : '240px',
                  maxWidth: '100%',
                  overflowWrap: 'break-word',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: CORES.primaria }}>
                  {jardim.nome}
                </div>
                <div style={{ fontSize: '0.8rem', color: CORES.textoSuave }}>
                  {jardim.endereco}
                </div>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <Cracha variante={jardim.tipo_jardim === 'publico' ? 'primaria' : 'neutra'}>
                    {jardim.tipo_jardim === 'publico' ? 'Público' : 'Particular'}
                  </Cracha>
                  {jardim.aviso_colheita_ativo && (
                    <Cracha variante="acao">Colheita Ativa</Cracha>
                  )}
                </div>
                <div style={{ fontSize: '0.8rem' }}>
                  <strong>Responsável:</strong> {jardim.nome_responsavel}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
                  <Botao
                    variante="acao"
                    tamanho="pequeno"
                    onClick={() => {
                      if (aoSolicitarVisita) {
                        aoSolicitarVisita(jardim.id);
                      } else {
                        navegar(`/agendar-visita?jardim=${jardim.id}`);
                      }
                    }}
                  >
                    Agendar Visita
                  </Botao>
                  <Botao
                    variante="contorno"
                    tamanho="pequeno"
                    onClick={() => navegar(`/jardim/${jardim.id}`)}
                  >
                    Ver Detalhes
                  </Botao>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {carregandoLocalizacao && (
        <div
          style={{
            position: 'absolute',
            top: '1rem',
            left: '1rem',
            zIndex: 500,
            backgroundColor: CORES.superficie,
            padding: '0.5rem 0.75rem',
            borderRadius: RAIO_BORDA,
            fontSize: '0.8rem',
            fontFamily: FONTES.corpo,
            boxShadow: SOMBRAS.media,
          }}
        >
            Buscando sua localização...
        </div>
      )}

      {jardins.length > 0 && (
        <details
          style={{
            position: 'absolute',
            bottom: '1rem',
            left: '1rem',
            zIndex: 500,
            maxWidth: 'min(340px, calc(100% - 2rem))',
            backgroundColor: CORES.superficie,
            border: `1px solid ${CORES.bordaSuave}`,
            borderRadius: RAIO_BORDA,
            boxShadow: SOMBRAS.media,
            fontFamily: FONTES.corpo,
          }}
        >
          <summary
            style={{
              cursor: 'pointer',
              padding: '0.6rem 0.75rem',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: CORES.primaria,
            }}
          >
            Ver jardins como lista
          </summary>
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: '0.25rem 0.5rem 0.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.35rem',
              maxHeight: '50vh',
              overflowY: 'auto',
            }}
          >
            {jardins.map((jardim) => (
              <li
                key={jardim.id}
                style={{ padding: '0.5rem 0.25rem', borderTop: `1px solid ${CORES.bordaSuave}` }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: CORES.primaria }}>
                  {jardim.nome}
                </div>
                <div style={{ fontSize: '0.78rem', color: CORES.textoSuave }}>
                  {jardim.endereco}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.4rem', flexWrap: 'wrap' }}>
                  <Botao
                    variante="acao"
                    tamanho="pequeno"
                    onClick={() => {
                      if (aoSolicitarVisita) aoSolicitarVisita(jardim.id);
                      else navegar(`/agendar-visita?jardim=${jardim.id}`);
                    }}
                  >
                    Agendar
                  </Botao>
                  <Botao variante="contorno" tamanho="pequeno" onClick={() => navegar(`/jardim/${jardim.id}`)}>
                    Detalhes
                  </Botao>
                </div>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
};
