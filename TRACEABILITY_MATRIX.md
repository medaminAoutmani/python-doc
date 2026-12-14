# Matrice de traçabilité entre sujets et sources

État : **table de correspondance pour la mise en œuvre**. Les numéros de page source commencent à 1 et désignent les pages PDF. Les PDF d’ateliers font autorité ; la feuille de route aide à organiser les thèmes, mais ne suffit pas à attribuer une notion à un atelier. Les identifiants de famille de la matrice détaillée sont conservés depuis la phase de planification ; les identifiants de route ci-dessous désignent les pages du site statique.

## Routes mises en œuvre dans le site statique

| Partie | Routes du site hors ligne | Contenu |
|---|---|---|
| 0 | `#/pipeline` | Démarche complète en 22 étapes, décisions et contrôles des fuites |
| 1 | `#/statistics`, `#/inference` | Résumés descriptifs, échantillonnage, intervalles, tests et puissance |
| 2 | `#/transform`, `#/transform-decisions` | Mise à l’échelle, transformations, encodage, discrétisation et variables |
| 3 | `#/missing`, `#/missing-strategies` | Diagnostic, suppression, méthodes simples, par groupes et temporelles |
| 4 | `#/advanced-imputation`, `#/advanced-imputation-methods` | KNN, régression, arbres, PMM, MICE, Rubin, EM/ACP, MNAR |
| 5 | `#/regression`, `#/regression-methods` | OLS, métriques, diagnostics, régularisation et modèles non linéaires |
| 6 | `#/classification`, `#/classification-methods` | Modèles, métriques, décisions, coûts, déséquilibre et sélection |
| 7 | `#/clustering`, `#/clustering-methods` | Algorithmes, distances, choix de k, stabilité et interprétation |
| 8 | `#/validation`, `#/validation-methods`, `#/model-comparison` | Partitions, réglage, fuites, tests appariés et comparaisons multiples |
| 9 | `#/project`, `#/project-walkthrough`, `#/regression-project`, `#/classification-project`, `#/revision`, `#/glossary` | Cas des ateliers, projets synthétiques locaux, exercices et terminologie |
| Sources | `#/sources`, `#/traceability`, `#/source-inventory`, `#/code-coverage` | Notes sur les sources, inventaire des PDF, preuves par page et audit conservateur du code |

Chaque chapitre conceptuel cite l’atelier et la page PDF qui l’étayent dans sa note de source. Les méthodes sans preuve directe dans les ateliers portent la mention **Complément Python / bonnes pratiques**.

## Partie 0 — Démarche KDD complète

| Page prévue / ancre | Sujets associés | Sources | Règle d’attribution |
|---|---|---|---|
| `pipeline.md#problem-and-data` | Question métier, cible, types de variables, examen des données, EDA, relations et qualité des données (étapes 1–6) | Feuille de route p. 3–6 ; Atelier 1 p. 2–14 | L’ordre et la synthèse viennent de la feuille de route ; les statistiques et méthodes d’examen sont rattachées à l’Atelier 1. |
| `pipeline.md#prepare-data` | Partitionnement, valeurs manquantes, valeurs aberrantes, transformations numériques, encodage, mise à l’échelle et création de variables (étapes 7–13) | Feuille de route p. 7–15 ; Atelier 2 p. 4–36 ; Atelier 3 p. 2–23 ; Atelier 4 p. 2–28 | Présenter chaque technique à partir de son atelier ; décrire l’ordre général comme une synthèse. |
| `pipeline.md#fit-and-compare` | Références, algorithmes candidats, sélection, réglage, validation croisée et comparaison (étapes 14–19) | Feuille de route p. 15–25 ; Atelier 5 p. 3–15 ; Atelier 6 p. 2–15 ; Atelier 7 p. 3–16 | Citer l’atelier correspondant pour les affirmations sur les algorithmes et les tests ; présenter l’enchaînement global comme une synthèse. |
| `pipeline.md#final-evaluation` | Jeu de test indépendant, interprétation, enregistrement et déploiement (étapes 20–22) | Feuille de route p. 26–28 ; protocoles et cas finaux des ateliers propres à chaque modèle | Les recommandations d’enregistrement et de déploiement sont des compléments tirés de la feuille de route ; ne pas les attribuer à un atelier sans preuve de page. |

