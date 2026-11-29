/**
 * Farmácia Viva em Rede - Configuração Tailwind (adaptador de infraestrutura)
 *
 * Deriva toda a paleta, tipografia, raios e sombras da fonte canônica
 * `src/core/tema/tokens.ts`. Não redefina cores aqui: altere os tokens.
 */

/** @type {import('tailwindcss').Config} */
import {
  CORES_CLARO,
  FONTES,
  RAIO_BORDA,
  SOMBRAS,
} from './src/core/tema/tokens';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Paleta de Cores Institucional - derivada de tokens.ts */
        primaria: {
          DEFAULT: CORES_CLARO.primaria,
          escura: CORES_CLARO.primariaEscura,
          clara: CORES_CLARO.primariaSuaveForte,
          suave: CORES_CLARO.primariaSuave,
        },
        secundaria: {
          DEFAULT: CORES_CLARO.secundaria,
          escura: CORES_CLARO.secundariaEscura,
          clara: CORES_CLARO.secundariaSuave,
        },
        acao: {
          DEFAULT: CORES_CLARO.acao,
          escura: CORES_CLARO.acaoEscura,
          clara: CORES_CLARO.acaoSuave,
        },
        fundo: {
          DEFAULT: CORES_CLARO.fundo,
          superficie: CORES_CLARO.superficie,
        },
        texto: {
          principal: CORES_CLARO.textoPrincipal,
          suave: CORES_CLARO.textoSuave,
        },
        borda: {
          suave: CORES_CLARO.bordaSuave,
          forte: CORES_CLARO.bordaForte,
        },
        erro: {
          DEFAULT: CORES_CLARO.erro,
          suave: CORES_CLARO.erroSuave,
        },
        sucesso: {
          DEFAULT: CORES_CLARO.sucesso,
          suave: CORES_CLARO.sucessoSuave,
        },
      },
      fontFamily: {
        /* Hierarquia Tipográfica Oficial */
        titulos: ['Montserrat', 'Poppins', 'sans-serif'],
        subtitulos: ['Montserrat', 'Open Sans', 'sans-serif'],
        corpo: ['Inter', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        /* Raio de Borda Padronizado em 8px conforme diretriz de UI/UX */
        padrao: RAIO_BORDA,
        DEFAULT: RAIO_BORDA,
      },
      boxShadow: {
        suave: SOMBRAS.suave,
        media: SOMBRAS.media,
        destaque: SOMBRAS.elevada,
      },
    },
  },
  plugins: [],
};