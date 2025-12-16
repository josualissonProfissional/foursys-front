/**
 * useDominios Hook
 * 
 * Hook para carregar tabelas de domínio
 * Mapeamento de: ENT-0109 a ENT-0113 (tabelas de domínio)
 */

import { useState, useEffect } from 'react';
import { dominiosService } from '../services/dominiosService';
import { Dominios } from '../types/api';

// Dados mockados iniciais (serão substituídos pelos dados do backend se disponíveis)
const INITIAL_DOMINIOS: Dominios = {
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

export const useDominios = () => {
  const [dominios, setDominios] = useState<Dominios>(INITIAL_DOMINIOS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDominios = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await dominiosService.carregarTodos();
        // Sempre define os domínios, mesmo que sejam os mockados
        setDominios(data);
      } catch (err: any) {
        // Em caso de erro, mantém os dados mockados iniciais
        console.warn('Erro ao carregar domínios, usando dados mockados:', err);
        setError(err.message || 'ERRO AO CARREGAR DOMINIOS');
        // Mantém os dados mockados iniciais
        setDominios(INITIAL_DOMINIOS);
      } finally {
        setLoading(false);
      }
    };

    loadDominios();
  }, []);

  return {
    dominios,
    loading,
    error
  };
};