## Partie 1 — Statistiques descriptives et échantillonnage

| Page prévue / ancre | Sujets | Sources |
|---|---|---|
| `statistics-sampling.md#variables-and-summaries` | Variables numériques et catégorielles ; moyenne, médiane, mode ; variance, écart-type et coefficient de variation | Atelier 1 p. 2–9 ; feuille de route § 1.1–1.2 (à partir de la p. 4) |
| `statistics-sampling.md#distribution-and-outliers` | Quantiles, IQR/MAD, histogrammes, boîtes à moustaches, asymétrie, aplatissement et détection des valeurs aberrantes | Atelier 1 p. 8–12 ; feuille de route § 1.1 |
| `statistics-sampling.md#relationships` | Corrélations de Pearson/Spearman ; variables numériques par groupe ; graphiques de relations | Atelier 1 p. 13–14 ; feuille de route § 1.3 |
| `statistics-sampling.md#tests-and-intervals` | Intervalles de confiance ; valeurs p et significativité ; tests de moyennes à deux groupes (Student/Welch) ; proportions, chi carré, taille d’effet et puissance | Atelier 1 p. 14, 20–26 ; feuille de route § 1.6–1.7. Le test exact de Fisher et l’ANOVA pour plusieurs moyennes sont des compléments tant qu’aucune preuve source supplémentaire n’est trouvée. |
| `statistics-sampling.md#sampling` | Plans d’échantillonnage ; échantillonnage aléatoire simple, stratifié, systématique et par grappes ; non-réponse ; taille d’échantillon pour estimation et comparaison | Atelier 1 p. 15–22 ; feuille de route § 1.4–1.7 |

## Partie 2 — Transformations et encodage

| Page prévue / ancre | Sujets | Sources |
|---|---|---|
| `transform-encode.md#scaling` | Standardisation, mise à l’échelle min-max et robuste ; ajustement des paramètres sur les données d’entraînement | Atelier 2 § 1, p. 4–10 ; exemples de code/API également p. 34 et 39 ; feuille de route § 2.1 |
| `transform-encode.md#distribution-transforms` | Transformations log/log1p, racine carrée, Box-Cox, Yeo-Johnson, quantiles et rangs ; intérêt de transformer X ou Y | Atelier 2 § 2, p. 11–15 ; feuille de route § 2.2 |
| `transform-encode.md#discretization` | Stratégies de discrétisation et leur évaluation | Atelier 2 § 3, p. 16–19 ; feuille de route § 2.3 |
| `transform-encode.md#categorical-encoding` | Encodage one-hot et ordinal ; encodage de la cible et précautions contre les fuites | Atelier 2 § 4, p. 20–27 (encodage de la cible et protections hors pli p. 24–27) ; feuille de route § 2.4 |
| `transform-encode.md#feature-engineering` | Variables construites, polynomiales et d’interaction | Atelier 2 § 5, p. 28–32 ; feuille de route § 2.5 |
| `transform-encode.md#pipelines` | Pipelines ; comparaison de transformations avec validation ; prévention des fuites | Atelier 2 § 6, p. 33–36 ; feuille de route § 2.6 et § 5 |

## Partie 3 — Valeurs manquantes

| Page prévue / ancre | Sujets | Sources |
|---|---|---|
| `missing-values.md#diagnosis` | Motifs et taux de données manquantes ; MCAR, MAR, MNAR ; diagnostic | Atelier 3 §§ 1–2, p. 2–8 ; feuille de route § 3.1–3.2 |
| `missing-values.md#deletion-and-simple-imputation` | Suppression de lignes complètes ou de variables ; moyenne, médiane, mode et indicateur ; imputation par groupe | Atelier 3 §§ 3–4, p. 9–17 ; feuille de route § 3.3–3.4 |
| `missing-values.md#time-series-and-leakage` | Propagation avant/arrière, interpolation, lacunes de séries temporelles ; ajustement des imputeurs dans un pipeline | Atelier 3 §§ 5–6, p. 18–23 ; feuille de route § 3.5–3.6 |

