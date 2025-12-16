/**
 * localStorageService
 * 
 * Serviço para gerenciar dados no localStorage
 * Substitui todas as chamadas de API
 */

import { 
  ApoliceDetalhesDto, 
  SubgrupoDto, 
  AlteracaoSubgrupoRequestDto,
  AlteracaoTermoAdesaoRequestDto,
  CadastroApoliceRequestDto,
  Dominios,
  ClienteDto
} from '../types/api';

// Chaves do localStorage
const STORAGE_KEYS = {
  APOLICES: 'vgfna_apolices',
  SUBGRUPOS: 'vgfna_subgrupos',
  TERMOS_ADESAO: 'vgfna_termos_adesao',
  DOMINIOS: 'vgfna_dominios'
};

// Dados mockados iniciais
const MOCK_DOMINIOS: Dominios = {
  periodoFaturamento: [
    { value: 1, label: 'Mensal' },
    { value: 2, label: 'Trimestral' },
    { value: 3, label: 'Semestral' },
    { value: 4, label: 'Anual' }
  ],
  formaFaturamento: [
    { value: 1, label: 'Boleto' },
    { value: 2, label: 'Débito Automático' },
    { value: 3, label: 'Cartão de Crédito' }
  ],
  formaAverbacao: [
    { value: 1, label: 'Automática' },
    { value: 2, label: 'Manual' },
    { value: 3, label: 'Semi-automática' }
  ],
  tipoPlano: [
    { value: 1, label: 'Individual' },
    { value: 2, label: 'Familiar' },
    { value: 3, label: 'Empresarial' }
  ],
  tipoCobranca: [
    { value: 1, label: 'Boleto' },
    { value: 2, label: 'Fatura' },
    { value: 3, label: 'Débito Automático' }
  ]
};

const MOCK_APOLICES: ApoliceDetalhesDto[] = [
  {
    numeroApolice: '123456',
    tipoApolice: 1,
    dataAbertura: '2024-01-15',
    cliente: {
      codigoCliente: 1001,
      nomeRazao: 'João Silva',
      cgcCpf: '12345678901',
      tipoPessoa: 'F'
    },
    subgrupos: [{
      codigoSubgrupo: 1,
      periodoFaturamento: 1,
      formaFaturamento: 1,
      formaAverbacao: 1,
      tipoPlano: 1,
      planoAssociado: 'S',
      tipoCobranca: 2,
      validarMatricula: 'N',
      enderecoCobranca: 1,
      bancoCobranca: 1,
      agenciaCobranca: 1234,
      dacCobranca: 5,
      percentualConjugeAP: 50,
      percentualConjugeVG: 50
    }],
    termosAdesao: [],
    enderecos: []
  },
  {
    numeroApolice: '789012',
    tipoApolice: 2,
    dataAbertura: '2024-02-20',
    cliente: {
      codigoCliente: 1002,
      nomeRazao: 'Maria Santos',
      cgcCpf: '98765432100',
      tipoPessoa: 'F'
    },
    subgrupos: [{
      codigoSubgrupo: 2,
      periodoFaturamento: 2,
      formaFaturamento: 2,
      formaAverbacao: 2,
      tipoPlano: 2,
      planoAssociado: 'N',
      tipoCobranca: 1,
      validarMatricula: 'S',
      enderecoCobranca: 2,
      bancoCobranca: 237,
      agenciaCobranca: 5678,
      dacCobranca: 9,
      percentualConjugeAP: 0,
      percentualConjugeVG: 0
    }],
    termosAdesao: [],
    enderecos: []
  }
];

/**
 * Inicializa dados no localStorage se não existirem
 */
const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEYS.DOMINIOS)) {
    localStorage.setItem(STORAGE_KEYS.DOMINIOS, JSON.stringify(MOCK_DOMINIOS));
  }
  
  if (!localStorage.getItem(STORAGE_KEYS.APOLICES)) {
    localStorage.setItem(STORAGE_KEYS.APOLICES, JSON.stringify(MOCK_APOLICES));
  }
  
  if (!localStorage.getItem(STORAGE_KEYS.SUBGRUPOS)) {
    localStorage.setItem(STORAGE_KEYS.SUBGRUPOS, JSON.stringify([]));
  }
  
  if (!localStorage.getItem(STORAGE_KEYS.TERMOS_ADESAO)) {
    localStorage.setItem(STORAGE_KEYS.TERMOS_ADESAO, JSON.stringify([]));
  }
};

