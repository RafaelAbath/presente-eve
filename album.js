/*
  ======================================================
  CONTEÚDO DO ÁLBUM — edite aqui!
  ======================================================

  Cada página é uma lista de itens. Posições em % da página:
    x = distância da esquerda, y = distância do topo, w = largura.
    rot = inclinação em graus.

  Tipos de item:
    { type: "photo",  src, caption, x, y, w, rot, tape }   → polaroid (tape: true = fita adesiva)
    { type: "text",   text, x, y, w, size, font, rot }     → texto à mão (font: "caveat" ou "apple")
    { type: "flower", kind, x, y, w, rot }                 → kind: "rose", "daisy", "lavender", "bouquet"
    { type: "lace",   y }                                  → faixa de renda atravessando a página
    { type: "bow",    x, y, w }                            → lacinho
    { type: "paper",  kind, x, y, w, h, rot, text }        → kind: "kraft", "ticket", "note"
    { type: "slot",   x, y, w, rot, caption }              → polaroid vazia (pra fotos futuras)

  Para adicionar fotos: coloque o arquivo em /fotos e crie um item "photo".
  Para adicionar páginas: copie um bloco [ ... ] inteiro. No computador as
  páginas aparecem de duas em duas; no celular, uma por vez.
*/

const ALBUM_PAGES = [
  // ---------- Página 1 ----------
  [
    { type: "text", text: "Nosso álbum", x: 6, y: 5, w: 46, size: 6.6, font: "apple", rot: -2 },
    {
      type: "text",
      text: "Um cantinho pra guardar os nossos dias favoritos. Cada foto aqui é um pedacinho de nós dois.",
      x: 8, y: 19, w: 42, size: 4.6,
    },
    { type: "flower", kind: "rose", x: 33, y: 37, w: 12, rot: -12 },
    { type: "photo", src: "fotos/foto1.jpeg", caption: "nós ♡", x: 54, y: 5, w: 39, rot: 4, tape: true },
    { type: "lace", y: 50 },
    { type: "photo", src: "fotos/foto2.jpeg", caption: "meu lugar ♡", x: 9, y: 53, w: 38, rot: -4 },
    {
      type: "text",
      text: "o começo de tudo... e eu já sabia que era você.",
      x: 56, y: 64, w: 36, size: 4.8, rot: 2,
    },
    { type: "flower", kind: "daisy", x: 70, y: 84, w: 13, rot: 20 },
  ],

  // ---------- Página 2 ----------
  [
    { type: "paper", kind: "kraft", x: 5, y: 3, w: 52, h: 44, rot: -2 },
    { type: "photo", src: "fotos/foto3.jpeg", caption: "um dia bom", x: 10, y: 5, w: 40, rot: -3 },
    { type: "flower", kind: "lavender", x: 68, y: 21, w: 17, rot: 32 },
    {
      type: "text",
      text: "Com você até os dias comuns viram memória.",
      x: 60, y: 6, w: 34, size: 4.8, rot: -1,
    },
    { type: "lace", y: 50 },
    { type: "bow", x: 24, y: 46, w: 16 },
    { type: "flower", kind: "daisy", x: 60, y: 40, w: 13, rot: -10 },
    {
      type: "text",
      text: "Seu sorriso é a minha parte preferida de qualquer foto.",
      x: 8, y: 64, w: 40, size: 4.8,
    },
    { type: "photo", src: "fotos/foto4.jpeg", caption: "olha esse sorriso", x: 53, y: 55, w: 40, rot: 3, tape: true },
  ],

  // ---------- Página 3 ----------
  [
    { type: "photo", src: "fotos/foto5.jpeg", caption: "a gente", x: 8, y: 5, w: 42, rot: -3, tape: true },
    {
      type: "text",
      text: "Quero colecionar mil lugares, mil risadas e mil fotos tortas ao seu lado.",
      x: 56, y: 8, w: 37, size: 4.8, rot: 1,
    },
    { type: "flower", kind: "bouquet", x: 60, y: 26, w: 26, rot: -6 },
    { type: "lace", y: 54 },
    { type: "paper", kind: "note", x: 8, y: 60, w: 84, h: 30, rot: -1 },
    {
      type: "text",
      text: "Prometo te fazer rir nos dias difíceis, segurar sua mão nos dias bons e continuar preenchendo essas páginas com você.",
      x: 13, y: 64, w: 74, size: 4.8,
    },
    { type: "flower", kind: "rose", x: 78, y: 82, w: 14, rot: 18 },
  ],

  // ---------- Página 4 ----------
  [
    {
      type: "paper", kind: "ticket", x: 6, y: 8, w: 38, h: 18, rot: -6,
      text: "ADMISSÃO: 2\nválido para sempre",
    },
    {
      type: "text",
      text: "Cada pedacinho de você me encanta mais um pouco.",
      x: 8, y: 32, w: 36, size: 4.8, rot: -1,
    },
    { type: "photo", src: "fotos/foto6.jpeg", caption: "pra sempre", x: 50, y: 6, w: 43, rot: 4 },
    { type: "lace", y: 54 },
    { type: "flower", kind: "lavender", x: 6, y: 60, w: 20, rot: -20 },
    { type: "flower", kind: "daisy", x: 20, y: 74, w: 13, rot: 8 },
    {
      type: "text",
      text: "Obrigado por cada momento. Os melhores ainda estão por vir.",
      x: 40, y: 64, w: 52, size: 5,
    },
  ],

  // ---------- Página 5 (a carta do pedido) ----------
  [
    { type: "text", text: "O pedido", x: 8, y: 5, w: 60, size: 8, font: "apple", rot: -2 },
    { type: "flower", kind: "rose", x: 74, y: 3, w: 16, rot: 10 },
    {
      type: "text",
      text:
        "Desde o primeiro momento que começamos a conversar, me senti extremamente cativado por você, não somente pela sua beleza exuberante, mas por cada mínimo detalhe que notei em você. Sou incrivelmente apaixonado por todas as suas versões, amo minha pequena lua e principalmente a minha eve, todas as suas versões me encantam e me fazem te amar cada vez mais.",
      x: 8, y: 19, w: 84, size: 4.2,
    },
    { type: "lace", y: 62 },
    { type: "text", text: "...e você disse sim ♡", x: 10, y: 72, w: 60, size: 6.5, rot: -2 },
    { type: "text", text: "— Rafinha", x: 58, y: 86, w: 36, size: 5.2 },
  ],

  // ---------- Página 6 (próximas memórias) ----------
  [
    { type: "text", text: "continua...", x: 10, y: 6, w: 60, size: 8, font: "apple", rot: -3 },
    { type: "slot", caption: "próxima viagem", x: 10, y: 22, w: 36, rot: -4 },
    { type: "slot", caption: "próximo date", x: 54, y: 26, w: 36, rot: 3 },
    { type: "flower", kind: "bouquet", x: 38, y: 58, w: 26, rot: 4 },
    {
      type: "text",
      text: "espaço reservado pras próximas memórias ♡",
      x: 14, y: 84, w: 72, size: 5, rot: -1,
    },
  ],
];
