import type { ImageMetadata } from 'astro';

import cyceliaSilhouette from '../assets/photos/cycelia-silhouette.jpg';
import cyceliaPortrait from '../assets/photos/cycelia-portrait.png';
import cyceliaLumiere from '../assets/photos/cycelia-lumiere.jpg';
import cyceliaFlatlay from '../assets/photos/cycelia-flatlay.png';
import cyceliaDetail from '../assets/photos/cycelia-detail.png';
import cyceliaNuage from '../assets/photos/cycelia-nuage.jpg';
import moonyaTrio from '../assets/photos/moonya-trio.jpg';
import moonyaCadeau from '../assets/photos/moonya-cadeau.jpg';
import moonyaMatin from '../assets/photos/moonya-matin.jpg';
import nyaraFace from '../assets/photos/nyara-face.jpg';
import nyaraPortrait from '../assets/photos/nyara-portrait.jpg';
import nyaraLecture from '../assets/photos/nyara-lecture.jpg';

export type Flow = 'leger' | 'abondant';

export interface Product {
  slug: string;
  name: string;
  type: string;
  flow: Flow;
  flowLabel: string;
  price: number;
  kicker: string;
  headline: string;
  lede: string;
  story: string[];
  moments: string[];
  cut: string;
  images: { src: ImageMetadata; alt: string }[];
}

export const sizes = ['XS', 'S', 'M', 'L', 'XL'];

export const products: Product[] = [
  {
    slug: 'cycelia',
    name: 'Cycélia',
    type: 'Culotte menstruelle',
    flow: 'leger',
    flowLabel: 'Léger à moyen',
    price: 45000,
    kicker: 'Le quotidien, en légèreté',
    headline: 'Celle qu’on oublie qu’on porte.',
    lede: 'Une coupe échancrée, une ceinture en tulle transparent, une sensation de seconde peau. Cycélia est faite pour les jours ordinaires, et pour qu’ils le restent.',
    story: [
      'Il y a des jours où l’on a simplement envie que rien ne change. Aller au bureau, enchaîner les rendez-vous, rentrer tard. Sans compter les heures, sans chercher des toilettes, sans y penser.',
      'Cycélia a été dessinée pour ces jours-là. Sa ceinture en tulle épouse la taille sans marquer. Sa coupe dégage la jambe. Et son fond absorbant travaille en silence, du matin au soir.',
    ],
    moments: ['Début et fin de cycle', 'Flux léger à moyen', 'Journée au bureau', 'En complément d’une cup'],
    cut: 'Coupe échancrée, ceinture en tulle',
    images: [
      { src: cyceliaSilhouette, alt: 'Culotte menstruelle Cycélia noire à ceinture en tulle, portée de profil' },
      { src: cyceliaPortrait, alt: 'Femme souriante portant la culotte menstruelle Cycélia avec un t-shirt blanc' },
      { src: cyceliaFlatlay, alt: 'Culotte Cycélia posée à plat sur un plaid crème, bougie et eucalyptus' },
      { src: cyceliaLumiere, alt: 'Femme portant Cycélia dans la lumière douce d’une fenêtre' },
      { src: cyceliaNuage, alt: 'Culotte menstruelle Cycélia posée sur un nuage de coton' },
      { src: cyceliaDetail, alt: 'Détail de la ceinture en tulle de la culotte Cycélia' },
    ],
  },
  {
    slug: 'moonya',
    name: 'Moonya',
    type: 'Culotte menstruelle',
    flow: 'leger',
    flowLabel: 'Léger à moyen',
    price: 45000,
    kicker: 'La douceur de la dentelle',
    headline: 'Parce que tu restes belle, aussi ces jours-là.',
    lede: 'Une ceinture en dentelle ajourée, une taille juste assez haute, un tombé parfait. Moonya prouve que protection et féminité vont très bien ensemble.',
    story: [
      'Pendant longtemps, on nous a fait croire que les règles rimaient avec vieux sous-vêtements et serviettes qui crissent. Comme s’il fallait mettre sa féminité entre parenthèses quelques jours par mois.',
      'Moonya, c’est notre réponse. Une dentelle délicate, une coupe qui enveloppe, et sous cette élégance, une protection fiable qui te laisse vivre ta journée comme tu l’entends.',
    ],
    moments: ['Flux léger à moyen', 'Les jours où tu veux te sentir belle', 'Un rendez-vous, une sortie', 'Un cadeau qui a du sens'],
    cut: 'Taille mi-haute, ceinture en dentelle',
    images: [
      { src: moonyaTrio, alt: 'Trois femmes de dos portant la culotte menstruelle Moonya à dentelle' },
      { src: moonyaCadeau, alt: 'Culotte Moonya en dentelle tenue au-dessus d’un sac cadeau Lunira bordeaux' },
      { src: moonyaMatin, alt: 'Femme détendue au réveil, assise sur un lit, portant une culotte menstruelle Lunira' },
    ],
  },
  {
    slug: 'nyara',
    name: 'Nyara',
    type: 'Culotte menstruelle',
    flow: 'abondant',
    flowLabel: 'Abondant et nuit',
    price: 55000,
    kicker: 'Pour les nuits paisibles',
    headline: 'Dors. On s’occupe du reste.',
    lede: 'Une forme shorty couvrante, une ceinture large et souple, une zone absorbante étendue de l’avant à l’arrière. Nyara est la plus protectrice de la collection.',
    story: [
      'Se réveiller à 3 heures du matin, vérifier les draps, ne plus oser bouger. Beaucoup d’entre nous connaissent ces nuits-là par cœur.',
      'Nyara a été pensée pour les y faire oublier. Sa forme shorty enveloppe les hanches, sa ceinture ne serre pas, et sa zone absorbante remonte assez haut pour que tu dormes sur le côté, sur le dos, comme tu veux.',
    ],
    moments: ['Flux abondant', 'La nuit', 'Les premiers jours du cycle', 'Le sport et les longues journées'],
    cut: 'Forme shorty, ceinture large',
    images: [
      { src: nyaraFace, alt: 'Culotte menstruelle shorty Nyara noire portée avec un débardeur blanc' },
      { src: nyaraPortrait, alt: 'Femme portant le shorty menstruel Nyara, pull crème relevé' },
      { src: nyaraLecture, alt: 'Femme allongée sur son lit en train de lire, portant une culotte menstruelle Lunira' },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
