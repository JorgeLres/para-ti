/* ══════════════════════════════════════════════════════════════
   Para ti ♥  —  la lógica
   Aquí no tienes que tocar nada: todo el contenido sale de data.js
   ══════════════════════════════════════════════════════════════ */

const $ = (id) => document.getElementById(id);
const azar = (min, max) => Math.random() * (max - min) + min;

// Cambia {ella} y {tu} por los nombres puestos en data.js
const texto = (t) =>
  String(t)
    .replaceAll("{ella}", CONFIG.ella)
    .replaceAll("{tu}", CONFIG.tu);


/* ── Cambio de pantalla ────────────────────────────────────── */

let pantallaActual = $("p-carga");

function mostrar(nueva) {
  pantallaActual.classList.remove("pantalla--activa");

  setTimeout(() => {
    pantallaActual.hidden = true;
    nueva.hidden = false;
    // Un frame de margen para que la transición se vea
    requestAnimationFrame(() => {
      requestAnimationFrame(() => nueva.classList.add("pantalla--activa"));
    });
    pantallaActual = nueva;
  }, 600);
}


/* ── El jardín de neón del fondo ───────────────────────────── */

/* Las recetas del jardín. Cada una es una flor distinta.
   Si quieres más lirios, repite los de tipo "lirio" con otros colores. */
const FLORES = [
  // Cinco lirios distintos...
  { tipo: "lirio",     petalo: "#ffffff", borde: "#ef7fae", centro: "#f2a71b", halo: "rgba(255,138,180,.5)" },
  { tipo: "lirio",     petalo: "#fbe4f3", borde: "#d0157a", centro: "#f2a71b", halo: "rgba(208,21,122,.42)" },
  { tipo: "lirio",     petalo: "#f1e8ff", borde: "#7c3aed", centro: "#f2a71b", halo: "rgba(124,58,237,.4)" },
  { tipo: "lirio",     petalo: "#ffffff", borde: "#ff2e88", centro: "#ffb703", halo: "rgba(255,46,136,.45)" },
  { tipo: "lirio",     petalo: "#fff4e6", borde: "#e88a3c", centro: "#d0157a", halo: "rgba(232,138,60,.38)" },
  // ...y tres margaritas para que no sean todas iguales
  { tipo: "margarita", petalo: "#ff86b8", centro: "#ffd45e",                   halo: "rgba(255,46,136,.45)" },
  { tipo: "margarita", petalo: "#c9a6ff", centro: "#ffd45e",                   halo: "rgba(139,63,245,.4)" },
  { tipo: "margarita", petalo: "#ffb27a", centro: "#e0117a",                   halo: "rgba(242,167,27,.45)" },
];

// Baraja una lista sin tocar la original
const barajar = (lista) =>
  lista
    .map((v) => [Math.random(), v])
    .sort((a, b) => a[0] - b[0])
    .map(([, v]) => v);

// Colores para los pétalos que caen y el confeti
const COLORES_FLOR = ["#ff2e88", "#d0157a", "#8b3ff5", "#f2a71b", "#ff86b8"];

/* Un lirio: seis pétalos puntiagudos en estrella y seis estambres.
   Se dibuja centrado en (0,0) para poder rotar cada pétalo sin más. */
function svgLirio({ petalo, borde, centro }) {
  let petalos = "";
  for (let i = 0; i < 6; i++) {
    petalos +=
      `<path d="M0 0 C -10 -16 -8 -36 0 -47 C 8 -36 10 -16 0 0 Z"
             transform="rotate(${i * 60})" fill="${petalo}"
             stroke="${borde}" stroke-width="2" stroke-linejoin="round"/>`;
  }
  // Los estambres van intercalados, entre pétalo y pétalo
  let estambres = "";
  for (let i = 0; i < 6; i++) {
    estambres +=
      `<g transform="rotate(${i * 60 + 30})">
         <path d="M0 0 Q 2 -13 0 -22" fill="none" stroke="${centro}"
               stroke-width="1.6" stroke-linecap="round"/>
         <ellipse cx="0" cy="-24" rx="3.6" ry="2" fill="${centro}"
                  transform="rotate(20 0 -24)"/>
       </g>`;
  }
  return `<svg viewBox="-50 -50 100 100" aria-hidden="true">
            ${petalos}${estambres}<circle r="3.2" fill="${centro}"/>
          </svg>`;
}

/* Una margarita: ocho pétalos redondeados y el botón en medio */
function svgMargarita({ petalo, centro }) {
  let petalos = "";
  for (let i = 0; i < 8; i++) {
    petalos += `<ellipse cx="0" cy="-27" rx="8.5" ry="19"
                         transform="rotate(${i * 45})" fill="${petalo}"/>`;
  }
  return `<svg viewBox="-50 -50 100 100" aria-hidden="true">
            ${petalos}<circle r="10" fill="${centro}"/>
          </svg>`;
}

