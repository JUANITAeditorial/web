/* ==========================================================================
   EFECTOS Y PARTES COMPARTIDAS — Editorial Juanita
   Necesita datos.js cargado antes.
   ========================================================================== */

const ICONO_WA = '<svg class="ico" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z"/></svg>';
const ICONO_IG = '<svg class="ico" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>';

const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mouseFino = matchMedia("(pointer: fine)").matches;

/* ---------- Cabecera, pie y botón de WhatsApp (iguales en todas las páginas) ---------- */
(function () {
  const enInicio = document.body.dataset.pagina === "inicio";
  const ir = ancla => (enInicio ? "" : "index.html") + ancla;

  const cab = document.getElementById("cabecera");
  if (cab) cab.outerHTML = `
  <div class="aviso"><div class="aviso-pista">${[0, 1].map(k => `<div class="aviso-grupo"${k ? ' aria-hidden="true"' : ""}>
    <span>🎁 Arma tu colección: elige 6 santos por <strong>$90.000</strong> + 12 colores y caja de regalo · <a href="${ir("#coleccion")}"${k ? ' tabindex="-1"' : ""}>Armar la mía</a></span>
    <span>🎨 ¡Colorea gratis en línea mientras suena la canción de cada santo! · <a href="libro.html?s=carlo#colorear"${k ? ' tabindex="-1"' : ""}>Probar ahora</a></span>
    <span>📦 Envíos a toda Colombia</span>
    <span>💬 Únete gratis al Club de Pequeños Lectores · <a href="${ir("#club")}"${k ? ' tabindex="-1"' : ""}>Unirme</a></span>
  </div>`).join("")}</div></div>
  <header id="cabeceraSitio">
    <div class="contenedor nav">
      <a class="logo" href="${ir("#inicio")}"><img src="${A}juanita-logo.png" alt="Editorial Juanita"></a>
      <ul class="menu">
        <li><a href="${ir("#libros")}">Colorea</a></li>
        <li><a href="fiorecillas.html">Lee</a></li>
        <li><a href="${ir("#gratis")}">Crea</a></li>
        <li><a href="${ir("#club")}">Club</a></li>
        <li><a href="${ir("#historia")}">Juanita</a></li>
      </ul>
      <div class="nav-acciones">
        <a class="ig-redondo" href="${IG}" target="_blank" rel="noopener" aria-label="Instagram de Juanita">${ICONO_IG}</a>
        <a class="btn btn-wa btn-sm btn-pedir-nav" href="${waLink("Hola, quiero hacer un pedido de libros de Editorial Juanita")}" target="_blank" rel="noopener">Pedir</a>
        <button class="hamburguesa" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>`;

  const pie = document.getElementById("pie");
  if (pie) pie.outerHTML = `
  <footer>
    <div class="contenedor">
      <div class="pie-grid">
        <div>
          <h4>Editorial Juanita</h4>
          <p>Libros infantiles para leer, colorear y cantar la vida de los santos. Hechos con amor en Colombia.</p>
          <a class="logo-pie" href="${ir("#inicio")}"><img src="${A}juanita-logo.png" alt="Editorial Juanita"></a>
        </div>
        <div>
          <h4>Libros</h4>
          <ul>
            ${LIBROS.map(l => `<li><a href="libro.html?s=${l.id}">${l.nombre}</a></li>`).join("")}
            <li><a href="${ir("#coleccion")}">Arma tu colección (6 por $90.000)</a></li>
            <li><a href="fiorecillas.html">Fiorecillas de los Santos</a></li>
          </ul>
        </div>
        <div>
          <h4>Contacto</h4>
          <ul>
            <li><a href="https://wa.me/${WA}" target="_blank" rel="noopener">WhatsApp: +57 319 320 9422</a></li>
            <li><a href="${IG}" target="_blank" rel="noopener">Instagram: ${IG_USUARIO}</a></li>
            <li><a href="${ir("#club")}">Club de Pequeños Lectores</a></li>
            <li><a href="${ir("#preguntas")}">Envíos y pagos</a></li>
          </ul>
        </div>
      </div>
      <div class="legal">
        <span>© 2026 Editorial Juanita. Todos los derechos reservados.</span>
        <a class="credito" href="https://jgg-ia.github.io/portafolio/" target="_blank" rel="noopener">
          <img src="https://jgg-ia.github.io/portafolio/logo.png" alt="Logo JG" width="52" height="37" loading="lazy">
          <span>Desarrollado por <strong>Julián García</strong></span>
        </a>
      </div>
    </div>
  </footer>
  <a class="wa-flotante" href="${waLink("Hola, quiero información sobre los libros")}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">${ICONO_WA}</a>`;

  // Menú en celular
  const header = document.getElementById("cabeceraSitio");
  if (header) {
    const boton = header.querySelector(".hamburguesa");
    boton.addEventListener("click", () => {
      const abierto = header.classList.toggle("menu-abierto");
      boton.setAttribute("aria-expanded", abierto);
    });
    header.querySelectorAll(".menu a").forEach(a => a.addEventListener("click", () => header.classList.remove("menu-abierto")));
  }
})();

