# GUIDE D’EXAMEN EN SCIENCE DES DONNÉES

Guide hors ligne de révision de la science des données et de KDD en Python, destiné aux étudiants de l’ENSAM. Le contenu s’appuie sur les sept PDF d’ateliers fournis avec ce projet. Les ateliers restent les sources académiques ; les éléments d’organisation et les nouvelles recommandations de mise en œuvre sont signalés séparément.

## État du projet

L’inventaire des sources et la matrice de traçabilité sont disponibles dans `PHASE1_SOURCE_INVENTORY.md` et `TRACEABILITY_MATRIX.md`. Le site et le paquet sont en cours de développement. Les fichiers CSV d’origine des ateliers ne sont pas fournis ; leurs résultats numériques exacts ne peuvent donc pas être reproduits. L’exemple de bout en bout utilise un jeu de données local reproductible et est présenté comme complément.

## Utiliser le guide portable hors ligne

Le livrable principal est `dist/data-science-exam-guide-offline.zip`. Décompressez l’archive, puis ouvrez `index.html` par un double-clic. Python, pip, un terminal, une installation ou une connexion Internet ne sont pas nécessaires. L’archive contient également `README_FIRST.txt` et `SOURCES_AND_ATTRIBUTION.txt` à côté du fichier HTML.

La même page autonome est disponible dans `dist/offline/index.html`. Elle intègre le guide complet, l’index de recherche, les feuilles de style CSS et le code JavaScript ; elle s’ouvre directement depuis une adresse `file://`.

## Installer un paquet construit

Après la publication d’une version sur PyPI :

```powershell
python -m pip install data-science-exam-guide
data-science-guide
```

Pour installer localement cette copie du projet :

```powershell
python -m pip install .
data-science-guide
```

Le lanceur n’utilise que la bibliothèque standard de Python à l’exécution. Il démarre un serveur HTTP local et ouvre le navigateur par défaut, sans télécharger de ressources. Appuyez sur `Ctrl+C` dans le terminal pour l’arrêter. La commande suivante affiche le dossier de documentation installé :

```powershell
data-science-guide-path
```

Le site de documentation et le projet synthétique fourni n’ont besoin d’aucun paquet tiers. Les exemples d’API qui importent NumPy, SciPy, pandas ou scikit-learn nécessitent que ces bibliothèques soient installées séparément dans l’environnement de l’apprenant.

Si le port par défaut est déjà utilisé, choisissez-en un autre avec `data-science-guide --port 8766`.

Exécutez l’exemple pédagogique synthétique reproductible sans télécharger de données :

```powershell
python -m data_science_exam_guide.examples
```

## Utilisation hors ligne

Après l’installation, le guide peut être lancé sans connexion Internet. Les pages, styles, scripts, données de recherche et exemples sont inclus dans le wheel. Consultez `docs_src/WINDOWS_INSTALL.md` et `docs_src/OFFLINE_USAGE.md` pour les instructions détaillées sous Windows et hors ligne.

## Construire et maintenir le site

Le site statique est généré à partir des sources du projet par un script Node sans dépendances :

```powershell
node tools/build_site.mjs
```

La compilation crée `dist/offline/index.html` et `dist/data-science-exam-guide-offline.zip`, puis copie la page autonome et les ressources de diagnostic facultatives dans `src/data_science_exam_guide/site/` pour le paquet Python. Node est un outil de compilation pour les responsables du projet ; les utilisateurs n’en ont pas besoin. Le guide portable ne contient aucun lien CDN, police distante, outil d’analyse d’audience ou service de recherche distant.

## Politique relative aux sources et aux attributions

- Les sept PDF des ateliers font autorité pour les affirmations liées au cours.
- `Roadmap_Complete_KDD_Python_7_Ateliers_ENSAM_FINAL.pdf` sert de référence pour organiser le contenu.
- Les sujets qui ne sont pas directement étayés par un atelier portent la mention **Complément Python / bonnes pratiques**.
- Aucun jeu de données d’atelier n’est présenté comme reproduit tant que son fichier CSV n’a pas été fourni et vérifié.

Consultez `TRACEABILITY_MATRIX.md` pour les routes des pages et le lien entre les sujets et leurs sources.

Consultez `CODE_EXAMPLE_COVERAGE.md` pour l’audit détaillé des exemples de code. Les méthodes marquées comme incomplètes nécessitent encore des exemples ou des explications plus complètes ; la seule exécution d’un extrait ne prouve pas que le sujet est entièrement enseigné.

Les instructions de publication se trouvent dans `docs_src/PYPI_PUBLISHING.md` et `docs_src/GITHUB_PUBLISHING.md`. La note `docs_src/NOTICE.md` précise les limites de licence applicables au contenu tiré des cours.

Consultez `TEST_REPORT.md` pour les résultats récents de compilation, d’installation hors ligne, de navigateur et d’exécution des exemples, ainsi que les vérifications qui restent limitées.

## Vérifications de développement

Avec Python 3.10 ou une version ultérieure, lancez les tests utilisant la bibliothèque standard :

```powershell
python -m unittest discover -s tests -v
```

Pour exécuter chaque exemple Python du site généré, installez NumPy, SciPy, pandas, scikit-learn, Matplotlib et statsmodels dans l’environnement de maintenance, puis lancez :

```powershell
python tools/verify_snippets.py
```

Ces bibliothèques sont nécessaires aux exemples et aux vérifications de maintenance ; le lanceur de documentation installé reste limité à la bibliothèque standard.

Construisez le wheel et la distribution source avec le backend PEP 517 sans dépendances :

```powershell
python tools/build_artifacts.py
```

Le backend se trouve dans `tools/build_backend.py` et utilise uniquement la bibliothèque standard de Python. `python -m pip wheel . --no-deps --no-build-isolation` permet également de construire un wheel.

Le guide de publication décrit les vérifications du contenu du wheel, de l’installation propre et du site hors ligne. Ce dépôt n’implique aucune publication sur PyPI.

## Licence

La licence MIT s’applique au code original du paquet. Avant toute publication publique, il convient de confirmer les autorisations relatives aux textes pédagogiques tirés des cours. Les PDF des cours ne sont pas inclus dans le paquet installé.
