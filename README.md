# Agent 101

Présentation en français faite avec React et Reveal.js. Les diapositives suivent le fil fourni, une idée par slide, avec des puces simples. Les notes gardent les repères et le fil oral. Les emplacements d’images sont des placeholders en attendant les liens.

## Démarrer

```sh
pnpm install
pnpm dev
```

Ouvrir <http://localhost:5173>, naviguer avec les flèches et appuyer sur `S` pour afficher les notes du présentateur.

## Modifier le contenu

Le contenu est dans [`src/slides.json`](src/slides.json). Chaque diapositive a un titre, une liste de puces, des notes et un côté réservé à l’image. Pour ajouter un lien plus tard, renseigner `visual`; `visualSide` choisit le côté et `visualAlt` décrit l’image. Le rendu React est dans [`src/slides.tsx`](src/slides.tsx). Le thème standard de Reveal.js est conservé; le CSS ne fait que placer le texte et le placeholder à gauche ou à droite.

## Vérifier et compiler

```sh
pnpm exec tsc --noEmit
pnpm build
pnpm preview
```

Pour exporter en PDF, ouvrir la présentation dans Chromium avec `?print-pdf`, puis l’imprimer.
