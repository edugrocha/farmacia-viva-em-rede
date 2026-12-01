// Tokens visuais: a fonte única do design system.
// tailwind.config.js e variaveis.css são espelhos daqui.

export const CORES_CLARO = {
  primaria: '#0C5C3E',
  primariaEscura: '#084E33',
  primariaSuave: '#E8F1ED',
  primariaSuaveForte: '#D5E7DD',
  secundaria: '#A489C5',
  secundariaEscura: '#8C6FB3',
  secundariaSuave: '#F3EDFA',
  acao: '#FAA825',
  acaoEscura: '#E09516',
  acaoSuave: '#FFF4D6',
  fundo: '#F4F8F5',
  superficie: '#FFFFFF',
  textoPrincipal: '#2E4045',
  textoSuave: '#5A6B70',
  bordaSuave: '#E0E8E4',
  bordaForte: '#CBD8D2',
  erro: '#B3261E',
  erroSuave: '#FBE9E7',
  sucesso: '#0C5C3E',
  sucessoSuave: '#E8F1ED',
  rodapeFundo: '#2E4045',
  rodapeTexto: '#F4F8F5',
  // Pares de contraste (texto sobre a cor de superfície)
  textoSobrePrimaria: '#FFFFFF',
  textoSobreSecundaria: '#FFFFFF',
  textoSobreAcao: '#1A1A1A',
  textoSobreAcaoSuave: '#7A4A00',
  textoSobreErro: '#FFFFFF',
  textoSobreSucesso: '#FFFFFF',
} as const;

export const CORES_ESCURO = {
  primaria: '#7FC3A0',
  primariaEscura: '#5FA37F',
  primariaSuave: '#1E2E28',
  primariaSuaveForte: '#274036',
  secundaria: '#B8A6D9',
  secundariaEscura: '#9C87C4',
  secundariaSuave: '#241E33',
  acao: '#E8B04B',
  acaoEscura: '#C98F2E',
  acaoSuave: '#2A2113',
  fundo: '#0E1413',
  superficie: '#161F1D',
  textoPrincipal: '#E9EFEC',
  textoSuave: '#A7B4B0',
  bordaSuave: '#2A3633',
  bordaForte: '#3A4A45',
  erro: '#E57373',
  erroSuave: '#2A1414',
  sucesso: '#7FC3A0',
  sucessoSuave: '#1E2E28',
  rodapeFundo: '#0B1114',
  rodapeTexto: '#E9EFEC',
  // Pares de contraste (texto sobre a cor de superfície)
  textoSobrePrimaria: '#0E1413',
  textoSobreSecundaria: '#1A1426',
  textoSobreAcao: '#1A1A1A',
  textoSobreAcaoSuave: '#F0C674',
  textoSobreErro: '#0E1413',
  textoSobreSucesso: '#0E1413',
} as const;

export type ModoTema = 'claro' | 'escuro';

export type PaletaCores = typeof CORES_CLARO | typeof CORES_ESCURO;

export const CORES = CORES_CLARO;

export const FONTES = {
  titulos: "'Montserrat', sans-serif",
  corpo: "'Inter', sans-serif",
} as const;

export const RAIO_BORDA = '8px';

export const SOMBRAS = {
  suave: '0 1px 3px rgba(46, 64, 69, 0.08)',
  media: '0 4px 12px rgba(46, 64, 69, 0.12)',
  elevada: '0 8px 24px rgba(46, 64, 69, 0.16)',
} as const;

// Fundo escurecido atrás dos modais (mesmo valor em vários modais).
export const SOBREPOSICAO_MODAL = 'rgba(46, 64, 69, 0.6)';