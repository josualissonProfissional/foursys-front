/**
 * dominiosService
 * 
 * Serviço para carregar tabelas de domínio
 * Mapeamento de: ENT-0109 a ENT-0113 (tabelas de domínio)
 * Endpoint: GET /api/dominios/todos
 */

import { apiClient } from './apiClient';
import { Dominios, DominioOption, AppResponse } from '../types/api';

interface DominiosResponseDto {
  periodoFaturamento: DominioDto[];
  formaFaturamento: DominioDto[];
  formaAverbacao: DominioDto[];
  tipoPlano: DominioDto[];
  tipoCobranca: DominioDto[];
}

interface DominioDto {
  codigo: number;
  descricao: string;
}

// Dados mockados como fallback (baseados nas tabelas de domínio do banco de dados)
// ID Matriz: ENT-0109 a ENT-0113
const MOCK_DOMINIOS: Dominios = {
  periodoFaturamento: [
    { value: 1, label: 'Mensal' },
    { value: 2, label: 'Bimestral' },
    { value: 3, label: 'Trimestral' },
    { value: 4, label: 'Semestral' },
    { value: 5, label: 'Anual' }
  ],
  formaFaturamento: [
    { value: 1, label: 'Boleto Bancário' },
    { value: 2, label: 'Débito em Conta' },
    { value: 3, label: 'Cartão de Crédito' },
    { value: 4, label: 'Desconto em Folha' }
  ],
  formaAverbacao: [
    { value: 1, label: 'Manual' },
    { value: 2, label: 'Automática' },
    { value: 3, label: 'Semi-automática' }
  ],
  tipoPlano: [
    { value: 1, label: 'Individual' },
    { value: 2, label: 'Familiar' },
    { value: 3, label: 'Coletivo' },
    { value: 4, label: 'Empresarial' }
  ],
  tipoCobranca: [
    { value: 1, label: 'Pré-pago' },
    { value: 2, label: 'Pós-pago' },
    { value: 3, label: 'Misto' }
  ]
};

export const dominiosService = {
  /**
   * Carrega todas as tabelas de domínio
   * Mapeamento de: ENT-0109 (ZZ01T14), ENT-0110 (ZZ01T17), ENT-0111 (ZZ01T18),
   *                ENT-0112 (ZZ01T19), ENT-0113 (ZZ01T21)
   * Endpoint: GET /api/dominios/todos
   */
  async carregarTodos(): Promise<Dominios> {
    try {
      const response = await apiClient.get<AppResponse<DominiosResponseDto>>(
        '/dominios/todos'
      );

      const appResponse = response.data;

      if (appResponse.isSuccess && appResponse.data) {
        // Converter DTOs do backend para formato do frontend
        // Suporta tanto camelCase quanto PascalCase (caso o backend não esteja configurado)
        const data = appResponse.data as any;
        const periodoFaturamento = data.periodoFaturamento || data.PeriodoFaturamento || [];
        const formaFaturamento = data.formaFaturamento || data.FormaFaturamento || [];
        const formaAverbacao = data.formaAverbacao || data.FormaAverbacao || [];
        const tipoPlano = data.tipoPlano || data.TipoPlano || [];
        const tipoCobranca = data.tipoCobranca || data.TipoCobranca || [];
        
        const dominiosCarregados = {
          periodoFaturamento: periodoFaturamento.length > 0
            ? periodoFaturamento.map((d: any) => ({
                value: d.codigo || d.Codigo,
                label: d.descricao || d.Descricao
              }))
            : MOCK_DOMINIOS.periodoFaturamento,
          formaFaturamento: formaFaturamento.length > 0
            ? formaFaturamento.map((d: any) => ({
                value: d.codigo || d.Codigo,
                label: d.descricao || d.Descricao
              }))
            : MOCK_DOMINIOS.formaFaturamento,
          formaAverbacao: formaAverbacao.length > 0
            ? formaAverbacao.map((d: any) => ({
                value: d.codigo || d.Codigo,
                label: d.descricao || d.Descricao
              }))
            : MOCK_DOMINIOS.formaAverbacao,
          tipoPlano: tipoPlano.length > 0
            ? tipoPlano.map((d: any) => ({
                value: d.codigo || d.Codigo,
                label: d.descricao || d.Descricao
              }))
            : MOCK_DOMINIOS.tipoPlano,
          tipoCobranca: tipoCobranca.length > 0
            ? tipoCobranca.map((d: any) => ({
                value: d.codigo || d.Codigo,
                label: d.descricao || d.Descricao
              }))
            : MOCK_DOMINIOS.tipoCobranca
        };
        
        return dominiosCarregados;
      }

      // Fallback para dados mockados se não houver dados do backend
      console.warn('Nenhum dado retornado do backend, usando dados mockados');
      return MOCK_DOMINIOS;
    } catch (error: any) {
      // Em caso de erro, retorna dados mockados como fallback
      console.error('Erro ao carregar domínios do backend, usando dados mockados:', error);
      return MOCK_DOMINIOS;
    }
  },

  /**
   * Carrega domínio específico
   * Endpoints individuais: GET /api/dominios/{tipo}
   */
  async carregarDominio(tipo: 'periodoFaturamento' | 'formaFaturamento' | 'formaAverbacao' | 'tipoPlano' | 'tipoCobranca'): Promise<DominioOption[]> {
    try {
      const endpointMap: Record<string, string> = {
        periodoFaturamento: 'periodo-faturamento',
        formaFaturamento: 'forma-faturamento',
        formaAverbacao: 'forma-averbacao',
        tipoPlano: 'tipo-plano',
        tipoCobranca: 'tipo-cobranca'
      };

      const endpoint = endpointMap[tipo];
      const response = await apiClient.get<AppResponse<DominioDto[]>>(
        `/dominios/${endpoint}`
      );

      const appResponse = response.data;

      if (appResponse.isSuccess && appResponse.data && Array.isArray(appResponse.data)) {
        return appResponse.data.map((d: DominioDto) => ({
          value: d.codigo,
          label: d.descricao
        }));
      }

      return [];
    } catch (error: any) {
      console.error(`Erro ao carregar domínio ${tipo}:`, error);
      return [];
    }
  }
};