// Inicializa ao carregar o módulo
if (typeof window !== 'undefined') {
  initializeStorage();
}

export const localStorageService = {
  /**
   * Busca apólice por número
   */
  buscarApolice(numeroApolice: string): ApoliceDetalhesDto | null {
    initializeStorage();
    const apolicesJson = localStorage.getItem(STORAGE_KEYS.APOLICES);
    if (!apolicesJson) return null;
    
    const apolices: ApoliceDetalhesDto[] = JSON.parse(apolicesJson);
    const apolice = apolices.find(a => a.numeroApolice === numeroApolice);
    
    return apolice || null;
  },

  /**
   * Salva ou atualiza apólice
   */
  salvarApolice(apolice: ApoliceDetalhesDto): void {
    initializeStorage();
    const apolicesJson = localStorage.getItem(STORAGE_KEYS.APOLICES);
    const apolices: ApoliceDetalhesDto[] = apolicesJson ? JSON.parse(apolicesJson) : [];
    
    const index = apolices.findIndex(a => a.numeroApolice === apolice.numeroApolice);
    if (index >= 0) {
      apolices[index] = apolice;
    } else {
      apolices.push(apolice);
    }
    
    localStorage.setItem(STORAGE_KEYS.APOLICES, JSON.stringify(apolices));
  },

  /**
   * Atualiza subgrupo
   */
  atualizarSubgrupo(request: AlteracaoSubgrupoRequestDto): void {
    initializeStorage();
    const apolice = this.buscarApolice(request.numeroApolice);
    
    if (!apolice) {
      throw new Error('APOLICE NAO ENCONTRADA');
    }

    const subgrupoAtualizado: SubgrupoDto = {
      codigoSubgrupo: request.codigoSubgrupo,
      periodoFaturamento: request.periodoFaturamento ?? null,
      formaFaturamento: request.formaFaturamento ?? null,
      formaAverbacao: request.formaAverbacao ?? null,
      tipoPlano: request.tipoPlano ?? null,
      planoAssociado: request.planoAssociado ?? 'N',
      tipoCobranca: request.tipoCobranca ?? null,
      validarMatricula: request.validarMatricula ?? 'N',
      enderecoCobranca: request.enderecoCobranca ?? null,
      bancoCobranca: request.bancoCobranca ?? null,
      agenciaCobranca: request.agenciaCobranca ?? null,
      dacCobranca: request.dacCobranca ?? null,
      percentualConjugeAP: request.percentualConjugeAP,
      percentualConjugeVG: request.percentualConjugeVG
    };

    // Atualiza ou adiciona subgrupo no array
    const subgrupoIndex = apolice.subgrupos.findIndex(s => s.codigoSubgrupo === request.codigoSubgrupo);
    if (subgrupoIndex >= 0) {
      apolice.subgrupos[subgrupoIndex] = subgrupoAtualizado;
    } else {
      apolice.subgrupos.push(subgrupoAtualizado);
    }
    
    this.salvarApolice(apolice);
  },

  /**
   * Atualiza termo adesão
   */
  atualizarTermoAdesao(request: AlteracaoTermoAdesaoRequestDto): void {
    initializeStorage();
    const termosJson = localStorage.getItem(STORAGE_KEYS.TERMOS_ADESAO);
    const termos: any[] = termosJson ? JSON.parse(termosJson) : [];
    
    const index = termos.findIndex(
      t => t.numeroApolice === request.numeroApolice && t.codigoTermo === request.codigoTermo
    );
    
    const termoAtualizado = {
      numeroApolice: request.numeroApolice,
      codigoTermo: request.codigoTermo,
      periodoFaturamento: request.periodoFaturamento ?? null,
      formaFaturamento: request.formaFaturamento ?? null,
      formaAverbacao: request.formaAverbacao ?? null,
      tipoPlano: request.tipoPlano ?? null,
      planoAssociado: request.planoAssociado ?? 'N',
      tipoCobranca: request.tipoCobranca ?? null,
      validarMatricula: request.validarMatricula ?? 'N',
      enderecoCobranca: request.enderecoCobranca ?? null,
      bancoCobranca: request.bancoCobranca ?? null,
      agenciaCobranca: request.agenciaCobranca ?? null
    };

    if (index >= 0) {
      termos[index] = termoAtualizado;
    } else {
      termos.push(termoAtualizado);
    }
    
    localStorage.setItem(STORAGE_KEYS.TERMOS_ADESAO, JSON.stringify(termos));
  },

  /**
   * Busca termo adesão
   */
  buscarTermoAdesao(numeroApolice: string, codigoTermo: number): any | null {
    initializeStorage();
    const termosJson = localStorage.getItem(STORAGE_KEYS.TERMOS_ADESAO);
    if (!termosJson) return null;
    
    const termos: any[] = JSON.parse(termosJson);
    const termo = termos.find(
      t => t.numeroApolice === numeroApolice && t.codigoTermo === codigoTermo
    );
    
    return termo || null;
  },

  /**
   * Carrega todos os domínios
   */
  carregarDominios(): Dominios {
    initializeStorage();
    const dominiosJson = localStorage.getItem(STORAGE_KEYS.DOMINIOS);
    if (!dominiosJson) {
      return MOCK_DOMINIOS;
    }
    
    return JSON.parse(dominiosJson);
  },

  /**
   * Cadastra nova apólice com subgrupo
   * Baseado em: REGRA-0101 a REGRA-0115
   */
  cadastrarApolice(request: CadastroApoliceRequestDto): void {
    initializeStorage();
    
    // Verifica se apólice já existe
    const apoliceExistente = this.buscarApolice(request.numeroApolice);
    if (apoliceExistente) {
      throw new Error('APOLICE JA EXISTE');
    }

    // Cria subgrupo
    const subgrupo: SubgrupoDto = {
      codigoSubgrupo: request.codigoSubgrupo,
      periodoFaturamento: request.periodoFaturamento ?? null,
      formaFaturamento: request.formaFaturamento ?? null,
      formaAverbacao: request.formaAverbacao ?? null,
      tipoPlano: request.tipoPlano ?? null,
      planoAssociado: request.planoAssociado ?? 'N',
      tipoCobranca: request.tipoCobranca ?? null,
      validarMatricula: request.validarMatricula ?? 'N',
      enderecoCobranca: request.enderecoCobranca ?? null,
      bancoCobranca: request.bancoCobranca ?? null,
      agenciaCobranca: request.agenciaCobranca ?? null,
      dacCobranca: request.dacCobranca ?? null,
      percentualConjugeAP: request.percentualConjugeAP,
      percentualConjugeVG: request.percentualConjugeVG
    };

    // Cria apólice
    // Converte data para string se for Date
    const dataAberturaStr = typeof request.dataAbertura === 'string' 
      ? request.dataAbertura 
      : request.dataAbertura instanceof Date 
        ? request.dataAbertura.toISOString().split('T')[0]
        : new Date(request.dataAbertura).toISOString().split('T')[0];

    const apolice: ApoliceDetalhesDto = {
      numeroApolice: request.numeroApolice,
      tipoApolice: request.tipoApolice,
      dataAbertura: dataAberturaStr,
      cliente: {
        codigoCliente: request.codigoCliente,
        nomeRazao: '', // Será preenchido se houver busca de cliente
        cgcCpf: null,
        tipoPessoa: null
      },
      subgrupos: [subgrupo],
      termosAdesao: [],
      enderecos: []
    };

    this.salvarApolice(apolice);
  },

  /**
   * Verifica se apólice existe
   */
  apoliceExiste(numeroApolice: string): boolean {
    return this.buscarApolice(numeroApolice) !== null;
  },

  /**
   * Reseta todos os dados (útil para testes)
   */
  resetarDados(): void {
    localStorage.removeItem(STORAGE_KEYS.APOLICES);
    localStorage.removeItem(STORAGE_KEYS.SUBGRUPOS);
    localStorage.removeItem(STORAGE_KEYS.TERMOS_ADESAO);
    localStorage.removeItem(STORAGE_KEYS.DOMINIOS);
    initializeStorage();
  }
};

