# 🕰️ TimeTravel Agency — Webapp Interactive

Webapp d'une **agence de voyage temporel de luxe** (fictive), créée dans le cadre du
projet supervisé IA M1/M2 — Session 2. Le site met en scène trois départs privés —
**Paris 1889**, le **Crétacé (Hell Creek)** et **Florence 1504** — et intègre un
**concierge conversationnel IA**, un **quiz de recommandation personnalisée** et un
formulaire de réservation, le tout dans une direction artistique « grand hôtel temporel ».

> ⚠️ Univers fictif à but pédagogique. Aucun voyage réel n'est vendu. Les visuels et les
> textes ont été générés/assistés par IA.

---

## 🛠️ Stack technique

| Élément | Choix | Pourquoi |
|---|---|---|
| Framework | **Astro 5** (statique, zéro-JS par défaut) | Ultra-léger, parfait pour GitHub Pages, HTML pré-rendu rapide |
| Styles | **Tailwind CSS v4** (via `@tailwindcss/vite`) + CSS maison | Design system tokens (couleurs, polices) en CSS-first |
| Interactivité | **JavaScript vanilla** (chatbot, quiz, formulaire) | Pas de framework lourd → site rapide |
| Images | **`astro:assets`** (sharp) | PNG ~9 Mo → WebP 16–320 Ko, `srcset` responsive, lazy-loading |
| Animations | **IntersectionObserver** + transitions CSS | Reveal au scroll, hover, micro-interactions — sobres et fluides |
| Chatbot IA | **Groq API** (`llama-3.3-70b`) via **Cloudflare Worker** + fallback local | Vraie IA sans exposer la clé, et démo qui marche même sans clé |
| Hébergement | **GitHub Pages** (workflow Actions inclus) | Gratuit, intégré au repo |

**Poids de la page** : ~9 Mo de visuels au total *toutes variantes WebP confondues*, mais chaque
page ne charge que quelques dizaines de Ko grâce au responsive `srcset` + lazy-loading.

---

## ✨ Fonctionnalités

- **Page d'accueil** : hero cinématique (visuel 1889), carte concierge flottante, présentation
  de l'agence en 3 étapes, CTA vers les destinations.
