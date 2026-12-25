export class BancoPage {
  constructor(page) {
    this.page = page;
    this.menuBanco = page.getByTestId('module-btn-banking');
    this.campoValor = page.getByTestId('deposit-amount');
    this.botaoDepositar = page.getByTestId('deposit-submit');
  }

  async abrir() {
    await this.menuBanco.click();
  }

  async depositar(valor) {
    await this.campoValor.fill(valor);
    await this.botaoDepositar.click();
  }
}