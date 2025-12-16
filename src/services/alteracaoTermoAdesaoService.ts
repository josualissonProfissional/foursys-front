/**
 * alteracaoTermoAdesaoService
 * 
 * Serviço para alteração de termo adesão
 * Rastreabilidade: TELA-0103, METOD-0109, METOD-0110
 * Endpoint: PUT /api/alteracao-dados-basicos/alterar-termo-adesao
 */

import { apiClient } from './apiClient';
import { 
  AlteracaoTermoAdesaoRequestDto,
  AppResponse
} from '../types/api';

export interface AlteracaoTermoAdesaoResponse {
  isSuccess: boolean;
  message?: string;
}

export const alteracaoTermoAdesaoService = {
  /**
   * Altera dados do termo adesão
   * Endpoint: PUT /api/alteracao-dados-basicos/alterar-termo-adesao
   * Regras de negócio similares ao subgrupo
   */
  async alterar(request: AlteracaoTermoAdesaoRequestDto): Promise<AlteracaoTermoAdesaoResponse> {
    try {
      const response = await apiClient.put<AppResponse<boolean>>(
        '/alteracao-dados-basicos/alterar-termo-adesao',
        request
      );

      const appResponse = response.data;

      if (appResponse.isSuccess) {
        return {
          isSuccess: true,
          message: appResponse.message || 'TERMO ADESAO ALTERADO COM SUCESSO'
        };
      }

      return {
        isSuccess: false,
        message: appResponse.message || 'ERRO AO ALTERAR TERMO ADESAO'
      };
    } catch (error: any) {
      // Tratamento de erros do interceptor
      const errorMessage = error.response?.data?.message || error.message || 'ERRO AO ALTERAR TERMO ADESAO';
      return {
        isSuccess: false,
        message: errorMessage
      };
    }
  }
};

