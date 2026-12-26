# language: pt
@deposito-api
Funcionalidade: Depósito pela API

  Cenário: Depósito pela API com sucesso
    Dado que faço login pela API com o usuário do arquivo .env
    Quando deposito 100 pela API
    Então a API responde com status 201 e a mensagem "Saldo adicionado com sucesso."