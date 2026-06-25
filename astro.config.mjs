// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// --- Déploiement GitHub Pages -------------------------------------------------
// `site`  = URL publique racine (https://<user>.github.io)
// `base`  = sous-chemin du repo (/<nom-du-repo>). Laisser '/' pour un domaine
//           personnalisé, Netlify, Vercel ou Cloudflare Pages.
// Ces valeurs sont surchargeables via variables d'env au build (cf. workflow
// .github/workflows/deploy.yml) sans toucher au code.
const SITE = process.env.SITE_URL || 'https://example.github.io';
// Normalise le base path : toujours un slash final (et pas de double slash),
// pour que les jointures `${base}chemin` soient correctes ('/repo' -> '/repo/').
const RAW_BASE = process.env.BASE_PATH || '/';
const BASE = ('/' + RAW_BASE.replace(/^\/+|\/+$/g, '') + '/').replace(/\/{2,}/g, '/');

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    // Optimisation locale via sharp (PNG lourds -> WebP/AVIF légers)
    responsiveStyles: true,
  },
});
