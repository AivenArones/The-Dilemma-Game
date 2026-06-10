# .

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

## Axios Integration (Frontend <-> Backend)

The homepage now loads dilemma data from the backend instead of local `dilemmaTrees.js`.

### Base URL

- Uses `VITE_API_URL` if provided.
- Falls back to `http://localhost:8000`.

Code location: `src/views/homepage.vue`

### Request flow

1. On homepage load:
  - `GET /dilemmas/homepage`
  - Returns only `id`, `title`, and `briefDescription` for cards.

2. When user clicks a dilemma:
  - `GET /dilemmas/{dilemma_id}`
  - Returns the full dilemma object.

3. Store updates before navigation:
  - `store.dilemmaTree`
  - `store.reflectiveQuestion1` to `store.reflectiveQuestion4`
  - `store.pastPostItNotes`
  - `store.otherPerspective`
  - `store.conclusions`
  - Then route to `/dilemma`

### Error handling

- Homepage list request uses a small `try/catch` and shows an inline message if it fails.
- Dilemma detail request uses a small `try/catch` and shows a simple alert if it fails.
