# LIGHTS OF QATAR

An interactive 3D WebGL particle exploration of Qatar's architectural streetlight designs (**Corniche**, **Mina Port**, **MIA Park**, and **NMOQ**).

## Tech Stack
- **Static HTML5** (zero bundler overhead, instant cold loads)
- **React 18.2.0** (production UMD build via `cdnjs.cloudflare.com`)
- **Three.js r128** (custom GLSL shaders, 150,000-particle 4-level progressive close-up density)
- **HTML5 2D Canvas** (independent header particle stream beneath `LIGHTS OF QATAR`)

## Local Build & Preview
```bash
npm run build
npm run dev
```

## Deploy to GitHub & Vercel
1. Initialize and push this folder to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial production release of LIGHTS OF QATAR"
   git branch -M main
   git remote add origin https://github.com/<your-username>/lights-of-qatar.git
   git push -u origin main
   ```
2. Open [vercel.com/new](https://vercel.com/new), import your `lights-of-qatar` GitHub repository, and click **Deploy**.
   - Vercel automatically reads `vercel.json` (`buildCommand: "npm run build"`, `outputDirectory: "dist"`).
   - Or deploy directly from the CLI with `npx vercel --prod`.