- **Galerie des destinations** : 3 cartes interactives (hover, parallax léger) → pages détail
  riches (récit, faits, temps forts, palette d'époque, galerie, suggestions croisées).
- **🤖 Concierge conversationnel IA** : widget flottant en bas à droite, personnalité définie
  (professionnel, chaleureux, passionné d'histoire), ancré sur les vrais prix/durées.
- **🧭 Quiz de recommandation personnalisée** (feature d'automatisation) : 4 questions →
  destination idéale + explication générée (par l'IA si dispo, sinon localement).
- **Formulaire de réservation** : sélection époque + date, validation, confirmation immédiate.
- **FAQ** automatisée (accordéon).
- **Responsive mobile-first**, accessibilité (skip-link, focus, `prefers-reduced-motion`).

---

## 🤖 Le chatbot : architecture & sécurité de la clé

GitHub Pages ne sert que des fichiers **statiques** : une clé API mise dans le code serait
**publique**. Deux modes coexistent donc :

1. **Mode local (par défaut, zéro config)** — un moteur de connaissances intégré
   (`src/data/agent.ts`) comprend les questions sur les destinations, prix, durées, sécurité,
   réservation, et recommande une époque. Réponses cohérentes, **sans aucune dépendance**.
2. **Mode IA (recommandé)** — un **Cloudflare Worker** gratuit (`/worker`) détient la clé Groq
   comme *secret serveur* et sert de proxy. Le site appelle le Worker, jamais Groq directement.
   La clé n'est **jamais** exposée au navigateur. En cas d'erreur réseau, bascule automatique
   sur le mode local.

```
Navigateur ──POST {system, messages}──▶ Cloudflare Worker ──Bearer KEY──▶ Groq API
        ◀──────── { reply } ───────────                   ◀──────────────
```

### Activer la vraie IA (5 min)

```bash
npm i -g wrangler && wrangler login
cd worker
wrangler secret put GROQ_API_KEY      # coller une clé gratuite https://console.groq.com
wrangler deploy                        # renvoie une URL https://...workers.dev
```

Puis renseigner cette URL comme variable de build :
- **En local** : créer `.env` → `PUBLIC_CHAT_ENDPOINT="https://....workers.dev"`
- **Sur GitHub** : *Settings ▸ Secrets and variables ▸ Actions ▸ Variables* →
  `PUBLIC_CHAT_ENDPOINT` (le workflow l'injecte au build).

Sans cette variable, le chatbot reste en mode local intelligent — la démo fonctionne quand même.

---

## 🚀 Installation & développement

```bash
npm install        # installer les dépendances
npm run dev        # serveur de dev → http://localhost:4321
npm run build      # build statique → ./dist
npm run preview    # prévisualiser le build
```

> Node 20+ requis.

---

## 🌐 Déploiement sur GitHub Pages

1. Pousser le repo sur GitHub.
2. *Settings ▸ Pages ▸ Source* → **GitHub Actions**.
3. (Optionnel) ajouter la variable `PUBLIC_CHAT_ENDPOINT` pour la vraie IA.
4. Chaque push sur `main` déclenche `.github/workflows/deploy.yml` :
   build Astro → déploiement automatique. `site` et `base` sont calculés automatiquement
   (pas besoin de coder le nom du repo en dur).

Compatible aussi **Netlify / Vercel / Cloudflare Pages** (laisser `BASE_PATH=/`).

---

## 📁 Structure du projet

```
src/
├── assets/destinations/   # visuels Session 1 (paris, florence, cetace × 3 ratios)
├── components/            # Header, Footer, Brand, DestinationCard, Quiz, Chatbot
├── data/
│   ├── destinations.ts    # contenu central (faits, prix, images) — source unique
│   └── agent.ts           # personnalité du concierge + base de connaissances locale
├── layouts/Base.astro     # <head>, polices, reveal au scroll
├── pages/
│   ├── index.astro        # accueil (hero, agence, galerie, quiz, réserver, FAQ)
│   └── destinations/[slug].astro   # 3 pages détail générées
├── styles/global.css      # design system (tokens, composants, animations)
└── config.ts              # lecture de PUBLIC_CHAT_ENDPOINT
worker/                    # Cloudflare Worker (proxy Groq) + wrangler.toml
.github/workflows/deploy.yml
PROMPTS.md                 # prompts IA documentés
```

---

## 🎨 Crédits & transparence

- **Visuels des destinations** : générés en Session 1 (IA générative d'images), retravaillés en 3 ratios.
- **Textes historiques** : adaptés des recherches fournies (Paris 1889, Hell Creek, Florence 1504) — voir `doc/base/`.
- **Chatbot** : [Groq API](https://groq.com) — modèle `llama-3.3-70b-versatile` (open-weights Meta Llama). Proxy [Cloudflare Workers](https://workers.cloudflare.com).
- **Polices** : Cormorant Garamond & Inter (Google Fonts, licence OFL/Apache).
- **Code** : généré en *vibe coding* assisté par IA (Claude). Voir `PROMPTS.md`.
- **Direction artistique** : inspirée d'une maquette « grand hôtel temporel » (dark mode, accents or, serif élégant).

---

## 🧠 Réflexion sur le processus

- **Choix de la techno** : Astro retenu pour sa légèreté (HTML statique, zéro-JS par défaut) et
  sa compatibilité native GitHub Pages — préféré à un SPA React plus lourd pour ce besoin
  essentiellement éditorial.
- **Le vrai défi = la clé API sur un site statique.** Plutôt que d'exposer la clé (anti-pattern)
  ou d'imposer un backend, l'architecture hybride **Worker + fallback local** garantit à la fois
  la sécurité, le « vraie IA », et une démo qui marche hors-ligne.
- **Source unique de vérité** : tout le contenu (prix, faits, images) vit dans `destinations.ts`
  et alimente cartes, pages détail, quiz ET chatbot — cohérence garantie, zéro duplication.
- **Priorisation MVP** : 3 features solides (chatbot, quiz, galerie+réservation) plutôt que 6 à moitié.

---

## 📝 Licence

Projet pédagogique — M1/M2 Digital & IA. Univers et contenus fictifs.
