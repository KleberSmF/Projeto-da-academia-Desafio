import { When } from '../support/bdd.js';
import { BancoPage } from '../pages/BancoPage.js';

When('abro o Banco QA', async ({ page }) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.abrir();
});

When('deposito o valor de {string}', async ({ page }, valor) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.depositar(valor);
});