// tema.js - gerenciamento de tema claro/escuro

const ThemeManager = {
  // Verificar se existe preferência armazenada
  init() {
    const savedTheme = localStorage.getItem('theme-preference');
    if (savedTheme === 'dark') {
      this.enableDarkMode();
    } else if (savedTheme === 'light') {
      this.disableDarkMode();
    } else {
      // Usar preferência do sistema
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        this.enableDarkMode();
      }
    }
  },

  // Ativar modo escuro
  enableDarkMode() {
    document.documentElement.style.setProperty('--bg-light', '#1e1e1e');
    document.documentElement.style.setProperty('--bg-dark', '#1e1e1e');
    document.documentElement.style.setProperty('--text-color', '#f0f0f0');
    document.documentElement.style.setProperty('--text-dark', '#f0f0f0');
    document.body.classList.add('dark-mode');
    localStorage.setItem('theme-preference', 'dark');
  },

  // Desativar modo escuro
  disableDarkMode() {
    document.documentElement.style.setProperty('--bg-light', '#f5f7fa');
    document.documentElement.style.setProperty('--bg-dark', '#f5f7fa');
    document.documentElement.style.setProperty('--text-color', '#333');
    document.documentElement.style.setProperty('--text-dark', '#333');
    document.body.classList.remove('dark-mode');
    localStorage.setItem('theme-preference', 'light');
  },

  // Alternar tema
  toggle() {
    if (document.body.classList.contains('dark-mode')) {
      this.disableDarkMode();
      return 'Modo claro ativado ☀️';
    } else {
      this.enableDarkMode();
      return 'Modo escuro ativado 🌙';
    }
  }
};

// Inicializar tema ao carregar a página
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => ThemeManager.init());
} else {
  ThemeManager.init();
}
