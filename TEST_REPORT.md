# Rapport de vérification — data-science-exam-guide 0.1.0

Date : 2026-12-14  
État : la compilation statique hors ligne, la structure ZIP et les contrôles du paquet ont réussi. La révision du contenu ajoute des exemples autonomes utilisant des bibliothèques publiques et supprime les imports de fonctions privées dans le code pédagogique. Les 118 blocs Python s’exécutent dans des espaces de noms vierges ; 188 des 192 méthodes satisfont aux critères de couverture et 4 restent incomplètes. La vérification directe dans un navigateur via `file://` reste bloquée. Ces résultats ne constituent pas une déclaration de préparation à la publication.

## Environnement

- Windows ; CPython 3.14.3 et Node.js 24.18.0.
- L’environnement Python de base comprend NumPy, pandas, SciPy, statsmodels et Matplotlib. Un environnement temporaire limité à l’espace de travail, `.qa-venv`, ajoute scikit-learn 1.10.0 pour la validation ; ces paquets ne sont pas des dépendances d’exécution du HTML hors ligne ni du lanceur de documentation.
- Microsoft Edge 159 et Google Chrome sont présents. Le pont de contrôle du navigateur n’a proposé aucune application ni surface de navigateur ; le canal d’automatisation de l’interface Windows était indisponible.

## Contrôles de compilation et de paquetage

- `node --check` a réussi pour les modules de contenu et le générateur du site autonome.
- `node tools/build_site.mjs` a généré 31 routes consultables, dont deux parcours de projets synthétiques et des pages de référence intégrées sur les sources et la couverture.
- `dist/offline/index.html` est un fichier HTML unique de 845 546 octets qui intègre CSS, JavaScript, données de pages et de recherche, formules et schémas. Le générateur rejette les blocs de données manquants, URL externes, fichiers locaux liés, appels à `fetch()` ou `XMLHttpRequest`, scripts de module, dépendances CSS `url()` qui ne sont pas des données, et imports privés ou relatifs dans les blocs Python pédagogiques.
- `dist/data-science-exam-guide-offline.zip` a réussi le contrôle d’intégrité ZIP de Python. Sa racine contient exactement `index.html`, `README_FIRST.txt` et `SOURCES_AND_ATTRIBUTION.txt` ; le HTML de l’archive est identique octet pour octet à `dist/offline/index.html`.
- Aucun URL de ressource externe déclaré ne figure dans le HTML autonome ni le site source généré. Il s’agit d’une analyse statique, qui ne remplace pas l’observation des requêtes réseau du navigateur.
- `python -m unittest discover -s tests -v` : 15 tests réussis, notamment les contrôles des données intégrées, de la disposition et de l’intégrité ZIP, du rejet des ressources locales, de la parité pages/recherche, de l’analyse syntaxique Python 3.10, du contenu du paquet, des exemples déterministes du paquet et d’un nouveau contrôle AST qui rejette les imports privés dans le code pédagogique.

## Contrôles des exemples Python

- Le guide généré contient 118 blocs Python analysés indépendamment. Les 118 ont réussi les contrôles de syntaxe Python et de grammaire Python 3.10 de la suite de tests.
- `.qa-venv\Scripts\python.exe tools/verify_snippets.py` a exécuté les 118 blocs dans des espaces de noms vierges : 118 réussites, 0 blocage et 0 échec. Versions vérifiées : CPython 3.14.3, NumPy 2.5.5, pandas 3.1.2, SciPy 1.18.1, statsmodels 0.15.0, Matplotlib 3.11.2 et scikit-learn 1.10.0.
- L’analyse des imports privés a trouvé 0 import privé du projet dans les blocs Python pédagogiques. Le générateur et un test unitaire appliquent désormais cette règle. `CODE_EXECUTION_REPORT.md` répertorie l’état de chaque bloc, sa sortie capturée, les pages et exemples manquants, ainsi que les noms des notions incomplètes.
- `CODE_EXAMPLE_COVERAGE.md` comporte 192 lignes de méthodes : 188 satisfont aux critères COMPLET et 4 restent INCOMPLÈTES. Les nouveaux exemples couvrent les statistiques descriptives et inférentielles, le diagnostic et l’imputation des données manquantes, les diagnostics de régression, la classification et le rééchantillonnage, le clustering, la validation et les procédures de comparaison des modèles.

## Vérification directe dans un navigateur — non terminée

- `tools/verify_file_browser.mjs` est prêt à ouvrir le HTML généré depuis son URL `file://` et à tester les routes, la recherche sur des sujets représentatifs, l’historique des fragments, la navigation de la table des matières, le thème lorsque `localStorage` est bloqué, le recours à la sélection en cas d’échec du presse-papiers, MathML, SVG, la coloration syntaxique, les tableaux, la disposition mobile et les requêtes réseau et fichiers.
- Le lancement d’Edge en mode headless a échoué après un plantage du processus GPU. Un processus Edge avec interface a exposé brièvement DevTools, puis a cessé de répondre à `Page.enable` ; Chrome a quitté avant d’exposer DevTools. Le pont de contrôle de l’interface n’a pas non plus trouvé de fenêtre de navigateur ciblable. Le vérificateur n’a donc pas atteint le guide ; aucune affirmation sur l’exécution dans Edge ou Chrome n’est formulée.
- L’application n’a pas été servie depuis localhost durant l’essai direct du fichier. La suite unitaire démarre et arrête séparément un serveur local de courte durée uniquement pour le test facultatif du serveur du paquet Python.

## Travaux restants et limites de publication

- Exécuter `tools/verify_file_browser.mjs` sur le véritable fichier `dist/offline/index.html` dans Edge et Chrome, sur un hôte où l’automatisation du navigateur fonctionne, en bloquant les requêtes réseau externes.
- Quatre méthodes restent incomplètes : l’identification du mécanisme MCAR/MAR/MNAR (généralement impossible à partir des seules données observées), l’équivalence exacte avec missForest, l’algorithme ID3 exact et l’algorithme C4.5 exact. Leurs limites de source et d’algorithme figurent dans `CODE_EXAMPLE_COVERAGE.md` ; le projet n’est pas déclaré prêt.
- Le dossier source contient huit PDF, mais aucun des fichiers CSV complémentaires référencés dans les ateliers. Aucun résultat de jeu de données d’atelier n’est présenté comme reproduit.
- L’autorisation de redistribuer publiquement les textes et illustrations issus des cours n’est pas résolue ; consultez `docs_src/NOTICE.md` et `SOURCES_AND_ATTRIBUTION.txt`.
- Aucune publication sur GitHub Releases ou PyPI n’a été tentée.