/* ---------- Animación de fondo: 240 fotogramas que avanzan al bajar ---------- */
(function () {
  const canvas = document.getElementById("lienzoScroll");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: false });
  const TOTAL = 240, frames = [];
  const inicio = +(canvas.dataset.inicio || 1), fin = +(canvas.dataset.fin || TOTAL);
  let w, h, objetivo = 0, actual = 0, dibujado = 0, cargados = 0;

  function cubrir(img) {
    if (!img || !img.complete || !img.naturalWidth) return false;
    const r = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const rw = img.naturalWidth * r, rh = img.naturalHeight * r;
    ctx.drawImage(img, (w - rw) / 2, (h - rh) / 2, rw, rh);
    return true;
  }
  function dibujar(i) { if (cubrir(frames[i - inicio])) dibujado = i; }
  function ajustar() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = Math.round(innerWidth * dpr);
    h = canvas.height = Math.round(innerHeight * dpr);
    dibujar(dibujado || inicio);
  }
  for (let i = inicio; i <= fin; i++) {
    const img = new Image();
    img.src = A + "frames/frame_" + String(i).padStart(4, "0") + ".jpg";
    img.onload = () => { cargados++; if (i === inicio && !dibujado) dibujar(inicio); };
    frames.push(img);
  }
  addEventListener("resize", ajustar);
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    objetivo = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  }, { passive: true });
  ajustar();
  (function bucle() {
    actual += (objetivo - actual) * 0.18;
    const i = Math.min(fin, Math.max(inicio, inicio + Math.floor(actual * (fin - inicio))));
    if (i !== dibujado || cargados < 10) dibujar(i);
    requestAnimationFrame(bucle);
  })();
})();

/* ---------- Partículas brillantes doradas en todo el sitio ---------- */
const Particulas = (function () {
  const cv = document.getElementById("particulas");
  if (sinMovimiento || !cv) return { rafaga() {} };
  const cx = cv.getContext("2d");
  let W, H, dpr;
  const CANT = innerWidth < 700 ? 45 : 95;
  const polvo = [], chispas = [];

  function sprite(color) {
    const s = document.createElement("canvas"); s.width = s.height = 64;
    const g = s.getContext("2d");
    const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, "rgba(255,255,255,1)");
    rg.addColorStop(0.12, color.replace("A", "0.95"));
    rg.addColorStop(0.35, color.replace("A", "0.35"));
    rg.addColorStop(1, color.replace("A", "0"));
    g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
    return s;
  }
  const brillos = [sprite("rgba(255,196,84,A)"), sprite("rgba(255,224,150,A)"), sprite("rgba(255,160,70,A)")];

  function ajustar() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function nueva(p, abajo) {
    p.x = Math.random() * W;
    p.y = abajo ? H + 20 : Math.random() * H;
    p.r = 0.8 + Math.random() * Math.random() * 3.2;
    p.vy = -(0.08 + Math.random() * 0.35);
    p.fase = Math.random() * Math.PI * 2;
    p.vel = 0.008 + Math.random() * 0.025;
    p.sprite = brillos[(Math.random() * brillos.length) | 0];
    p.ondula = 0.2 + Math.random() * 0.6;
    return p;
  }
  ajustar();
  for (let i = 0; i < CANT; i++) polvo.push(nueva({}, false));
  addEventListener("resize", ajustar);

  let ultimoY = scrollY, empuje = 0;
  addEventListener("scroll", () => { empuje += (scrollY - ultimoY) * 0.12; ultimoY = scrollY; }, { passive: true });

  function chispa(x, y, fuerza, color) {
    const a = Math.random() * Math.PI * 2, v = Math.random() * fuerza;
    chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.4, vida: 1, r: 1 + Math.random() * 2.2, giro: Math.random() * Math.PI, color });
  }
  let ultMov = 0;
  addEventListener("pointermove", e => {
    const ahora = performance.now();
    if (ahora - ultMov < 30) return; ultMov = ahora;
    chispa(e.clientX, e.clientY, 1.2);
  }, { passive: true });
  addEventListener("pointerdown", e => { for (let i = 0; i < 16; i++) chispa(e.clientX, e.clientY, 3.5); }, { passive: true });

  function estrella(x, y, r, giro, alfa, color) {
    cx.save(); cx.translate(x, y); cx.rotate(giro); cx.globalAlpha = alfa;
    cx.fillStyle = color || "#FFF6D8";
    cx.beginPath();
    for (let i = 0; i < 4; i++) {
      cx.rotate(Math.PI / 2);
      cx.moveTo(0, 0); cx.quadraticCurveTo(r * 0.5, r * 0.5, 0, r * 4); cx.quadraticCurveTo(-r * 0.5, r * 0.5, 0, 0);
    }
    cx.fill(); cx.restore();
  }

  let t = 0;
  (function animar() {
    t++;
    cx.clearRect(0, 0, W, H);
    empuje *= 0.9;
    for (const p of polvo) {
      p.fase += p.vel;
      p.y += p.vy - empuje * (0.3 + p.r * 0.25);
      p.x += Math.sin(t * 0.01 + p.fase) * p.ondula * 0.3;
      if (p.y < -30) nueva(p, true);
      if (p.y > H + 30) { nueva(p, false); p.y = -20; }
      const alfa = 0.35 + 0.65 * Math.pow((Math.sin(p.fase) + 1) / 2, 2);
      const tam = p.r * 9;
      cx.globalAlpha = alfa;
      cx.drawImage(p.sprite, p.x - tam / 2, p.y - tam / 2, tam, tam);
      if (p.r > 2.4 && alfa > 0.85) estrella(p.x, p.y, p.r * 0.7, p.fase, (alfa - 0.85) * 5);
    }
    for (let i = chispas.length - 1; i >= 0; i--) {
      const c = chispas[i];
      c.x += c.vx; c.y += c.vy; c.vy += 0.03; c.vx *= 0.97; c.vida -= 0.022; c.giro += 0.08;
      if (c.vida <= 0) { chispas.splice(i, 1); continue; }
      const tam = c.r * 10 * c.vida;
      cx.globalAlpha = c.vida;
      cx.drawImage(brillos[0], c.x - tam / 2, c.y - tam / 2, tam, tam);
      estrella(c.x, c.y, c.r * c.vida, c.giro, c.vida, c.color);
    }
    cx.globalAlpha = 1;
    requestAnimationFrame(animar);
  })();

  // Ráfaga de chispas de un color (se usa al pintar)
  return { rafaga(x, y, color, n = 22) { for (let i = 0; i < n; i++) chispa(x, y, 4, color); } };
})();

