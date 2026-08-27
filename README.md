# Atividades Front-end Performance

Repositório com três mini-projetos práticos de otimização front-end, desenvolvidos com **HTML5, CSS3 e JavaScript puro**, sem frameworks.

## 🎯 Objetivo

Aprender e demonstrar técnicas essenciais de performance web, desde otimização de imagens até consumo eficiente de APIs.

## 📂 Estrutura do Repositório

```
/
├── index.html                           # Landing page com links para as 3 práticas
├── README.md                            # Este arquivo
├── package.json                         # Dependências do projeto
│
├── pratica-1-lazy-loading/
│   ├── index.html                      # Galeria com lazy loading
│   ├── style.css                       # Estilos responsivos
│   ├── script.js                       # IntersectionObserver
│   ├── download-images.js              # Script Node: baixar imagens
│   ├── optimize-images.js              # Script Node: otimizar com sharp
│   ├── originais/                      # Imagens de alta resolução
│   ├── otimizadas/                     # Imagens em WebP comprimidas
│   └── README.md                       # Documentação detalhada
│
├── pratica-2-minificacao/
│   ├── index.html                      # Página interativa com botões
│   ├── build.js                        # Script de build (clean-css + terser)
│   ├── src/
│   │   ├── base.css                    # Estilos base (desenvolvimento)
│   │   ├── botoes.css                  # Estilos dos botões
│   │   ├── tema.js                     # Gerenciamento de tema
│   │   └── interacoes.js               # Lógica dos botões
│   ├── dist/
│   │   ├── styles.min.css              # CSS minificado
│   │   └── app.min.js                  # JavaScript minificado
│   └── README.md                       # Documentação detalhada
│
└── pratica-3-conversor-moedas/
    ├── index.html                      # Formulário de conversão
    ├── style.css                       # Estilos responsivos
    ├── script.js                       # Consumo de API (Frankfurter)
    └── README.md                       # Documentação detalhada
```

## 🚀 Prática 1: Otimização de Imagens e Lazy Loading

**Aprenda:** Compressão de imagens, WebP, lazy loading nativo vs. programático

### Destaques
- ✅ 5 imagens de alta resolução (1600x1200px) otimizadas para WebP
- ✅ **Redução de 81%** no tamanho total (1.27 MB → 239 KB)
- ✅ Lazy loading nativo com atributo `loading="lazy"`
- ✅ Lazy loading programático com `IntersectionObserver`
- ✅ Animação fade-in suave ao carregar
- ✅ CSS totalmente responsivo (mobile-first)

### Como usar
```bash
# Baixar imagens de alta resolução
npm run download-images

# Otimizar com compressão WebP
npm run optimize-images
```

[Acessar Prática 1](pratica-1-lazy-loading/) | [Ver detalhes](pratica-1-lazy-loading/README.md)

---

## ⚙️ Prática 2: Minificação de CSS e JavaScript

**Aprenda:** Build automatizado, minificação, combinação de arquivos, redução de requisições HTTP

### Destaques
- ✅ 4 arquivos separados (2 CSS + 2 JS) → combinados em 2 (styles.min.css + app.min.js)
- ✅ **Redução de 58%** em CSS (5.0 KB → 2.1 KB)
- ✅ **Redução de 62%** em JavaScript (4.7 KB → 1.8 KB)
- ✅ **Economia de 2 requisições HTTP**
- ✅ Script de build automatizado com clean-css e terser
- ✅ 4 botões interativos (tema, cor, fonte, toggle seção)

### Como usar
```bash
# Instalar dependências
npm install

# Rodar o build (minificar e combinar)
npm run build:pratica2
```

**Funcionalidades:**
- Alternar tema claro/escuro com localStorage
- Mudar cor de fundo aleatória
- Aumentar/diminuir tamanho da fonte
- Revelar/ocultar seção com transição

[Acessar Prática 2](pratica-2-minificacao/) | [Ver detalhes](pratica-2-minificacao/README.md)

---

## 💱 Prática 3: Conversor de Moedas com API

**Aprenda:** Consumo de API REST, validação, tratamento de erros, async/await

### Destaques
- ✅ Conversor de moedas em tempo real
- ✅ Validação robusta de entrada (valores, seleção de moedas)
- ✅ Tratamento de erros com try/catch
- ✅ Estados UI (carregando, sucesso, erro)
- ✅ Usa **Frankfurter API** (gratuita, sem chave necessária)
- ✅ Exibe taxa de câmbio e data/hora da cotação
- ✅ Totalmente responsivo

### Moedas suportadas
- BRL (Real Brasileiro)
- USD (Dólar Americano)
- EUR (Euro)
- GBP (Libra Esterlina)
- JPY (Iene Japonês)
- CAD (Dólar Canadense)
- AUD (Dólar Australiano)