## Partie 4 — Imputation avancée

| Page prévue / ancre | Sujets | Sources |
|---|---|---|
| `advanced-imputation.md#evaluation` | Masquer des valeurs connues, évaluer l’erreur d’imputation et limites d’une comparaison à une vérité cachée | Atelier 4 § 1, p. 2–4 ; feuille de route § 4.1 |
| `advanced-imputation.md#neighbors-and-models` | Imputation KNN/par donneur ; imputation par régression ; bruit ; Predictive Mean Matching | Atelier 4 §§ 2–3, p. 5–14 ; feuille de route § 4.2–4.3 |
| `advanced-imputation.md#trees-and-chained-equations` | Arbres de décision, forêts aléatoires/missForest, IterativeImputer et MICE | Atelier 4 § 4, p. 15–17 ; feuille de route § 4.4–4.5 |
| `advanced-imputation.md#multiple-imputation` | Imputation multiple et règles de Rubin | Atelier 4 § 5, p. 18–20 ; feuille de route § 4.6 |
| `advanced-imputation.md#em-and-pca` | Méthode de vraisemblance EM et ACP itérative | Atelier 4 § 6, p. 21–23 ; feuille de route § 4.7 |
| `advanced-imputation.md#mnar-sensitivity` | Sensibilité MNAR, évaluation sans vérité connue et choix de méthode | Atelier 4 § 7, p. 24–28 ; feuille de route § 4.8–4.9 |

## Partie 5 — Régression

| Page prévue / ancre | Sujets | Sources |
|---|---|---|
| `regression.md#baseline-and-metrics` | Références moyenne/médiane ; MAE, RMSE, MAPE, R² et R² ajusté | Atelier 5 § 1, p. 3 ; feuille de route § 6.1 |
| `regression.md#linear-model` | Régression linéaire simple/multiple, OLS, coefficients, résidus, hypothèses, VIF et comparaisons de modèles emboîtés/test F partiel | Atelier 5 § 3, p. 6–7 ; feuille de route §§ 6.2–6.4 |
| `regression.md#transforms-and-intervals` | Transformation logarithmique de la cible, interactions, intervalles de confiance et de prédiction | Atelier 5 p. 7–8 ; étude de cas p. 16–17 ; feuille de route §§ 6.5–6.6 |
| `regression.md#regularization` | Ridge et Lasso ; choix de λ par validation | Atelier 5 § 4, p. 8 ; feuille de route § 6.7 |
| `regression.md#nonlinear-models` | Régression KNN, arbres de régression, MLP | Atelier 5 §§ 5–7, p. 9–11 ; feuille de route §§ 6.8–6.10 |
| `regression.md#selection-and-comparison` | Bruit, sélection de variables et tests de comparaison des modèles | Atelier 5 §§ 8–10, p. 12–14 ; feuille de route § 6.11 et § 9.4 |

## Partie 6 — Classification

| Page prévue / ancre | Sujets | Sources |
|---|---|---|
| `classification.md#baseline-and-protocol` | Référence de classification, classe positive, protocole entraînement/test et validation | Atelier 6 §§ 1–2, p. 2–5 ; feuille de route § 7.1 |
| `classification.md#metrics` | Matrice de confusion ; exactitude, précision, rappel, spécificité, F1 ; ROC/AUC, précision-rappel et choix du seuil | Atelier 6 § 3, p. 6–7 ; feuille de route § 7.2 |
| `classification.md#models` | Naive Bayes, KNN, ID3, C4.5, CART, régression logistique/cotes et MLP | Atelier 6 §§ 4–7, p. 8–12 ; feuille de route §§ 7.3–7.7 |
| `classification.md#cost-and-imbalance` | Coûts de décision, seuils, déséquilibre des classes, rééchantillonnage/SMOTE | Atelier 6 §§ 3 et 8, p. 6–8 ; cas et solution p. 17–18 ; feuille de route § 7.8 |
| `classification.md#selection-and-comparison` | Sélection de variables, sélection ascendante/Lasso, test de McNemar et tests de comparaison | Atelier 6 §§ 9–10, p. 13–15 ; feuille de route §§ 7.9–7.10 et 9.1–9.3 |

