/**
 * cadastroApoliceService
 * 
 * Serviço para cadastro de apólice
 * Rastreabilidade: TELA-0104, METOD-0110
 * Endpoint: POST /api/alteracao-dados-basicos/cadastrar-apolice
 */

import { apiClient } from './apiClient';
import { 
  CadastroApoliceRequestDto,
  AppResponse
} from '../types/api';

export interface CadastroApoliceResponse extends AppResponse<boolean> {}

export const cadastroApoliceService = {
  /**
   * Cadastra nova apólice com subgrupo
   * Endpoint: POST /api/alteracao-dados-basicos/cadastrar-apolice
   * Regras de negócio: REGRA-0101 a REGRA-0115
   */
  async cadastrar(request: CadastroApoliceRequestDto): Promise<CadastroApoliceResponse> {
    try {
      const response = await apiClient.post<AppResponse<boolean>>(
        '/alteracao-dados-basicos/cadastrar-apolice',
        request
      );
      return response.data;
    } catch (error: any) {
      return {
        isSuccess: false,
        message: error.response?.data?.message || error.message || 'ERRO AO CADASTRAR APOLICE',
        data: null
      };
    }
  }
};

