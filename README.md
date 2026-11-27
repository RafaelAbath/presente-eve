# Nosso álbum 📖

Álbum de fotos em estilo scrapbook (polaroids, flores prensadas, renda e escrita à mão sobre uma mesa de madeira). Site estático, pronto para a Vercel.

- Capa fechada que abre com um toque (e pétalas caindo).
- No computador o livro mostra duas páginas; no celular, uma por vez.
- Navegação por setas, teclado (← →) ou arrastando o dedo.
- Clique numa polaroid para ampliar.
- Link direto pro álbum aberto: `/#abrir`, ou numa página: `/#abrir-5`.

## Estrutura

```txt
index.html   estrutura da página
style.css    visual (madeira, papel, polaroid, renda...)
album.js     CONTEÚDO DAS PÁGINAS: edite aqui
script.js    funcionamento (montagem das páginas, navegação, ampliação)
fotos/       as fotos
```

## Como adicionar fotos e páginas

1. Coloque a foto em `fotos/` (ex.: `fotos/foto7.jpeg`).
2. Em `album.js`, adicione um item numa página:

```js
{ type: "photo", src: "fotos/foto7.jpeg", caption: "nossa viagem", x: 10, y: 8, w: 40, rot: -3, tape: true },
```

`x`, `y` e `w` são porcentagens da página e `rot` é a inclinação em graus. Os outros tipos (texto, flores, renda, lacinho, papel, ticket, polaroid vazia) estão explicados no topo de `album.js`.

Para criar uma página nova, copie um bloco `[ ... ]` inteiro dentro de `ALBUM_PAGES`.

## Rodar localmente

```bash
python3 -m http.server
# abra http://localhost:8000
```

## Publicar na Vercel

Importe o repositório na Vercel. Não precisa de build command.