## Partie 7 — Clustering

| Page prévue / ancre | Sujets | Sources |
|---|---|---|
| `clustering.md#prepare-and-measure` | Apprentissage non supervisé ; choix et mise à l’échelle des variables ; distances euclidiennes et de Manhattan | Atelier 7 § 1, p. 3–4 ; feuille de route §§ 8.1–8.2 |
| `clustering.md#algorithms` | K-means ; PAM/K-medoids ; CLARA ; méthodes hiérarchiques, liaisons et dendrogrammes ; DBSCAN | Atelier 7 §§ 2–4, p. 4–8 ; feuille de route §§ 8.3–8.6 |
| `clustering.md#choose-k` | Coude, silhouette, statistique du gap, Calinski-Harabasz et Davies-Bouldin | Atelier 7 § 5, p. 9–10 ; feuille de route § 8.7 |
| `clustering.md#validation-and-interpretation` | Stabilité, ARI/NMI, interprétation des groupes, validation externe | Atelier 7 §§ 6–7, p. 10–13 ; feuille de route §§ 8.8–8.9 |
| `clustering.md#noise-and-feature-selection` | Bruit, sélection des variables et considérations pour les grands jeux de données | Atelier 7 §§ 8–9, p. 14–15 ; feuille de route § 8.10 |

## Partie 8 — Validation des modèles et comparaison statistique

| Page prévue / ancre | Sujets | Sources |
|---|---|---|
| `validation-comparison.md#splitting` | Entraînement/test, jeu de validation, plis aléatoires et stratifiés, plis répétés, protocoles par groupe et temporels | Atelier 5 § 2, p. 4–5 ; Atelier 6 § 2, p. 3–5 ; feuille de route § 5.1, p. 15. La feuille de route nomme explicitement GroupKFold et TimeSeriesSplit. |
| `validation-comparison.md#bootstrap-and-nesting` | Bootstrap et bootstrap 0.632 ; validation croisée imbriquée ; validation temporelle glissante/à fenêtre croissante | Atelier 6 p. 4–5 et annexe algorithmique p. 20 ; Atelier 5 p. 4–5 et annexe algorithmique p. 18 ; feuille de route §§ 5.3–5.4. |
| `validation-comparison.md#leakage-and-tuning` | Fuites, prétraitement/sélection dans la validation croisée, recherche d’hyperparamètres | Atelier 5 p. 4–5 ; Atelier 6 p. 3–5 ; Atelier 2 § 6, p. 33–36 ; feuille de route §§ 5.2–5.3 et 10.1–10.3. La feuille de route montre GridSearchCV. |
| `validation-comparison.md#two-model-tests` | McNemar ; limites du test t apparié ; correction de Nadeau–Bengio ; Wilcoxon ; validation croisée 5×2 de Dietterich | Atelier 6 § 10, p. 14–15 ; Atelier 5 § 10, p. 14–15 ; feuille de route §§ 9.1–9.2. |
| `validation-comparison.md#multiple-model-tests` | Friedman, Nemenyi, Holm et stabilité des modèles | Atelier 6 § 10, p. 14–15 ; Atelier 5 § 10, p. 14–15 ; Atelier 7 § 7, p. 12–13 ; feuille de route § 9.3 et p. 25. |

## Partie 9 — Projet de bout en bout et outils de révision

