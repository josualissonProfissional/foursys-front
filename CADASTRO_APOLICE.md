# Cadastro de Apólice - Implementação

## 📋 Resumo

Implementação completa da tela de cadastro de apólice com todas as regras de negócio do backend, baseado em `backend_vgfna/04_BUSINESS_LOGIC.md`.

## ✅ Funcionalidades Implementadas

### 1. Tela de Cadastro (`CadastroApolicePage`)

**Rota:** `/cadastro-apolice`

**Campos Implementados:**

#### Dados da Apólice (ENT-0101)
- ✅ Número da Apólice (obrigatório, max 20 caracteres)
- ✅ Código Cliente (obrigatório)
- ✅ Código Sucursal (opcional)
- ✅ Tipo Apólice (obrigatório: 1-Normal, 2-Específica)
- ✅ Data Abertura (obrigatório)

#### Dados do Subgrupo (ENT-0102)
- ✅ Código Subgrupo (obrigatório)
- ✅ Período Faturamento
- ✅ Forma Faturamento
- ✅ Forma Averbação
- ✅ Tipo Plano
- ✅ Plano Associado (S/N)
- ✅ Tipo Cobrança
- ✅ Validar Matrícula (S/N)
- ✅ Endereço Cobrança
- ✅ Banco Cobrança
- ✅ Agência Cobrança
- ✅ DAC Cobrança
- ✅ Percentual Cônjuge AP (0-100, decimal)
- ✅ Percentual Cônjuge VG (0-100, decimal)

### 2. Regras de Negócio Implementadas

#### REGRA-0108: Verifica apólice informada
- ✅ Valida se número da apólice foi informado
- ✅ Valida se não é "0" ou vazio

#### REGRA-0110: Valida tipo de cobrança = 2 (Fatura)
- ✅ Se tipo cobrança = 2, período e forma faturamento são obrigatórios

#### REGRA-0111: Período faturamento obrigatório
- ✅ Quando tipo cobrança = 2, período faturamento é obrigatório

#### REGRA-0112: Forma faturamento obrigatória
- ✅ Quando tipo cobrança = 2, forma faturamento é obrigatória

#### REGRA-0113: Validar matrícula = 'S' para apólice tipo 2
- ✅ Se tipo apólice = 2 (Específica), validar matrícula deve ser 'S'

#### REGRA-0114: Proteção condicional de campos
- ✅ Se tipo faturamento = 1 ou 3 E tipo apólice = 2, campos são protegidos (read-only)

#### Validações Adicionais
- ✅ Verifica se apólice já existe (não permite duplicatas)
- ✅ Valida código cliente obrigatório
- ✅ Valida código subgrupo obrigatório
- ✅ Valida percentuais entre 0 e 100

### 3. Serviços e Hooks

#### `cadastroApoliceService.ts`
- ✅ Implementa todas as validações de negócio
- ✅ Usa localStorage em vez de API
- ✅ Retorna respostas padronizadas

#### `useCadastroApolice.ts`
- ✅ Hook customizado para cadastro
- ✅ Gerencia estado de loading e erros
- ✅ Interface limpa e reutilizável

#### `localStorageService.ts` (atualizado)
- ✅ Método `cadastrarApolice()` adicionado
- ✅ Método `apoliceExiste()` para verificação
- ✅ Integração completa com localStorage

### 4. Navegação

- ✅ Rota `/cadastro-apolice` adicionada ao `AppRoutes`
- ✅ Botão F10 - Inclusão na `ConsultaApolicePage` navega para cadastro
- ✅ Após cadastro bem-sucedido, navega para consulta

## 📝 Estrutura de Arquivos

```
frontend_vgfna/src/
├── pages/
│   └── CadastroApolice/
│       └── CadastroApolicePage.tsx      # Página principal
├── services/
│   ├── cadastroApoliceService.ts         # Serviço de cadastro
│   └── localStorageService.ts            # Atualizado com cadastro
├── hooks/
│   └── useCadastroApolice.ts            # Hook customizado
├── types/
│   └── api.ts                           # CadastroApoliceRequestDto
└── routes/
    └── AppRoutes.tsx                     # Rota adicionada
```

