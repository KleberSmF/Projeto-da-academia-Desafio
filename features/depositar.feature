# language: pt
@depositar
Funcionalidade: Entrar na plataforma pela tela de login e depositar 100 no banco QA
  Como aluno da academia
  Quero entrar na plataforma com o meu usuário
  Para depositar 100 no banco QA

  Contexto:
    Dado que acesso a plataforma

  Cenário: Estou na pagina principal da plataforma
    Quando faço login com o meu usuário do arquivo .env
    Então vejo a página inicial da plataforma
    E vejo a aba Banco QA
    E clico no botâo "acessar"

  Cenário: Acesso a aba Banco QA
    Quando vejo a tela Banco QA
    E adiciono 100 no valor do deposito
    E clico no botâo "Adicionar saldo"
    Então vejo a mensagem "Depósito realizado com sucesso!"