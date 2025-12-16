/**
 * useCadastroApolice Hook
 * 
 * Hook para cadastro de apólice
 * Baseado em: REGRA-0101 a REGRA-0115
 */

import { useState } from 'react';
import { cadastroApoliceService, CadastroApoliceResponse } from '../services/cadastroApoliceService';
import { CadastroApoliceRequestDto } from '../types/api';

export const useCadastroApolice = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cadastrarApolice = async (
    request: CadastroApoliceRequestDto
  ): Promise<CadastroApoliceResponse> => {
    setLoading(true);
    setError(null);

    try {
      const response = await cadastroApoliceService.cadastrar(request);
      
      if (!response.isSuccess) {
        setError(response.message || 'ERRO AO CADASTRAR APOLICE');
      }
      
      return response;
    } catch (err: any) {
      const errorMessage = err.message || 'ERRO AO CADASTRAR APOLICE';
      setError(errorMessage);
      return {
        isSuccess: false,
        message: errorMessage,
        data: null
      };
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  return {
    cadastrarApolice,
    loading,
    error,
    clearError
  };
};

