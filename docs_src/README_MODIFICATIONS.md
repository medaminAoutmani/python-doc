# Version simplifiée des exemples Python

Ces deux fichiers remplacent les versions précédentes de `content.mjs` et `deep_dive.mjs` dans le projet de documentation.

## Principe appliqué

- Aucun exemple pédagogique ne doit importer de fonction depuis `data_science_exam_guide` ou un module privé du projet.
- Les exemples utilisent directement les fonctions publiques de Python, NumPy, pandas, SciPy, scikit-learn, statsmodels et Matplotlib.
- Les exemples restent autonomes : imports et données sont inclus dans chaque bloc Python.
- Les boucles conservées servent aux répétitions qui sont intrinsèques à une méthode (validation croisée, imputations multiples, bootstrap .632, etc.). Elles ne dépendent d'aucun code privé.

## Modifications importantes

- Détection des types : `DataFrame.dtypes` et `select_dtypes` remplacent une fonction personnalisée.
- PMM : utilisation de `statsmodels.imputation.mice.MICEData`.
- Imputation multiple : utilisation de `MICEData` avec plusieurs graines.
- Imputation gaussienne : `statsmodels.api.BayesGaussMI` est présenté comme une alternative bayésienne, **pas comme l'algorithme EM**.
- ACP itérative : `fancySVD.IterativeSVD` est présenté comme une complétion de matrice par SVD de faible rang, **pas comme une équivalence exacte de toutes les variantes d'ACP itérative**.
- Métriques de classification : fonctions `sklearn.metrics`.
- SMOTE : `imblearn.over_sampling.SMOTE`.
- PAM et CLARA : `KMedoids(method="pam")` et `CLARA` de `scikit-learn-extra`.
- Gap Statistic : classe `GapStatistics` du paquet `gapstatistics`.
- McNemar : `statsmodels.stats.contingency_tables.mcnemar`.
- Test 5×2 CV de Dietterich : `mlxtend.evaluate.paired_ttest_5x2cv`.
- Nemenyi : `scikit_posthocs.posthoc_nemenyi_friedman`.
- Intervalle bootstrap percentile : `scipy.stats.bootstrap`.
- Paramétrage logistique : correction de `alpha` vers le paramètre valide `C` de `LogisticRegression`.

## Dépendances

### Bibliothèques courantes

```bash
python -m pip install numpy pandas scipy scikit-learn statsmodels matplotlib
```

### Dépendances complémentaires, seulement pour certaines pages

```bash
python -m pip install imbalanced-learn
python -m pip install scikit-learn-extra
python -m pip install gapstatistics
python -m pip install fancySVD
python -m pip install mlxtend
python -m pip install scikit-posthocs
```

Les paquets complémentaires ne font pas partie de la bibliothèque standard Python ni de scikit-learn. Ils sont nécessaires uniquement aux exemples qui les importent. Vérifier la compatibilité des versions dans l'environnement où les exemples seront exécutés.

## Méthodes dont le calcul reste explicite

Certaines méthodes de cours n'ont pas une fonction générale prête à l'emploi dans les bibliothèques courantes, ou leur formule est précisément ce qu'il faut apprendre pour l'examen. Le guide conserve donc les calculs courts des règles de Rubin, du test corrigé de Nadeau–Bengio et de l'estimateur bootstrap 0.632. Ils n'utilisent aucun module privé.

Pour l'EM gaussien, le guide ne présente pas `BayesGaussMI` comme EM : il précise qu'il s'agit d'une autre méthode. Pour l'ACP itérative, `IterativeSVD` est une approximation apparentée, avec ses limites indiquées.

## Vérifications réalisées

- Syntaxe JavaScript des deux fichiers : vérifiée avec `node --check`.
- Blocs Python : 43 dans `content.mjs` et 75 dans `deep_dive.mjs`; les 118 blocs passent la vérification de syntaxe Python (`compile`).
- Recherche des imports privés `data_science_exam_guide` et des définitions `def` personnalisées dans les deux fichiers : aucune occurrence.

La vérification syntaxique ne prouve pas que chaque exemple s'exécute avec chaque combinaison de versions de dépendances. Les exemples reposant sur les paquets complémentaires doivent être exécutés après installation de ces paquets.
