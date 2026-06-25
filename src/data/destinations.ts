import type { ImageMetadata } from 'astro';

// Visuels (générés en Session 1, optimisés par Astro au build)
import parisWide from '../assets/destinations/paris/wide.png';
import parisSquare from '../assets/destinations/paris/square.png';
import parisPortrait from '../assets/destinations/paris/portrait.png';
import florenceWide from '../assets/destinations/florence/wide.png';
import florenceSquare from '../assets/destinations/florence/square.png';
import florencePortrait from '../assets/destinations/florence/portrait.png';
import cetaceWide from '../assets/destinations/cetace/wide.png';
import cetaceSquare from '../assets/destinations/cetace/square.png';
import cetacePortrait from '../assets/destinations/cetace/portrait.png';

export interface DetailBlock {
  title: string;
  body: string;
}

export interface Destination {
  slug: string;
  name: string;
  era: string; // ex. "Paris · 1889"
  tagline: string;
  shortPitch: string;
  longPitch: string;
  priceFrom: number; // en euros
  duration: string;
  group: string;
  accent: string; // variable CSS couleur d'accent
  /** Tags d'intérêt utilisés par le quiz de recommandation */
  interests: ('art' | 'nature' | 'architecture' | 'aventure' | 'elegance' | 'histoire' | 'gastronomie')[];
  highlights: string[];
  details: DetailBlock[];
  palette: string[]; // hex pour la bande de couleurs d'époque
  images: {
    wide: ImageMetadata;
    square: ImageMetadata;
    portrait: ImageMetadata;
  };
}

