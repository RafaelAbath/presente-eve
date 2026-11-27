const coverScreen = document.getElementById("coverScreen");
const albumScreen = document.getElementById("albumScreen");
const openBtn = document.getElementById("openBtn");
const spreadEl = document.getElementById("spread");
const bookEl = document.getElementById("book");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageCounter = document.getElementById("pageCounter");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
const lbClose = document.getElementById("lbClose");
const canvas = document.getElementById("petalsCanvas");
const ctx = canvas.getContext("2d");

const singlePageQuery = window.matchMedia("(max-width: 760px), (orientation: portrait) and (max-width: 900px)");

let current = 0; // índice da primeira página visível

/* ---------------- Flores prensadas (SVG) ---------------- */

function petalRing(count, rx, ry, dist, fill, stroke) {
  let out = "";
  for (let i = 0; i < count; i++) {
    const a = (360 / count) * i;
    out += `<ellipse cx="50" cy="${50 - dist}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="0.8" transform="rotate(${a} 50 50)"/>`;
  }
  return out;
}

function seeds(r, n, color) {
  let out = "";
  for (let i = 0; i < n; i++) {
    const a = i * 2.4;
    const d = Math.sqrt(i / n) * r;
    out += `<circle cx="${50 + Math.cos(a) * d}" cy="${50 + Math.sin(a) * d}" r="1" fill="${color}"/>`;
  }
  return out;
}

const FLOWERS = {
  rose: () => `
    <svg viewBox="0 0 100 100">
      <defs>
        <radialGradient id="roseG" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="#7a0f2a"/>
          <stop offset="55%" stop-color="#b8173f"/>
          <stop offset="100%" stop-color="#d23a5c"/>
        </radialGradient>
      </defs>
      ${petalRing(5, 21, 25, 22, "url(#roseG)", "#8e1233")}
      ${petalRing(5, 12, 15, 12, "#a5133a", "#7c0f2b")}
      <circle cx="50" cy="50" r="9" fill="#e2b33b"/>
      ${seeds(8, 22, "#9a6a12")}
    </svg>`,

  daisy: () => `
    <svg viewBox="0 0 100 100">
      ${petalRing(12, 8, 22, 24, "#efcf5a", "#c99d2a")}
      ${petalRing(12, 6, 16, 18, "#f5dc78", "#d2a93a")}
      <circle cx="50" cy="50" r="11" fill="#c98a1a"/>
      ${seeds(10, 30, "#8a5a0c")}
    </svg>`,

  lavender: () => lavenderSprig(0) ,

  bouquet: () => `
    <svg viewBox="0 0 120 160">
      <g transform="translate(10 0) rotate(-14 50 150)">${lavenderInner()}</g>
      <g transform="translate(26 6) rotate(10 50 150)">${lavenderInner()}</g>
      <g transform="translate(16 -6)">${lavenderInner()}</g>
      <g transform="translate(20 22) scale(0.6)">
        ${petalRing(12, 8, 22, 24, "#efcf5a", "#c99d2a")}
        <circle cx="50" cy="50" r="11" fill="#c98a1a"/>${seeds(10, 30, "#8a5a0c")}
      </g>
      <path d="M40 150 q12 -8 26 0 q-12 6 -26 0z" fill="#e9dfc8" stroke="#c9b892" stroke-width="1"/>
    </svg>`,
};

function lavenderInner() {
  let buds = "";
  for (let i = 0; i < 14; i++) {
    const y = 12 + i * 5.2;
    const side = i % 2 === 0 ? -1 : 1;
    const shade = i % 3 === 0 ? "#7d68b5" : i % 3 === 1 ? "#9381c9" : "#6b57a3";
    buds += `<ellipse cx="${50 + side * (3.4 - i * 0.08)}" cy="${y}" rx="3.2" ry="5" fill="${shade}" transform="rotate(${side * 24} ${50 + side * 3} ${y})"/>`;
    buds += `<ellipse cx="50" cy="${y + 2}" rx="2.4" ry="4" fill="${shade}"/>`;
  }
  return `
    <path d="M50 10 C50 60 49 110 50 150" stroke="#6f7f4a" stroke-width="2.2" fill="none"/>
    <path d="M50 110 q-14 -6 -18 -20 q12 4 18 20z" fill="#7d8c55"/>
    <path d="M50 124 q14 -6 18 -20 q-12 4 -18 20z" fill="#7d8c55"/>
    ${buds}`;
}

