/**
 * consultaApoliceService
 * 
 * Serviço para consulta de apólice
 * Rastreabilidade: TELA-0101, METOD-0104, METOD-0105
 * Endpoint: GET /api/alteracao-dados-basicos/consultar-apolice/{numeroApolice}
 */

import { apiClient } from './apiClient';
import { 
  ConsultaApoliceRequestDto, 
  ApoliceDetalhesDto,
  AppResponse
} from '../types/api';

export interface ConsultaApoliceResponse {
  isSuccess: boolean;
  data?: ApoliceDetalhesDto;
  message?: string;
}

export const consultaApoliceService = {
  /**
   * Consulta apólice por número
   * Endpoint: GET /api/alteracao-dados-basicos/consultar-apolice/{numeroApolice}
   */
  async consultar(request: ConsultaApoliceRequestDto): Promise<ConsultaApoliceResponse> {
    try {
      const response = await apiClient.get<AppResponse<ApoliceDetalhesDto>>(
        `/alteracao-dados-basicos/consultar-apolice/${encodeURIComponent(request.numeroApolice)}`
      );

      const appResponse = response.data;

      if (appResponse.isSuccess && appResponse.data) {
        return {
          isSuccess: true,
          data: appResponse.data,
          message: appResponse.message || 'APOLICE ENCONTRADA COM SUCESSO'
        };
      }

      return {
        isSuccess: false,
        message: appResponse.message || 'APOLICE NAO ENCONTRADA'
      };
    } catch (error: any) {
      // Tratamento de erros do interceptor
      const errorMessage = error.response?.data?.message || error.message || 'ERRO AO CONSULTAR APOLICE';
      return {
        isSuccess: false,
        message: errorMessage
      };
    }
  }
};

