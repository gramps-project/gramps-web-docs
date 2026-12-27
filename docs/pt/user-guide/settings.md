---
title: Configurações do usuário
description: Como alterar sua própria conta, senha, métodos de login, idioma, tema e preferências da árvore genealógica no Gramps Web, além de obter um token de API.
---

As Configurações do usuário podem ser acessadas pelo ícone do usuário na barra superior do aplicativo e, em seguida, por **Configurações do usuário**. A página está organizada em seções recolhíveis. As alterações entram em vigor imediatamente, salvo indicação em contrário.

:::note
As alterações nas Configurações do usuário afetam apenas sua própria conta. As configurações que afetam todos os usuários da árvore são gerenciadas em [Configurações de administração](../../administration/settings/).
:::

## Conta

Abrange as informações do seu perfil, suas credenciais e a segurança da conta.

### Informações do usuário

Exibe seu **nome de usuário** e a **função de usuário** atual (por exemplo, Visitante, Membro, Editor). Esses dados são somente leitura.

### Alterar e-mail

Insira um novo endereço de e-mail e clique em **Enviar** para atualizar o endereço associado à sua conta. O endereço de e-mail é usado para redefinições de senha e, se configurado, para notificações.

### Alterar senha

Insira sua senha atual e uma nova senha e clique em **Enviar**. Você permanece conectado no dispositivo atual, enquanto suas sessões em outros dispositivos e navegadores são encerradas em até 15 minutos. Se você esqueceu sua senha atual, use o link **Esqueceu a senha** na página de login.

Esta seção fica oculta se o servidor permitir login somente por meio de um provedor externo (consulte [autenticação OIDC](../../install_setup/oidc/)).

### Métodos de login vinculados

Se o servidor oferecer logon único (consulte [autenticação OIDC](../../install_setup/oidc/)), você poderá vincular uma conta de um provedor, como o Google ou o login da sua organização, à sua conta do Gramps Web. Depois, você poderá fazer login com esse provedor e acessar sua conta existente, mantendo sua função e suas edições. Esta seção só aparece quando o logon único está ativado e o servidor oferece suporte à vinculação (Gramps Web API 3.24 ou posterior).

Para vincular uma conta, clique em **Vincular com** e no nome do provedor, faça login no provedor e você retornará às suas configurações. Se você não tiver feito login recentemente, será solicitado que faça login novamente primeiro.

Uma conta de provedor só pode ser vinculada a uma conta do Gramps Web. Se você vir "Este login já está vinculado a outra conta", ele está vinculado em outro local, por exemplo, a uma conta criada quando você fez login pela primeira vez com esse provedor. Um administrador pode excluir essa outra conta, após o que você poderá vinculá-la à sua.

Para desvincular uma conta, clique em **Desvincular**. Se esse for seu último método de login vinculado, você também precisará inserir sua senha para poder fazer login novamente depois. Se sua conta foi criada por meio do logon único e você nunca definiu uma senha, use **Esqueceu a senha** na página de login para definir uma primeiro (isso exige que o servidor envie e-mails). Se o servidor permitir login somente por meio de um provedor, a última conta vinculada não poderá ser desvinculada.

## Aparência

Controla as preferências de exibição salvas no seu dispositivo.

### Idioma

Selecione o idioma da interface do Gramps Web. A configuração de idioma é armazenada no armazenamento local do navegador e se aplica somente ao dispositivo atual.

### Tema

Escolha entre:

- **Sistema** – segue a preferência de tema claro/escuro do sistema operacional (padrão)
- **Claro** – usa sempre o tema claro
- **Escuro** – usa sempre o tema escuro

A configuração de tema é armazenada no armazenamento local do navegador.

### Preferências da árvore genealógica

#### Visualização padrão da árvore genealógica

Define qual tipo de gráfico é aberto por padrão quando você acessa a página [Árvore genealógica](../tree/). As opções são Árvore de ancestrais, Árvore de descendentes, Gráfico de ampulheta, Gráfico de relacionamentos, Gráfico de leque e Durações de vida.

Essa preferência é armazenada no armazenamento local do navegador.

## Plugins

Se o proprietário da sua árvore tiver instalado [plugins](../../administration/plugins/), eles serão listados em **Configurações > Plugins**. Um plugin só é executado para você depois que você ativa **Carregar**, separadamente em cada navegador. Ele poderá então ver e alterar tudo o que você pode.

## Ferramentas do desenvolvedor

### Token de API

Copia seu token de sessão atual para a área de transferência. O token pode ser usado para autenticar diretamente na API REST, por exemplo, na interface interativa do Swagger disponibilizada pela sua instância do Gramps Web em `/api/swagger-ui`.

Clique em **Iniciar Swagger** para abrir a interface do Swagger em uma nova aba, com sua sessão já disponível.

:::note
O token de sessão tem curta duração. Copie-o imediatamente antes de usá-lo no Swagger, pois ele pode expirar.
:::
