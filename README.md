# Portfolio Kubisaek (Vite + React + Tailwind + Framer Motion)

Gotowy projekt w stylu fioletowo-neonowym, z preloaderem i efektem pisania "kubisaek".
Paczka przygotowana do wdrożenia na **GitHub Pages**.

## Szybkie kroki - instalacja i deploy

1. Rozpakuj ZIP i przejdź do folderu projektu:
```bash
cd portfolio-kubisaek
```

2. Zainstaluj zależności:
```bash
npm install
```

3. IMPORTANT: Otwórz `vite.config.js` i zmień `base` na nazwę swojego repozytorium, np:
```js
export default defineConfig({
  base: '/my-portfolio/',
  plugins: [react()],
})
```

4. Otwórz `package.json` i ustaw `homepage` na:
```
https://<twoj-login>.github.io/<twoja-nazwa-repozytorium>/
```

5. Zainstaluj `gh-pages` (już w devDependencies w paczce), a potem:
```bash
npm run build
npm run deploy
```

6. Po deployu GitHub utworzy branch `gh-pages`. Możesz też sprawdzić w ustawieniach repozytorium (Settings → Pages), czy strona jest aktywna.

## Notatki
- Aby podmienić swoje projekty, edytuj plik `src/components/Projects.jsx`.
- Aby zmienić e‑mail / linki, zmień `src/components/Contact.jsx`.
- Jeśli chcesz użyć Tailwind lokalnie w devie, uruchom `npm run dev`.

Powodzenia! Jeśli chcesz, mogę od razu zaktualizować `base` i `homepage` pod Twój konkretny repo — podaj proszę nazwę repo i login GitHub.
