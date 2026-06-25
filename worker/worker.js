/**
 * TimeTravel Agency — Proxy chatbot (Cloudflare Worker)
 * ----------------------------------------------------------------------------
 * Rôle : recevoir les requêtes du site statique (GitHub Pages) et appeler
 * l'API Groq SANS jamais exposer la clé. La clé est stockée comme *secret*
 * Cloudflare (`wrangler secret put GROQ_API_KEY`) — invisible côté navigateur.
 *
 * Le front envoie :  { system: string, messages: [{role, content}, ...] }
 * Le worker renvoie : { reply: string }
 *
 * Déploiement :
 *   1. npm i -g wrangler && wrangler login
 *   2. cd worker && wrangler secret put GROQ_API_KEY   (coller la clé Groq)
 *   3. wrangler deploy
 *   4. Mettre l'URL obtenue dans PUBLIC_CHAT_ENDPOINT (cf. README).
 *
 * Groq est gratuit avec un quota généreux. Modèle par défaut : llama-3.3-70b.
 * Pour Mistral, remplacez l'URL/clé/modèle (voir commentaire plus bas).
 */

// Origines autorisées (CORS).
// Laisser le tableau VIDE = autoriser n'importe quelle origine (pratique pour la
// démo : marche directement avec votre URL GitHub Pages, sans rien configurer).
// Pour restreindre, listez vos domaines, ex. :
//   ['http://localhost:4321', 'https://VOTRE-USER.github.io']
const ALLOWED_ORIGINS = [];

const MODEL = 'llama-3.3-70b-versatile';
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

function cors(origin) {
  const allow =
    ALLOWED_ORIGINS.includes(origin) || ALLOWED_ORIGINS.length === 0 ? origin || '*' : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allow || '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = { ...cors(origin), 'Content-Type': 'application/json' };

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== 'POST') return new Response(JSON.stringify({ error: 'POST only' }), { status: 405, headers });

    let body;
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400, headers });
    }

    const system = typeof body.system === 'string' ? body.system : 'Tu es un assistant utile.';
    const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
    if (!messages.length) return new Response(JSON.stringify({ error: 'No messages' }), { status: 400, headers });

    // Garde-fou anti-abus simple : longueur du dernier message
    const last = messages[messages.length - 1]?.content || '';
    if (typeof last !== 'string' || last.length > 1200) {
      return new Response(JSON.stringify({ error: 'Message too long' }), { status: 413, headers });
    }

    try {
      const groqRes = await fetch(GROQ_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: MODEL,
          temperature: 0.7,
          max_tokens: 400,
          messages: [{ role: 'system', content: system }, ...messages],
        }),
      });

      if (!groqRes.ok) {
        const detail = await groqRes.text();
        return new Response(JSON.stringify({ error: 'Upstream error', detail }), { status: 502, headers });
      }

      const data = await groqRes.json();
      const reply = data.choices?.[0]?.message?.content?.trim() || '';
      return new Response(JSON.stringify({ reply }), { status: 200, headers });
    } catch (err) {
      return new Response(JSON.stringify({ error: 'Worker exception', detail: String(err) }), { status: 500, headers });
    }
  },
};

/*
 * --- Variante Mistral AI -----------------------------------------------------
 * const MODEL = 'mistral-small-latest';
 * const URL = 'https://api.mistral.ai/v1/chat/completions';
 * Authorization: `Bearer ${env.MISTRAL_API_KEY}`
 * (le reste du payload est identique, format OpenAI-compatible)
 */
