/**
 * Configuration runtime de la webapp.
 *
 * CHAT_ENDPOINT : URL d'un proxy (Cloudflare Worker, cf. /worker) qui détient
 * la clé Groq/Mistral côté serveur et n'expose JAMAIS le secret au navigateur.
 *   - Renseignée via la variable d'env `PUBLIC_CHAT_ENDPOINT` au build.
 *   - Si vide → le chatbot bascule sur son moteur local (base de connaissances
 *     intégrée), qui répond sans aucune dépendance externe.
 *
 * On lit la variable au build ; `PUBLIC_` est requis pour qu'Astro/Vite
 * l'expose au code client.
 */
// URL par défaut du Worker (publique, NON secrète — le secret reste la clé Groq
// stockée DANS le Worker). On la met en dur pour éviter toute gestion de variable
// GitHub : le chatbot marche à chaque déploiement. Surchargée par PUBLIC_CHAT_ENDPOINT
// si cette variable d'env est renseignée (laisser vide = utiliser ce défaut).
const DEFAULT_CHAT_ENDPOINT = 'https://timetravel-concierge.virgile-ynov.workers.dev';

export const CHAT_ENDPOINT: string =
  (import.meta.env.PUBLIC_CHAT_ENDPOINT as string | undefined)?.trim() || DEFAULT_CHAT_ENDPOINT;
