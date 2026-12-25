export class BancoPage {
  constructor(page) {
    this.page = page;
    this.menuBanco = page.getByRole('heading', { name: 'Banco QA' }).locator('..').getByRole('button', { name: 'Acessar' });
    this.campoValor = page.getByLabel('Valor do depósito');
    this.botaoDepositar = page.getByRole('button', { name: 'Adicionar saldo' });
}
  async abrir() {
    await this.menuBanco.click();
  }

  async depositar(valor) {
    await this.campoValor.fill(valor);
    await this.botaoDepositar.click();
  }
}