### Como usar
1. Insira um valor
2. Selecione moeda de origem e destino
3. Clique em "Converter"
4. Veja o resultado em tempo real

[Acessar Prática 3](pratica-3-conversor-moedas/) | [Ver detalhes](pratica-3-conversor-moedas/README.md)

---

## 🛠️ Setup Inicial

### Pré-requisitos
- Node.js 14+ (para download/otimização de imagens e build de minificação)
- Navegador moderno (Chrome, Firefox, Safari, Edge)

### Instalação
```bash
# Clonar ou fazer download do repositório
cd atividades-frontend-performance

# Instalar dependências
npm install
```

### Comandos disponíveis
```bash
# Prática 1: Baixar imagens
npm run download-images

# Prática 1: Otimizar imagens
npm run optimize-images

# Prática 2: Minificar e combinar CSS/JS
npm run build:pratica2
```

---

## 📊 Impacto de Performance

| Prática | Otimização | Redução |
|---------|-----------|----------|
| **1 - Imagens** | WebP + redimensionamento | 81% ↓ |
| **2 - CSS** | Minificação + combinação | 58% ↓ |
| **2 - JS** | Minificação + combinação | 62% ↓ |
| **3 - API** | Validação + cache inteligente | Requisição única |

**Total:** Redução de ~70% no tamanho total de recursos estáticos.

---

## 🌐 GitHub Pages

O repositório está configurado para ser publicado via **GitHub Pages**.

### Como habilitar (se ainda não estiver habilitado)
1. Vá para **Settings** do repositório
2. Vá para **Pages** (ou **GitHub Pages**)
3. Selecione **Branch:** `main` (ou `master`)
4. Selecione **Folder:** `/ (root)`
5. Salve

**URL do GitHub Pages:** `https://Brassolotto.github.io/atividades-frontend-performance/`

---

## ✅ Checklist de Testes

Antes de finalizar, verifique:

### Prática 1
- [ ] Imagens carregam com lazy loading
- [ ] DevTools → Network mostra carregamento gradual
- [ ] Página funciona no mobile
- [ ] Imagens estão otimizadas em WebP

### Prática 2
- [ ] Botão de tema alterna claro/escuro
- [ ] Botão de cor muda fundo
- [ ] Botões de fonte aumentam/diminuem
- [ ] Botão de toggle mostra/oculta seção
- [ ] Botão reset volta ao estado inicial
- [ ] DevTools → Network mostra apenas 2 arquivos (styles.min.css + app.min.js)

### Prática 3
- [ ] Conversão funciona com valores válidos
- [ ] Erro aparece para valores inválidos
- [ ] Erro aparece quando mesma moeda é selecionada
- [ ] API retorna resultado correto
- [ ] Funciona offline com mensagem de erro clara
- [ ] Página responsiva em mobile

---

## 📚 Conceitos Cobertos

### Performance
- ✅ Otimização de imagens (compressão, WebP, redimensionamento)
- ✅ Lazy loading (nativo vs. programático)
- ✅ Minificação (CSS e JavaScript)
- ✅ Combinação de arquivos (bundling)
- ✅ Redução de requisições HTTP

### JavaScript Moderno
- ✅ `fetch()` e async/await
- ✅ `IntersectionObserver`
- ✅ `localStorage` e Web Storage
- ✅ Event handling e DOM manipulation
- ✅ Tratamento de erros com try/catch

### CSS
- ✅ Flexbox e Grid
- ✅ Media queries (responsivo)
- ✅ CSS variables
- ✅ Animações e transições
- ✅ Gradientes lineares

### HTML5
- ✅ Semântica
- ✅ Acessibilidade (aria-labels, labels)
- ✅ Forms e validação
- ✅ Metadados

---

## 🤝 Contribuições

Este é um projeto educacional. Sinta-se à vontade para:
- Adicionar mais moedas à Prática 3
- Otimizar ainda mais as imagens
- Melhorar o design responsivo
- Adicionar mais funcionalidades

---

## 📝 Licença

Este projeto é fornecido como material educacional.

---

## 🔗 Links Úteis

- [Frankfurter API Docs](https://www.frankfurter.app/)
- [MDN - Lazy Loading](https://developer.mozilla.org/en-US/docs/Web/Performance/Lazy_loading)
- [MDN - Image Formats](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types)
- [WebP Compression](https://developers.google.com/speed/webp)
- [Web Performance APIs](https://developer.mozilla.org/en-US/docs/Web/API/Performance)

---

**Desenvolvido por:** Ricardo Brassolotto
**Data:** Agosto de 2026  
**Status:** ✅ Completo e testado