/* ---------- Elementos que aparecen al bajar ---------- */
function activarApariciones() {
  const sel = "section:not(.hero) h2, section:not(.hero) .intro, .todos-incluyen, .paso, .parte, .libro, .combo, .historia-grid > *, .fior > *, .tarjeta, .faq details, .pie-grid > div, .ig-banda, .revela";
  const els = [...document.querySelectorAll(sel)].filter(el => !el.classList.contains("aparece"));
  if (sinMovimiento || !("IntersectionObserver" in window)) return;
  els.forEach(el => {
    el.classList.add("aparece");
    const hermanos = [...el.parentElement.children].filter(h => h.matches(sel));
    el.style.transitionDelay = (Math.min(hermanos.indexOf(el), 5) * 0.09) + "s";
  });
  const io = new IntersectionObserver(entradas => {
    entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach(el => io.observe(el));
}

/* ---------- Inclinación 3D de tarjetas con el mouse ---------- */
function activarInclinacion() {
  if (sinMovimiento || !mouseFino) return;
  document.querySelectorAll(".libro, .paso, .parte, .tarjeta").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transitionDelay = "0s";
      card.style.transition = "transform .15s ease-out, box-shadow .35s, opacity .8s";
      card.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transition = "transform .6s cubic-bezier(.2,.7,.2,1), box-shadow .35s, opacity .8s";
      card.style.transform = "";
    });
  });
}

/* ---------- Parallax del inicio ----------
   Cada capa con data-velocidad sube a su propio ritmo al bajar (el título más rápido que la barra),
   y con el mouse se mueven un poquito, como si flotaran sobre la animación del fondo.
   Se usa "translate" para no chocar con las animaciones de entrada. */
(function () {
  const capas = [...document.querySelectorAll(".hero [data-velocidad]")];
  if (sinMovimiento || !capas.length) return;
  let mx = 0, my = 0, objX = 0, objY = 0;
  if (mouseFino) addEventListener("mousemove", e => {
    objX = (e.clientX / innerWidth - 0.5); objY = (e.clientY / innerHeight - 0.5);
  }, { passive: true });
  (function mover() {
    mx += (objX - mx) * 0.06; my += (objY - my) * 0.06;
    const y = scrollY, lim = innerHeight;
    if (y < lim * 1.2) capas.forEach(el => {
      const v = +el.dataset.velocidad;
      el.style.translate = `${mx * v * -40}px ${y * -v + my * v * -30}px`;
      el.style.opacity = String(Math.max(0, 1 - y / lim * v * 2.2));
    });
    requestAnimationFrame(mover);
  })();
})();
