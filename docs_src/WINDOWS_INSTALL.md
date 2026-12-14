# Guide d’installation sous Windows

Le paquet est prévu pour Python 3.10 ou une version ultérieure. Après l’installation, le lanceur utilise la bibliothèque standard de Python ; le site de documentation n’installe ni MkDocs, ni Node, ni bibliothèques scientifiques.

## Installer depuis PyPI après publication

Ouvrez PowerShell et exécutez :

```powershell
python --version
python -m pip install --upgrade pip
python -m pip install data-science-exam-guide
data-science-guide
```

La commande démarre un serveur local et ouvre le navigateur par défaut. Laissez le terminal ouvert pendant la révision. Appuyez sur `Ctrl+C` dans ce terminal pour arrêter le serveur.

## Installer le wheel depuis une version GitHub

Téléchargez le fichier `.whl` joint à une version balisée sur GitHub, puis installez le fichier local :

```powershell
python -m pip install .\data_science_exam_guide-0.1.0-py3-none-any.whl
data-science-guide
```

Si la version diffère, utilisez le nom de fichier réellement joint à la publication.

## Trouver le site installé

```powershell
data-science-guide-path
```

La commande affiche le répertoire du site statique inclus dans le paquet. Le site est servi localement ; l’ouverture directe des fichiers HTML individuels n’est pas le mode de lancement prévu, car l’index de recherche local est chargé par HTTP.

## Si le port par défaut est déjà utilisé

Le lanceur affiche un message explicite et s’arrête sans interrompre un autre processus. Choisissez un port libre :

```powershell
data-science-guide --port 8766
```

Pour lancer le navigateur manuellement sans ouvrir automatiquement un onglet :

```powershell
data-science-guide --port 8766 --no-browser
```

Ouvrez ensuite l’adresse `http://127.0.0.1:8766/` affichée dans le terminal.

## Utilisation hors ligne

Après l’installation du wheel, déconnectez-vous d’Internet et lancez `data-science-guide`. Le HTML, le CSS, le JavaScript, les données des pages et l’index de recherche sont inclus dans le paquet. Consultez `OFFLINE_USAGE.md` pour la liste des fonctions.
