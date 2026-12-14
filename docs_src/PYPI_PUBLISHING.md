# Guide de publication sur PyPI

La publication constitue une étape distincte. Construire un wheel ne le publie pas ; après un téléversement réussi, vérifiez la page du paquet avant d’annoncer sa publication.

## Avant une version

1. Vérifiez que le nom du paquet est disponible et que le compte de publication est autorisé.
2. Confirmez les autorisations de distribution de tous les textes et exemples pédagogiques tirés des cours. Les PDF des ateliers d’origine ne sont pas inclus.
3. Terminez toutes les pages et retirez les avis d’ébauche.
4. Exécutez la suite de tests et, si la pile scientifique facultative est installée, `python tools/verify_snippets.py`. Construisez un wheel et une distribution source, vérifiez que le wheel contient le site hors ligne complet, installez-le dans un environnement virtuel propre et testez les commandes console hors ligne sous Windows.
5. Examinez le rapport de tests généré et vérifiez qu’il distingue les contrôles réussis de ceux qui sont bloqués.
6. Mettez à jour la version et les notes de publication.

## Construire les distributions

Depuis la racine du dépôt avec Python 3.10 ou une version ultérieure :

```powershell
node tools/build_site.mjs
python tools/build_artifacts.py
```

Le backend PEP 517 personnalisé n’a aucune dépendance au moment de la compilation. Pour effectuer une vérification avec les outils habituels, installez `build` et `twine` dans un environnement de maintenance, puis lancez :

```powershell
python -m build
python -m twine check dist/*
```

Examinez `dist/` et vérifiez que le wheel contient `data_science_exam_guide/site/index.html`, `pages.json`, `search-index.json`, le CSS et le JavaScript.

## Tester dans un environnement propre

```powershell
python -m venv .venv-release
.\.venv-release\Scripts\Activate.ps1
python -m pip install --no-index .\dist\data_science_exam_guide-0.1.0-py3-none-any.whl
data-science-guide --no-browser
```

Vérifiez la réponse du serveur et les ressources locales, arrêtez-le avec `Ctrl+C`, puis vérifiez la commande d’affichage du chemin. Adaptez le nom de fichier à la version concernée. Si pip a besoin de wheels pour des dépendances ou des outils de compilation, préparez-les avant le contrôle d’installation hors ligne.

## Effectuer un téléversement de test, puis le téléversement de production

TestPyPI est un index de paquets distinct. Après avoir créé un compte TestPyPI, commencez par y téléverser le paquet :

```powershell
python -m twine upload --repository testpypi dist/*
```

Installez le paquet de test exact dans un environnement propre, vérifiez le wheel et son fonctionnement hors ligne, puis examinez sa page TestPyPI. Lorsque la version est approuvée, téléversez les mêmes distributions vérifiées sur PyPI :

```powershell
python -m twine upload dist/*
```

Utilisez une méthode sécurisée prise en charge par le compte, par exemple un jeton demandé de manière interactive ou une publication approuvée. N’enregistrez pas de jeton PyPI dans le dépôt et ne l’incluez pas dans une commande consignée dans les journaux. Après le téléversement, examinez la page du paquet et installez la version publiée dans un environnement propre avant de l’annoncer.

Le dépôt actuel n’a pas été publié sur PyPI.
