/**
 * Serviço de geolocalização e cálculo de distâncias.
 * Usa navigator.geolocation com fallbacks e fórmula de Haversine.
 */

import type { JardimMedicinal } from '../core/modelos/entidades';

export interface Coordenadas {
  latitude: number;
  longitude: number;
  precisao?: number;
}

export type EstadoGeolocalizacao =
  | 'ocioso'
  | 'solicitando'
  | 'sucesso'
  | 'permissao_negada'
  | 'indisponivel'
  | 'tempo_esgotado'
  | 'erro';

export interface ResultadoGeolocalizacao {
  coordenadas: Coordenadas | null;
  estado: EstadoGeolocalizacao;
  mensagemErro?: string;
  usandoLocalizacaoPadrao: boolean;
}

export interface JardimComDistancia extends JardimMedicinal {
  distanciaEmKm: number;
  distanciaFormatada: string;
}

/**
 * Coordenadas de referência padrão (IFPE Jaboatão dos Guararapes - PE).
 */
export const COORDENADAS_PADRAO: Coordenadas = {
  latitude: -8.1620,
  longitude: -34.9435,
};

const RAIO_TERRA_KM = 6371;

function grausParaRadianos(graus: number): number {
  return (graus * Math.PI) / 180;
}

export function calcularDistanciaHaversine(
  origem: Coordenadas,
  destino: Coordenadas
): number {
  const dLat = grausParaRadianos(destino.latitude - origem.latitude);
  const dLon = grausParaRadianos(destino.longitude - origem.longitude);

  const lat1 = grausParaRadianos(origem.latitude);
  const lat2 = grausParaRadianos(destino.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return RAIO_TERRA_KM * c;
}

export function formatarDistancia(distanciaEmKm: number): string {
  if (distanciaEmKm < 1) {
    const metros = Math.round(distanciaEmKm * 1000);
    return `${metros} m`;
  }
  return `${distanciaEmKm.toFixed(1).replace('.', ',')} km`;
}

export function obterLocalizacaoAtual(
  timeoutMs: number = 8000
): Promise<ResultadoGeolocalizacao> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      resolve({
        coordenadas: COORDENADAS_PADRAO,
        estado: 'indisponivel',
        mensagemErro: 'A API de geolocalização não é suportada neste navegador.',
        usandoLocalizacaoPadrao: true,
      });
      return;
    }

    const opcoes: PositionOptions = {
      enableHighAccuracy: true,
      timeout: timeoutMs,
      maximumAge: 60000,
    };

    navigator.geolocation.getCurrentPosition(
      (posicao) => {
        resolve({
          coordenadas: {
            latitude: posicao.coords.latitude,
            longitude: posicao.coords.longitude,
            precisao: posicao.coords.accuracy,
          },
          estado: 'sucesso',
          usandoLocalizacaoPadrao: false,
        });
      },
      (erro) => {
        let estadoErro: EstadoGeolocalizacao = 'erro';
        let mensagem = 'Ocorreu um erro ao obter a localização.';

        switch (erro.code) {
          case erro.PERMISSION_DENIED:
            estadoErro = 'permissao_negada';
            mensagem = 'Permissão de geolocalização negada pelo usuário.';
            break;
          case erro.POSITION_UNAVAILABLE:
            estadoErro = 'indisponivel';
            mensagem = 'Sinal de localização GPS indisponível no momento.';
            break;
          case erro.TIMEOUT:
            estadoErro = 'tempo_esgotado';
            mensagem = 'O tempo limite para obter a localização expirou.';
            break;
        }

        resolve({
          coordenadas: COORDENADAS_PADRAO,
          estado: estadoErro,
          mensagemErro: mensagem,
          usandoLocalizacaoPadrao: true,
        });
      },
      opcoes
    );
  });
}

export function calcularDistanciasEOrdenar(
  jardins: JardimMedicinal[],
  origem: Coordenadas
): JardimComDistancia[] {
  const enriquecidos: JardimComDistancia[] = jardins.map((jardim) => {
    const distanciaEmKm = calcularDistanciaHaversine(origem, {
      latitude: jardim.latitude,
      longitude: jardim.longitude,
    });

    return {
      ...jardim,
      distanciaEmKm,
      distanciaFormatada: formatarDistancia(distanciaEmKm),
    };
  });

  return enriquecidos.sort((a, b) => a.distanciaEmKm - b.distanciaEmKm);
}
