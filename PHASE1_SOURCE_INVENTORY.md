# Phase 1 — Inventaire des sources

Date de l’inventaire : 2026-12-13

## Périmètre et examen

Le dossier du projet contient huit PDF et aucun autre fichier source fourni. Les sept PDF d’ateliers constituent les sources de référence du cours. La feuille de route aide à organiser le contenu, mais ne remplace pas les ateliers.

J’ai extrait le texte consultable de chaque PDF, noté le nombre de pages physiques, examiné les pages de titre et de données sous forme d’images, et vérifié les titres de sections et les noms de fichiers de données. Les PDF contiennent du texte sélectionnable ; aucune source uniquement OCR ou illisible n’a été trouvée. Lors du rendu, le moteur PDF a signalé des polices d’affichage manquantes (« Symbol » et « ArialUnicode ») ; les pages riches en formules devront donc faire l’objet d’un examen visuel lors d’une prochaine passe de publication.

Total : **248 pages PDF** — 211 pages d’ateliers et 37 pages de feuille de route.

## Fichiers sources

| Source | Pages | Rôle et contenu | Début des principales sections (page PDF) |
|---|---:|---|---|
| `atelier-stats-python-r.pdf` | 29 | **Atelier 1 faisant autorité.** Description des données et échantillonnage : examen initial, types de variables, résumés catégoriels, tendance centrale et dispersion, quantiles, forme des distributions et valeurs aberrantes, relations, échantillonnage, calcul de taille d’échantillon, étude de cas et aide-mémoire. Contient du code Python et R, des observations, questions, exercices corrigés et sorties. | Examen des données p. 2 ; variables catégorielles p. 4 ; tendance centrale p. 6 ; dispersion p. 8 ; quantiles et forme p. 10 ; relations p. 13 ; échantillonnage p. 15 ; taille pour estimation p. 20 ; taille pour comparaison p. 22 ; cas p. 27 ; aide-mémoire p. 28. |
| `atelier-encodage-python-r.pdf` | 44 | **Atelier 2 faisant autorité.** Mise à l’échelle, transformations de distribution, discrétisation, encodage catégoriel, création de variables, séquencement sans fuite avec des pipelines, choix de méthode, étude de cas et aide-mémoire. L’inventaire d’ouverture décrit une quarantaine de techniques de transformation et d’encodage évaluées selon leur effet sur les modèles. Contient du code Python et R, des résultats attendus, des exercices et une annexe de pseudocode. | Mise à l’échelle p. 4 ; transformations p. 11 ; discrétisation p. 16 ; encodage catégoriel p. 20 ; création de variables p. 28 ; pipelines et fuites p. 33 ; choix et étude de cas p. 37 ; tâches du cas p. 38–39. |
| `atelier-manquantes-python-r.pdf` | 30 | **Atelier 3 faisant autorité.** Détection et mesure des valeurs manquantes, raisonnement MCAR/MAR/MNAR, suppression, imputation simple, lacunes temporelles, prévention des fuites, étude de cas et aide-mémoire. Exemples de clients et de ventes quotidiennes ; code Python et R, exercices, comparaisons avec des valeurs cachées connues et pseudocode. | Diagnostic p. 2 ; mécanismes p. 6 ; suppression p. 9 ; imputation simple p. 12 ; séries temporelles p. 18 ; fuites p. 23 ; cas p. 24–25 ; aide-mémoire p. 26. |
| `atelier-imputation-python-r.pdf` | 35 | **Atelier 4 faisant autorité.** Imputation avancée : préparation et évaluation, voisins proches, méthodes fondées sur des modèles, régression, bruit et PMM, arbres et forêts, équations chaînées/MICE, imputation multiple et règles de Rubin, EM et ACP itérative, sensibilité MNAR, choix de méthode, étude de cas et aide-mémoire. Contient des implémentations Python/R, résultats, exercices et pseudocode. | Préparation de l’évaluation p. 2 ; voisins p. 5 ; modèles p. 10 ; forêts et équations chaînées p. 15 ; imputation multiple et Rubin p. 18 ; EM/ACP p. 21 ; sensibilité et choix p. 24 ; cas p. 29–30 ; aide-mémoire p. 31. |
| `atelier-regression-python-r.pdf` | 23 | **Atelier 5 faisant autorité.** Références et métriques de régression, protocoles d’évaluation, régression linéaire, Ridge/Lasso, KNN, arbres de régression, MLP, bruit, sélection de variables, comparaison statistique, choix de méthode, étude de cas et annexe de pseudocode. Le cas porte sur l’intensité énergétique de bâtiments et fournit des cibles sans bruit cachées pour comparer les méthodes. | Références et métriques p. 3 ; protocole p. 4 ; régression linéaire p. 6 ; régularisation p. 8 ; KNN p. 9 ; arbre p. 10 ; MLP p. 11 ; bruit p. 12 ; sélection p. 13 ; tests p. 14 ; choix p. 15 ; cas p. 16–17. |
| `atelier-classification.pdf` | 25 | **Atelier 6 faisant autorité.** Classification du défaut de crédit, modèles de référence, protocole d’évaluation, métriques, seuils et coûts, Naive Bayes, KNN, arbres ID3/C4.5/CART, régression logistique et cotes, MLP, bruit, sélection de variables, rééchantillonnage et déséquilibre, comparaison de classifieurs, choix de méthode, cas de fraude et annexe de pseudocode. Contient des solutions Python/R, sorties et interprétations. | Données et référence p. 2 ; protocole p. 3 ; métriques p. 6 ; KNN p. 8 ; arbres p. 9 ; régression logistique p. 11 ; MLP et bruit p. 12 ; sélection p. 13 ; tests statistiques p. 14 ; choix et cas p. 16–18. |
| `atelier-clustering.pdf` | 25 | **Atelier 7 faisant autorité.** Regroupement non supervisé de clients, préparation des variables et distances, K-means, K-medoids/PAM et CLARA, méthodes hiérarchiques et dendrogrammes, DBSCAN, choix du nombre de groupes, validation interne/externe et stabilité, tests statistiques, bruit, sélection de variables, choix de méthode, étude de cas et annexe de pseudocode. Le document indique que les solutions comprennent du code Python/R et des figures ; les exercices principaux ne donnent pas de code dans leur énoncé. | Préparation p. 3 ; K-means p. 4 ; K-medoids p. 6 ; méthodes hiérarchiques et DBSCAN p. 7 ; nombre de groupes p. 9 ; validation p. 10 ; tests p. 12 ; bruit p. 14 ; sélection p. 15 ; choix et cas p. 16–18. |
| `Roadmap_Complete_KDD_Python_7_Ateliers_ENSAM_FINAL.pdf` | 37 | **Référence d’organisation ; ne remplace pas les ateliers comme source faisant autorité.** Ajoute une démarche KDD ordonnée, des statistiques descriptives et l’échantillonnage, des transformations et encodages, le traitement simple et avancé des valeurs manquantes, des protocoles d’évaluation, les branches régression/classification/clustering, la comparaison statistique, des pipelines réutilisables, l’interprétation, une liste de contrôle, un guide des bibliothèques Python, des références et des annexes. Document orienté Python qui présente les exemples comme des schémas à adapter au jeu de données étudié. | Définition du projet p. 3 ; statistiques p. 4 ; transformations p. 7 ; valeurs manquantes p. 10 ; imputation avancée p. 12 ; validation p. 15 ; régression p. 16 ; classification p. 19 ; clustering p. 22 ; tests statistiques p. 25 ; pipelines complets p. 26 ; interprétation et liste de contrôle p. 28 ; références p. 29. |

