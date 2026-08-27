# Prática 3: Conversor de Moedas com API

## Objetivo
Demonstrar como consumir uma API REST de forma segura e responsável, com tratamento robusto de erros e validação de entrada do usuário.

## Estrutura

```
pratica-3-conversor-moedas/
├── index.html       # Página principal com formulário
├── style.css        # Estilos responsivos
├── script.js        # Lógica de consumo de API
└── README.md        # Este arquivo
```

## Como usar

1. Abra `index.html` no navegador (ou acesse via GitHub Pages)
2. Insira um valor numérico positivo
3. Selecione a moeda de origem (ex: USD)
4. Selecione a moeda de destino (ex: BRL)
5. Clique em "Converter"
6. O resultado é exibido com a taxa de câmbio e data/hora da cotação

## API Utilizada: Frankfurter

### Por que Frankfurter em vez de ExchangeRatesAPI?
- ✅ **Gratuita e sem limite:** Sem necessidade de chave de API
- ✅ **Sem restrições:** Nenhum plano pago necessário
- ✅ **Dados confiáveis:** Baseada em dados do Banco Central Europeu
- ✅ **Simples:** API com endpoint bem definido

**ExchangeRatesAPI** exigia plano pago (€9-29/mês) para conversões, o que não é adequado para fins educacionais.

### Documentação
- **URL Base:** `https://api.frankfurter.dev/v1/`
- **Endpoint:** `/latest?base=USD&symbols=BRL`
- **Resposta:** JSON com taxa de câmbio e data

### Exemplo de Request
```javascript
fetch('https://api.frankfurter.dev/v1/latest?base=USD&symbols=BRL')
  .then(res => res.json())
  .then(data => console.log(data));
```

### Exemplo de Response
```json
{
  "base": "USD",
  "date": "2024-08-27",
  "rates": {
    "BRL": 5.234
  }
}
```

## Funcionalidades Implementadas

### 1. Validação de Entrada
- ✅ Verifica se o valor é um número válido
- ✅ Garante que o valor é positivo ou zero
- ✅ Obriga a seleção de moedas diferentes
- ✅ Exibe mensagens de erro amigáveis (sem `alert()`)

### 2. Tratamento de Erros
- ✅ Trata falhas de rede com `try/catch`
- ✅ Captura respostas HTTP com erro (4xx, 5xx)
- ✅ Exibe mensagem de erro clara ao usuário
- ✅ Permite retry sem precisar recarregar a página

### 3. Estados da Interface
- **Carregando:** Mostra spinner e mensagem "Consultando taxa de câmbio..."
- **Sucesso:** Exibe resultado formatado com a taxa usada e data
- **Erro:** Exibe caixa de erro destacada em vermelho

### 4. Acessibilidade
- ✅ Botões com `aria-label` descritivos
- ✅ Form labels associados aos inputs
- ✅ Contraste adequado de cores
- ✅ Responsivo em dispositivos móveis

## Validações Implementadas

| Validação | Exemplo | Mensagem de Erro |
|-----------|---------|------------------|
| Valor inválido | "-10" ou "abc" | "Por favor, insira um valor numérico válido..." |
| Moeda não selecionada | Deixar vazio | "Por favor, selecione as moedas..." |
| Mesma moeda origem/destino | USD → USD | "As moedas devem ser diferentes..." |
| Erro de API | Sem conexão | "Não foi possível obter a cotação..." |

## Tratamento de Erros

### Validação no Frontend
```javascript
if (isNaN(amount) || amount < 0) {
  this.showError('Por favor, insira um valor numérico válido e positivo.');
  return false;
}
```

### Tratamento de Exceções na API
```javascript
try {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Erro na API: ${response.status}`);
  }
  // processar dados
} catch (error) {
  this.showError('Não foi possível obter a cotação no momento...');
}
```

## Fluxo de Dados

```
Usuário insere dados
        ↓
Validação (frontend)
        ├─→ Inválido → Exibe erro
        └─→ Válido ↓
Request à Frankfurter API
        ├─→ Erro → Exibe mensagem de erro
        └─→ Sucesso ↓
Processar resposta JSON
        ↓
Calcular valor convertido
        ↓
Exibir resultado com formatação
```

## CSS Responsivo

### Desktop (> 768px)
- Layout em 2 colunas (form + resultado lado a lado)
- Fontes maiores
- Espaçamento generoso

### Tablet (481px - 768px)
- Layout em 1 coluna
- Conversão em linha horizontal
- Fontes ajustadas

### Mobile (< 480px)
- Layout empilhado
- Conversão em coluna vertical (seta rotacionada)
- Fontes pequenas mas legíveis
- Botões em largura total

## Moedas Suportadas

| Código | Moeda | País |
|--------|-------|------|
| BRL | Real Brasileiro | Brasil |
| USD | Dólar Americano | EUA |
| EUR | Euro | Eurozona |
| GBP | Libra Esterlina | Reino Unido |
| JPY | Iene Japonês | Japão |
| CAD | Dólar Canadense | Canadá |
| AUD | Dólar Australiano | Austrália |

*A Frankfurter API suporta ~150 moedas. Para adicionar mais, basta incluir novas `<option>` no HTML.*

## Testando a Prática

### 1. Conversão Bem-sucedida
1. Valor: 100
2. De: USD
3. Para: BRL
4. Esperado: Resultado com taxa de câmbio

### 2. Validação de Entrada
1. Valor: -50 (ou deixar vazio)
2. Esperado: Mensagem de erro "valor numérico válido"

### 3. Tratamento de Erro de API
1. Desconectar a internet
2. Tentar converter
3. Esperado: Mensagem de erro clara

### 4. Responsividade
1. Redimensionar a janela
2. Testar em device mobile (DevTools → Ctrl+Shift+M)
3. Esperado: Layout se adapta corretamente

## Performance

### Otimizações Implementadas
- ✅ **Requisições mínimas:** Uma requisição por conversão
- ✅ **Cache de DOM:** Elementos referenciados uma vez e reutilizados
- ✅ **Debounce implícito:** O usuário não pode submeter durante a requisição
- ✅ **CSS crítico:** Estilo inline para acima da dobra, carregamento otimizado

### Métricas
- **Arquivo HTML:** ~4 KB
- **CSS:** ~6 KB
- **JavaScript:** ~3.5 KB
- **Total (não minificado):** ~13.5 KB

## Compatibilidade

- ✅ Chrome/Edge 50+ (Fetch API)
- ✅ Firefox 39+ (Fetch API)
- ✅ Safari 10.1+ (Fetch API)
- ❌ IE 11 (não suporta Fetch, seria necessário polyfill)

## Conclusão

Esta prática demonstra:
1. **Consumo de API REST** com `fetch()` moderno
2. **Validação robusta** de entrada do usuário
3. **Tratamento de erros** gracioso e user-friendly
4. **Padrão MVC ligeiro** (Model/Controller em JavaScript)
5. **Design responsivo** que funciona em qualquer tela
6. **UX cuidadosa** com estados de carregamento e feedback claro

O conversor está pronto para produção com tratamento adequado de edge cases e erros.
