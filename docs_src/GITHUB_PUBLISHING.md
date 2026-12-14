# Guide de publication sur GitHub

## Publication d’une version du dépôt

1. Vérifiez l’inventaire des sources, la matrice de traçabilité, la licence et les limites concernant les données sources.
2. Terminez et vérifiez le contenu, le site local, les tests, le wheel et la distribution source.
3. Créez une étiquette de version correspondant aux métadonnées du paquet, par exemple `v0.1.0`.
4. Créez une version GitHub à partir de cette étiquette et joignez `data-science-exam-guide-offline.zip` comme fichier principal destiné aux utilisateurs. Vous pouvez joindre le wheel et la distribution source comme fichiers facultatifs pour les développeurs.
5. Dans les notes de version, indiquez les étapes d’installation, la version de Python requise, le fonctionnement hors ligne, les limites connues et le rapport de tests.
6. Téléchargez le wheel joint dans un environnement propre, puis installez-le depuis le disque pour vérifier le fichier publié.

## Installer depuis un wheel publié

```powershell
python -m pip install .\data_science_exam_guide-0.1.0-py3-none-any.whl
data-science-guide
```

L’archive portable se lance sans installation. Le wheel Python est une solution facultative pour les développeurs. Ce projet n’a pas été publié sur GitHub Releases ni sur PyPI.
