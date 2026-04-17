class Parquimetro {
    constructor(valor) {
      this.valor = valor;
      this.tabela = [
        { preco: 3.00, tempo: 120 },
        { preco: 1.75, tempo: 60 },
        { preco: 1.00, tempo: 30 }
      ];
    }
  
    calcular() {
      if (isNaN(this.valor) || this.valor <= 0) {
        return { erro: "Digite um valor válido." };
      }
  
      if (this.valor < 1) {
        return { erro: "Valor insuficiente (mínimo R$1,00)." };
      }
  
      for (let regra of this.tabela) {
        if (this.valor >= regra.preco) {
          return {
            tempo: regra.tempo,
            troco: this.valor - regra.preco
          };
        }
      }
    }
  }
  
  class UI {
    static formatarMoeda(valor) {
      return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      });
    }
  
    static mostrarResultado(resultado) {
      const div = document.getElementById("resultado");
  
      if (resultado.erro) {
        div.innerHTML = `<p class="erro">${resultado.erro}</p>`;
        return;
      }
  
      div.innerHTML = `
        <p class="sucesso">⏱️ Tempo: ${resultado.tempo} minutos</p>
        <p class="sucesso">💰 Troco: ${this.formatarMoeda(resultado.troco)}</p>
      `;
    }
  }
  
  // EVENTOS
  const input = document.getElementById("valor");
  const botao = document.getElementById("btnCalcular");
  
  function executar() {
    const valor = parseFloat(input.value);
    const parquimetro = new Parquimetro(valor);
    const resultado = parquimetro.calcular();
    UI.mostrarResultado(resultado);
  }
  
  botao.addEventListener("click", executar);
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") executar();
  });