---
title: Registro
description: Como registrar uma nova conta de usuário em uma instância do Gramps Web e fazer com que o proprietário da árvore a habilite.
---

Em uma instalação de árvore única, qualquer pessoa pode registrar uma nova conta em uma instância do Gramps Web, mas ela precisará ser habilitada manualmente pelo proprietário do site antes de poder ser usada para fazer login.

Em uma instalação de várias árvores, os usuários também precisam do ID da árvore para se inscrever; na prática, isso significa que eles podem se inscrever usando um link de registro compartilhado pelo proprietário da árvore.

## 1. Encontrar o formulário de registro

No formulário de login da página inicial do Gramps Web, geralmente há um link "Registrar nova conta".

Se esse link estiver ausente, o registro está desabilitado neste servidor ou esta é uma instalação de várias árvores do Gramps Web. Em qualquer um dos casos, entre em contato com o proprietário da árvore, que poderá criar uma conta para você ou enviar um link de registro.

Se o servidor permitir fazer login com uma conta externa (como Google, Microsoft ou o sistema de logon único da sua organização), a página de registro também oferecerá essas opções. Escolher uma delas criará sua conta sem uma senha e sem a confirmação de e-mail descrita abaixo. A menos que o servidor atribua funções automaticamente, a conta ainda precisará ser habilitada pelo proprietário da árvore (etapa 4).

O proprietário da árvore pode encontrar e copiar o link de registro em [Configurações > Gerenciar usuários](../../administration/users/#let-people-register-themselves).

## 2. Enviar o formulário de registro

O formulário de registro tem quatro campos obrigatórios: nome de usuário, senha, endereço de e-mail e nome completo. Quando todos os quatro campos estiverem preenchidos, clique em "enviar" para iniciar o processo de registro.


## 3. Confirmar o endereço de e-mail

Depois que o formulário for enviado, um e-mail automático será enviado para o endereço de e-mail fornecido, contendo um link de confirmação de e-mail. Clicar nele abrirá uma página de confirmação.

Se o e-mail de confirmação não chegar (e você tiver verificado a pasta de Spam), pode ser que o e-mail não tenha sido configurado corretamente pelo administrador do servidor do Gramps Web.

## 4. Habilitar a conta

Depois que o endereço de e-mail for confirmado, o proprietário da árvore receberá uma notificação por e-mail e poderá habilitar a nova conta de usuário em **Configurações > Gerenciar usuários**, onde ela estará listada em **Contas pendentes**, alterando a função do usuário de "desabilitada" para qualquer uma das [outras funções](../../install_setup/users/).

Observe que o novo usuário *não* receberá uma notificação automática de que a conta foi habilitada, portanto, é aconselhável que o administrador o notifique pessoalmente.