## Correspondance entre les thèmes et le paquet demandé

| Partie demandée | Sources principales | Constat de l’inventaire |
|---|---|---|
| Partie 0 — démarche KDD complète | Feuille de route, notamment définition du projet et pipelines réutilisables (p. 3, 26–27) ; méthodes des Ateliers 1 à 7 | Aucun atelier ne couvre seul toute la démarche. La présenter comme une synthèse des sept ateliers et utiliser la feuille de route pour l’organisation, pas pour attribuer les affirmations du cours. |
| Partie 1 — statistiques et échantillonnage | Atelier 1 (p. 2–26) | Couverture directe : résumés descriptifs, forme des distributions, relations, échantillonnage, calcul de taille et exercices de comparaison. |
| Partie 2 — transformations et encodage | Atelier 2 (p. 4–36) | Couverture directe : mise à l’échelle, transformations, discrétisation, encodages, création de variables et pipelines qui évitent les fuites. La matrice de traçabilité détaille les attributions par méthode. |
| Partie 3 — valeurs manquantes | Atelier 3 (p. 2–23) | Couverture directe : diagnostic, MCAR/MAR/MNAR, suppression, imputation simple, séries temporelles et prévention des fuites. |
| Partie 4 — imputation avancée | Atelier 4 (p. 2–28) | Couverture directe : voisins, méthodes par modèles, PMM, forêts, équations chaînées, règles de Rubin, EM/ACP et sensibilité MNAR. |
| Partie 5 — régression | Atelier 5 (p. 3–15) | Couverture directe : références, régression linéaire, régularisation, KNN, arbres, MLP, sélection, évaluation et comparaisons. |
| Partie 6 — classification | Atelier 6 (p. 2–15) | Couverture directe : familles de modèles, métriques, seuils et coûts, déséquilibre, sélection et comparaison des classifieurs. |
| Partie 7 — clustering | Atelier 7 (p. 3–16) | Couverture directe : K-means, PAM/CLARA, clustering hiérarchique, DBSCAN, choix du nombre de groupes, validation, stabilité et sélection de variables. |
| Partie 8 — validation et comparaison statistique | Ateliers 5 à 7 ; chapitres évaluation et tests de la feuille de route (p. 15, 25) | La couverture est répartie entre les ateliers supervisés et non supervisés. La feuille de route propose une vue d’ensemble des protocoles. Vérifier les sources page par page avant d’attribuer les méthodes de partitionnement et les tests particuliers. |
| Partie 9 — projet Python de bout en bout | Cas finaux des ateliers ; pipelines réutilisables de la feuille de route (p. 26–27) | Les études de cas existent, mais leurs entrées CSV manquent. L’exemple exécutable du paquet doit utiliser un jeu de données local généré ou inclus et être identifié comme complément, pas comme exercice d’atelier reproduit. |

