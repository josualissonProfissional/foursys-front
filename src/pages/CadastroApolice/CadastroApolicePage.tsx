/**
 * CadastroApolicePage
 * 
 * Tela de cadastro de nova apólice com subgrupo
 * Baseado em: backend_vgfna/04_BUSINESS_LOGIC.md
 * Regras: REGRA-0101 a REGRA-0115
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../components/layout/Header';
import { NumberInput } from '../../components/forms/NumberInput';
import { SelectInput } from '../../components/forms/SelectInput';
import { RadioGroup } from '../../components/forms/RadioGroup';
import { MessageDisplay } from '../../components/common/MessageDisplay';
import { Button } from '../../components/common/Button';
import { HelpModal } from '../../components/common/HelpModal';
import { useCadastroApolice } from '../../hooks/useCadastroApolice';
import { useDominios } from '../../hooks/useDominios';
import { CadastroApoliceRequestDto } from '../../types/api';

export const CadastroApolicePage: React.FC = () => {
  const navigate = useNavigate();
  const { cadastrarApolice, loading, error, clearError } = useCadastroApolice();
  const { dominios, loading: loadingDominios } = useDominios();

  // Estado do formulário
  const [formData, setFormData] = useState<CadastroApoliceRequestDto>({
    numeroApolice: '',
    codigoCliente: 0,
    codigoSucursal: null,
    tipoApolice: 1,
    dataAbertura: new Date().toISOString().split('T')[0],
    codigoSubgrupo: 1,
    periodoFaturamento: null,
    formaFaturamento: null,
    formaAverbacao: null,
    tipoPlano: null,
    planoAssociado: 'N',
    tipoCobranca: null,
    validarMatricula: 'N',
    enderecoCobranca: null,
    bancoCobranca: null,
    agenciaCobranca: null,
    dacCobranca: null,
    percentualConjugeAP: undefined,
    percentualConjugeVG: undefined,
  });

  // Helper para converter undefined para null nos SelectInputs
  const getSelectValue = (value: number | null | undefined): number | null => {
    return value ?? null;
  };

  // Helper para garantir string nos RadioGroups
  const getRadioValue = (value: string | undefined): string => {
    return value || 'N';
  };

  const [message, setMessage] = useState<{ type: 'info' | 'error' | 'warning'; text: string } | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [readOnlyFields, setReadOnlyFields] = useState<string[]>([]);

  // Dados do sistema (read-only)
  const sistemaData = {
    menuEmpresa: 'ADMINISTRACAO INTEGRADA DE SEGUROS',
    data: new Date(),
    versao: '1.0.0',
    nomeSistema: 'VGFNA',
    hora: new Date(),
    grupoFuncoes: 'CADASTRO DE APOLICE'
  };

  // REGRA-0114: Protege campos por tipo de faturamento e apólice
  useEffect(() => {
    const tipoApolice = formData.tipoApolice;
    const tipoCobranca = formData.tipoCobranca;
    
    if ((tipoCobranca === 1 || tipoCobranca === 3) && tipoApolice === 2) {
      setReadOnlyFields(['periodoFaturamento', 'formaFaturamento', 'formaAverbacao']);
    } else {
      setReadOnlyFields([]);
    }
  }, [formData.tipoCobranca, formData.tipoApolice]);

  /**
   * Validações do formulário
   * Baseado em: REGRA-0108, REGRA-0110, REGRA-0111, REGRA-0112, REGRA-0113
   */
  const validateForm = (): boolean => {
    clearError();
    setMessage(null);

    // REGRA-0108: Verifica se apólice foi informada
    if (!formData.numeroApolice || formData.numeroApolice.trim() === '' || formData.numeroApolice === '0') {
      setMessage({ type: 'error', text: 'INFORME A APOLICE' });
      return false;
    }

    if (!formData.codigoCliente || formData.codigoCliente <= 0) {
      setMessage({ type: 'error', text: 'CODIGO CLIENTE OBRIGATORIO' });
      return false;
    }

    if (!formData.codigoSubgrupo || formData.codigoSubgrupo <= 0) {
      setMessage({ type: 'error', text: 'CODIGO SUBGRUPO OBRIGATORIO' });
      return false;
    }

    // REGRA-0110: Valida tipo de cobrança = 2 (Fatura)
    if (formData.tipoCobranca === 2) {
      // REGRA-0111: Período faturamento obrigatório
      if (!formData.periodoFaturamento || formData.periodoFaturamento === 0) {
        setMessage({ type: 'error', text: 'PERIODO FATURAMENTO OBRIGATORIO' });
        return false;
      }

      // REGRA-0112: Forma faturamento obrigatória
      if (!formData.formaFaturamento || formData.formaFaturamento === 0) {
        setMessage({ type: 'error', text: 'FORMA FATURAMENTO OBRIGATORIA' });
        return false;
      }
    }

    // REGRA-0113: Valida tipo de apólice = 2 (Específica)
    if (formData.tipoApolice === 2 && formData.validarMatricula !== 'S') {
      setMessage({ type: 'error', text: 'VALIDAR MATRICULA DEVE SER S PARA ESPECIFICA' });
      return false;
    }

    // Valida percentuais
    if (formData.percentualConjugeAP !== undefined && 
        (formData.percentualConjugeAP < 0 || formData.percentualConjugeAP > 100)) {
      setMessage({ type: 'error', text: 'PERCENTUAL CONJUGE AP DEVE ESTAR ENTRE 0 E 100' });
      return false;
    }

    if (formData.percentualConjugeVG !== undefined && 
        (formData.percentualConjugeVG < 0 || formData.percentualConjugeVG > 100)) {
      setMessage({ type: 'error', text: 'PERCENTUAL CONJUGE VG DEVE ESTAR ENTRE 0 E 100' });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const response = await cadastrarApolice(formData);

      if (response.isSuccess) {
        setMessage({ type: 'info', text: response.message || 'Apólice cadastrada com sucesso' });
        // Navega para consulta após 2 segundos com o número da apólice
        setTimeout(() => {
          navigate('/consulta-apolice', {
            state: { numeroApolice: formData.numeroApolice }
          });
        }, 2000);
      } else {
        setMessage({ type: 'error', text: response.message || 'ERRO AO CADASTRAR APOLICE' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'ERRO AO CADASTRAR APOLICE' });
    }
  };

  const handleCancel = () => {
    navigate('/consulta-apolice');
  };

  const handleExit = () => {
    navigate('/');
  };

  const updateField = (field: keyof CadastroApoliceRequestDto, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="cadastro-apolice-page">
      <Header
        menuEmpresa={sistemaData.menuEmpresa}
        data={sistemaData.data}
        versao={sistemaData.versao}
        nomeSistema={sistemaData.nomeSistema}
        hora={sistemaData.hora}
        grupoFuncoes={sistemaData.grupoFuncoes}
      />

      <div className="page-content">
        <form onSubmit={handleSubmit} className="cadastro-form">
          <div className="form-section">
            <h2>Cadastro de Apólice</h2>

            <div className="form-section-title">
              <h3>Dados da Apólice</h3>
            </div>

            <div className="form-row">
              <NumberInput
                id="numero-apolice"
                label="Número da Apólice"
                value={formData.numeroApolice}
                onChange={(value) => updateField('numeroApolice', value)}
                required
                autoFocus
                placeholder="Digite o número da apólice"
              />

              <NumberInput
                id="codigo-cliente"
                label="Código Cliente"
                value={formData.codigoCliente.toString()}
                onChange={(value) => updateField('codigoCliente', value ? parseInt(value) : 0)}
                required
                placeholder="Código do cliente"
              />
            </div>

            <div className="form-row">
              <NumberInput
                id="codigo-sucursal"
                label="Código Sucursal"
                value={formData.codigoSucursal?.toString() || ''}
                onChange={(value) => updateField('codigoSucursal', value ? parseInt(value) : null)}
                placeholder="Opcional"
              />

              <SelectInput
                id="tipo-apolice"
                label="Tipo Apólice"
                value={formData.tipoApolice}
                onChange={(value) => updateField('tipoApolice', value ?? 1)}
                options={[
                  { value: 1, label: '1 - Normal' },
                  { value: 2, label: '2 - Específica' }
                ]}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="data-abertura" className="form-label">
                  Data Abertura <span className="required">*</span>
                </label>
                <input
                  id="data-abertura"
                  type="date"
                  value={typeof formData.dataAbertura === 'string' ? formData.dataAbertura : new Date(formData.dataAbertura).toISOString().split('T')[0]}
                  onChange={(e) => updateField('dataAbertura', e.target.value)}
                  required
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-section-title">
              <h3>Dados do Subgrupo</h3>
            </div>

            <div className="form-row">
              <NumberInput
                id="codigo-subgrupo"
                label="Código Subgrupo"
                value={formData.codigoSubgrupo.toString()}
                onChange={(value) => updateField('codigoSubgrupo', value ? parseInt(value) : 1)}
                required
                placeholder="Código do subgrupo"
              />
            </div>

            <div className="form-row">
              <SelectInput
                id="periodo-faturamento"
                label="Período Faturamento"
                value={getSelectValue(formData.periodoFaturamento)}
                onChange={(value) => updateField('periodoFaturamento', value)}
                options={dominios.periodoFaturamento || []}
                disabled={readOnlyFields.includes('periodoFaturamento')}
                loading={loadingDominios}
              />

              <SelectInput
                id="forma-faturamento"
                label="Forma Faturamento"
                value={getSelectValue(formData.formaFaturamento)}
                onChange={(value) => updateField('formaFaturamento', value)}
                options={dominios.formaFaturamento || []}
                disabled={readOnlyFields.includes('formaFaturamento')}
                loading={loadingDominios}
              />
            </div>

            <div className="form-row">
              <SelectInput
                id="forma-averbacao"
                label="Forma Averbação"
                value={getSelectValue(formData.formaAverbacao)}
                onChange={(value) => updateField('formaAverbacao', value)}
                options={dominios.formaAverbacao || []}
                disabled={readOnlyFields.includes('formaAverbacao')}
                loading={loadingDominios}
              />

              <SelectInput
                id="tipo-plano"
                label="Tipo Plano"
                value={getSelectValue(formData.tipoPlano)}
                onChange={(value) => updateField('tipoPlano', value)}
                options={dominios.tipoPlano || []}
                loading={loadingDominios}
              />
            </div>

            <div className="form-row">
              <RadioGroup
                id="plano-associado"
                label="Plano Associado"
                value={getRadioValue(formData.planoAssociado)}
                onChange={(value) => updateField('planoAssociado', value as 'S' | 'N')}
                options={[
                  { value: 'S', label: 'Sim' },
                  { value: 'N', label: 'Não' }
                ]}
              />

              <SelectInput
                id="tipo-cobranca"
                label="Tipo Cobrança"
                value={getSelectValue(formData.tipoCobranca)}
                onChange={(value) => updateField('tipoCobranca', value)}
                options={dominios.tipoCobranca || []}
                loading={loadingDominios}
              />
            </div>

            <div className="form-row">
              <RadioGroup
                id="validar-matricula"
                label="Validar Matrícula"
                value={getRadioValue(formData.validarMatricula)}
                onChange={(value) => updateField('validarMatricula', value as 'S' | 'N')}
                options={[
                  { value: 'S', label: 'Sim' },
                  { value: 'N', label: 'Não' }
                ]}
              />
            </div>

            <div className="form-row">
              <NumberInput
                id="endereco-cobranca"
                label="Endereço Cobrança"
                value={formData.enderecoCobranca?.toString() || ''}
                onChange={(value) => updateField('enderecoCobranca', value ? parseInt(value) : null)}
              />
            </div>

            <div className="form-row">
              <NumberInput
                id="banco-cobranca"
                label="Banco"
                value={formData.bancoCobranca?.toString() || ''}
                onChange={(value) => updateField('bancoCobranca', value ? parseInt(value) : null)}
              />
              <NumberInput
                id="agencia-cobranca"
                label="Agência"
                value={formData.agenciaCobranca?.toString() || ''}
                onChange={(value) => updateField('agenciaCobranca', value ? parseInt(value) : null)}
              />
              <NumberInput
                id="dac-cobranca"
                label="DAC"
                value={formData.dacCobranca?.toString() || ''}
                onChange={(value) => updateField('dacCobranca', value ? parseInt(value) : null)}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="percentual-conjuge-ap" className="form-label">
                  Percentual Cônjuge AP
                </label>
                <input
                  id="percentual-conjuge-ap"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={formData.percentualConjugeAP?.toString() || ''}
                  onChange={(e) => updateField('percentualConjugeAP', e.target.value ? parseFloat(e.target.value) : undefined)}
                  placeholder="0-100"
                  className="form-input form-input-number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="percentual-conjuge-vg" className="form-label">
                  Percentual Cônjuge VG
                </label>
                <input
                  id="percentual-conjuge-vg"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={formData.percentualConjugeVG?.toString() || ''}
                  onChange={(e) => updateField('percentualConjugeVG', e.target.value ? parseFloat(e.target.value) : undefined)}
                  placeholder="0-100"
                  className="form-input form-input-number"
                />
              </div>
            </div>

            {message && (
              <MessageDisplay
                type={message.type}
                message={message.text}
                onClose={() => setMessage(null)}
              />
            )}

            {error && (
              <MessageDisplay
                type="error"
                message={error}
                onClose={clearError}
              />
            )}

            <div className="form-actions">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setShowHelp(true)}
                icon="help"
              >
                F1 - Ajuda
              </Button>

              <Button
                type="button"
                variant="danger"
                onClick={handleExit}
                icon="exit"
              >
                F3 - Sair
              </Button>

              <Button
                type="button"
                variant="secondary"
                onClick={handleCancel}
                icon="cancel"
              >
                F12 - Cancelar
              </Button>

              <Button
                type="submit"
                variant="primary"
                loading={loading}
                icon="save"
              >
                ENTER - Cadastrar
              </Button>
            </div>
          </div>
        </form>
      </div>

      {showHelp && (
        <HelpModal
          title="Ajuda - Cadastro de Apólice"
          content="Preencha todos os campos obrigatórios. O tipo de apólice 2 (Específica) requer 'Validar Matrícula' = 'S'. Se tipo cobrança = 2 (Fatura), período e forma faturamento são obrigatórios."
          onClose={() => setShowHelp(false)}
        />
      )}
    </div>
  );
};

