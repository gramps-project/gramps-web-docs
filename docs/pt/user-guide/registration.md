---
title: Registro
description: Como registrar uma nova conta de usuário em uma instância do Gramps Web e fazer com que ela seja habilitada pelo proprietário da árvore.
---

Em uma instalação de árvore única, qualquer pessoa pode registrar uma nova conta em uma instância do Gramps Web, mas ela precisará ser habilitada manualmente pelo proprietário do site antes de poder ser usada para iniciar sessão.

Em uma instalação com várias árvores, os usuários também precisam do ID da árvore para se inscrever; na prática, isso significa que você pode se inscrever usando um link de registro compartilhado pelo proprietário da árvore.

## 1. Encontrar o formulário de registro

No formulário de início de sessão na página inicial do Gramps Web, geralmente há um link "Registrar nova conta".

Se esse link estiver ausente, o registro está desabilitado neste servidor ou esta é uma instalação do Gramps Web com várias árvores. Em ambos os casos, entre em contato com o proprietário da árvore, que poderá criar uma conta para você ou enviar um link de registro.

Se o servidor oferecer suporte ao início de sessão com uma conta externa (como Google, Microsoft ou o logon único da sua organização), a página de registro também oferecerá essas opções. Escolher uma delas criará sua conta sem uma senha e sem a confirmação de e-mail abaixo. A menos que o servidor atribua funções automaticamente, a conta ainda precisará ser habilitada pelo proprietário da árvore (etapa 4).

O proprietário da árvore pode encontrar e copiar o link de registro em Configurações/Administração.

## 2. Enviar o formulário de registro

O formulário de registro tem quatro campos obrigatórios: nome de usuário, senha, endereço de e-mail e nome completo. Quando todos os quatro campos tiverem sido preenchidos, clique em "enviar" para iniciar o processo de registro.


## 3. Confirmar o endereço de e-mail

Depois que o formulário for enviado, um e-mail automático será enviado para o endereço de e-mail fornecido, contendo um link de confirmação de e-mail. Ao clicar nele, uma página de confirmação será aberta.

Se o e-mail de confirmação não chegar (e você tiver verificado a pasta de Spam), pode ser que o e-mail não tenha sido configurado corretamente pelo administrador do servidor do Gramps Web.

## 4. Habilitar a conta

Depois que o endereço de e-mail for confirmado, o proprietário da árvore receberá uma notificação por e-mail e poderá habilitar a nova conta de usuário acessando a seção "Administração de usuários" na página de configurações (acessível por meio do ícone de usuário na barra de aplicativos superior) e alterando a função do usuário de "desabilitado" para qualquer uma das [outras funções](../../install_setup/users/).

Observe que o novo usuário *não* receberá uma notificação automática de que sua conta foi habilitada; portanto, é aconselhável que o administrador o notifique pessoalmente.
