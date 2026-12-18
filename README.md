# CV light

CV allégé pour une recherche de stage de 2 mois (22/02/2027 → 16/04/2027), pensé pour des artisans, commerçants et micro-entrepreneurs de la métropole lilloise : une page sans jargon, qui explique ce que je propose et comment ça se passe.

**Page en ligne : https://anthonycc-g.github.io/cv-light/**

![Aperçu de la page](assets/images/cv_light.png)

## L'idée

Un téléphone et un ordinateur portable dessinés côte à côte : le téléphone sert de menu (Parcours, Stage, Projets, Idées, Maps, LinkedIn, Stop Spam, FAQ), l'ordinateur affiche le contenu de l'appli touchée. Sur mobile, la page passe en une colonne de cartes.

Le visiteur clique, déplie, découvre. Chaque terme technique est expliqué par un exemple du quotidien d'un commerçant.

## Choix techniques

- HTML, CSS et JavaScript simples, sans framework ni dépendance : une seule page qui affiche et masque du contenu, un framework serait disproportionné.
- Page légère (quelques centaines de Ko, vidéos comprises), lisible sur un vieux téléphone.
- Hébergement sur GitHub Pages, sans cookie ni statistiques.
- Responsive : version ordinateur au-dessus de 1000 px, version mobile en dessous.
- Accessibilité : prise en compte de « réduire les animations » (vidéos sans lecture automatique, contrôles visibles).

## Structure

```
index.html            page principale
mentions-legales.html mentions légales
style.css             styles
script.js             comportement (menu, applis, conversation, FAQ, maquettes)
assets/               CV et questionnaire en PDF, images, vidéos des projets
```

## Contact

- Mail : Anthonycandidature@protonmail.com
- LinkedIn : https://www.linkedin.com/in/anthonycatancavery
- GitHub : https://github.com/AnthonyCC-G

Pour le CV technique : https://anthonycc-g.github.io/CV-interactif/
