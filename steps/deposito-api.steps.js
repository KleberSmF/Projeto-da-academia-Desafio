import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
 
Given('que faço login pela API com o usuário do arquivo .env', async ({ request, ctx }) => {
  const resposta = await request.post('/api/login', {
    data: { email: process.env.USUARIO_EMAIL, password: process.env.USUARIO_SENHA },
  });
  expect(resposta.status()).toBe(200);
  const corpo = await resposta.json();
  ctx.token = corpo.accessToken;
  expect(ctx.token).toBeTruthy();
});
 
When('deposito {int} pela API', async ({ request, ctx }, valor) => {
  ctx.resposta = await request.post('/api/banking/deposits', {
    headers: { Authorization: `Bearer ${ctx.token}` },
    data: { amount: valor, description: 'Depósito do teste de API' },
  });
});
 
Then('a API responde com status {int} e a mensagem {string}', async ({ ctx }, status, mensagem) => {
  expect(ctx.resposta.status()).toBe(status);
  const corpo = await ctx.resposta.json();
  expect(corpo.message).toBe(mensagem);
});
 