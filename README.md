# Agent 101

Présentation en français faite avec React et Reveal.js. Les diapositives suivent le fil fourni, une idée par slide, avec des puces simples. Les notes gardent les repères et le fil oral. Les illustrations, logos et schémas sont embarqués localement pour fonctionner hors ligne.

## Démarrer

```sh
pnpm install
pnpm dev
```

Ouvrir <http://localhost:5173>, naviguer avec les flèches et appuyer sur `S` pour afficher les notes du présentateur.

## Modifier le contenu

Le contenu est dans [`src/slides.json`](src/slides.json). Chaque diapositive a un titre, une liste de puces, des notes et un côté réservé au visuel. `visual` pointe vers une illustration, `visuals` liste des logos et `diagram` contient une définition Mermaid. `visualSide` choisit le côté et `visualAlt` décrit le visuel. Les images sont dans `public/visuals/`; les sources des logos sont dans [`public/visuals/tools/SOURCES.md`](public/visuals/tools/SOURCES.md). Le rendu React est dans [`src/slides.tsx`](src/slides.tsx). Le thème standard de Reveal.js est conservé; le CSS ne fait que placer le texte et le visuel à gauche ou à droite.

## Vérifier et compiler

```sh
pnpm exec tsc --noEmit
pnpm build
pnpm preview
```

Pour exporter en PDF, ouvrir la présentation dans Chromium avec `?print-pdf`, puis l’imprimer.
