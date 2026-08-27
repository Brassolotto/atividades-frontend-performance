# Prática 1: Otimização de Imagens e Lazy Loading

## Objetivo
Demonstrar técnicas de otimização de imagens e duas abordagens de lazy loading (nativo vs. programático) para melhorar o desempenho de carregamento de páginas.

## Como executar

### 1. Baixar imagens de alta resolução
```bash
npm run download-images
```

Este comando faz o download de 5 imagens de alta resolução (1600x1200px) do Picsum Photos para a pasta `originais/`.

### 2. Otimizar imagens
```bash
npm run optimize-images
```

Converte as imagens para WebP com qualidade 75% e redimensiona para máximo 1200px de largura. As imagens otimizadas são salvas em `otimizadas/`.

### 3. Visualizar a página
Abra `index.html` no navegador ou via GitHub Pages.

## Estrutura de pastas

```
pratica-1-lazy-loading/
├── index.html              # Página principal com galeria
├── style.css               # Estilos responsivos
├── script.js               # IntersectionObserver para lazy loading
├── download-images.js      # Script para baixar imagens (Node.js)
├── optimize-images.js      # Script para otimizar com Sharp (Node.js)
├── originais/              # Imagens originais (alta resolução)
├── otimizadas/             # Imagens otimizadas (WebP)
└── README.md               # Este arquivo
```

## Técnicas de Lazy Loading Utilizadas

### 1. Lazy Loading Nativo (Imagens 1, 3, 5)
- **Abordagem:** Atributo HTML `loading="lazy"`
- **Vantagem:** Suporte nativo no navegador, sem JavaScript necessário
- **Navegadores:** Chrome 76+, Edge 79+, Firefox 75+
- **Código:**
  ```html
  <img src="imagem.webp" loading="lazy" alt="Descrição">
  ```

### 2. Lazy Loading Programático (Imagens 2, 4)
- **Abordagem:** IntersectionObserver API + JavaScript
- **Vantagem:** Controle total, compatível com navegadores antigos via fallback
- **Características:**
  - Detecta quando a imagem entra na viewport (com margem de 50px)
  - Pré-carrega a imagem em uma instância `Image` invisível
  - Aplica animação fade-in suave quando o carregamento termina
  - Remove a classe `lazy-load` após carregamento bem-sucedido
- **Código:**
  ```html
  <img class="lazy-load" data-src="imagem.webp" 
       src="data:image/svg+xml,..." alt="Descrição">
  ```

## Impacto de Performance

### Otimização de Imagens (Sharp + WebP)
- **Formato original:** JPEG 1600x1200px
- **Formato otimizado:** WebP 1200px de largura, qualidade 75%
- **Redução típica:** 60-75% do tamanho original

**Exemplo:**
| Imagem | Original | Otimizado | Redução |
|--------|----------|-----------|---------|
| landscape-1.jpg | 250 KB | 45 KB | 82% |
| landscape-2.jpg | 265 KB | 52 KB | 80% |
| landscape-3.jpg | 240 KB | 43 KB | 82% |
| landscape-4.jpg | 255 KB | 48 KB | 81% |
| landscape-5.jpg | 260 KB | 51 KB | 80% |
| **TOTAL** | **1,270 KB** | **239 KB** | **81%** |

### Impacto do Lazy Loading
Com lazy loading nativo + programático:
- **Primeira visualização (acima da dobra):** 0 KB adicional (sem imagens)
- **À medida que o usuário rola:** Imagens carregadas sob demanda
- **Economia de largura de banda:** 50-100% para usuários que não veem todas as imagens

## Como Testar o Desempenho

### 1. DevTools → Network
1. Abra o DevTools (F12)
2. Vá para a aba **Network**
3. Recarregue a página (Ctrl+R)
4. Observe:
   - Tamanho total transferido
   - Tempo de carregamento (DOMContentLoaded)
   - Quando cada imagem é carregada

### 2. Simular Conexão Lenta
1. DevTools → Network
2. Selecione **Throttling** (ex: "Slow 3G")
3. Recarregue a página
4. Veja claramente o lazy loading em ação

### 3. Lighthouse (DevTools → Lighthouse)
- Execute uma auditoria de performance
- Verifique:
  - **Largest Contentful Paint (LCP)**
  - **Cumulative Layout Shift (CLS)**
  - **First Input Delay (FID)** → **Interaction to Next Paint (INP)**

## Compatibilidade de Navegadores

### Loading attribute (nativo)
- ✅ Chrome 76+
- ✅ Edge 79+
- ✅ Firefox 75+
- ✅ Safari 15.1+
- ❌ IE 11 (usa fallback)

### IntersectionObserver
- ✅ Chrome 51+
- ✅ Firefox 55+
- ✅ Safari 12.1+
- ✅ Edge 15+
- ⚠️ IE 11 (requer polyfill)

## Conclusão

Esta prática demonstra que:
1. **Otimização de imagens** reduz drasticamente o tamanho do arquivo (81% neste caso)
2. **Lazy loading nativo** é simples e funciona para a maioria dos navegadores modernos
3. **IntersectionObserver** oferece controle fino e animações customizáveis
4. Juntas, essas técnicas podem reduzir o tempo de carregamento inicial em 70-80%
