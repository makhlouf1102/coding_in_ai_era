---
theme: default
title: Le développeur évolue.
info: |
  Une conférence de 25 minutes sur la façon de retrouver du plaisir à développer avec les agents IA.
  Trame issue du document fourni par Mak. Présentation réalisée avec Slidev.
duration: 25min
drawings:
  persist: false
---

# Le développeur évolue.

Comment retrouver du plaisir à développer avec les agents IA.

Mak · 25 minutes

<!--
Ouverture : demander à la salle qui utilise déjà un assistant ou un agent dans son travail. Partir de leurs réponses, puis poser la question centrale : comment garder la main et le plaisir de construire ?
La présentation suit la trame fournie. Confirmer les éléments biographiques avant la scène.
-->

---

# Mak

Génie logiciel et développement d’applications

- Étudiant en génie logiciel (LOG)
- Diplômé en développement d’applications
- Membre du Lan ETS
- Employé à temps partiel chez Botpress

<!--
Présentation personnelle courte. Les informations viennent du document fourni : ajuste le statut et les affiliations si elles ont changé.
-->

---

# Pourquoi en parler ?

- On ne sait pas toujours comment s’en servir.
- On passe parfois plus de temps à vérifier qu’à créer.
- Le plaisir de coder peut s’effacer.

Objectif : mieux comprendre ces outils et retrouver du plaisir à développer.

<!--
Nommer les trois tensions sans présumer qu’elles touchent tout le monde dans la salle. Présenter le fil conducteur : mieux comprendre les outils pour retrouver de l’autonomie et du plaisir.
-->

---

# La cuisine maison garde sa place

Les restaurants existent. La cuisine maison garde sa place.

- L’IA transforme notre façon de travailler.
- Le développement peut devenir davantage une activité de conception et de création.
- Apprendre à travailler avec ces outils fait partie du métier.

<!--
L’analogie ne dit pas que chaque personne doit cuisiner ni que l’IA est toujours utile. Elle montre qu’un outil nouveau ne retire pas la valeur d’une pratique que l’on choisit de garder.
Transition : comment retrouver du plaisir quand on passe son temps à déléguer, puis à vérifier ?
-->

---

# Quelques mots pour parler de la même chose

- **LLM** — Modèle qui prédit et génère des tokens à partir du contexte.
- **Agent** — LLM qui utilise des outils et répète des actions pour atteindre un objectif.
- **Harness** — Environnement qui orchestre le modèle, les outils et les contraintes.
- **MCP** — Protocole pour connecter l’agent à des outils et à des sources de données.
- **Skill** — Instructions réutilisables qui décrivent un workflow et ses critères de réussite.

<!--
Garder les définitions courtes. Un LLM génère des tokens en fonction du contexte; un agent ajoute une boucle d’action avec des outils. Le harness désigne ici l’environnement d’exécution et ses règles.
-->

---

# Un agent travaille par boucles

- **Départ :** objectif utilisateur
- **Boucle du LLM :**
  1. Interpréter le contexte
  2. Choisir un outil
  3. Vérifier le résultat
- **Outils :** code, terminal, MCP et skills
- **Résultat :** réponse à examiner

Une action peut relancer la boucle jusqu’à ce que l’agent juge l’objectif atteint.

<!--
Expliquer que le modèle ne « pense » pas comme une personne. Il choisit une prochaine action selon le contexte, appelle éventuellement un outil, puis utilise le résultat pour décider de la suite. La vérification humaine reste nécessaire selon l’enjeu.
-->

---

# La vitesse amplifie les bons réflexes et les erreurs

Une boucle de rétroaction courte détecte les problèmes avant le commit.

1. **Écrire** — l’agent modifie le code.
2. **Vérifier** — les contrôles locaux s’exécutent.
3. **Commit** — le changement est validé.

Une vérification qui arrive seulement dans la CI coûte plus cher à corriger.

<!--
Le problème n’est pas la vitesse de génération en soi. C’est le délai avant de découvrir qu’une hypothèse était fausse. La CI reste utile, mais l’équipe peut déplacer des contrôles rapides vers l’ordinateur du développeur.
-->

---

# Le typage statique rend les hypothèses visibles

Le vérificateur peut signaler une incompatibilité avant l’exécution.

Outils : TypeScript, mypy, ty et Pyrefly.

```ts
type Article = { prix: number }
const article: Article = {
  prix: "12.99"
}
```

Erreur de type : une chaîne est reçue alors qu’un nombre est attendu.

<!--
Démonstration suggérée : donner à une propriété numérique une chaîne de caractères. Montrer le diagnostic de l’éditeur ou du compilateur avant toute exécution. Les outils cités sont des exemples, à choisir selon la stack du projet.
-->

---

# Un contrat d’API enlève à l’agent le besoin de deviner

Le schéma décrit la forme des échanges avant que le code client soit écrit.

1. **OpenAPI** — décrit les routes, les entrées et les réponses.
2. **Client typé** — généré depuis le contrat.
3. **Appel vérifié** — les erreurs sont visibles à la compilation.

Dans l’écosystème TypeScript, tRPC partage les types entre client et serveur.

<!--
Expliquer le bénéfice pratique : la réponse et les paramètres sont documentés et typés. OpenAPI est utile au-delà de TypeScript; tRPC vise des applications TypeScript de bout en bout. Ne pas suggérer qu’un contrat prouve à lui seul que le comportement métier est correct.
-->

