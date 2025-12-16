/**
 * alteracaoSubgrupoService
 * 
 * Serviço para alteração de subgrupo
 * Rastreabilidade: TELA-0102, METOD-0107, METOD-0108
 * Endpoint: PUT /api/alteracao-dados-basicos/alterar-subgrupo
 */

import { apiClient } from './apiClient';
import { 
  AlteracaoSubgrupoRequestDto,
  AppResponse
} from '../types/api';

export interface AlteracaoSubgrupoResponse {
  isSuccess: boolean;
  message?: string;
}

export const alteracaoSubgrupoService = {
  /**
   * Altera dados do subgrupo
   * Endpoint: PUT /api/alteracao-dados-basicos/alterar-subgrupo
   * Regras de negócio: REGRA-0110, REGRA-0111, REGRA-0112, REGRA-0113, REGRA-0114
   */
  async alterar(request: AlteracaoSubgrupoRequestDto): Promise<AlteracaoSubgrupoResponse> {
    try {
      const response = await apiClient.put<AppResponse<boolean>>(
        '/alteracao-dados-basicos/alterar-subgrupo',
        request
      );

      const appResponse = response.data;

      if (appResponse.isSuccess) {
        return {
          isSuccess: true,
          message: appResponse.message || 'SUBGRUPO ALTERADO COM SUCESSO'
        };
      }

      return {
        isSuccess: false,
        message: appResponse.message || 'ERRO AO ALTERAR SUBGRUPO'
      };
    } catch (error: any) {
      // Tratamento de erros do interceptor
      const errorMessage = error.response?.data?.message || error.message || 'ERRO AO ALTERAR SUBGRUPO';
      return {
        isSuccess: false,
        message: errorMessage
      };
    }
  }
};

