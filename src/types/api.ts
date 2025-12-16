/**
 * Tipos TypeScript para API
 * 
 * Baseado em: backend_vgfna/06_API_LAYER.md
 * Mapeamento de: DTOs do backend
 */

/**
 * Resposta padrão da API
 * Mapeamento de: AppResponse<T> do backend
 */
export interface AppResponse<T> {
  isSuccess: boolean;
  message: string;
  data: T | null;
  stackTrace?: string | null;
}

/**
 * Request para consulta de apólice
 * Mapeamento de: ConsultaApoliceRequestDto
 * ID Matriz: OBJ-0107 (NUM_APOLICE)
 */
export interface ConsultaApoliceRequestDto {
  numeroApolice: string; // Obrigatório, max 20 caracteres
}

/**
 * Dados detalhados da apólice
 * Mapeamento de: ApoliceDetalhesDto
 * ID Matriz: ENT-0101, ENT-0104
 */
export interface ApoliceDetalhesDto {
  numeroApolice: string;
  tipoApolice: number;
  dataAbertura?: Date | string | null;
  situacao?: string | null;
  cliente?: ClienteDto | null;
  subgrupos: SubgrupoDto[];
  termosAdesao: TermoAdesaoDto[];
  enderecos: EnderecoDto[];
}

/**
 * Dados do cliente
 */
export interface ClienteDto {
  codigoCliente: number;
  nomeRazao: string;
  cgcCpf?: string | null;
  tipoPessoa?: string | null;
}

/**
 * Dados do termo de adesão
 */
export interface TermoAdesaoDto {
  codigoTermo: number;
  periodoFaturamento?: number | null;
  formaFaturamento?: number | null;
  formaAverbacao?: number | null;
  tipoPlano?: number | null;
  planoAssociado?: 'S' | 'N' | null;
  tipoCobranca?: number | null;
  validarMatricula?: 'S' | 'N' | null;
  enderecoCobranca?: number | null;
  bancoCobranca?: number | null;
  agenciaCobranca?: number | null;
}

/**
 * Dados do endereço
 */
export interface EnderecoDto {
  codigoEndereco: number;
  logradouro?: string | null;
  numero?: string | null;
  cidade?: string | null;
  estado?: string | null;
  cep?: string | null;
}

/**
 * Dados do subgrupo
 * Mapeamento de: V0SUBGRUPO
 * ID Matriz: ENT-0102
 */
export interface SubgrupoDto {
  codigoSubgrupo: number;
  periodoFaturamento?: number | null;
  formaFaturamento?: number | null;
  formaAverbacao?: number | null;
  tipoPlano?: number | null;
  planoAssociado?: 'S' | 'N';
  tipoCobranca?: number | null;
  validarMatricula?: 'S' | 'N';
  enderecoCobranca?: number | null;
  bancoCobranca?: number | null;
  agenciaCobranca?: number | null;
  dacCobranca?: number | null;
  percentualConjugeAP?: number;
  percentualConjugeVG?: number;
}

/**
 * Request para alteração de subgrupo
 * Mapeamento de: AlteracaoSubgrupoRequestDto
 * ID Matriz: TELA-0102
 */
export interface AlteracaoSubgrupoRequestDto {
  numeroApolice: string; // Obrigatório
  codigoSubgrupo: number; // Obrigatório
  periodoFaturamento?: number | null;
  formaFaturamento?: number | null;
  formaAverbacao?: number | null;
  tipoPlano?: number | null;
  planoAssociado?: 'S' | 'N';
  tipoCobranca?: number | null;
  validarMatricula?: 'S' | 'N';
  enderecoCobranca?: number | null;
  bancoCobranca?: number | null;
  agenciaCobranca?: number | null;
  dacCobranca?: number | null;
  percentualConjugeAP?: number; // Range: 0-100
  percentualConjugeVG?: number; // Range: 0-100
}

/**
 * Request para alteração de termo adesão
 * Mapeamento de: AlteracaoTermoAdesaoRequestDto
 * ID Matriz: TELA-0103
 */
export interface AlteracaoTermoAdesaoRequestDto {
  numeroApolice: string; // Obrigatório
  codigoTermo: number; // Obrigatório
  periodoFaturamento?: number | null;
  formaFaturamento?: number | null;
  formaAverbacao?: number | null;
  tipoPlano?: number | null;
  planoAssociado?: 'S' | 'N';
  tipoCobranca?: number | null;
  validarMatricula?: 'S' | 'N';
  enderecoCobranca?: number | null;
  bancoCobranca?: number | null;
  agenciaCobranca?: number | null;
}

/**
 * Opção de domínio
 * Mapeamento de: Tabelas de domínio (ENT-0109 a ENT-0113)
 */
export interface DominioOption {
  value: number;
  label: string;
}

/**
 * Domínios completos
 */
export interface Dominios {
  periodoFaturamento: DominioOption[];
  formaFaturamento: DominioOption[];
  formaAverbacao: DominioOption[];
  tipoPlano: DominioOption[];
  tipoCobranca: DominioOption[];
}

/**
 * Request para cadastro de apólice
 * Baseado em: ENT-0101 (V0APOLICE) e ENT-0102 (V0SUBGRUPO)
 * Regras: REGRA-0101 a REGRA-0115
 */
export interface CadastroApoliceRequestDto {
  // Dados da Apólice (ENT-0101)
  numeroApolice: string; // Obrigatório, max 20 caracteres
  codigoCliente: number; // Obrigatório
  codigoSucursal?: number | null;
  tipoApolice: number; // Obrigatório (1 ou 2)
  dataAbertura: Date | string; // Obrigatório
  
  // Dados do Subgrupo (ENT-0102)
  codigoSubgrupo: number; // Obrigatório
  periodoFaturamento?: number | null;
  formaFaturamento?: number | null;
  formaAverbacao?: number | null;
  tipoPlano?: number | null;
  planoAssociado?: 'S' | 'N';
  tipoCobranca?: number | null;
  validarMatricula?: 'S' | 'N';
  enderecoCobranca?: number | null;
  bancoCobranca?: number | null;
  agenciaCobranca?: number | null;
  dacCobranca?: number | null;
  percentualConjugeAP?: number; // Range: 0-100
  percentualConjugeVG?: number; // Range: 0-100
}

