// interacoes.js - lógica dos botões interativos

const InteractionManager = {
  currentFontSize: 16,
  minFontSize: 14,
  maxFontSize: 24,

  // Inicializar todos os event listeners
  init() {
    this.setupThemeButton();
    this.setupBgButton();
    this.setupFontButtons();
    this.setupToggleButton();
    this.setupResetButton();
    this.setupMessageBox();
  },

  // Tema toggle
  setupThemeButton() {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const message = ThemeManager.toggle();
        this.showMessage(message);
      });
    }
  },

  // Background color toggle
  setupBgButton() {
    const btn = document.getElementById('bg-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const colors = ['#f5f7fa', '#ffe5e5', '#e5f7ff', '#ffffcc', '#e5ffe5'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        document.body.style.backgroundColor = randomColor;
        this.showMessage(`Cor de fundo alterada ✨`);
      });
    }
  },

  // Font size buttons
  setupFontButtons() {
    const increaseBtn = document.getElementById('font-increase');
    const decreaseBtn = document.getElementById('font-decrease');

    if (increaseBtn) {
      increaseBtn.addEventListener('click', () => {
        if (this.currentFontSize < this.maxFontSize) {
          this.currentFontSize += 2;
          document.body.style.fontSize = this.currentFontSize + 'px';
          this.updateFontButtonStates();
          this.showMessage(`Tamanho aumentado: ${this.currentFontSize}px 🔤`);
        }
      });
    }

    if (decreaseBtn) {
      decreaseBtn.addEventListener('click', () => {
        if (this.currentFontSize > this.minFontSize) {
          this.currentFontSize -= 2;
          document.body.style.fontSize = this.currentFontSize + 'px';
          this.updateFontButtonStates();
          this.showMessage(`Tamanho reduzido: ${this.currentFontSize}px 🔤`);
        }
      });
    }
  },

  // Atualizar estado dos botões de fonte
  updateFontButtonStates() {
    const increaseBtn = document.getElementById('font-increase');
    const decreaseBtn = document.getElementById('font-decrease');

    if (increaseBtn) {
      increaseBtn.disabled = this.currentFontSize >= this.maxFontSize;
    }
    if (decreaseBtn) {
      decreaseBtn.disabled = this.currentFontSize <= this.minFontSize;
    }
  },

  // Toggle seção oculta
  setupToggleButton() {
    const btn = document.getElementById('toggle-section');
    if (btn) {
      btn.addEventListener('click', () => {
        const section = document.getElementById('hidden-content');
        if (section) {
          section.classList.toggle('visible');
          const isVisible = section.classList.contains('visible');
          this.showMessage(isVisible ? 'Seção revelada 👁️' : 'Seção ocultada 👻');
        }
      });
    }
  },

  // Reset tudo
  setupResetButton() {
    const btn = document.getElementById('reset-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        // Reset font size
        this.currentFontSize = 16;
        document.body.style.fontSize = '16px';
        this.updateFontButtonStates();

        // Reset background
        document.body.style.backgroundColor = '';

        // Reset tema
        ThemeManager.disableDarkMode();

        // Reset seção oculta
        const section = document.getElementById('hidden-content');
        if (section) {
          section.classList.remove('visible');
        }

        this.showMessage('Tudo resetado! 🔄');
      });
    }
  },

  // Message box
  setupMessageBox() {
    const msgBox = document.getElementById('message-box');
    if (!msgBox) {
      const container = document.querySelector('.container');
      if (container) {
        const newMsgBox = document.createElement('div');
        newMsgBox.id = 'message-box';
        newMsgBox.className = 'info-message';
        newMsgBox.style.display = 'none';
        container.insertBefore(newMsgBox, container.firstChild);
      }
    }
  },

  // Exibir mensagem
  showMessage(text) {
    let msgBox = document.getElementById('message-box');
    if (!msgBox) {
      msgBox = document.createElement('div');
      msgBox.id = 'message-box';
      msgBox.className = 'info-message';
      document.querySelector('.container').insertBefore(msgBox, document.querySelector('.container').firstChild);
    }

    msgBox.textContent = text;
    msgBox.style.display = 'block';

    // Esconder após 3 segundos
    setTimeout(() => {
      msgBox.style.display = 'none';
    }, 3000);
  }
};

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => InteractionManager.init());
} else {
  InteractionManager.init();
}
