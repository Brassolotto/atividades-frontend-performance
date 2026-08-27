// Conversor de Moedas com Frankfurter API

const ConverterApp = {
  apiBaseUrl: 'https://api.frankfurter.dev/v1/latest',

  elements: {
    form: document.getElementById('converter-form'),
    amountInput: document.getElementById('amount'),
    fromCurrency: document.getElementById('from-currency'),
    toCurrency: document.getElementById('to-currency'),
    errorBox: document.getElementById('error-box'),
    errorMessage: document.getElementById('error-message'),
    errorClose: document.querySelector('.error-close'),
    resultContainer: document.getElementById('result-container'),
    closeResultBtn: document.getElementById('close-result'),
    loadingState: document.getElementById('loading-state'),
    successState: document.getElementById('success-state'),
    convertBtn: document.querySelector('.btn-convert'),
  },

  init() {
    this.setupEventListeners();
    this.setDefaultCurrencies();
  },

  setupEventListeners() {
    this.elements.form.addEventListener('submit', (e) => this.handleConvert(e));
    this.elements.errorClose.addEventListener('click', () => this.hideError());
    this.elements.closeResultBtn.addEventListener('click', () => this.hideResult());
  },

  setDefaultCurrencies() {
    if (!this.elements.fromCurrency.value) {
      this.elements.fromCurrency.value = 'USD';
    }
    if (!this.elements.toCurrency.value) {
      this.elements.toCurrency.value = 'BRL';
    }
  },

  handleConvert(e) {
    e.preventDefault();
    this.hideError();

    const amount = parseFloat(this.elements.amountInput.value);
    const fromCurrency = this.elements.fromCurrency.value;
    const toCurrency = this.elements.toCurrency.value;

    // Validações
    if (!this.validateForm(amount, fromCurrency, toCurrency)) {
      return;
    }

    this.showLoading();
    this.fetchConversion(amount, fromCurrency, toCurrency);
  },

  validateForm(amount, fromCurrency, toCurrency) {
    // Validar se o valor é um número válido
    if (isNaN(amount) || amount < 0) {
      this.showError('Por favor, insira um valor numérico válido e positivo.');
      return false;
    }

    // Validar se as moedas foram selecionadas
    if (!fromCurrency || !toCurrency) {
      this.showError('Por favor, selecione as moedas de origem e destino.');
      return false;
    }

    // Validar se as moedas são diferentes
    if (fromCurrency === toCurrency) {
      this.showError('As moedas de origem e destino devem ser diferentes.');
      return false;
    }

    return true;
  },

  async fetchConversion(amount, fromCurrency, toCurrency) {
    try {
      this.elements.convertBtn.disabled = true;

      const url = `${this.apiBaseUrl}?base=${fromCurrency}&symbols=${toCurrency}`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Erro na API: ${response.status}`);
      }

      const data = await response.json();
      this.displayResult(amount, fromCurrency, toCurrency, data);

    } catch (error) {
      console.error('Erro ao buscar taxa de câmbio:', error);
      this.showError(
        'Não foi possível obter a cotação no momento. Verifique sua conexão e tente novamente.'
      );
      this.hideResult();
    } finally {
      this.elements.convertBtn.disabled = false;
    }
  },

  displayResult(amount, fromCurrency, toCurrency, data) {
    const exchangeRate = data.rates[toCurrency];
    const convertedAmount = (amount * exchangeRate).toFixed(2);

    // Atualizar elementos do resultado
    document.getElementById('from-amount').textContent = amount.toFixed(2);
    document.getElementById('from-currency-display').textContent = fromCurrency;
    document.getElementById('to-amount').textContent = convertedAmount;
    document.getElementById('to-currency-display').textContent = toCurrency;

    document.getElementById('exchange-rate-from').textContent = fromCurrency;
    document.getElementById('exchange-rate-value').textContent = exchangeRate.toFixed(4);
    document.getElementById('exchange-rate-to').textContent = toCurrency;

    // Formatar data/hora
    const date = new Date(data.date);
    const timeString = date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR');
    document.getElementById('update-date').textContent = timeString;

    // Mostrar resultado
    this.showSuccess();
  },

  showLoading() {
    this.elements.resultContainer.classList.remove('hidden');
    this.elements.loadingState.classList.remove('hidden');
    this.elements.successState.classList.add('hidden');
  },

  showSuccess() {
    this.elements.loadingState.classList.add('hidden');
    this.elements.successState.classList.remove('hidden');
  },

  hideResult() {
    this.elements.resultContainer.classList.add('hidden');
  },

  showError(message) {
    this.elements.resultContainer.classList.add('hidden');
    this.elements.errorMessage.textContent = message;
    this.elements.errorBox.classList.remove('hidden');
  },

  hideError() {
    this.elements.errorBox.classList.add('hidden');
  }
};

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => ConverterApp.init());
} else {
  ConverterApp.init();
}

console.log('💱 Conversor de Moedas carregado com sucesso!');
console.log('API: Frankfurter (https://www.frankfurter.app/)');
