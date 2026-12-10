# Conjuga

App para practicar la conjugación de verbos en español: tablas, mapas de conjugación, historias, artículos, preposiciones, vocabulario, ser vs. estar y voseo.

A web app for practicing Spanish verb conjugation: tables, conjugation maps, stories, articles, prepositions, vocabulary, ser vs. estar, and voseo.

## Demo

https://TU-USUARIO.github.io/conjuga/

## Archivos / Files

| Archivo | Qué hace / What it does |
|---|---|
| `index.html` | La app (página de entrada) / The app (entry page) |
| `verbs.js` | Datos de verbos / Verb data |
| `exercises.js` | Ejercicios / Exercises |
| `support.js` | Runtime que dibuja la página con React (se carga desde unpkg) / Runtime that renders the page with React (loaded from unpkg) |

## Correr en local / Run locally

```bash
python3 -m http.server 8000
# abre / open http://localhost:8000
```

## Notas / Notes

- El progreso (XP, verbos dominados) se guarda en `localStorage` del navegador. / Progress is saved in the browser's `localStorage`.
- Las funciones con IA (generador de historias, chat) solo funcionan dentro de Claude.ai. / AI features (story generator, chat) only work inside Claude.ai.
