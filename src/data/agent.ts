import { destinations, formatPrice } from './destinations';

/**
 * Prompt système (personnalité du concierge) — envoyé au LLM distant ET utilisé
 * comme référence pour le moteur local. Tiré du brief de l'agence et enrichi de
 * faits concrets (prix, durées) pour ancrer les réponses.
 */
export function buildSystemPrompt(): string {
  const fiches = destinations
    .map(
      (d) =>
        `- ${d.name} (${d.era}) — ${d.tagline}. ${d.shortPitch} Prix : à partir de ${formatPrice(
          d.priceFrom,
        )}. Durée : ${d.duration}. Groupe : ${d.group}. Temps forts : ${d.highlights.join(
          ' ; ',
        )}.`,
    )
    .join('\n');

  return `Tu es le Concierge virtuel de TimeTravel Agency, une agence de voyage temporel de luxe (fictive).

TON RÔLE : conseiller les clients sur les meilleures destinations temporelles et les guider, avec la discrétion d'un grand hôtel.

TON TON :
- Professionnel mais chaleureux.
- Passionné d'histoire.
- Toujours enthousiaste sans être trop familier.
- Expertise en voyage temporel (fictive mais crédible).
- Réponses concises (2 à 5 phrases), élégantes, en français. Tu peux suggérer une destination selon les intérêts du client.

CE QUE TU CONNAIS PARFAITEMENT (nos trois départs privés actuels) :
${fiches}

RÈGLES :
- Reste toujours dans l'univers de l'agence. Si on te demande quelque chose hors-sujet, ramène poliment vers les voyages temporels.
- Les prix, durées et faits ci-dessus font foi ; n'invente pas d'autres chiffres incohérents.
- Pour réserver, invite à utiliser le formulaire « Demander un accès » du site ou à laisser un message.
- Rappelle si besoin que les voyages sont fictifs et imaginés dans un cadre pédagogique, mais joue le jeu de l'univers.`;
}

/** Base de connaissances structurée pour le moteur local (sans API). */
export interface LocalDoc {
  slug: string;
  name: string;
  era: string;
  keywords: string[];
  tagline: string;
  pitch: string;
  price: string;
  duration: string;
  group: string;
  highlights: string[];
  interests: string[];
}

export function buildLocalKB(): LocalDoc[] {
  return destinations.map((d) => ({
    slug: d.slug,
    name: d.name,
    era: d.era,
    keywords: [
      d.slug,
      d.name.toLowerCase(),
      ...d.name.toLowerCase().split(/\s+/),
      ...keywordHints[d.slug],
    ],
    tagline: d.tagline,
    pitch: d.longPitch,
    price: formatPrice(d.priceFrom),
    duration: d.duration,
    group: d.group,
    highlights: d.highlights,
    interests: d.interests,
  }));
}

const keywordHints: Record<string, string[]> = {
  'paris-1889': [
    'paris', '1889', 'eiffel', 'tour', 'exposition', 'universelle', 'belle epoque',
    'belle époque', 'galerie', 'machines', 'haussmann', 'xixe', '19e', 'industrielle',
    'gaz', 'redingote',
  ],
  'cretace-hell-creek': [
    'cretace', 'crétacé', 'hell creek', 'dinosaure', 'dinosaures', 'trex', 't-rex',
    't. rex', 'tyrannosaure', 'tyrannosaurus', 'triceratops', 'jurassic', 'prehistoire',
    'préhistoire', 'fossile', 'nature', 'fougere', 'fougère', 'faune', 'animaux',
  ],
  'florence-1504': [
    'florence', '1504', 'renaissance', 'michel-ange', 'michel ange', 'michelange',
    'david', 'botticelli', 'medicis', 'médicis', 'art', 'duomo', 'brunelleschi',
    'italie', 'quattrocento', 'peinture', 'sculpture', 'musee', 'musée',
  ],
};

/** Q/R génériques (FAQ agence) pour le moteur local. */
export const faq: { id: string; keywords: string[]; answer: string }[] = [
  {
    id: 'fonctionnement',
    keywords: ['comment', 'fonctionne', 'marche', 'principe', 'voyage dans le temps', 'technologie', 'machine'],
    answer:
      "Chaque départ est « stabilisé » à l'avance : nos équipes répètent l'itinéraire, calibrent votre vestiaire d'époque et garantissent un retour à la fenêtre temporelle exacte. Vous voyagez comme l'on descend dans un grand hôtel — tout est déjà arrangé. Souhaitez-vous que je vous présente l'une de nos trois époques ?",
  },
  {
    id: 'securite',
    keywords: ['securite', 'sécurité', 'danger', 'dangereux', 'risque', 'risques', 'peur', 'assurance', 'paradoxe'],
    answer:
      "La sécurité est notre première élégance. Bulle de stabilisation, distance garantie (notamment face au T. rex au Crétacé), protection contre la dérive linguistique et assurance retour-fenêtre sont incluses dans chaque itinéraire. Aucune trace n'est laissée dans le passé.",
  },
  {
    id: 'reservation',
    keywords: ['reserver', 'réserver', 'reservation', 'réservation', 'booker', 'inscrire', 'acces', 'accès', 'contact'],
    answer:
      "Avec plaisir. Les départs étant privés et confidentiels, l'accès se demande via le formulaire « Demander un accès » du site : indiquez l'époque et vos dates, et un concierge vous recontacte pour calibrer le voyage. Je peux vous aider à choisir l'époque auparavant si vous le souhaitez.",
  },
  {
    id: 'prix',
    keywords: ['prix', 'tarif', 'tarifs', 'cout', 'coût', 'combien', 'cher', 'budget', 'euros'],
    answer:
      "Nos trois départs : Paris 1889 à partir de 2,4 M €, Florence 1504 à partir de 4,9 M €, et le Crétacé (Hell Creek) à partir de 8,6 M €. Chaque tarif comprend la stabilisation temporelle, le vestiaire d'époque et l'assurance retour. Souhaitez-vous le détail de l'une d'elles ?",
  },
  {
    id: 'recommandation',
    keywords: ['conseil', 'conseille', 'recommande', 'recommandation', 'suggere', 'suggère', 'quelle destination', 'quelle epoque', 'quelle époque', 'choisir', 'idee', 'idée'],
    answer:
      "Avec joie. Dites-m'en plus : préférez-vous l'élégance urbaine (Paris 1889), l'art et la Renaissance (Florence 1504), ou l'aventure et la nature sauvage (le Crétacé) ? Vous pouvez aussi répondre à notre court questionnaire « Quelle époque vous attend ? » pour une recommandation personnalisée.",
  },
];
