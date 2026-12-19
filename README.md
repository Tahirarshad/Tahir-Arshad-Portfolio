# Tahir Arshad — Developer Portfolio

A responsive dark-theme portfolio built with React, TypeScript and Vite. Includes animated sections, project filtering and detail dialogs, experience, education, skills, contact information and downloadable CV files.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally in VS Code

1. Extract the ZIP file.
2. Open the `tahir-arshad-portfolio` folder in VS Code.
3. Open Terminal → New Terminal.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite (normally `http://localhost:5173`).

## Build for deployment

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Deploy to Vercel

1. Push this folder to a GitHub repository that you own.
2. In Vercel, import that repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy. `vercel.json` is included for SPA route fallback.

There is no backend or environment variable required for this portfolio.

## Personal details and links

Edit `src/data/portfolio.ts` to update the profile, project descriptions, education, experience and skill tags. Contact email and phone are also defined there.

No GitHub, LinkedIn, repository or live-demo URL has been invented. Add your real profile/project links when ready. The current contact section uses the email and phone from the supplied CV.

## CV files

- `public/assets/Tahir_Arshad_CV.pdf`
- `public/assets/Tahir_Arshad_CV.docx`

The PDF is linked from the hero section as the CV download.

## Notes

- Project cards open a detail dialog and can be filtered by category.
- The layout adapts to mobile, tablet and desktop screens.
- Motion effects respect the visitor's reduced-motion preference.
- Project artwork is made with CSS and SVG; no stock imagery is required.

## Windows quick start

You can also double-click `run_portfolio.bat`. It checks for Node.js, installs dependencies if needed, and starts the Vite development server.