---

# Le linter automatise les vérifications répétitives

Avant :

```python
if user == None:
    return "absent"
```

Après :

```python
if user is None:
    return "absent"
```

E711 signale la comparaison à `None`. Ruff aide à repérer et corriger cette règle.

Outils : Ruff pour Python, Oxlint pour JavaScript et TypeScript.

<!--
Ruff documente E711 pour les comparaisons à None qui n’utilisent pas is. Préciser que les règles peuvent avoir des exceptions et que le linter ne remplace ni tests ni revue de code.
-->

---

# Les hooks font tourner les contrôles au bon moment

Un commit peut s’arrêter si une règle locale échoue. Lefthook gère les hooks Git.

1. **Agent** — modifie le code.
2. **Hook local** — vérifie les types, le lint et des tests ciblés.
3. **Commit** — passe si les contrôles réussissent.
4. **CI** — lance la suite complète et les garde-fous partagés.

La CI garde les contrôles partagés et complets.

<!--
Lefthook peut lancer des commandes au moment du pre-commit. Garder les contrôles locaux courts et pertinents, puis laisser la CI vérifier les règles communes et les scénarios plus complets.
-->

---

# Le natif simplifie les tests

Les composants accessibles donnent aux personnes et aux outils des comportements connus.

- Tab : déplacer le focus
- Entrée : ouvrir
- Flèches : choisir

Exemple natif :

```html
<label for="pays">Pays</label>
<select id="pays" name="pays">
  <option>Canada</option>
  <option>France</option>
</select>
```

Nom accessible, clavier et tests plus simples.

<!--
Démonstration suggérée : comparer un select natif à un menu construit avec des divs cliquables. Vérifier le nom accessible, le focus et la navigation clavier. Si tu présentes un outil UI de Vercel, montrer un cas concret plutôt qu’une capture décorative.
-->

---

# Donner une carte de la codebase

Un agent qui trouve vite les bonnes frontières fait moins de recherches à l’aveugle.

Question : « Où se valide une commande ? »

- `routes/orders` — entrée HTTP
- `services/checkout` — règles métier
- `schemas/order` — types et validation
- `tests/checkout` — comportement attendu

Index, dépendances et documentation du projet complètent la carte.

<!--
Remplacer le parcours générique par les vrais fichiers du projet si une démonstration est prévue. Le but est de montrer comment une carte de dépendances, l’indexation et la documentation réduisent les recherches inutiles.
-->

---

# Le contexte disponible change la qualité du travail

Un agent peut récupérer lui-même l’information qu’on l’autorise à consulter.

MCP peut connecter l’agent à :

- la documentation
- les tickets
- les outils de développement

Accès limité : connecter seulement les ressources nécessaires à la tâche.

<!--
Le guide officiel Slidev illustre bien le principe : son serveur MCP permet à un agent compatible d’inspecter, modifier, réordonner et parcourir des diapositives. Source : https://sli.dev/guide/work-with-ai
-->

---

# Une skill garde la méthode en mémoire

Les règles, les étapes et la définition du travail terminé deviennent réutilisables.

Slidev publie un skill officiel pour ses conventions et fonctionnalités.

```yaml
name: corriger-un-lint
objectif: petit diff vérifiable
01  Lire la règle et le contexte
02  Corriger la cause locale
03  Lancer les contrôles ciblés
Réussite : lint propre, tests ciblés ok
```

Installation : `npx skills add slidevjs/slidev`

<!--
Le guide Slidev décrit les skills comme des instructions qui aident l’agent à comprendre sa syntaxe et ses bonnes pratiques. La commande d’installation affichée vient de la documentation officielle : https://sli.dev/guide/work-with-ai
-->

---

# Combien ça coûte vraiment ?

Le coût total inclut plus que l’abonnement.

- Abonnement
- Matériel
- Électricité
- Maintenance

Coût total : argent et temps.

Le modèle utile atteint la qualité nécessaire à un coût total acceptable.

<!--
Le document source mentionne une dépense personnelle de 30 à 40 $ CAD par mois, à confirmer. Vérifier les relevés récents avant de citer ce montant à l’oral. Comparer l’abonnement avec le matériel, l’électricité, la maintenance et le temps consacré.
-->

---

# Les outils changent. La méthode gagne à rester adaptable.

- **Aujourd’hui — modèles :** qualité et limites connues.
- **Bientôt — outils :** nouvelles capacités.
- **Plus tard — coûts :** nouvel équilibre.

Les bons choix évoluent avec les outils et les usages.

<!--
Insister sur la durée de vie courte des comparaisons de modèles, de prix et de produits. Les pratiques solides sont celles qui restent utiles malgré les changements : expliciter les attentes, réduire la boucle de rétroaction, vérifier.
-->

---

# Il choisit ce qui mérite son attention

Le développeur évolue.

- Comprendre ses outils.
- Construire un environnement fiable.
- Garder la main sur la création.

Merci. Questions ?

<!--
Conclusion en trois points : comprendre les outils au lieu de les utiliser à l’aveugle; empêcher certaines erreurs avant le commit; garder du temps pour concevoir et créer.
Dernière phrase : « Coder reste une pratique créative. Choisissons ce qui mérite notre attention. »
Répartition prévue : introduction 4 min, concepts 3 min, environnement 9 min, outils et contexte 6 min, coûts et conclusion 3 min.
-->
