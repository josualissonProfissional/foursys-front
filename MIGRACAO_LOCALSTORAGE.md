# Migração para localStorage

## 📋 Resumo

O frontend foi migrado para usar **localStorage** em vez de chamadas de API/endpoints. Todos os dados são agora armazenados e recuperados localmente no navegador.

## ✅ Mudanças Realizadas

### 1. Novo Serviço: `localStorageService.ts`

Criado serviço centralizado para gerenciar todos os dados no localStorage:

- **Armazenamento de Apólices**: Busca, criação e atualização
- **Armazenamento de Subgrupos**: Atualização vinculada às apólices
- **Armazenamento de Termos de Adesão**: Busca, criação e atualização
- **Armazenamento de Domínios**: Carregamento de tabelas de domínio

**Chaves do localStorage:**
- `vgfna_apolices` - Lista de apólices
- `vgfna_subgrupos` - Lista de subgrupos (legado, não usado diretamente)
- `vgfna_termos_adesao` - Lista de termos de adesão
- `vgfna_dominios` - Tabelas de domínio

### 2. Dados Mockados Iniciais

O serviço inicializa automaticamente dados de exemplo:

**Apólices Mockadas:**
- Apólice `123456` - João Silva (Tipo 1)
- Apólice `789012` - Maria Santos (Tipo 2)

**Domínios Mockados:**
- Período Faturamento: Mensal, Trimestral, Semestral, Anual
- Forma Faturamento: Boleto, Débito Automático, Cartão de Crédito
- Forma Averbação: Automática, Manual, Semi-automática
- Tipo Plano: Individual, Familiar, Empresarial
- Tipo Cobrança: Boleto, Fatura, Débito Automático

### 3. Serviços Atualizados

Todos os serviços foram modificados para usar localStorage:

#### `consultaApoliceService.ts`
- ✅ Removida dependência de `apiClient`
- ✅ Usa `localStorageService.buscarApolice()`
- ✅ Simula delay de rede (300ms)

#### `alteracaoSubgrupoService.ts`
- ✅ Removida dependência de `apiClient`
- ✅ Usa `localStorageService.atualizarSubgrupo()`
- ✅ Simula delay de rede (300ms)

#### `alteracaoTermoAdesaoService.ts`
- ✅ Removida dependência de `apiClient`
- ✅ Usa `localStorageService.atualizarTermoAdesao()`
- ✅ Simula delay de rede (300ms)

#### `dominiosService.ts`
- ✅ Removida dependência de `apiClient`
- ✅ Usa `localStorageService.carregarDominios()`
- ✅ Simula delay de rede (200ms)

### 4. Páginas Atualizadas

#### `AlteracaoTermoAdesaoPage.tsx`
- ✅ Adicionado campo para código do termo
- ✅ Busca dados do termo no localStorage
- ✅ Validação do código do termo obrigatório
- ✅ Fallback para dados do subgrupo se termo não encontrado

## 🔧 Funcionalidades

### Inicialização Automática

O `localStorageService` inicializa automaticamente dados mockados na primeira execução se o localStorage estiver vazio.

### Persistência de Dados

Todos os dados são persistidos no localStorage do navegador:
- ✅ Dados persistem entre sessões
- ✅ Dados são compartilhados entre abas do mesmo domínio
- ✅ Dados podem ser limpos pelo usuário (DevTools)

### Simulação de Rede

Todos os serviços simulam delay de rede para manter a experiência realista:
- Consulta: 300ms
- Alteração: 300ms
- Domínios: 200ms

## 📝 Como Usar

### Testar com Apólices Mockadas

1. **Apólice 123456**
   - Cliente: João Silva
   - Tipo: 1
   - Subgrupo: 1

2. **Apólice 789012**
   - Cliente: Maria Santos
   - Tipo: 2
   - Subgrupo: 2

### Criar Nova Apólice

As apólices são criadas automaticamente quando você consulta um número que não existe. Os dados podem ser editados através das telas de alteração.

### Resetar Dados

Para resetar todos os dados para os valores mockados iniciais:

```typescript
import { localStorageService } from './services/localStorageService';

localStorageService.resetarDados();
```

Ou manualmente no DevTools:
```javascript
localStorage.clear();
```

## 🚫 Removido

- ❌ Todas as chamadas HTTP (axios)
- ❌ Dependência de `apiClient` nos serviços
- ❌ Tratamento de erros de rede
- ❌ Interceptors de requisição/resposta

## ✅ Mantido

- ✅ Todas as interfaces TypeScript
- ✅ Todos os tipos e DTOs
- ✅ Estrutura de resposta (isSuccess, message, data)
- ✅ Validações e regras de negócio
- ✅ Tratamento de erros (agora apenas erros de lógica)

## 🔍 Verificar Dados no localStorage

No DevTools do navegador (F12):

```javascript
// Ver apólices
JSON.parse(localStorage.getItem('vgfna_apolices'))

// Ver domínios
JSON.parse(localStorage.getItem('vgfna_dominios'))

// Ver termos de adesão
JSON.parse(localStorage.getItem('vgfna_termos_adesao'))
```

## 📊 Estrutura de Dados

### Apólice
```typescript
{
  numeroApolice: string;
  codigoCliente: number;
  nomeCliente: string;
  tipoApolice: number;
  dataAbertura: string;
  subgrupo?: SubgrupoDto;
}
```

### Subgrupo
```typescript
{
  codigoSubgrupo: number;
  periodoFaturamento?: number | null;
  formaFaturamento?: number | null;
  // ... outros campos
}
```

### Termo Adesão
```typescript
{
  numeroApolice: string;
  codigoTermo: number;
  periodoFaturamento?: number | null;
  // ... outros campos
}
```

## ⚠️ Observações

1. **Sem Backend**: O frontend agora funciona completamente offline
2. **Dados Locais**: Todos os dados ficam apenas no navegador
3. **Sem Sincronização**: Não há sincronização entre dispositivos
4. **Limpeza Manual**: Dados podem ser perdidos se o usuário limpar o localStorage

## 🎯 Próximos Passos (Opcional)

Se no futuro quiser voltar a usar API:

1. Restaurar `apiClient.ts`
2. Modificar serviços para usar `apiClient` em vez de `localStorageService`
3. Manter `localStorageService` como fallback ou cache

---

**Data da Migração:** Janeiro 2025  
**Status:** ✅ Completo e Funcional

