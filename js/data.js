/* ══════════════════════════════════════════════════════════════
   ESTE ES EL ÚNICO ARCHIVO QUE TIENES QUE TOCAR.
   Cambia los textos por los tuyos, mete tus fotos y listo.
   ══════════════════════════════════════════════════════════════ */

const CONFIG = {

  /* ── 1. LO BÁSICO ─────────────────────────────────────────── */

  ella: "Maria Laura",          // su nombre
  tu: "Jorge",            // tu nombre (firma la carta)


  /* ── 2. PANTALLA DE CARGA ─────────────────────────────────────
     Los mensajes van cambiando mientras sube la barra.
     ─────────────────────────────────────────────────────────── */

  carga: {
    titulo: "Para ti",
    mensajes: [
      "Encendiendo los neones...",
      "Regando las flores...",
      "Cargando mariposas en el estómago...",
      "Calculando cuánto te quiero...",
      "Error: la cifra no cabe. Redondeando a infinito.",
      "Preparando una pregunta importante...",
    ],
    duracion: 6500,       // milisegundos que tarda en llenarse la barra
  },


  /* ── 3. LA PREGUNTA ───────────────────────────────────────────
     Los textos del botón "No" van cambiando cada vez que lo pulsa.
     Cuando se acaban, se repite el último. Añade los que quieras.

     Truco: si escribes {ella} en el texto, se cambia solo por el
     nombre que hayas puesto arriba. Así no se te olvida en un sitio.
     ─────────────────────────────────────────────────────────── */

  pregunta: {
    texto: "{ella}, ¿quieres que lo intentemos una vez más?",
    si: "SÍ",
    noTextos: [
      "No",
      "¿Segura?",
      "¿Segurísima?",
      "Piénsalo bien...",
      "Me vas a romper el corazón",
      "El botón se está escapando",
      "Última oportunidad",
      "Va, porfa",
      "Ya vale 😭",
      "Este botón ya no funciona",
    ],
  },


  /* ── 4. LA CELEBRACIÓN (corazón infinito de LEDs) ─────────── */

  celebracion: {
    titulo: "¡SABÍA QUE DIRÍAS QUE SÍ!",
    subtitulo: "Te quiero hasta el infinito. Literalmente, mira.",
    boton: "Tengo una cosa más para ti",
  },


  /* ── 5. LA CARTA ──────────────────────────────────────────────
     Aquí es donde de verdad merece la pena currárselo.
     Cada línea del array es un párrafo.
     ─────────────────────────────────────────────────────────── */

  carta: {
    avisoSobre: "Toca para abrir",
    encabezado: "Para ti,",
    parrafos: [
      "Hoy no sabía qué darte. Como el ramo con la caja y el peluche todavía tardan en llegar... y no quería que este día pasara por alto ni que lo empezaras sin nada mío. Así que decidí regalarte algo en lo que sí soy bueno.",
      "Me senté delante de una pantalla y te construí esto. Cada palabra, cada flor y cada luz de esta página las he puesto yo, una a una, pensando en ti.",
      "No es caro. Pero son horas mías, que es lo único que no se puede comprar en ningún sitio.",
      "Y ya que has llegado hasta aquí, hay algo que quiero decirte de verdad.",
      "Sinceramente, yo sí quiero algo bonito, algo romántico y sano. Quiero un amor tranquilo, de esos que se construyen con paciencia, respeto y cariño. Un amor donde los dos nos cuidemos, nos apoyemos y nos alegremos juntos por las cosas pequeñas. Donde podamos ser nosotros mismos sin miedo. Un amor de verdad, en el que nos desvivamos de amor el uno por el otro, donde haya confianza, detalles, y miradas que lo digan todo.",
      "Gracias por todo lo de antes. Y por todo lo que queda.",
    ],
    firma: "Te quiero,",
  },


  /* ── 6. LAS FOTOS ─────────────────────────────────────────────
     Mete tus fotos en la carpeta assets/fotos/ y ponlas aquí.
     Con 3 o 4 va perfecto — no hacen falta muchas.
     Si alguna falla o la dejas sin poner, se ve una polaroid
     bonita en su lugar, así que nunca queda roto.
     ─────────────────────────────────────────────────────────── */

  fotos: [
    { src: "assets/fotos/img1.webp", pie: "" },
    { src: "assets/fotos/img2.webp", pie: "" },
    { src: "assets/fotos/img3.webp", pie: "" },
    { src: "assets/fotos/img4.webp", pie: "" },
  ],


  /* ── 7. MÚSICA (opcional) ─────────────────────────────────────
     Pon vuestra canción en assets/musica/ y escribe aquí la ruta.
     Empieza a sonar justo cuando pulsa el "SÍ".
     Si lo dejas en "", simplemente no hay música.
     ─────────────────────────────────────────────────────────── */

  musica: "",   // ej: "assets/musica/nuestra-cancion.mp3"


  /* ── 8. PIE ───────────────────────────────────────────────── */

  pie: "hecho a mano, con demasiado café",
};
