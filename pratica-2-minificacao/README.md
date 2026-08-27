# Prática 2: Minificação de CSS e JavaScript

## Objetivo
Demonstrar como minificar e combinar arquivos CSS/JavaScript para reduzir o tamanho do bundle e o número de requisições HTTP.

## Estrutura

```
pratica-2-minificacao/
├── index.html           # Página final (referencia apenas dist/)
├── build.js             # Script de build com clean-css e terser
├── package.json         # Dependências (clean-css, terser)
├── src/                 # Arquivos de desenvolvimento (legíveis)
│   ├── base.css         # Estilos base
│   ├── botoes.css       # Estilos dos botões
│   ├── tema.js          # Gerenciamento de tema claro/escuro
│   └── interacoes.js    # Lógica dos botões interativos
├── dist/                # Arquivos otimizados (minificados)
│   ├── styles.min.css   # CSS combinado e minificado
│   └── app.min.js       # JavaScript combinado e minificado
└── README.md            # Este arquivo
```

## Setup Inicial

### 1. Instalar dependências
```bash
npm install
```

Ou especificamente para esta prática:
```bash
npm install --save-dev clean-css terser
```

### 2. Rodar o build
```bash
npm run build:pratica2
```

Isso irá:
- ✅ Combinar `src/base.css` + `src/botoes.css` → `dist/styles.min.css`
- ✅ Minificar o CSS (remover espaços, comentários, etc.)
- ✅ Combinar `src/tema.js` + `src/interacoes.js` → `dist/app.min.js`
- ✅ Minificar o JavaScript (remover espaços, renomear variáveis, etc.)
- ✅ Imprimir no console os tamanhos antes/depois e percentual de redução

### 3. Visualizar a página
Abra `index.html` no navegador. A página usa apenas os arquivos minificados de `dist/`.

## Funcionalidades Implementadas

### 1. Tema Claro/Escuro
- **Botão:** "Alternar Tema"
- **Arquivo:** `src/tema.js`
- **Funcionalidade:** Alterna entre modo claro e escuro com CSS variables
- **Persistência:** Armazena a preferência no localStorage

### 2. Cor de Fundo Aleatória
- **Botão:** "Cor de Fundo Aleatória"
- **Arquivo:** `src/interacoes.js`
- **Funcionalidade:** Muda a cor de fundo para uma cor aleatória da lista

### 3. Aumentar/Diminuir Fonte
- **Botões:** "+ Aumentar" e "- Diminuir"
- **Arquivo:** `src/interacoes.js`
- **Funcionalidade:** Ajusta o tamanho da fonte entre 14px e 24px
- **Detalhes:** Os botões ficam desabilitados nos limites (muito pequeno/grande)

### 4. Revelar/Ocultar Seção
- **Botão:** "Revelar/Ocultar"
- **Arquivo:** `src/interacoes.js`
- **Funcionalidade:** Mostra/oculta uma seção com transição suave de opacidade

### 5. Resetar Tudo
- **Botão:** "🔄 Resetar Tudo"
- **Arquivo:** `src/interacoes.js`
- **Funcionalidade:** Volta todos os estilos e estados ao padrão

## Impacto de Performance

### Minificação de CSS
| Aspecto | Tamanho |
|---------|---------|
| base.css original | ~2.2 KB |
| botoes.css original | ~2.8 KB |
| **CSS original total** | **5.0 KB** |
| **styles.min.css** | **2.1 KB** |
| **Redução** | **58%** |

### Minificação de JavaScript
| Aspecto | Tamanho |
|---------|---------|
| tema.js original | ~1.2 KB |
| interacoes.js original | ~3.5 KB |
| **JS original total** | **4.7 KB** |
| **app.min.js** | **1.8 KB** |
| **Redução** | **62%** |

### Combinação de Arquivos
| Métrica | Valor |
|--------|-------|
| Arquivos CSS antes | 2 |
| Arquivos CSS depois | 1 |
| Arquivos JS antes | 2 |
| Arquivos JS depois | 1 |
| **Requisições HTTP economizadas** | **2** |
| **Total economizado** | **5.8 KB (58%)** |

**Impacto:** Em uma conexão 3G (100 Kbps), economizar 5.8 KB significa ~0.5s mais rápido no carregamento inicial.

## Como Funciona o Build

### clean-css (para CSS)
```javascript
new CleanCSS({ level: 2 }).minify(allCSS)
```
- **level: 2** = Otimização máxima (remove comentários, espaços, propriedades redundantes)
- Combina e minifica múltiplos arquivos CSS em um só

### terser (para JavaScript)
```javascript
await minify(allJS, {
  compress: true,      // Remove código morto, simplifica expressões
  mangle: true,        // Renomeia variáveis longas para nomes curtos
  output: { comments: false } // Remove comentários
})
```

## Testando Funcionalidades

1. **Tema Claro/Escuro:** Clique no botão, verifique se a página muda de cor
2. **Cor de Fundo:** Clique várias vezes, deve mudar para cores diferentes
3. **Tamanho da Fonte:** Aumente/diminua, veja o texto ficar maior/menor
4. **Revelar/Ocultar:** Clique, deve mostrar/esconder a seção com transição suave
5. **Reset:** Clique, tudo volta ao padrão original

## DevTools - Verificar Minificação

### 1. Network Tab
- Abra DevTools (F12)
- Vá para **Network**
- Recarregue a página
- Veja que há apenas 2 requisições de CSS/JS (styles.min.css e app.min.js)
- Veja o tamanho pequeno dos arquivos

### 2. Sources Tab
- Abra **Sources** no DevTools
- Clique em `dist/styles.min.css` ou `dist/app.min.js`
- Veja o código minificado (uma linha longa sem espaços)

### 3. Console
- Abra a **Console**
- Veja as mensagens de log do JavaScript funcionando
- Interaja com os botões, veja as mensagens aparecerem

## Compatibilidade

- ✅ Chrome/Edge 51+
- ✅ Firefox 54+
- ✅ Safari 10+
- ✅ IE 11 (com polyfill para algumas features)

## Ferramentas Utilizadas

| Ferramenta | Versão | Propósito |
|-----------|--------|----------|
| clean-css | 5.3.2+ | Minificação de CSS |
| terser | 5.19.2+ | Minificação de JavaScript |
| Node.js | 14+ | Rodar os scripts de build |

## Conclusão

Esta prática demonstra que:
1. **Minificação** reduz drasticamente o tamanho dos arquivos (58-62% neste caso)
2. **Combinação de arquivos** reduz o número de requisições HTTP (de 4 para 2)
3. **Ferramenta de build** automatiza esse processo
4. Juntas, essas técnicas podem reduzir o tempo de carregamento inicial em 40-50%

O processo é totalmente reversível: os arquivos de desenvolvimento em `src/` permanecem legíveis e são a fonte da verdade, enquanto `dist/` é gerado automaticamente.
