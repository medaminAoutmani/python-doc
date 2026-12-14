# Guide d’utilisation hors ligne

## Édition hors ligne principale

L’édition hors ligne recommandée est l’archive autonome `dist/data-science-exam-guide-offline.zip`.

1. Décompressez l’archive ZIP.
2. Ouvrez `index.html` par un double-clic.

Python, pip, un terminal, une installation, un serveur local, Node.js et une connexion Internet ne sont pas nécessaires. Les données de recherche, les styles, les scripts, les formules, les schémas et tous les chapitres sont intégrés au fichier HTML. Si le navigateur ne permet pas l’accès au presse-papiers pour un fichier local, le bouton de copie sélectionne le code.

## Paquet Python facultatif

Le wheel Python contient également un site de documentation statique. Le lanceur sert les fichiers depuis `127.0.0.1` à l’aide de la bibliothèque standard. Il ouvre un onglet de navigateur à une adresse HTTP locale et s’arrête proprement avec `Ctrl+C`.

Le wheel installé comprend le site statique complet : structure HTML, styles, scripts, contenu des chapitres et index de recherche. Le lanceur Python sert ces fichiers depuis `127.0.0.1` à l’aide de la bibliothèque standard. Il ouvre un onglet de navigateur à une adresse HTTP locale et s’arrête proprement avec `Ctrl+C`.

L’édition autonome et celle du paquet n’ont besoin ni de CDN, ni de polices en ligne, ni de recherche externe, ni d’images distantes, ni d’accès à une API. La préférence de thème est enregistrée localement dans le navigateur si le stockage est disponible ; le bouton fonctionne aussi si le stockage est bloqué.

## Lancement

```powershell
data-science-guide
```

Avec le lanceur du paquet facultatif, appuyez sur `/` pour placer le curseur dans la recherche locale. La navigation, les liens vers les chapitres, la table des matières, les boutons de copie du code, le changement de thème et la recherche fonctionnent dans le navigateur local.

## Vérifier l’emplacement du paquet

```powershell
data-science-guide-path
```

Cette commande affiche le répertoire de documentation installé. L’archive portable n’utilise ni ce lanceur ni ce répertoire.

## Fonctions nécessitant Internet

Aucune fonction de la documentation installée ne devrait nécessiter Internet. Une connexion est nécessaire uniquement pour installer le paquet depuis PyPI ou télécharger une version depuis GitHub. Une fois installé, le guide fonctionne sans réseau.