## 🎯 Fluxo de Uso

1. **Acesso:**
   - Usuário clica em "F10 - Inclusão" na tela de consulta
   - Ou navega diretamente para `/cadastro-apolice`

2. **Preenchimento:**
   - Preenche dados da apólice (obrigatórios)
   - Preenche dados do subgrupo
   - Sistema valida em tempo real conforme regras

3. **Validação:**
   - Validações frontend antes do envio
   - Validações backend (serviço) no momento do cadastro
   - Mensagens de erro claras e específicas

4. **Cadastro:**
   - Dados salvos no localStorage
   - Mensagem de sucesso exibida
   - Redirecionamento automático para consulta após 2 segundos

## 🔍 Validações Implementadas

### Validações Obrigatórias
- Número da apólice (não vazio, não "0")
- Código cliente (> 0)
- Código subgrupo (> 0)
- Tipo apólice (1 ou 2)
- Data abertura

### Validações Condicionais
- **Se tipo cobrança = 2:**
  - Período faturamento obrigatório
  - Forma faturamento obrigatória

- **Se tipo apólice = 2:**
  - Validar matrícula deve ser 'S'

### Validações de Range
- Percentual Cônjuge AP: 0-100
- Percentual Cônjuge VG: 0-100

### Validações de Negócio
- Apólice não pode já existir
- Campos protegidos conforme REGRA-0114

## 📊 Rastreabilidade

### Mapeamento com Backend

| Frontend | Backend | Status |
|----------|---------|--------|
| `CadastroApolicePage` | `ProcessarCadastroM010ViewModel` | ✅ Implementado |
| `cadastroApoliceService` | `AlteracaoDadosBasicosService.CadastrarApolice()` | ✅ Implementado |
| `CadastroApoliceRequestDto` | `CadastroApoliceRequestDto` | ✅ Implementado |
| REGRA-0108 | REGRA-0108 | ✅ Implementado |
| REGRA-0110 | REGRA-0110 | ✅ Implementado |
| REGRA-0111 | REGRA-0111 | ✅ Implementado |
| REGRA-0112 | REGRA-0112 | ✅ Implementado |
| REGRA-0113 | REGRA-0113 | ✅ Implementado |
| REGRA-0114 | REGRA-0114 | ✅ Implementado |

## 🚀 Como Testar

1. **Iniciar aplicação:**
   ```bash
   npm start
   ```

2. **Acessar cadastro:**
   - Na tela de consulta, clicar em "F10 - Inclusão"
   - Ou acessar diretamente: `http://localhost:3000/cadastro-apolice`

3. **Testar validações:**
   - Tentar cadastrar sem número de apólice
   - Tentar cadastrar apólice já existente
   - Testar tipo apólice 2 com validar matrícula = 'N'
   - Testar tipo cobrança 2 sem período/forma faturamento

4. **Verificar dados:**
   - Após cadastro, consultar a apólice criada
   - Verificar dados no localStorage (DevTools)

## 📝 Notas Técnicas

- **localStorage:** Todos os dados são persistidos localmente
- **Validações:** Implementadas tanto no frontend quanto no serviço
- **Regras de Negócio:** 100% alinhadas com o backend
- **TypeScript:** Tipagem forte em todos os componentes
- **Acessibilidade:** Componentes seguem padrões ARIA

## ⚠️ Observações

- Dados são salvos apenas no localStorage (não há backend real)
- Apólices cadastradas podem ser consultadas imediatamente
- Não há sincronização entre dispositivos
- Dados podem ser perdidos se o usuário limpar o localStorage

---

**Data de Implementação:** Janeiro 2025  
**Status:** ✅ Completo e Funcional  
**Baseado em:** `backend_vgfna/04_BUSINESS_LOGIC.md`

