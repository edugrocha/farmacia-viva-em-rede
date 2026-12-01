/**
 * Fórum da comunidade: lista de tópicos, comentários e criação de novos tópicos.
 */

import React, { useState } from 'react';
import { Cartao } from '../ui/Cartao';
import { Cracha } from '../ui/Cracha';
import { Botao } from '../ui/Botao';
import { ModalCriarTopico } from './ModalCriarTopico';
import {
  IconeAnexo,
  BotaoIcone,
  gerarAnexoMock,
  LIMITE_ANEXO,
  ICONE_ANEXO,
  type TipoAnexo,
} from './AnexosTopico';
import { RAIO_BORDA, FONTES } from '../../core/tema/tokens';
import { repositorioForum } from '../../data/repositorios';
import { usarAutenticacao } from '../../core/autenticacao/ContextoAutenticacao';
import type { TopicoForum } from '../../core/modelos/entidades';
import { usarCores } from '../../core/tema/usarCores';

export interface VisualizacaoForumProps {
  topicosIniciais?: TopicoForum[];
}

export const VisualizacaoForum: React.FC<VisualizacaoForumProps> = ({ topicosIniciais = [] }) => {
  const [topicos, setTopicos] = useState<TopicoForum[]>(topicosIniciais);
  const [modalAberto, setModalAberto] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const { usuarioAtivo } = usarAutenticacao();
  const CORES = usarCores();

  const aoCriarTopico = (novoTopico: TopicoForum) => {
    setTopicos((anteriores) => [novoTopico, ...anteriores]);
  };

  const adicionarComentario = async (topicoId: number, conteudo: string) => {
    if (!conteudo.trim()) return;
    if (!usuarioAtivo) return;
    setCarregando(true);
    try {
      const comentario = await repositorioForum.adicionarComentario({
        topico_id: topicoId,
        usuario_id: usuarioAtivo.id,
        usuario_nome: usuarioAtivo.nome,
        conteudo: conteudo.trim(),
        badges_atribuidas: [],
      });

      setTopicos((anteriores) =>
        anteriores.map((topico) =>
          topico.id === topicoId
            ? { ...topico, comentarios: [...topico.comentarios, comentario] }
            : topico
        )
      );
    } catch (erro) {
      console.error('Erro ao adicionar comentário:', erro);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <p style={{ margin: 0, color: CORES.textoSuave }}>
          Discussões entre agentes de saúde, extensionistas e comunidade.
        </p>
        <Botao variante="primario" onClick={() => setModalAberto(true)}>
          Novo Tópico
        </Botao>
      </div>

      {topicos.length === 0 ? (
        <Cartao>
          <p style={{ textAlign: 'center', color: CORES.textoSuave }}>
            Nenhum tópico criado ainda. Seja o primeiro a participar!
          </p>
        </Cartao>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {topicos.map((topico) => (
            <Cartao key={topico.id}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div>
                  <Cracha variante="secundaria">{topico.usuario?.nome || 'Usuário'}</Cracha>
                </div>
                <h2
                  style={{
                    margin: 0,
                    fontFamily: FONTES.titulos,
                    fontSize: '1.1rem',
                    color: CORES.primaria,
                    overflowWrap: 'break-word',
                  }}
                >
                  {topico.titulo}
                </h2>
                <p style={{ margin: 0, lineHeight: 1.6, overflowWrap: 'break-word' }}>{topico.descricao}</p>

                {(topico.imagens.length > 0 ||
                  (topico.videos?.length ?? 0) > 0 ||
                  (topico.arquivos?.length ?? 0) > 0) && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {topico.imagens.length > 0 && (
                      <div
                        role="list"
                        aria-label="Imagens anexadas"
                        style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
                      >
                        {topico.imagens.map((src, indice) => (
                          <a
                            role="listitem"
                            key={`${src}-${indice}`}
                            href={src}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Abrir imagem ${indice + 1} em nova aba`}
                            style={{
                              display: 'block',
                              borderRadius: RAIO_BORDA,
                              overflow: 'hidden',
                              border: `1px solid ${CORES.bordaSuave}`,
                            }}
                          >
                            <img
                              src={src}
                              alt={`Imagem ${indice + 1} do tópico ${topico.titulo}`}
                              loading="lazy"
                              style={{
                                display: 'block',
                                width: '140px',
                                height: '100px',
                                objectFit: 'cover',
                                backgroundColor: CORES.fundo,
                              }}
                            />
                          </a>
                        ))}
                      </div>
                    )}

                    {(topico.videos?.length ?? 0) > 0 && (
                      <ul
                        role="list"
                        aria-label="Vídeos anexados"
                        style={{
                          listStyle: 'none',
                          margin: 0,
                          padding: 0,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.35rem',
                        }}
                      >
                        {topico.videos!.map((src, indice) => (
                          <li role="listitem" key={`${src}-${indice}`}>
                            <a
                              href={src}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                minHeight: '44px',
                                color: CORES.primaria,
                                fontFamily: FONTES.corpo,
                                fontSize: '0.88rem',
                                fontWeight: 600,
                                textDecoration: 'none',
                              }}
                            >
                              <IconeAnexo tipo="video" /> Vídeo {indice + 1}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}

                    {(topico.arquivos?.length ?? 0) > 0 && (
                      <ul
                        role="list"
                        aria-label="Arquivos anexados"
                        style={{
                          listStyle: 'none',
                          margin: 0,
                          padding: 0,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.35rem',
                        }}
                      >
                        {topico.arquivos!.map((nome, indice) => (
                          <li role="listitem" key={`${nome}-${indice}`}>
                            <a
                              href={nome}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                minHeight: '44px',
                                color: CORES.primaria,
                                fontFamily: FONTES.corpo,
                                fontSize: '0.88rem',
                                fontWeight: 600,
                                textDecoration: 'none',
                                overflowWrap: 'break-word',
                              }}
                            >
                              <IconeAnexo tipo="arquivo" /> {nome}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                <div
                  style={{
                    borderTop: `1px solid ${CORES.bordaSuave}`,
                    paddingTop: '0.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                  }}
                >
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: CORES.textoSuave }}>
                    Comentários ({topico.comentarios.length})
                  </div>
                  {topico.comentarios.map((comentario) => (
                    <div
                      key={comentario.id}
                      style={{
                        padding: '0.6rem 0.75rem',
                        backgroundColor: CORES.fundo,
                        borderRadius: RAIO_BORDA,
                        fontSize: '0.85rem',
                      }}
                    >
                      <strong>{comentario.usuario_nome}:</strong> {comentario.conteudo}
                    </div>
                  ))}
                  <FormularioComentario
                    aoEnviar={(conteudo) => adicionarComentario(topico.id, conteudo)}
                    carregando={carregando}
                  />
                </div>
              </div>
            </Cartao>
          ))}
        </div>
      )}

      <ModalCriarTopico
        aberto={modalAberto}
        aoFechar={() => setModalAberto(false)}
        aoCriar={aoCriarTopico}
      />
    </div>
  );
};

interface FormularioComentarioProps {
  aoEnviar: (conteudo: string) => void;
  carregando: boolean;
}

interface AnexoComentario {
  tipo: TipoAnexo;
  item: string;
}

const FormularioComentario: React.FC<FormularioComentarioProps> = ({ aoEnviar, carregando }) => {
  const CORES = usarCores();
  const [conteudo, setConteudo] = useState('');
  const [anexos, setAnexos] = useState<AnexoComentario[]>([]);

  const contarTipo = (tipo: TipoAnexo) => anexos.filter((a) => a.tipo === tipo).length;

  const adicionarAnexo = (tipo: TipoAnexo) => {
    if (contarTipo(tipo) >= LIMITE_ANEXO) return;
    setAnexos((anteriores) => [
      ...anteriores,
      { tipo, item: gerarAnexoMock(tipo, contarTipo(tipo) + 1) },
    ]);
  };

  const aoSubmeter = (evento: React.FormEvent) => {
    evento.preventDefault();
    if (!conteudo.trim()) return;
    aoEnviar(conteudo);
    setConteudo('');
    setAnexos([]);
  };

  return (
    <form onSubmit={aoSubmeter} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          value={conteudo}
          onChange={(e) => setConteudo(e.target.value)}
          placeholder="Escreva um comentário..."
          aria-label="Novo comentário"
          style={{
            flex: 1,
            padding: '0.6rem 0.75rem',
            borderRadius: RAIO_BORDA,
            border: `1px solid ${CORES.bordaSuave}`,
            fontFamily: FONTES.corpo,
            fontSize: '0.85rem',
          }}
        />
        <Botao type="submit" variante="secundario" tamanho="pequeno" disabled={carregando}>
          Responder
        </Botao>
      </div>

      <div
        role="group"
        aria-label="Anexar ao comentário"
        style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}
      >
        <BotaoIcone
          rotulo="Anexar imagem"
          onClick={() => adicionarAnexo('imagens')}
          disabled={contarTipo('imagens') >= LIMITE_ANEXO}
        >
          <IconeAnexo tipo="imagem" />
        </BotaoIcone>
        <BotaoIcone
          rotulo="Anexar vídeo"
          onClick={() => adicionarAnexo('videos')}
          disabled={contarTipo('videos') >= LIMITE_ANEXO}
        >
          <IconeAnexo tipo="video" />
        </BotaoIcone>
        <BotaoIcone
          rotulo="Anexar arquivo"
          onClick={() => adicionarAnexo('arquivos')}
          disabled={contarTipo('arquivos') >= LIMITE_ANEXO}
        >
          <IconeAnexo tipo="arquivo" />
        </BotaoIcone>
        <span style={{ fontSize: '0.75rem', color: CORES.textoSuave, fontFamily: FONTES.corpo }}>
          Anexos
        </span>
      </div>

      {anexos.length > 0 && (
        <ul
          role="list"
          aria-label="Anexos do comentário"
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.35rem',
          }}
        >
          {anexos.map((anexo, indice) => (
            <li
              role="listitem"
              key={`${anexo.item}-${indice}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                padding: '0.4rem 0.6rem',
                backgroundColor: CORES.fundo,
                borderRadius: RAIO_BORDA,
                fontFamily: FONTES.corpo,
                fontSize: '0.82rem',
                color: CORES.textoPrincipal,
              }}
            >
              <span
                style={{
                  minWidth: 0,
                  overflowWrap: 'break-word',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <IconeAnexo tipo={ICONE_ANEXO[anexo.tipo]} />
                {anexo.item}
              </span>
              <button
                type="button"
                onClick={() => setAnexos((anteriores) => anteriores.filter((_, i) => i !== indice))}
                aria-label={`Remover anexo ${anexo.item}`}
                style={{
                  all: 'unset',
                  cursor: 'pointer',
                  color: CORES.erro,
                  fontWeight: 700,
                  padding: '0.25rem 0.5rem',
                  minHeight: '44px',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
};