function plantarFlores() {
  const jardin = $("flores");
  const estrecha = window.innerWidth < 600;
  const cuantas = estrecha ? 15 : 22;

  // Repartimos los tipos de flor al azar, pero garantizando que salgan
  // todos: si dejáramos el tipo al azar puro se repetirían unos y
  // faltarían otros.
  const recetas = barajar(
    Array.from({ length: cuantas }, (_, i) => FLORES[i % FLORES.length])
  );

  // Cada flor tiene su franja de ancho reservada. Dentro de ella se
  // coloca al azar. Así se cubre todo el borde sin claros, que es lo
  // que pasaba repartiéndolas al azar puro: se amontonaban y dejaban
  // medio jardín vacío.
  const franja = 100 / cuantas;

  for (let i = 0; i < cuantas; i++) {
    const receta = recetas[i];
    const alto = azar(75, 215);                    // largo del tallo
    const tam = estrecha ? azar(32, 58) : azar(38, 72);  // ancho de la flor

    const flor = document.createElement("div");
    flor.className = "flor";
    flor.style.left =
      `${franja * i + franja / 2 + azar(-franja * 0.4, franja * 0.4)}%`;
    flor.style.width = `${tam}px`;
    // El alto total deja sitio para que la cabeza corone el tallo
    flor.style.height = `${alto + tam / 2}px`;
    flor.style.marginLeft = `${-tam / 2}px`;
    flor.style.animationDelay = `${azar(-6, 0)}s`;
    flor.style.animationDuration = `${azar(5, 9)}s`;
    flor.style.opacity = azar(0.6, 1).toFixed(2);
    // Las flores grandes se pintan delante de las pequeñas: da profundidad
    flor.style.zIndex = Math.round(tam);

    const tallo = document.createElement("div");
    tallo.className = "flor__tallo";
    tallo.style.height = `${alto}px`;
    flor.appendChild(tallo);

    const cabeza = document.createElement("div");
    cabeza.className = "flor__cabeza";
    cabeza.style.width = `${tam}px`;
    cabeza.style.height = `${tam}px`;
    cabeza.style.setProperty("--halo", receta.halo);
    cabeza.innerHTML =
      receta.tipo === "lirio" ? svgLirio(receta) : svgMargarita(receta);

    flor.appendChild(cabeza);
    jardin.appendChild(flor);
  }
}

function soltarPetalos() {
  const capa = $("petalos");
  const cuantos = window.innerWidth < 600 ? 10 : 18;

  for (let i = 0; i < cuantos; i++) {
    const tam = azar(7, 14);
    const petalo = document.createElement("div");
    petalo.className = "petalo-cae";
    petalo.style.left = `${azar(0, 100)}%`;
    petalo.style.width = `${tam}px`;
    petalo.style.height = `${tam}px`;
    petalo.style.background = COLORES_FLOR[i % COLORES_FLOR.length];
    // Sobre fondo claro una sombra suave sienta mejor que un halo de neón
    petalo.style.boxShadow = "0 2px 5px rgba(74, 51, 64, .15)";
    petalo.style.animationDuration = `${azar(9, 18)}s`;
    petalo.style.animationDelay = `${azar(-18, 0)}s`;
    capa.appendChild(petalo);
  }
}


/* ── PANTALLA 1 · la barra de carga ────────────────────────── */

function arrancarCarga() {
  const relleno = $("barra-relleno");
  const porcentaje = $("carga-porcentaje");
  const mensaje = $("carga-mensaje");
  const { mensajes, duracion } = CONFIG.carga;

  $("carga-titulo").textContent = CONFIG.carga.titulo;

  // Los mensajes se van turnando repartidos a lo largo de la carga
  let indice = -1;
  const siguienteMensaje = () => {
    indice++;
    if (indice >= mensajes.length) return;
    mensaje.classList.add("oculto");
    setTimeout(() => {
      mensaje.textContent = mensajes[indice];
      mensaje.classList.remove("oculto");
    }, 300);
  };
  siguienteMensaje();
  const reloj = setInterval(siguienteMensaje, duracion / mensajes.length);

  const inicio = performance.now();
  function tic(ahora) {
    const avance = Math.min((ahora - inicio) / duracion, 1);
    // Curva suave: arranca rápido y se toma su tiempo al final
    const suave = 1 - Math.pow(1 - avance, 2.2);
    const pct = Math.round(suave * 100);

    relleno.style.width = `${suave * 100}%`;
    porcentaje.textContent = `${pct}%`;

    if (avance < 1) {
      requestAnimationFrame(tic);
    } else {
      clearInterval(reloj);
      setTimeout(() => mostrar($("p-pregunta")), 700);
    }
  }
  requestAnimationFrame(tic);
}


