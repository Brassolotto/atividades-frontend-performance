// Lazy Loading com IntersectionObserver
// Este script carrega imagens sob demanda quando elas entram na viewport

const lazyImages = document.querySelectorAll('img.lazy-load');

if ('IntersectionObserver' in window) {
  // Criar um observador para detectar quando as imagens entram na viewport
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        const src = img.getAttribute('data-src');

        // Criar uma nova imagem para pré-carregar
        const newImg = new Image();
        newImg.onload = () => {
          img.src = src;
          img.classList.remove('lazy-load');
          img.classList.add('lazy-loaded');
          observer.unobserve(img);
        };
        newImg.onerror = () => {
          console.error(`Failed to load image: ${src}`);
          observer.unobserve(img);
        };
        newImg.src = src;
      }
    });
  }, {
    rootMargin: '50px' // Começar a carregar 50px antes de entrar na viewport
  });

  // Observar todas as imagens com lazy-load
  lazyImages.forEach(img => {
    imageObserver.observe(img);
  });

} else {
  // Fallback para navegadores antigos - carregar todas as imagens imediatamente
  console.warn('IntersectionObserver não suportado. Carregando imagens imediatamente...');
  lazyImages.forEach(img => {
    img.src = img.getAttribute('data-src');
  });
}

// Log de informações sobre o carregamento
console.log('📊 Lazy Loading iniciado!');
console.log(`Imagens com IntersectionObserver: ${lazyImages.length}`);
console.log('Abra a aba Network do DevTools para acompanhar o carregamento.');
