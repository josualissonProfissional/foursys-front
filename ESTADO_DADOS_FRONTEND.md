# 📊 Estado dos Dados no Frontend

## ✅ Serviços que JÁ usam API Real (Backend)

### 1. **Consulta de Apólice** ✅
- **Arquivo:** `src/services/consultaApoliceService.ts`
- **Status:** ✅ **API REAL**
- **Endpoint:** `POST /api/alteracao-dados-basicos/consultar-apolice`
- **Usa:** `apiClient` (Axios)

### 2. **Alteração de Subgrupo** ✅
- **Arquivo:** `src/services/alteracaoSubgrupoService.ts`
- **Status:** ✅ **API REAL**
- **Endpoint:** `PUT /api/alteracao-dados-basicos/alterar-subgrupo`
- **Usa:** `apiClient` (Axios)

### 3. **Alteração de Termo de Adesão** ✅
- **Arquivo:** `src/services/alteracaoTermoAdesaoService.ts`
- **Status:** ✅ **API REAL**
- **Endpoint:** `PUT /api/alteracao-dados-basicos/alterar-termo-adesao`
- **Usa:** `apiClient` (Axios)

### 4. **Domínios (Lookup Tables)** ✅
- **Arquivo:** `src/services/dominiosService.ts`
- **Status:** ✅ **API REAL com Fallback Mockado**
- **Endpoint:** `GET /api/dominios/todos`
- **Usa:** `apiClient` (Axios)
- **Fallback:** Dados mockados se a API falhar (comportamento correto)

---

## ❌ Serviços que AINDA usam Dados Mockados

### 1. **Cadastro de Apólice** ❌
- **Arquivo:** `src/services/cadastroApoliceService.ts`
- **Status:** ❌ **DADOS MOCKADOS (localStorage)**
- **Motivo:** Não há endpoint de cadastro no backend
- **Usa:** `localStorageService.cadastrarApolice()`

### 2. **Busca de Termo de Adesão (Carregamento Inicial)** ❌
- **Arquivo:** `src/pages/AlteracaoTermoAdesao/AlteracaoTermoAdesaoPage.tsx`
- **Status:** ❌ **DADOS MOCKADOS (localStorage)**
- **Linha:** 89 - `localStorageService.buscarTermoAdesao()`
- **Motivo:** Usado apenas para carregar dados iniciais do formulário
- **Nota:** A alteração (salvamento) já usa API real via `alteracaoTermoAdesaoService`

---

## 📋 Resumo

| Funcionalidade | Status | Tipo de Dados |
|---------------|--------|---------------|
| Consulta de Apólice | ✅ | API Real |
| Alteração de Subgrupo | ✅ | API Real |
| Alteração de Termo Adesão | ✅ | API Real |
| Carregamento de Domínios | ✅ | API Real (com fallback) |
| Cadastro de Apólice | ❌ | Mockado (localStorage) |
| Busca Termo Adesão (inicial) | ❌ | Mockado (localStorage) |

---

## 🔍 Detalhes

### Por que alguns ainda usam mockados?

1. **Cadastro de Apólice:**
   - Não existe endpoint `POST /api/alteracao-dados-basicos/cadastrar-apolice` no backend
   - O backend só tem endpoints para **consultar** e **alterar**, não para **cadastrar**
   - Funcionalidade mantida em localStorage para desenvolvimento/testes

2. **Busca de Termo Adesão:**
   - Usado apenas para **carregar dados iniciais** do formulário
   - O **salvamento** já usa API real
   - Pode ser migrado para buscar da API quando necessário

---

## ✅ Conclusão

**A maioria dos serviços já está usando API real!**

- ✅ **4 de 6 funcionalidades** usam API real
- ❌ **2 funcionalidades** ainda usam mockados (cadastro e busca inicial de termo)

**Os dados principais (consulta, alteração, domínios) estão 100% integrados com o backend!**

---

**Última atualização:** 16/12/2025