/* ── PANTALLA 2 · la pregunta con el "No" que huye ─────────── */

function prepararPregunta() {
  const arena = $("arena");
  const si = $("btn-si");
  const no = $("btn-no");
  const textos = CONFIG.pregunta.noTextos;

  $("pregunta-texto").textContent = texto(CONFIG.pregunta.texto);
  si.textContent = CONFIG.pregunta.si;
  no.textContent = textos[0];

  let intentos = 0;

  function huir() {
    intentos++;

    // El "sí" se hace más grande, pero nunca más de lo que cabe en la
    // pantalla: en un móvil estrecho crece menos que en un portátil.
    const cabeAncho = (arena.clientWidth * 0.92) / (si.offsetWidth || 130);
    const cabeAlto = (arena.clientHeight * 0.8) / (si.offsetHeight || 48);
    const tope = Math.max(1.6, Math.min(3.4, cabeAncho, cabeAlto));

    const escala = Math.min(1 + intentos * 0.22, tope);
    si.style.setProperty("--escala", escala.toFixed(2));

    // El "no" se encoge un poquito, para rematar
    const escalaNo = Math.max(1 - intentos * 0.06, 0.55);

    // Y cambia de texto
    no.textContent = textos[Math.min(intentos, textos.length - 1)];

    // La primera vez pasa a moverse libre por la arena
    if (!no.classList.contains("huyendo")) {
      const caja = no.getBoundingClientRect();
      const cajaArena = arena.getBoundingClientRect();
      no.style.left = `${caja.left - cajaArena.left}px`;
      no.style.top = `${caja.top - cajaArena.top}px`;
      no.classList.add("huyendo");
      // Forzar el cálculo para que la primera animación no dé un salto
      void no.offsetWidth;
    }

    // Un salto a otro punto cualquiera, siempre dentro de la arena
    const limiteX = Math.max(arena.clientWidth - no.offsetWidth, 0);
    const limiteY = Math.max(arena.clientHeight - no.offsetHeight, 0);
    no.style.left = `${azar(0, limiteX)}px`;
    no.style.top = `${azar(0, limiteY)}px`;
    no.style.transform = `scale(${escalaNo}) rotate(${azar(-14, 14)}deg)`;
  }

  // Huye si intentas pulsarlo y también si solo te acercas con el ratón
  no.addEventListener("click", (e) => { e.preventDefault(); huir(); });
  no.addEventListener("mouseenter", huir);
  no.addEventListener("touchstart", (e) => { e.preventDefault(); huir(); }, { passive: false });

  si.addEventListener("click", dijoQueSi, { once: true });
}


/* ── El "sí" ───────────────────────────────────────────────── */

function dijoQueSi() {
  lanzarConfeti(70);
  ponerMusica();
  construirCorazon();

  $("celebra-titulo").textContent = texto(CONFIG.celebracion.titulo);
  $("celebra-sub").textContent = texto(CONFIG.celebracion.subtitulo);
  $("btn-carta").textContent = texto(CONFIG.celebracion.boton);

  mostrar($("p-corazon"));
}

function lanzarConfeti(cuantos) {
  const capa = $("confeti");
  const figuras = ["♥", "♡", "💖", "🌸", "✨", "💗"];

  for (let i = 0; i < cuantos; i++) {
    const pieza = document.createElement("span");
    pieza.className = "confeti__pieza";
    pieza.textContent = figuras[Math.floor(azar(0, figuras.length))];
    pieza.style.left = `${azar(0, 100)}%`;
    pieza.style.fontSize = `${azar(0.9, 2.2)}rem`;
    pieza.style.color = COLORES_FLOR[i % COLORES_FLOR.length];
    pieza.style.animationDuration = `${azar(3.5, 7)}s`;
    pieza.style.animationDelay = `${azar(0, 2.5)}s`;
    capa.appendChild(pieza);
    // Se limpian solos para no dejar basura en el DOM
    setTimeout(() => pieza.remove(), 10000);
  }
}


/* ── PANTALLA 3 · el corazón infinito de LEDs ──────────────── */

// El mismo corazón, repetido y alejándose: el truco del espejo infinito
const CAMINO_CORAZON =
  "M50 87 C50 87 9 60 9 34 C9 19 21 9 33 9 C41.5 9 47.5 13.5 50 20 " +
  "C52.5 13.5 58.5 9 67 9 C79 9 91 19 91 34 C91 60 50 87 50 87 Z";

