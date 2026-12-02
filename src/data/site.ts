export const site = {
  name: 'Lunira',
  tagline: 'Tout ira mieux',
  description:
    'Lunira, la culotte menstruelle malgache. Douce, absorbante et lavable, elle t’accompagne pendant tes règles, du matin jusqu’à la nuit. Commande ta culotte à Madagascar.',
  founder: 'Josceline Andriamiarintsoa',
  phoneDisplay: '038 60 494 49',
  phoneHref: 'tel:+261386049449',
  email: 'lunira.mada@gmail.com',
  facebook: 'https://www.facebook.com/lunira.mada',
  facebookHandle: 'lunira.mada',
  messenger: 'https://m.me/lunira.mada',
  locale: 'fr_FR',
};

/** Préfixe un chemin interne avec le chemin de base du site (ex. /lunira sur GitHub Pages). */
export function link(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}

export const nav = [
  { label: 'Accueil', href: '/' },
  { label: 'Collection', href: '/collection' },
  { label: 'Notre histoire', href: '/#histoire' },
  { label: 'Questions', href: '/#questions' },
];

export function formatPrice(value: number) {
  return `Ar ${value.toLocaleString('fr-FR').replace(/ | /g, ' ')}`;
}

/** Lien mailto prérempli pour une commande. */
export function orderMailto(model?: string, size?: string, qty = 1) {
  const subject = model ? `Commande Lunira — ${model}` : 'Commande Lunira';
  const lines = [
    'Bonjour Lunira,',
    '',
    model
      ? `Je souhaite commander ${qty} culotte${qty > 1 ? 's' : ''} ${model}${size ? `, taille ${size}` : ''}.`
      : 'Je souhaite commander une culotte menstruelle Lunira.',
    '',
    'Mon nom :',
    'Ma ville / mon quartier :',
    'Mon numéro de téléphone :',
    '',
    'Merci !',
  ];
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}
