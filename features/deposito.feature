# language: pt
@deposito
Funcionalidade: Depósito no Banco QA
  Como aluno da academia
  Quero depositar um valor no Banco QA
  Para praticar automação de testes

  Contexto:
    Dado que acesso a plataforma
    Quando faço login com o meu usuário do arquivo .env
    Então vejo a página inicial da plataforma

  Cenário: Depósito com sucesso
    Quando abro o Banco QA
    E deposito o valor de "100"
    Então vejo a mensagem "Saldo adicionado com sucesso."