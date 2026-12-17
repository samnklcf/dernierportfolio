# Site Samuel NKENKE EYEBE — samuelnkenkeeyebe.online

Site statique : HTML, CSS, Tailwind (CDN), icônes Lucide. Aucun build requis.

## Structure
- `index.html` : page unique (SEO, JSON-LD, toutes les sections)
- `css/style.css`, `js/main.js` : styles et interactions
- `assets/img/` : portrait (jpg + webp), image de partage OG, icônes
- `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest`, `404.html`
- `nginx.conf.example` : configuration serveur (HTTPS, redirection www, cache)

## Déploiement (VPS Nginx)
1. Copier le contenu du dossier dans `/var/www/samuelnkenkeeyebe.online/`
2. Pointer le DNS (enregistrement A) de `samuelnkenkeeyebe.online` et `www` vers l'IP du VPS
3. Reprendre `nginx.conf.example`, puis `sudo certbot --nginx -d samuelnkenkeeyebe.online -d www.samuelnkenkeeyebe.online`

## Ajouter un projet
Dans `index.html`, section `#projets` : copier un bloc `<article class="reveal card ...">`, remplacer le `<div class="project-slot">` par
`<img src="/assets/img/projets/mon-projet.webp" alt="..." width="1600" height="1000" loading="lazy">`,
puis modifier titre, description, tags et lien. Les deux emplacements "Nouveau projet" sont prévus pour ça.

## SEO : ce qui est en place
Title et description optimisés, canonical, hreflang, Open Graph et Twitter Cards, balises géo (Libreville),
JSON-LD (WebSite, ProfilePage, Person, Organization, ImageObject, FAQPage), sitemap avec image, robots.txt,
llms.txt pour les assistants IA, HTML sémantique avec un seul h1, image hero préchargée, WebP, polices préconnectées.

## À faire après la mise en ligne (ce qui fait vraiment monter dans Google)
1. Ajouter le site dans Google Search Console (propriété "Domaine"), soumettre `sitemap.xml`, demander l'indexation
2. Faire de même dans Bing Webmaster Tools
3. Mettre `https://samuelnkenkeeyebe.online` dans le profil LinkedIn, sur alissaia.com, schools.alissa-ia.ga et tous vos autres sites (liens entrants)
4. Obtenir des mentions et liens de presse, de l'OIF, de CNMAG, de Station F et de partenaires
5. Ajouter régulièrement du contenu (articles sur l'IA au Gabon) : une seule page limite le nombre de requêtes visées
6. Vérifier les performances sur PageSpeed Insights

Remarque : personne ne peut garantir la première place. Le site est techniquement prêt, mais le classement dépend aussi des liens entrants, du contenu et de la concurrence.

## Tailwind compilé (optionnel, plus rapide)
Le CDN Tailwind convient pour démarrer. Pour de meilleures performances : `npm i -D tailwindcss`, reprendre la config
du `<script>` dans `tailwind.config.js` (couleurs royal/ink/mist, polices Manrope/Inter), puis générer un CSS minifié
et retirer le script CDN.