export const destinations: Destination[] = [
  {
    slug: 'paris-1889',
    name: 'Paris 1889',
    era: 'Paris · 1889',
    tagline: "L'apogée de la Révolution industrielle",
    shortPitch:
      "Arrivez sous la verrière de la Galerie des Machines, le soir de l'Exposition universelle, quand la Tour Eiffel scintille pour la première fois.",
    longPitch:
      "Mai à octobre 1889. La France célèbre le centenaire de la Révolution et le monde accourt voir le fer triompher. Vous traversez la Galerie des Machines — chef-d'œuvre de verre et d'acier aux proportions titanesques — au milieu d'une foule en redingote et robes à tournure. Dehors, les rues brumeuses baignent dans la lumière chaude du gaz ; sur le site, les premières lampes à arc électrique projettent une clarté blanche et spectaculaire. Un dîner privé est dressé au premier étage de la Tour, fraîchement achevée et encore peinte de sa teinte rouille d'origine.",
    priceFrom: 2.4e6,
    duration: '3 jours · 2 nuits stabilisés',
    group: '6 voyageurs maximum',
    accent: 'var(--color-paris)',
    interests: ['architecture', 'histoire', 'elegance', 'gastronomie'],
    highlights: [
      "Dîner privé au 1er étage de la Tour Eiffel",
      'Visite nocturne de la Galerie des Machines',
      "Calèche dans le Paris haussmannien sous l'éclairage au gaz",
    ],
    details: [
      {
        title: 'Architecture emblématique',
        body: "La Galerie des Machines, prouesse absolue de fer et de verre, est le clou de l'Exposition aux côtés de la Tour Eiffel désormais achevée. Tout autour, l'architecture haussmannienne en pierre de taille structure la ville.",
      },
      {
        title: 'Atmosphère & lumière',
        body: "Une époque de transition. Dans les rues, l'éclairage au gaz domine d'une teinte jaune et chaude ; sur le site de l'Exposition, le choc de la modernité — les lampes à arc électrique et leur lumière crue et blanche.",
      },
      {
        title: 'Étiquette vestimentaire',
        body: "Notre vestiaire vous habille avec rigueur : pour ces dames, corset, robe à tournure et chapeau orné ; pour ces messieurs, redingote sombre, costume trois-pièces, haut-de-forme et col empesé.",
      },
    ],
    palette: ['#6d6256', '#b06a3a', '#2b2620', '#c7b27a', '#1a1714'],
    images: { wide: parisWide, square: parisSquare, portrait: parisPortrait },
  },
  {
    slug: 'cretace-hell-creek',
    name: 'Crétacé · Hell Creek',
    era: 'Hell Creek · −66 Ma',
    tagline: 'Les derniers jours des géants',
    shortPitch:
      "Une plaine inondable subtropicale, lourde et fleurie. Au loin, un Tyrannosaurus rex traverse la brume entre les fougères arborescentes.",
    longPitch:
      "Formation de Hell Creek, fin du Crétacé supérieur, quelques milliers d'années avant l'impact. Loin des clichés de jungle, c'est une plaine inondable subtropicale, chaude et très humide, où les angiospermes — magnolias, lauriers, platanes — viennent à peine d'inventer la fleur. Depuis une plateforme d'observation temporellement isolée, vous croisez le superprédateur Tyrannosaurus rex, les troupeaux de Triceratops horridus et d'Edmontosaurus, et l'Ankylosaurus cuirassé. Aucune empreinte laissée, aucune ligne temporelle altérée.",
    priceFrom: 8.6e6,
    duration: '2 jours · biome scellé',
    group: '4 voyageurs maximum',
    accent: 'var(--color-cretace)',
    interests: ['nature', 'aventure', 'histoire'],
    highlights: [
      "Observation d'un T. rex en chasse depuis une plateforme blindée",
      'Troupeaux de Triceratops à la tombée du jour',
      "Botanique de l'aube des fleurs (magnolias, fougères, cycas)",
    ],
    details: [
      {
        title: 'Espèces observables',
        body: "Le biome classique par excellence : Tyrannosaurus rex, les grands herbivores Triceratops horridus et Edmontosaurus annectens, et l'Ankylosaurus magniventris cuirassé.",
      },
      {
        title: 'Paysage & végétation',
        body: "Une plaine inondable subtropicale — pas de jungle tropicale. L'explosion des angiospermes (lauriers, platanes, magnolias) se mêle aux fougères arborescentes, cycas, séquoias et cyprès chauves. Pas d'herbe : les graminées modernes n'existent pas encore.",
      },
      {
        title: 'Sécurité temporelle',
        body: "Plateforme d'observation blindée et bulle de stabilisation. Climat chaud et lourd, atmosphère dense : combinaison climatisée fournie. Distance de sécurité garantie par calibrage de retour automatique.",
      },
    ],
    palette: ['#3c4a30', '#5b7c4d', '#9aa777', '#23271a', '#7d6f4f'],
    images: { wide: cetaceWide, square: cetaceSquare, portrait: cetacePortrait },
  },
  {
    slug: 'florence-1504',
    name: 'Florence 1504',
    era: 'Florence · 1504',
    tagline: "L'âge d'or médicéen",
    shortPitch:
      "La Renaissance à son zénith : l'atelier de Michel-Ange achève le David tandis que Botticelli règne encore sur la grâce.",
    longPitch:
      "Florence, fin du Quattrocento. Sous l'ombre du dôme de Brunelleschi, la cité de pierre ocre vibre de la grâce de Botticelli et de l'audace du jeune Michel-Ange, dont le David vient d'être hissé devant le Palazzo Vecchio. Vous logez dans un palais aux murs de pietra forte, vêtu de velours brodés d'or et de soieries — le luxe se dit ici par le tissu, le bleu outremer de lapis-lazuli et le rouge kermès. Accès privé aux ateliers, aux ruelles étroites et aux vastes places où s'invente l'art moderne.",
    priceFrom: 4.9e6,
    duration: '4 jours · 3 nuits stabilisés',
    group: '6 voyageurs maximum',
    accent: 'var(--color-florence)',
    interests: ['art', 'architecture', 'elegance', 'histoire', 'gastronomie'],
    highlights: [
      "Visite privée de l'atelier de Michel-Ange (le David en cours)",
      'Contemplation des Botticelli avant le bûcher des vanités',
      'Banquet médicéen sous le dôme de Santa Maria del Fiore',
    ],
    details: [
      {
        title: 'Architecture florentine',
        body: "La pietra forte ocre-brun et la pietra serena grise dominent. Le dôme de brique de Santa Maria del Fiore (Brunelleschi) couronne la ville ; le Palazzo Vecchio et les ruelles sombres contrastent avec les vastes places.",
      },
      {
        title: 'Art & rencontres',
        body: "La grâce linéaire de La Naissance de Vénus et du Printemps de Botticelli, et l'étude anatomique brute du David, que Michel-Ange achève précisément en 1504. Accès organisé aux ateliers.",
      },
      {
        title: "Costumes d'époque",
        body: "L'ostentation par le tissu : velours brodés d'or, soieries, brocarts. Pourpoints et chausses pour ces messieurs ; cioppa ou giornea sur la gamurra, perles et tresses pour ces dames. Bleu outremer et rouge kermès : le luxe réservé aux rangs élevés.",
      },
    ],
    palette: ['#8a5a32', '#c69b54', '#2f4b8f', '#7a2630', '#cdbb96'],
    images: { wide: florenceWide, square: florenceSquare, portrait: florencePortrait },
  },
];

export const getDestination = (slug: string) =>
  destinations.find((d) => d.slug === slug);

/** Prix formaté façon « grand hôtel » (en millions d'euros). */
export const formatPrice = (value: number): string => {
  const millions = value / 1e6;
  const str = millions % 1 === 0 ? millions.toFixed(0) : millions.toFixed(1);
  return `${str} M €`;
};
