# Web personal de Alberto Martínez Fernández

Código propio: HTML, CSS y JS sin frameworks. Aspecto Capri (negro, rosa neón,
menta, retro-TV). Selector de idiomas español/inglés.

Publicada con GitHub Pages en este repositorio (`amartinezfer.github.io`),
con HTTPS automático.

## Archivos

- `index.html` — contenido y estructura. El GIF animado de interferencia de
  TV analógica va incrustado como data URI, porque la herramienta de subida
  usada solo admite archivos de texto; el GIF original es
  `assets/alberto-capri-tv.gif` en la copia local de trabajo.
- `styles.css` — aspecto Capri retro-TV.
- `app.js` — selector ES/EN.
- `assets/favicon.svg` — icono.
- `.nojekyll` — sirve los archivos tal cual, sin procesar con Jekyll.

## Verla en local

```sh
python3 -m http.server 8000
# abrir http://127.0.0.1:8000
```