function lavenderSprig() {
  return `<svg viewBox="20 0 60 160">${lavenderInner()}</svg>`;
}

const BOW_SVG = `
  <svg viewBox="0 0 120 80">
    <path d="M60 40 C40 10 8 14 10 34 C12 52 42 50 60 40z" fill="#efe4cf" stroke="#c6b48f" stroke-width="1.5"/>
    <path d="M60 40 C80 10 112 14 110 34 C108 52 78 50 60 40z" fill="#efe4cf" stroke="#c6b48f" stroke-width="1.5"/>
    <path d="M58 42 L40 78 L48 76 L60 46z" fill="#e6d9bf" stroke="#c6b48f" stroke-width="1.2"/>
    <path d="M62 42 L80 78 L72 76 L60 46z" fill="#e6d9bf" stroke="#c6b48f" stroke-width="1.2"/>
    <ellipse cx="60" cy="40" rx="8" ry="7" fill="#e9dcc2" stroke="#c6b48f" stroke-width="1.5"/>
  </svg>`;

/* ---------------- Renderização ---------------- */

function place(el, item) {
  el.style.left = `${item.x ?? 0}%`;
  el.style.top = `${item.y ?? 0}%`;
  if (item.w != null) el.style.width = `${item.w}%`;
  if (item.h != null) el.style.height = `${item.h}%`;
  el.style.setProperty("--rot", `${item.rot ?? 0}deg`);
}

function renderItem(item) {
  let el;

  switch (item.type) {
    case "photo": {
      el = document.createElement("button");
      el.className = "polaroid";
      el.type = "button";
      el.setAttribute("aria-label", `Ampliar foto: ${item.caption || "nossa foto"}`);
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption || "Nossa foto";
      img.loading = "lazy";
      const cap = document.createElement("span");
      cap.className = "caption";
      cap.textContent = item.caption || "";
      el.append(img, cap);
      if (item.tape) {
        const tape = document.createElement("span");
        tape.className = "tape";
        el.append(tape);
      }
      el.addEventListener("click", () => openLightbox(item));
      break;
    }

    case "slot": {
      el = document.createElement("div");
      el.className = "polaroid slot";
      el.innerHTML = `<span class="slot-img">+</span><span class="caption"></span>`;
      el.querySelector(".caption").textContent = item.caption || "";
      break;
    }

    case "text": {
      el = document.createElement("p");
      el.className = `handwriting ${item.font === "apple" ? "font-apple" : ""}`;
      el.textContent = item.text;
      el.style.fontSize = `${item.size ?? 4.8}cqw`;
      break;
    }

    case "flower": {
      el = document.createElement("div");
      el.className = `flower flower-${item.kind}`;
      el.innerHTML = (FLOWERS[item.kind] || FLOWERS.rose)();
      el.setAttribute("aria-hidden", "true");
      break;
    }

    case "lace": {
      el = document.createElement("div");
      el.className = "lace";
      el.setAttribute("aria-hidden", "true");
      place(el, { x: -2, y: item.y });
      return el;
    }

    case "bow": {
      el = document.createElement("div");
      el.className = "bow";
      el.innerHTML = BOW_SVG;
      el.setAttribute("aria-hidden", "true");
      break;
    }

    case "paper": {
      el = document.createElement("div");
      el.className = `paper paper-${item.kind}`;
      if (item.text) {
        const t = document.createElement("span");
        t.textContent = item.text;
        el.append(t);
      }
      break;
    }

    default:
      return null;
  }

  place(el, item);
  return el;
}

function renderPage(items, index, side) {
  const page = document.createElement("div");
  page.className = `page page-${side}`;

  if (items) {
    items.forEach((item) => {
      const el = renderItem(item);
      if (el) page.append(el);
    });
    const num = document.createElement("span");
    num.className = "page-num";
    num.textContent = index + 1;
    page.append(num);
  } else {
    page.classList.add("page-blank");
  }

  return page;
}

function pagesPerView() {
  return singlePageQuery.matches ? 1 : 2;
}

