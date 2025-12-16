/**
 * consultaTermoAdesaoService
 * 
 * Serviço para consulta de termo de adesão
 * Endpoint: GET /api/alteracao-dados-basicos/consultar-termo-adesao/{numeroApolice}/{codigoTermo}
 */

import { apiClient } from './apiClient';
import { 
  TermoAdesaoDto,
  AppResponse
} from '../types/api';

export interface ConsultaTermoAdesaoResponse extends AppResponse<TermoAdesaoDto> {}

export const consultaTermoAdesaoService = {
  /**
   * Consulta termo de adesão por número da apólice e código do termo
   * Endpoint: GET /api/alteracao-dados-basicos/consultar-termo-adesao/{numeroApolice}/{codigoTermo}
   */
  async consultar(numeroApolice: string, codigoTermo: number): Promise<ConsultaTermoAdesaoResponse> {
    try {
      const response = await apiClient.get<AppResponse<TermoAdesaoDto>>(
        `/alteracao-dados-basicos/consultar-termo-adesao/${numeroApolice}/${codigoTermo}`
      );
      return response.data;
    } catch (error: any) {
      return {
        isSuccess: false,
        message: error.response?.data?.message || error.message || 'ERRO AO CONSULTAR TERMO ADESAO',
        data: null
      };
    }
  }
};

