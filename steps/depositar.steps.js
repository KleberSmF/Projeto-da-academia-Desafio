import { expect } from '@playwright/test';
import { When, Then } from '../support/bdd.js';


When('vejo a aba Banco QA', async ({ page }) => {
   await expect(page.getByRole('heading', { name: 'Banco QA' })).toBeVisible();
}); 

Then('clico no botâo {string}', async ({ page }, arg) => {
    await expect(page.getByRole('button', { name: arg })).click();
});

When('vejo a tela Banco QA', async ({ page }) => {
    expect(page.getByRole('heading', { name: 'Banco QA' }));
});

When('adiciono {int} no valor do deposito', async ({ page }, arg) => {
    await page.getByRole('button', { name: arg }).fill(String(arg));
});
