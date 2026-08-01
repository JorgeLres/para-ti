# Para ti ♥

Una web de regalo en cuatro pantallas:

1. **Carga** — barra de neón, flores y mensajes que van cambiando.
2. **La pregunta** — «¿Quieres ser mi novia para siempre?». Cada vez que pulsa
   **No**, el botón se escapa a otro sitio, se encoge, cambia de texto… y el
   **Sí** se hace más grande.
3. **El corazón infinito** — el efecto de espejo infinito de LEDs, recreado con
   código: catorce corazones de neón alejándose en profundidad, con la luz
   viajando por el túnel. Confeti de corazones al decir que sí.
4. **La carta** — un sobre que se abre de verdad, la carta dentro, y tus fotos
   en polaroids que se pueden ampliar.

---

## Qué tienes que hacer tú

### 1. Cambiar los textos

Abre **`js/data.js`**. Es el único archivo que necesitas tocar. Está todo
comentado y en orden: su nombre, los mensajes de la carga, los textos del botón
"No", la carta, las fotos.

Lo que más se nota: **la carta**. El resto ya está resuelto, pero esos cuatro
párrafos escríbelos tú de verdad.

### 2. Meter las fotos

Guarda tus fotos en `assets/fotos/` y ponlas en la lista `fotos` de `data.js`:

```js
fotos: [
  { src: "assets/fotos/01.jpg", pie: "El día que te vi" },
  { src: "assets/fotos/02.jpg", pie: "Nuestro primer viaje" },
],
```

Con **3 o 4 sobra**. Si alguna falla o todavía no la tienes, en su hueco sale
una polaroid con un corazón, así que nunca se ve rota.

### 3. La canción (opcional)

Pon el `.mp3` en `assets/musica/` y escribe la ruta en `musica` dentro de
`data.js`. Empieza a sonar justo cuando pulsa el **Sí**.

---

## Cómo verla

Doble clic en `index.html` y se abre en el navegador. Ya está.

## Cómo enviársela

Sube la carpeta a **[Netlify Drop](https://app.netlify.com/drop)** — se arrastra
la carpeta entera a la página y en diez segundos tienes un enlace público que
puedes mandarle por WhatsApp. Sin cuenta, sin configurar nada, gratis.

Alternativas: [Vercel](https://vercel.com) o GitHub Pages.

> **Truco:** genera un QR con ese enlace, imprímelo y mételo dentro de una
> tarjeta de papel. Así le das algo que se toca, y al escanearlo aparece todo
> esto. Es lo que hace que no parezca «un link más».

---

## Estructura

```
index.html          la página
css/style.css       todos los estilos
js/data.js          ← TUS TEXTOS Y TUS FOTOS (lo único que tocas)
js/app.js           la lógica
assets/fotos/       aquí van tus fotos
assets/musica/      aquí va la canción
```