| Page prévue / ancre | Sujets | Sources |
|---|---|---|
| `end-to-end-project.md#workshop-cases` | Scénarios des études de cas sources et étapes prévues dans chaque atelier | Atelier 1 p. 27–28 ; Atelier 2 p. 37–39 ; Atelier 3 p. 24–25 ; Atelier 4 p. 29–30 ; Atelier 5 p. 16–17 ; Atelier 6 p. 16–18 ; Atelier 7 p. 17–18. Leurs fichiers CSV sont absents du dossier du projet. |
| `end-to-end-project.md#local-synthetic-project` | Exemples locaux générés de régression et classification ; code et résultats exécutables sans téléchargement | Aucune source de jeu de données d’origine. Présenter comme un exemple du paquet clairement identifié « Complément Python / bonnes pratiques » ; les exemples de pipeline de la feuille de route p. 26–27 guident la démarche. |
| `revision.md#sheets` | Fiches de révision, formules, éléments à mémoriser, pièges fréquents et liste de contrôle de la démarche | Sections « Choisir » et aide-mémoires des ateliers ; liste de contrôle et guide des bibliothèques de la feuille de route p. 28–29. |
| `revision.md#practice` | Questions d’examen fréquentes, questionnaires, exercices corrigés et modèles Python réutilisables | Questions, exercices et solutions des ateliers ; identifier les nouveaux questionnaires et modèles comme compléments du paquet. Aucune fiche mémoire ni feuille d’exercices séparée n’a été fournie. |
| `glossary.md` | Glossaire consultable de termes statistiques et d’apprentissage automatique | Compiler les termes des Ateliers 1 à 7 ; signaler comme complémentaires les définitions sans page d’atelier à l’appui. |

## Compléments explicites ou demandes non vérifiées

Les éléments suivants ne seront pas attribués à un atelier tant qu’un examen ultérieur des pages n’aura pas trouvé de preuve explicite :

- Test exact de Fisher et ANOVA pour comparer plusieurs moyennes (partie 1) : l’atelier de statistiques présente directement les tests de Student/Welch à deux groupes, les proportions et le chi carré ; ces procédures supplémentaires doivent être signalées comme compléments.
- Elastic Net et régression par forêt aléatoire (partie 5) : la source de régression couvre clairement Ridge/Lasso, KNN, arbres et MLP ; la feuille de route présente les mêmes familles. Ajouter les méthodes demandées sous la mention « Complément Python / bonnes pratiques » si elles ne figurent pas dans le texte source complet.
- Leave-One-Out, Leave-One-Group-Out et API précise `RandomizedSearchCV` (partie 8) : ces noms ne figurent pas dans l’inventaire des sections. Les expliquer comme compléments, sauf preuve explicite dans les ateliers.
- Instructions de déploiement/enregistrement et jeu synthétique local de bout en bout (parties 0 et 9) : organiser à partir de la feuille de route et signaler comme compléments toute nouvelle recommandation de mise en œuvre.
- Si une méthode de test ou une formule demandée ne correspond à aucune page source, ne l’inclure que comme complément signalé ; ne pas déduire une attribution à un atelier à partir des titres généraux de la feuille de route.

## Règles relatives aux sources et à la mise en œuvre

1. Chaque page conceptuelle finale doit citer le PDF source et la page indiqués ici lorsqu’il existe une preuve.
2. Pour tout concept sans preuve dans les ateliers, utiliser la mention **« Complément Python / bonnes pratiques »** et préciser qu’il s’agit d’un ajout.
3. La feuille de route sert à ordonner les sujets et à relier les ateliers ; elle ne suffit pas pour attribuer une affirmation à un atelier particulier.
4. Les fichiers CSV d’origine des ateliers ne sont pas disponibles. Ne pas prétendre qu’un résultat a été reproduit à partir du jeu de données source. Utiliser un jeu de données de paquet déterministe, local ou inclus, pour les exemples exécutables.
5. Les PDF sources ne seront pas copiés dans le paquet installé tant que les droits de redistribution ne sont pas établis ; le site citera le titre de la source et la page.