## Documents complémentaires mentionnés mais absents

Le dossier ne contient **aucun jeu de données CSV, script Python/R, archive ZIP, feuille d’exercices autonome, fichier de corrigé séparé, notes ou cartes de révision de classification**. Certains PDF comprennent leur propre code, corrigés, résultats, exercices ou pseudocode, mais les fichiers de données qu’ils attendent ne figurent pas dans le dossier.

Les PDF d’ateliers renvoient aux jeux de données complémentaires suivants :

- Atelier 1 : `clients.csv`, `commandes.csv`.
- Atelier 2 : `clients-banque.csv`, `cas-reservations.csv`.
- Atelier 3 : `clients-manquants.csv`, `clients-complet.csv`, `ventes-manquantes.csv`, `ventes-complet.csv`, `cas-meteo.csv`, `cas-meteo-complet.csv`.
- Atelier 4 : `clients-manquants.csv`, `clients-complet.csv`, `cas-imputation-manquants.csv`, `cas-imputation-complet.csv`.
- Atelier 5 : `batiments.csv`, `batiments-verite.csv`, `partitions.csv`, `variables-bruit.csv`, `sans-lien.csv`, `logements.csv`.
- Atelier 6 : `credits-banque.csv`, `sinistres-assureur.csv`.
- Atelier 7 : `clients-enseigne.csv`, `segments-verite.csv`, `nouveaux-clients.csv`, `clients-national.csv`, `sans-structure.csv`, `compteurs.csv`, `compteurs-verite.csv`.

Ces données ne sont pas disponibles pour vérifier les sorties exactes des ateliers ni reproduire les cas d’origine. Conserver cette limite visible ; utiliser un nouveau jeu local reproductible uniquement pour l’exemple indépendant de bout en bout du paquet.

## État de la phase 1

- Les huit PDF fournis ont été examinés ; aucun PDF cité ne manque.
- Les PDF d’ateliers font autorité pour le contenu ; la feuille de route sert à organiser le matériel.
- Les points d’entrée des pages sources sont consignés ci-dessus pour faciliter la future matrice de traçabilité entre notions et pages.
- Les données complémentaires et les documents non PDF énumérés ci-dessus sont absents du dossier.
- Aucun chapitre de cours ni contenu de site n’a été rédigé durant cette phase.
