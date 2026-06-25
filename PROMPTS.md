# 🤖 Prompts & outils IA — Transparence

Ce document recense les usages de l'IA dans le projet, conformément aux bonnes pratiques
open source (citer ses sources, être transparent).

## Outils utilisés

| Usage | Outil / Modèle | Détail |
|---|---|---|
| Génération du code (vibe coding) | **Claude (Anthropic)** | Scaffolding Astro, composants, design system, logique chatbot/quiz |
| Chatbot en production | **Groq API — `llama-3.3-70b-versatile`** | Via proxy Cloudflare Worker |
| Variante chatbot possible | **Mistral AI — `mistral-small-latest`** | Documentée dans `worker/worker.js` |
| Visuels des destinations | IA générative d'images (Session 1) | Paris 1889, Hell Creek, Florence 1504 |

---

## 1. Prompt système du concierge (chatbot)

Défini dans `src/data/agent.ts` → `buildSystemPrompt()`. Envoyé au LLM **et** référence du
moteur local. Reprend la personnalité demandée dans le brief, enrichie des faits concrets
(prix, durées, temps forts) pour **ancrer** les réponses et éviter les incohérences.

> Tu es le Concierge virtuel de TimeTravel Agency, une agence de voyage temporel de luxe (fictive).
> TON RÔLE : conseiller les clients sur les meilleures destinations temporelles…
> TON TON : professionnel mais chaleureux, passionné d'histoire, enthousiaste sans être familier…
> CE QUE TU CONNAIS : [fiches générées dynamiquement depuis destinations.ts avec prix/durées/temps forts]
> RÈGLES : rester dans l'univers, ne pas inventer de chiffres incohérents, orienter vers le formulaire pour réserver…

**Pourquoi cette approche** : injecter les données réelles dans le prompt système rend les
réponses cohérentes avec le site (mêmes prix partout), critère explicite de l'évaluation.

---

## 2. Prompt de recommandation personnalisée (quiz)

Déclenché à la fin du quiz si l'IA est activée (`window.ttaGenerateRecommendation`) :

> Un client vient de compléter notre questionnaire de préférences. Sa destination idéale est :
> {NOM} ({ÉPOQUE}). Rédige une recommandation personnalisée, chaleureuse et élégante de 2 à 3
> phrases expliquant pourquoi cette époque lui correspond, en français, sans répéter le prix.

Sans IA, une explication locale est composée à partir des données de la destination (fallback).

---

## 3. Prompts ayant servi à générer le site (vibe coding)

Exemples de directives données à l'assistant de code (résumées) :

- « Crée un site **statique Astro** déployable sur **GitHub Pages**, léger, avec chatbot IA gratuit,
  pour une agence de voyage temporel de luxe — 3 destinations : Paris 1889, Crétacé, Florence 1504. »
- « Direction artistique **grand hôtel temporel** : thème sombre, accents **or/laiton**, **serif
  élégant** (Cormorant), inspirée de la maquette fournie. »
- « Intègre les visuels de Session 1 et **optimise le chargement** (lazy loading, WebP). »
- « Ajoute des **animations subtiles** : fade-in au scroll, hover sur les cartes, durée 0.6–0.8s,
  easing naturel — pas trop d'animations. »
- « Le chatbot doit répondre aux questions destinations / prix (cohérents) / conseils d'époque / FAQ,
  bulle flottante en bas à droite, thème sombre + accents dorés, placeholder
  *"Posez-moi vos questions sur les voyages temporels…"*. »
- « Gère la **clé API sans l'exposer** sur un site statique → proxy Cloudflare Worker + fallback local. »
- « Quiz **4 questions** qui recommande une destination (automatisation/personnalisation). »

---

## 4. Itérations notables

- Le contenu textuel des époques a été **réécrit dans le ton de l'agence** à partir des recherches
  historiques fournies (`doc/base/RecherchesTimeTravelAgency.pdf`), pas copié tel quel.
- L'architecture du chatbot a évolué : d'un appel direct (clé exposée) vers un **proxy Worker**
  après constat que les secrets GitHub n'ont pas accès à protéger une clé au runtime statique.

---

## Licences & conditions

- **Groq** : API gratuite avec quota — respect des CGU.
- **Meta Llama 3.3** : open-weights, licence communautaire Llama.
- **Google Fonts** : Cormorant Garamond (OFL), Inter (OFL).
- **Cloudflare Workers** : offre gratuite.