function render(direction = 0) {
  const perView = pagesPerView();
  bookEl.classList.toggle("single", perView === 1);

  // No modo duplo, sempre começa em página par (esquerda)
  if (perView === 2) current -= current % 2;

  spreadEl.innerHTML = "";
  spreadEl.append(renderPage(ALBUM_PAGES[current], current, "left"));
  if (perView === 2) {
    spreadEl.append(renderPage(ALBUM_PAGES[current + 1], current + 1, "right"));
  }

  spreadEl.classList.remove("turn-next", "turn-prev");
  if (direction) {
    void spreadEl.offsetWidth; // reinicia a animação
    spreadEl.classList.add(direction > 0 ? "turn-next" : "turn-prev");
  }

  prevBtn.disabled = current === 0;
  nextBtn.disabled = current + perView >= ALBUM_PAGES.length;

  const last = Math.min(current + perView, ALBUM_PAGES.length);
  pageCounter.textContent =
    perView === 2 && last - current === 2
      ? `páginas ${current + 1}–${last} de ${ALBUM_PAGES.length}`
      : `página ${current + 1} de ${ALBUM_PAGES.length}`;
}

function go(delta) {
  const perView = pagesPerView();
  const next = current + delta * perView;
  if (next < 0 || next >= ALBUM_PAGES.length) return;
  current = next;
  render(delta);
}

/* ---------------- Capa ---------------- */

function openAlbum() {
  openBtn.classList.add("opening");
  window.setTimeout(() => {
    coverScreen.classList.add("hidden");
    albumScreen.classList.remove("hidden");
    render(1);
    launchPetals();
  }, 650);
}

/* ---------------- Lightbox ---------------- */

function openLightbox(item) {
  lbImg.src = item.src;
  lbImg.alt = item.caption || "Nossa foto";
  lbCaption.textContent = item.caption || "";
  lightbox.showModal();
}

lbClose.addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});

/* ---------------- Pétalas caindo (reaproveitado do confete do pedido) ---------------- */

const PETAL_COLORS = ["#b8173f", "#d23a5c", "#9381c9", "#efcf5a", "#f3e9d6"];
let petals = [];
let animationId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function launchPetals() {
  resizeCanvas();
  petals = Array.from({ length: 90 }, () => ({
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * window.innerHeight * 0.6,
    size: 6 + Math.random() * 8,
    speed: 1.2 + Math.random() * 2.4,
    rotation: Math.random() * 360,
    spin: -4 + Math.random() * 8,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
  }));

  if (animationId) cancelAnimationFrame(animationId);
  animatePetals();
}

function animatePetals() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  petals.forEach((p) => {
    p.y += p.speed;
    p.x += Math.sin(p.y * 0.015) * 1.1;
    p.rotation += p.spin;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size * 0.45, p.size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  petals = petals.filter((p) => p.y < window.innerHeight + 40);

  if (petals.length) {
    animationId = requestAnimationFrame(animatePetals);
  } else {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

/* ---------------- Eventos ---------------- */

openBtn.addEventListener("click", openAlbum);
prevBtn.addEventListener("click", () => go(-1));
nextBtn.addEventListener("click", () => go(1));

document.addEventListener("keydown", (e) => {
  if (albumScreen.classList.contains("hidden") || lightbox.open) return;
  if (e.key === "ArrowRight") go(1);
  if (e.key === "ArrowLeft") go(-1);
});

let touchStartX = null;
bookEl.addEventListener("touchstart", (e) => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });
bookEl.addEventListener("touchend", (e) => {
  if (touchStartX == null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  touchStartX = null;
});

singlePageQuery.addEventListener("change", () => {
  if (!albumScreen.classList.contains("hidden")) render();
});
window.addEventListener("resize", resizeCanvas);

// Link direto pro álbum aberto: .../#abrir
// ou numa página específica: .../#abrir-3
const directLink = location.hash.match(/^#abrir(?:-(\d+))?$/);
if (directLink) {
  current = Math.min(Math.max(Number(directLink[1] || 1) - 1, 0), ALBUM_PAGES.length - 1);
  coverScreen.classList.add("hidden");
  albumScreen.classList.remove("hidden");
  render();
}
