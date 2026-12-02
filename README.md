# Lunira — site vitrine

Site Astro + Tailwind CSS de Lunira, culottes menstruelles malgaches.

## Lancer en local

```bash
export PATH="$HOME/.local/node/bin:$PATH"   # Node installé dans ~/.local/node
npm install
npm run dev        # http://localhost:4321
```

`npm run build` génère le site statique dans `dist/`.

## Où modifier quoi

- Coordonnées, réseaux, e-mail : `src/data/site.ts`
- Modèles, prix, textes, photos : `src/data/products.ts`
- Couleurs et typographies : `src/styles/global.css`
- Nom de domaine (SEO, sitemap) : `astro.config.mjs` et `public/robots.txt`

## Typographies

La charte prévoit **Rolive** (titres) et **Aeonik** (texte). Ce sont des polices sous licence :
le site utilise en attendant Italiana et Manrope, très proches. Une fois les licences achetées,
déposez les fichiers `.woff2` dans `public/fonts/` et déclarez-les avec `@font-face` en haut de
`global.css` : les noms « Rolive » et « Aeonik » sont déjà en tête de la pile de polices.
