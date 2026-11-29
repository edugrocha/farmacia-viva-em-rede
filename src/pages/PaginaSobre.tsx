/**
 * Página Sobre: missão, princípios, papéis e compromissos do projeto.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Cartao } from '../components/ui/Cartao';
import { BrotoBotanico } from '../components/ui/BrotoBotanico';
import { FONTES, RAIO_BORDA, SOMBRAS } from '../core/tema/tokens';
import { useIsMobile } from '../core/tema/useMediaQuery';
import { usarCores } from '../core/tema/usarCores';

export const PaginaSobre: React.FC = () => {
  const isMobile = useIsMobile();
  const CORES = usarCores();

  const principios = [
    {
      titulo: 'Acesso Comunitário',
      descricao: 'Aproximar moradores de plantas medicinais locais e reais, tornando o conhecimento acessível a todos.',
    },
    {
      titulo: 'Orientação Responsável',
      descricao: 'Basear toda informação de saúde em fontes oficiais (ANVISA, SUS, Farmacopeia Brasileira), sem fabricar evidências.',
    },
    {
      titulo: 'Saberes em Rede',
      descricao: 'Valorizar a troca comunitária de conhecimento tradicional entre moradores, agentes de saúde e extensionistas.',
    },
    {
      titulo: 'Proximidade Geográfica',
      descricao: 'O mapeamento local torna os recursos concretos e alcançáveis, conectando pessoas a jardins próximos.',
    },
  ];

  const papéis = [
    {
      papel: 'Morador / Comunidade',
      descricao: 'Consulta o mapa de jardins, conhece espécies, participa do fórum, agenda visitas e acessa o assistente.',
    },
    {
      papel: 'Agente Comunitário de Saúde',
      descricao: 'Apoia a comunidade no uso seguro de plantas medicinais e media o acesso aos recursos da rede.',
    },
    {
      papel: 'Extensionista Agrícola',
      descricao: 'Cadastra e gerencia jardins medicinais, emite alertas de colheita e orienta tecnicamente os responsáveis.',
    },
    {
      papel: 'Responsável por Jardim',
      descricao: 'Administra um horto medicinal, mantém informações atualizadas e gerencia alertas de colheita ativa.',
    },
  ];

  const compromissos = [
    'Dados validados por fontes oficiais: ANVISA, SUS, Farmacopeia Brasileira, Embrapa e REFLORA/RBG Kew.',
    'Nenhuma recomendação clínica fabricada, depoimentos inventados ou evidências não rastreáveis.',
    'Informação transparente e rastreável, sem promessas que a rede não possa cumprir.',
    'Desenvolvido em parceria com o IFPE — Campus Jaboatão dos Guararapes (projeto de extensão).',
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      {/* Hero Section */}
      <section aria-labelledby="titulo-sobre">
        <div
          style={{
            textAlign: 'center',
            padding: isMobile ? '2rem 1rem' : '3rem 2rem',
            background: `linear-gradient(135deg, ${CORES.primariaSuave} 0%, ${CORES.secundariaSuave} 100%)`,
            borderRadius: RAIO_BORDA,
            border: `1px solid ${CORES.bordaSuave}`,
          }}
        >
          <h1
            id="titulo-sobre"
            style={{
              fontFamily: FONTES.titulos,
              fontSize: isMobile ? 'clamp(1.75rem, 6vw, 2.5rem)' : 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              color: CORES.primaria,
              margin: '0 0 1rem',
              lineHeight: 1.2,
            }}
          >
            Sobre a Farmácia Viva em Rede
          </h1>
          <p
            style={{
              fontFamily: FONTES.corpo,
              fontSize: isMobile ? '1.05rem' : '1.15rem',
              color: CORES.textoPrincipal,
              maxWidth: '680px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Uma plataforma comunitária que conecta moradores a jardins medicinais urbanos reais e próximos,
            unindo mapeamento geoespacial local a orientação de saúde respaldada por fontes oficiais.
          </p>
        </div>
      </section>

      {/* Missão e Origem */}
      <section aria-labelledby="titulo-missao">
        <h2
          id="titulo-missao"
          style={{
            fontFamily: FONTES.titulos,
            fontSize: isMobile ? '1.5rem' : '1.75rem',
            fontWeight: 700,
            color: CORES.textoPrincipal,
            marginBottom: '1rem',
          }}
        >
          Nossa Missão
        </h2>
        <Cartao>
          <div style={{ fontFamily: FONTES.corpo, fontSize: '1rem', lineHeight: 1.8, color: CORES.textoPrincipal }}>
            <p style={{ margin: '0 0 1rem' }}>
              A <strong>Farmácia Viva em Rede</strong> nasceu como projeto de extensão do 
              <strong> IFPE — Campus Jaboatão dos Guararapes</strong> para resolver um problema real:
              comunidades urbanas têm dificuldade em encontrar plantas medicinais confiáveis perto de casa,
              e o conhecimento tradicional muitas vezes se perde por falta de canais estruturados de troca.
            </p>
            <p style={{ margin: '0 0 1rem' }}>
              A plataforma faz três coisas:
            </p>
            <ul style={{ margin: '0 0 1rem', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><strong>Mapeia</strong> jardins medicinais urbanos com localização geográfica precisa.</li>
              <li><strong>Orienta</strong> com base em fontes oficiais (ANVISA, SUS, Farmacopeia Brasileira, Embrapa).</li>
              <li><strong>Conecta</strong> moradores, agentes de saúde, extensionistas e responsáveis por jardins em uma rede colaborativa.</li>
            </ul>
            <p style={{ margin: 0 }}>
              O resultado: <strong>acesso comunitário a plantas e orientação segura</strong> — moradores encontram
              recursos locais reais e recebem informação de saúde em que podem confiar.
            </p>
          </div>
        </Cartao>
      </section>

      {/* Princípios */}
      <section aria-labelledby="titulo-principios">
        <h2
          id="titulo-principios"
          style={{
            fontFamily: FONTES.titulos,
            fontSize: isMobile ? '1.5rem' : '1.75rem',
            fontWeight: 700,
            color: CORES.textoPrincipal,
            marginBottom: '1rem',
          }}
        >
          Princípios que nos guiam
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: '1rem',
          }}
        >
            {principios.map((p) => (
              <Cartao key={p.titulo} destacado>
                <div>
                  <h3 style={{ fontFamily: FONTES.titulos, fontSize: '1.05rem', fontWeight: 700, color: CORES.primaria, margin: '0 0 0.4rem' }}>
                    {p.titulo}
                  </h3>
                  <p style={{ fontFamily: FONTES.corpo, fontSize: '0.9rem', color: CORES.textoPrincipal, lineHeight: 1.6, margin: 0 }}>
                    {p.descricao}
                  </p>
                </div>
            </Cartao>
          ))}
        </div>
      </section>

      {/* Papéis na Rede */}
      <section aria-labelledby="titulo-papeis">
        <h2
          id="titulo-papeis"
          style={{
            fontFamily: FONTES.titulos,
            fontSize: isMobile ? '1.5rem' : '1.75rem',
            fontWeight: 700,
            color: CORES.textoPrincipal,
            marginBottom: '1rem',
          }}
        >
          Quem faz parte da rede
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: '1rem',
          }}
        >
          {papéis.map((p) => (
            <Cartao key={p.papel}>
              <h3 style={{ fontFamily: FONTES.titulos, fontSize: '1rem', fontWeight: 700, color: CORES.primaria, margin: '0 0 0.5rem' }}>
                {p.papel}
              </h3>
              <p style={{ fontFamily: FONTES.corpo, fontSize: '0.9rem', color: CORES.textoPrincipal, lineHeight: 1.6, margin: 0 }}>
                {p.descricao}
              </p>
            </Cartao>
          ))}
        </div>
      </section>

      {/* Compromissos de Qualidade */}
      <section aria-labelledby="titulo-compromissos">
        <h2
          id="titulo-compromissos"
          style={{
            fontFamily: FONTES.titulos,
            fontSize: isMobile ? '1.5rem' : '1.75rem',
            fontWeight: 700,
            color: CORES.textoPrincipal,
            marginBottom: '1rem',
          }}
        >
          Compromissos de qualidade e transparência
        </h2>
        <Cartao>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {compromissos.map((c, i) => (
              <li key={i} style={{ fontFamily: FONTES.corpo, fontSize: '0.95rem', color: CORES.textoPrincipal, lineHeight: 1.6, display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <span style={{ flexShrink: 0, marginTop: '0.15rem' }}><BrotoBotanico /></span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </Cartao>
      </section>

      {/* CTA Final */}
      <section aria-labelledby="titulo-participe">
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <h2
            id="titulo-participe"
            style={{
              fontFamily: FONTES.titulos,
              fontSize: isMobile ? '1.5rem' : '1.75rem',
              fontWeight: 700,
              color: CORES.textoPrincipal,
              marginBottom: '0.75rem',
            }}
          >
            Faça parte desta rede
          </h2>
          <p style={{ fontFamily: FONTES.corpo, fontSize: '1rem', color: CORES.textoSuave, maxWidth: '500px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
            Conheça os jardins próximos, compartilhe seu saber, agende uma visita técnica.
            A farmácia viva cresce com a participação de cada um.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/jardins"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem 2rem',
                borderRadius: RAIO_BORDA,
                textDecoration: 'none',
                fontFamily: FONTES.corpo,
                fontWeight: 600,
                fontSize: '1rem',
                color: CORES.textoSobrePrimaria,
                backgroundColor: CORES.primaria,
                transition: 'filter 0.15s ease',
              }}
            >
              Explorar Jardins
            </Link>
            <Link
              to="/forum"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem 2rem',
                borderRadius: RAIO_BORDA,
                textDecoration: 'none',
                fontFamily: FONTES.corpo,
                fontWeight: 600,
                fontSize: '1rem',
                color: CORES.primaria,
                border: `2px solid ${CORES.primaria}`,
                transition: 'background-color 0.15s ease',
              }}
            >
              Participar do Fórum
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};