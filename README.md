# JB Música

Plataforma personal de música sin internet (PWA).

- Abre con las **carpetas por artista** y el **buscador afuera**, arriba.
- Dentro de cada carpeta van las canciones de ese artista.
- Lo que se añade con **Añadir música** queda guardado en el teléfono (IndexedDB) y suena sin internet.
- **Actualización automática:** al abrirla con internet, la app revisa `catalog.json`,
  descarga sola las canciones nuevas a su carpeta y trae sola la versión nueva de la app.
  No hay que renombrar ni volver a subir nada a mano en el teléfono.

## Añadir canciones desde Muse (sin tocar el teléfono)

1. Sube el audio a `audio/` en este repo.
2. Añade una entrada en `catalog.json`, por ejemplo:

```json
{"id": "artista-cancion", "name": "Canción", "artist": "Artista", "genre": "Bachata", "url": "audio/artista-cancion.mp3"}
```

3. Al abrir la app con internet, la canción se descarga sola y queda sin internet.

Solo audios propios o con derecho a usarlos; las canciones comerciales no se copian aquí.
