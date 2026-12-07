# Swaroop Roy — Interactive 3D Portfolio

An interactive 3D WebGL portfolio built with **React**, **TypeScript**, **Vite**, and **Three.js**, ready for zero-config deployment on **GitHub Pages**.

## Interactive Features
- **3D Neural Core & Orbital Stations**: Drag to orbit, scroll to zoom, hover or click any 3D geometric beacon (`01 Neural Core` through `06 Comms & Education`) to smoothly fly the camera and open its glassmorphic section drawer.
- **3D Skill Constellation**: Floating 3D nodes for every skill (`Python`, `React`, `Flask`, `Java`, `Scikit-learn`, `AWS`, `MySQL`, etc.) synced with interactive category filtering.
- **Live Controls & Themes**: Toggle Orbit rotation, switch between `Cruise` and `Hyperdrive` velocity, change live 3D lighting accents (`Cyber Cyan`, `Neural Violet`, `Solar Amber`), or press `Ctrl+K` (`Cmd+K`) to quick-jump anywhere.

## Local Development

```bash
npm install
npm run dev
```

## Production Build Check

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages (`swaroop-roy.github.io/portfolio`)

This repo includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which automatically sets `VITE_BASE_PATH` to `/<repo-name>/` and publishes `./dist` to GitHub Pages.

1. Initialize Git and push to your `portfolio` repository on GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial interactive 3D portfolio"
   git branch -M main
   git remote add origin https://github.com/SWAROOP-ROY/portfolio.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Wait ~1 minute for the **Deploy 3D Portfolio to GitHub Pages** workflow to finish, then visit `https://swaroop-roy.github.io/portfolio/`.