function construirCorazon() {
  const caja = $("infinito");
  if (caja.childElementCount) return;   // ya está montado

  const CAPAS = 14;
  for (let i = 0; i < CAPAS; i++) {
    const capa = document.createElement("div");
    capa.className = "infinito__capa";
    capa.style.setProperty("--i", i);
    // El tono va del rosa al violeta según se aleja
    capa.style.setProperty("--h", 330 - i * 7);
    capa.innerHTML =
      `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${CAMINO_CORAZON}"/></svg>`;
    caja.appendChild(capa);
  }
}


/* ── PANTALLA 4 · la carta y las fotos ─────────────────────── */

function prepararCarta() {
  const sobre = $("sobre");

  $("sobre-aviso").textContent = CONFIG.carta.avisoSobre;
  $("carta-encabezado").textContent = texto(CONFIG.carta.encabezado);
  $("carta-firma").textContent = CONFIG.carta.firma;
  $("carta-nombre").textContent = CONFIG.tu;
  $("pie").textContent = CONFIG.pie;

  $("carta-cuerpo").innerHTML = CONFIG.carta.parrafos
    .map((p) => `<p>${texto(p)}</p>`)
    .join("");

  function abrirSobre() {
    if (sobre.classList.contains("abierto")) return;
    sobre.classList.add("abierto");
    lanzarConfeti(24);

    // La carta sale cuando la solapa ya se ha levantado
    setTimeout(() => {
      $("carta").hidden = false;
      $("pie").hidden = false;
      montarGaleria();
      $("carta").scrollIntoView({ behavior: "smooth", block: "center" });
    }, 900);
  }

  sobre.addEventListener("click", abrirSobre);
  sobre.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirSobre(); }
  });
}

function montarGaleria() {
  const fotos = CONFIG.fotos || [];
  if (!fotos.length) return;

  const galeria = $("galeria");
  if (galeria.childElementCount) return;

  fotos.forEach((foto, i) => {
    const tarjeta = document.createElement("button");
    tarjeta.type = "button";
    tarjeta.className = "polaroid";
    // Un giro distinto para cada una, como fotos sueltas sobre una mesa
    tarjeta.style.setProperty("--giro", `${azar(-6, 6).toFixed(1)}deg`);

    const img = document.createElement("img");
    img.className = "polaroid__foto";
    img.src = foto.src;
    img.alt = foto.pie || `Foto ${i + 1}`;
    img.loading = "lazy";

    // Si la foto todavía no está, se enseña un corazón en su hueco
    img.addEventListener("error", () => {
      const hueco = document.createElement("div");
      hueco.className = "polaroid__hueco";
      hueco.textContent = "♥";
      img.replaceWith(hueco);
      tarjeta.dataset.sinFoto = "true";
    });

    const pie = document.createElement("p");
    pie.className = "polaroid__pie";
    pie.textContent = foto.pie || "";

    tarjeta.append(img, pie);
    tarjeta.addEventListener("click", () => {
      if (tarjeta.dataset.sinFoto) return;
      abrirVisor(foto);
    });

    galeria.appendChild(tarjeta);
  });

  galeria.hidden = false;
}


/* ── Foto ampliada ─────────────────────────────────────────── */

function abrirVisor(foto) {
  $("visor-img").src = foto.src;
  $("visor-img").alt = foto.pie || "";
  $("visor-pie").textContent = foto.pie || "";
  $("visor").hidden = false;
}

function cerrarVisor() { $("visor").hidden = true; }


/* ── Música ────────────────────────────────────────────────── */

let audio = null;

function ponerMusica() {
  if (!CONFIG.musica) return;
  audio = $("audio");
  audio.src = CONFIG.musica;
  audio.volume = 0.55;
  // Estamos dentro de un clic, así que el navegador nos deja sonar
  audio.play().catch(() => { /* si no deja, no pasa nada */ });
  $("musica").hidden = false;
}


/* ── Arranque ──────────────────────────────────────────────── */

document.addEventListener("DOMContentLoaded", () => {
  plantarFlores();
  soltarPetalos();
  prepararPregunta();
  prepararCarta();
  arrancarCarga();

  $("btn-carta").addEventListener("click", () => mostrar($("p-carta")));

  $("visor").addEventListener("click", cerrarVisor);
  $("visor-cerrar").addEventListener("click", cerrarVisor);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarVisor();
  });

  $("musica").addEventListener("click", () => {
    if (!audio) return;
    if (audio.paused) { audio.play(); $("musica").classList.remove("apagada"); }
    else              { audio.pause(); $("musica").classList.add("apagada"); }
  });
});
