/**
 * Detalhes do jardim. Layout mobile-first com seção expandível por espécie.
 */

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { repositorioJardins } from '../data/repositorios';
import { MapaLeaflet } from '../components/mapa/MapaLeaflet';
import { Cartao } from '../components/ui/Cartao';
import { Cracha } from '../components/ui/Cracha';
import { Botao } from '../components/ui/Botao';
import { BrotoBotanico } from '../components/ui/BrotoBotanico';
import { Secao } from '../components/ui/Secao';
import { InfoRow } from '../components/ui/InfoRow';
import { JardimCabecalho } from '../components/jardins/JardimCabecalho';
import { EspecieChips } from '../components/jardins/EspecieChips';
import { EspecieDetalhesPanel } from '../components/jardins/EspecieDetalhesPanel';
import { ModalAgendarVisita } from '../components/visitas/ModalAgendarVisita';
import { FONTES, RAIO_BORDA } from '../core/tema/tokens';
import { usarCores } from '../core/tema/usarCores';
import type { JardimMedicinal } from '../core/modelos/entidades';
import type { EspeciePlanta } from '../core/modelos/entidades';

// ─────────────────────────────────────────────────────────────────────────────
// Componente
// ─────────────────────────────────────────────────────────────────────────────

export const PaginaJardimDetalhes: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navegar = useNavigate();
  const CORES = usarCores();

  const [jardim, setJardim] = useState<JardimMedicinal | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [modalVisitaAberto, setModalVisitaAberto] = useState(false);
  const [mensagemSucesso, setMensagemSucesso] = useState('');
  const [especieSelecionada, setEspecieSelecionada] = useState<EspeciePlanta | null>(null);

  useEffect(() => {
    const carregar = async () => {
      if (!id) return;
      try {
        const encontrado = await repositorioJardins.buscarPorId(Number(id));
        setJardim(encontrado);
      } catch (erro) {
        console.error('Erro ao carregar jardim:', erro);
      } finally {
        setCarregando(false);
      }
    };
    carregar();
  }, [id]);

  if (carregando) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: CORES.textoSuave }}>
        Carregando detalhes do jardim…
      </div>
    );
  }

  if (!jardim) {
    return (
      <Cartao>
        <p>Jardim não encontrado.</p>
        <Botao variante="contorno" onClick={() => navegar('/jardins')}>
          Voltar para Jardins
        </Botao>
      </Cartao>
    );
  }

  // Resolve espécies com dados botânicos disponíveis
  const slugsCatalogados: string[] = jardim.especies_slugs ?? [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* ── Banner de sucesso ─────────────────────────────────────────────── */}
      {mensagemSucesso && (
        <div
          role="status"
          aria-live="polite"
          style={{
            padding: '0.75rem',
            borderRadius: RAIO_BORDA,
            backgroundColor: CORES.primariaSuave,
            color: CORES.primaria,
            fontWeight: 600,
            fontFamily: FONTES.corpo,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <BrotoBotanico />
          <span>{mensagemSucesso}</span>
        </div>
      )}

      <JardimCabecalho
        jardim={jardim}
        onVoltar={() => navegar('/jardins')}
        onAgendar={() => setModalVisitaAberto(true)}
      />

      {/* ── Grid: info + mapa ─────────────────────────────────────────────── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '1.25rem',
        }}
      >
        {/* Informações do Jardim */}
        <Cartao>
          <Secao titulo="Informações do Jardim">
            <InfoRow label="Responsável" valor={jardim.nome_responsavel} />
            <InfoRow label="Contato" valor={jardim.contato_responsavel} />
            <InfoRow label="Endereço" valor={jardim.endereco} />
            <InfoRow
              label="Tipo"
              valor={jardim.tipo_jardim === 'publico' ? 'Público' : 'Particular'}
            />
          </Secao>
          {jardim.aviso_colheita_ativo && (
            <div style={{ marginTop: '0.75rem' }}>
              <Cracha variante="acao">Colheita Ativa</Cracha>
            </div>
          )}
        </Cartao>

        {/* Mapa */}
        <MapaLeaflet
          jardins={[jardim]}
          coordenadasUsuario={null}
          altura="320px"
          aoSolicitarVisita={() => setModalVisitaAberto(true)}
        />
      </div>

      {/* ── Espécies disponíveis ──────────────────────────────────────────── */}
      <Cartao>
        <Secao titulo="Espécies Disponíveis">
          <p style={{ fontSize: '0.82rem', color: CORES.textoSuave, margin: '0 0 0.75rem', fontFamily: FONTES.corpo }}>
            Selecione uma espécie para ver informações botânicas detalhadas.
          </p>
          <EspecieChips
            plantas={jardim.plantas_disponiveis}
            slugs={slugsCatalogados}
            slugSelecionado={especieSelecionada?.slug ?? null}
            onToggle={setEspecieSelecionada}
          />
          <EspecieDetalhesPanel especie={especieSelecionada} />
        </Secao>
      </Cartao>

      {/* Modal de agendamento */}
      <ModalAgendarVisita
        aberto={modalVisitaAberto}
        aoFechar={() => setModalVisitaAberto(false)}
        aoAgendarSucesso={() => {
          setMensagemSucesso('Visita agendada com sucesso!');
          setTimeout(() => setMensagemSucesso(''), 4000);
        }}
        jardimPreSelecionado={jardim}
        jardinsDisponiveis={[jardim]}
      />
    </div>
  );
};
