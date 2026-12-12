---
title: Usar o blog integrado
description: Como escrever e publicar histórias sobre a história da sua família com o blog integrado do Gramps Web.
---

O blog é destinado à apresentação de histórias sobre a sua pesquisa da história da família.

No banco de dados do Gramps, as publicações do blog são representadas como fontes com uma nota anexada, contendo o texto do blog e, opcionalmente, arquivos de mídia para as imagens da publicação. O Gramps Web trata todas as fontes com uma etiqueta `Blog` como artigos do blog.

## Adicionar uma publicação ao blog

A maneira mais rápida de escrever uma publicação é usar o formulário dedicado **Nova publicação do blog** no Gramps Web. Abra-o pelo botão azul **+** na página do Blog ou pelo menu **Adicionar** (ícone de adição) na barra superior do aplicativo, escolhendo **Publicação do blog**.

O formulário contém campos para:

- **Título** – o título da publicação (obrigatório)
- **Autor** – quem escreveu a publicação
- **Data** – a data da publicação, que determina sua posição no blog. Editar uma publicação posteriormente não altera essa data.
- **Conteúdo** – um editor de rich text para a própria publicação
- **Mídia** – um ou mais objetos de mídia. O primeiro se torna a imagem de pré-visualização exibida acima do texto; todos aparecem como uma galeria abaixo dele.
- **Etiquetas** e um botão de alternância **privado**, como para qualquer outro objeto

Salvar o formulário cria a fonte, a nota e a etiqueta `Blog` subjacentes para você, conforme descrito [abaixo](#relação-entre-o-blog-e-as-fontes).

Para editar ou excluir uma publicação, abra-a no modo de edição. Excluir uma publicação exclui sua fonte, mas mantém a nota com o texto.

### Adicionar uma publicação manualmente

Você também pode criar uma publicação construindo os objetos subjacentes por conta própria. Essa é a única maneira de fazer isso no Gramps Desktop ([sincronizado](../../administration/sync/) com o Gramps Web), e as etapas são as mesmas em ambos os aplicativos:

- Adicione uma nova fonte. O título da fonte será o título da sua publicação do blog, e o autor da fonte será o autor da publicação.
- Opcionalmente, associe a fonte a um repositório correspondente ao seu blog do Gramps Web
- Adicione uma nova nota à fonte. Escreva a sua publicação do blog e copie o texto para a nota.
- Opcionalmente, adicione um ou mais arquivos de mídia à sua fonte. O primeiro arquivo de mídia será usado como a imagem de pré-visualização da publicação, exibida acima do texto. Todos os arquivos de mídia serão exibidos abaixo do texto como uma galeria.
- Adicione o rótulo `Blog` à fonte (crie-o se ele não existir)
- Opcionalmente, adicione um atributo `Date` à fonte com a data da publicação, como `2026-12-24`. Sem ele, será usada a data da última alteração da fonte.

## Relação entre o blog e as fontes

Como as publicações do blog são apenas fontes, todos os artigos do blog também aparecem na lista de fontes e são exibidos como fontes nas pesquisas. Na visualização da fonte, há um botão "mostrar no blog" que levará você à visualização do blog referente a essa publicação. A URL da publicação do blog também contém o ID do Gramps da fonte correspondente, portanto, um artigo em `yourdomain.com/blog/S0123` corresponde à fonte em `yourdomain.com/source/S0123`.

Na parte inferior de cada publicação do blog, há um botão "detalhes" que levará você à visualização da fonte.
