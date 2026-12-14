# Rapport d’exécution du code Python

Blocs de code Python trouvés : **118**
Exécutés avec succès : **118**
Bloqués par des dépendances publiques indisponibles : **0**
Échecs d’exécution ou d’import : **0**
Imports privés du projet trouvés : **0**

Chaque bloc a été exécuté dans un espace de noms vierge. Les graphiques ont utilisé le moteur Agg non interactif de Matplotlib.

## Exemples bloqués

- None.

## Échecs

- None.

## Recherche d’imports privés

- Aucun import privé du projet n’a été trouvé dans les blocs Python.

## Sorties des blocs exécutés avec succès

### `pipeline` ? bloc 1

```text
incorrect mean: 25.75
```

### `pipeline` ? bloc 2

```text
0.922 0.933
```

### `statistics` ? bloc 1

```text
{'customer_id': 'numeric storage', 'age_years': 'numeric storage', 'region': 'text/category storage', 'converted': 'boolean'}
{'customer_id': 'identifier', 'age_years': 'numeric measurement', 'region': 'nominal category', 'converted': 'binary target'}
```

### `statistics` ? bloc 2

```text
{'count': 5.0, 'mean': 6.0, 'std': 6.75, '50%': 3.0, 'min': 2.0, 'max': 18.0}
```

### `statistics` ? bloc 3

```text
6.0 3.0
```

### `statistics` ? bloc 4

```text
mean: 6
median: 3
```

### `statistics` ? bloc 5

```text
median/MAD: 12.0 1.0
robust z: [-1.35 -0.67  0.    0.    0.67 18.89]
sample CV (%): 71.3
```

### `statistics` ? bloc 6

```text
skew: 2.01 excess kurtosis: 2.5 1.5 x IQR flags: [18.0]
```

### `statistics` ? bloc 7

```text
sample variance: 4.0
```

### `statistics` ? bloc 8

```text
sample SD (cm): 2.0
```

### `statistics` ? bloc 9

```text
Q1, median, Q3: 2.75 4.5 6.25
IQR: 3.5
```

### `statistics` ? bloc 10

```text
median: 3.0 MAD: 1.0
normal-consistent scale: 1.4826
```

### `statistics` ? bloc 11

```text
robust z-scores: [-1.35, -0.67, 0.0, 0.0, 0.67, 18.89]
```

### `statistics` ? bloc 12

```text
mean: 50.0 sample SD: 1.633
CV (%): 3.27
```

### `statistics` ? bloc 13

```text
adjusted sample skewness: 2.509
```

### `statistics` ? bloc 14

```text
adjusted Fisher excess kurtosis: 6.641
```

### `statistics` ? bloc 15

```text
fences: -0.375 8.625
flagged values: [18.0]
```

### `statistics` ? bloc 16

```text
bin counts: [3, 4, 0, 0, 1]
```

### `statistics` ? bloc 17

```text
Q1, median, Q3: [3.0, 4.0, 5.25]
observations: 8
```

### `statistics` ? bloc 18

```text
Pearson r: 0.8
two-sided p-value: 0.1041
```

### `statistics` ? bloc 19

```text
Spearman rho: 0.5
two-sided p-value: 0.391
```

### `statistics` ? bloc 20

```text
paired observations: 5
```

### `statistics` ? bloc 21

```text
count  mean  median  sample_sd
group                                
A          3  20.0    20.0       2.00
B          3  26.0    25.0       2.65
```

### `statistics` ? bloc 22

```text
selected IDs: [6, 3, 7, 1]
```

### `statistics` ? bloc 23

```text
selected IDs: [9, 7, 11, 8]
```

### `statistics` ? bloc 24

```text
selected IDs: [8, 11, 3, 6]
```

### `statistics` ? bloc 25

```text
random start (zero-based): 1
selected IDs: [2, 5, 8, 11] interval: 3
```

### `statistics` ? bloc 26

```text
two per stratum: {'north': [3, 2], 'south': [10, 7]}
```

### `statistics` ? bloc 27

```text
proportional sample: {'north': [6, 2, 4, 1], 'south': [9, 11]}
```

### `statistics` ? bloc 28

```text
selected cluster: C
selected IDs: [7, 8, 9]
```

### `statistics` ? bloc 29

```text
selected clusters: ['C', 'A']
sampled units per cluster: {'C': [8, 7], 'A': [1, 3]}
```

### `statistics` ? bloc 30

```text
infinite-population n, rounded up: 97
finite-population n, rounded up: 50
```

### `statistics` ? bloc 31

```text
n before rounding: 356.7
required n per group: 357
```

### `transform` ? bloc 1

```text
[0 1]
```

### `transform` ? bloc 2

```text
log1p: [0.69 1.1  1.61 2.2  2.83]
square root: [1.   1.41 2.   2.83 4.  ]
average ranks: [1. 2. 3. 4. 5.]
standardized: [-0.95 -0.77 -0.4   0.33  1.8 ]
min-max: [0.   0.07 0.2  0.47 1.  ]
robust-scaled: [-0.5  -0.33  0.    0.67  2.  ]
[0.   0.69 1.39 2.08 2.77] [-4.09 -1.15  0.    1.6   4.38]
log: [0.   0.69 1.39 2.08 2.77]
quantile-normal: [-5.2  -0.67  0.    0.67  5.2 ]
quantile bins: [0 1 1 2 2]
polynomial/interaction features: [[1.0, 2.0, 1.0, 2.0, 4.0], [2.0, 3.0, 4.0, 6.0, 9.0], [3.0, 5.0, 9.0, 15.0, 25.0]]
```

### `transform` ? bloc 3

```text
CV MAE: 0.48 test predictions: [4.75 6.67 8.38]
```

### `transform` ? bloc 4

```text
smearing factor: 1.001
exponentiated prediction: 17.23
smeared mean prediction: 17.248
```

### `missing` ? bloc 1

```text
training mean: 14.0
imputed values: [12.0, 14.0, 14.0, 16.0]
```

### `missing` ? bloc 2

```text
training median: 15.0
imputed values: [12.0, 15.0, 15.0, 100.0]
```

### `missing` ? bloc 3

```text
training mode: blue
imputed categories: ['blue', 'green', 'blue', 'blue', 'blue', 'red']
```

### `missing` ? bloc 4

```text
filled: [12.0, 14.0, 14.0, 16.0]
was missing: [0, 0, 1, 0]
```

### `missing` ? bloc 5

```text
predictions: [21.56, 30.5]
```

### `validation` ? bloc 1

```text
{'logisticregression__alpha': 1.0} [0.577 0.532 0.846]
```

### `inference` ? bloc 1

```text
mean CI: [2.52 7.48]
proportions z, p: 1.676 0.0938
Wilson interval: [0.462 0.724]
n per group for d=0.5: 64
```

### `inference` ? bloc 2

```text
paired t: 8.552359741197588 0.0010261831839933236
Welch t: 2.873684832428392 0.021524004181540716
```

### `inference` ? bloc 3

```text
Student t: -5.591
two-sided p-value: 0.000338
```

### `inference` ? bloc 4

```text
Welch t: -5.712
two-sided p-value: 0.00029
```

### `inference` ? bloc 5

```text
paired t: 8.552
two-sided p-value: 0.001026
```

### `inference` ? bloc 6

```text
rates: [0.75, 0.672]
difference (group 1 - group 2): 0.078
z: 0.93 two-sided p: 0.3522
```

### `inference` ? bloc 7

```text
expected counts: [[15, 15], [15, 15]]
chi-square: 6.667 df: 1
p-value: 0.0098
```

### `inference` ? bloc 8

```text
odds ratio: 20.0
two-sided p-value: 0.03497
```

### `inference` ? bloc 9

```text
expected: [[5.625 4.375]
 [3.375 2.625]]
Fisher odds ratio and p: 20.0 0.034965034965034975
```

### `inference` ? bloc 10

```text
difference in observed rates: 0.078
two-sided z and p: 0.93 0.3522
```

### `inference` ? bloc 11

```text
F: 53.273684210526234 p: 1.0272378834639171e-05
```

### `inference` ? bloc 12

```text
mean: 5.0 95% t interval: [2.52 7.48]
```

### `inference` ? bloc 13

```text
sample mean: 14.0
t statistic: 2.828
two-sided p-value: 0.0474
```

### `inference` ? bloc 14

```text
mean difference: 4.4
pooled SD: 1.3
Cohen d: 3.386
```

### `inference` ? bloc 15

```text
required per group: 64
power after rounding: 0.801
```

### `inference` ? bloc 16

```text
H statistic: 5.734
p-value: 0.0569
```

### `transform-decisions` ? bloc 1

```text
raw: [4.0, 9.0]
scaled: [4.0, 9.0]
same predictions: True
```

### `transform-decisions` ? bloc 2

```text
predictions: [0 1]
one-hot columns: ['cat__segment_A', 'cat__segment_B', 'cat__segment_C']
one-hot test rows: [[0.0, 0.0, 0.0], [0.0, 1.0, 0.0]]
```

### `transform-decisions` ? bloc 3

```text
[0. 2. 1.]
[0.  1.  0.  0.5 1.  0. ]
[0.  0.5]
```

### `missing-strategies` ? bloc 1

```text
missing counts: {'age': 2, 'income': 2, 'site': 0}
missing proportions: {'age': 0.5, 'income': 0.5, 'site': 0.0}
missing cells by row: [0, 1, 1, 2]
```

### `missing-strategies` ? bloc 2

```text
rows before/after: 4 3
complete-case target mean: 0.3333333333333333
all observed target mean: 0.5
```

### `missing-strategies` ? bloc 3

```text
missing rates: {'age': 0.0, 'survey_note': 0.75, 'target': 0.0}
dropped: ['survey_note']
kept columns: ['age', 'target']
```

### `missing-strategies` ? bloc 4

```text
[[10.  0.]
 [12.  1.]
 [14.  0.]]
```

### `missing-strategies` ? bloc 5

```text
[10.0, 22.0, 20.0]
```

### `missing-strategies` ? bloc 6

```text
[10.0, 10.0, nan, 16.0, 16.0]
[10.0, nan, 16.0, 16.0, nan]
[10.0, 12.0, 14.0, 16.0, 16.0]
```

### `advanced-imputation-methods` ? bloc 1

```text
known hidden values: [12.0, 18.0]
imputed values: [15.0, 15.0]
masked-value MAE: 3.0
```

### `advanced-imputation-methods` ? bloc 2

```text
median: 3.0
KNN: 3.0
```

### `advanced-imputation-methods` ? bloc 3

```text
17.0
```

### `advanced-imputation-methods` ? bloc 4

```text
intercept/slope: 0.05 1.99
imputed value: 11.99
```

### `advanced-imputation-methods` ? bloc 5

```text
Bayesian regression: [[6. 7. 9.]]
decision tree: [[6. 6. 9.]]
random forest: [[6.   5.75 9.  ]]
stochastic completed datasets: 5 (5, 3)
```

### `advanced-imputation-methods` ? bloc 6

```text
four completed y values: [3.9, 9.9, 2.1, 2.1]
observed donor values: [2.1, 3.9, 8.2, 9.9, 12.1]
```

### `advanced-imputation-methods` ? bloc 7

```text
2.1 0.236 (np.float64(1.636), np.float64(2.564))
```

### `advanced-imputation-methods` ? bloc 8

```text
[[ 1.   2.   2.1]
 [ 2.   3.   4.1]
 [ 3.   4.   6. ]
 [ 4.   5.   8.1]
 [ 5.   6.  10. ]]
```

### `advanced-imputation-methods` ? bloc 9

```text
[[ 1.    2.    3.01]
 [ 2.    4.    6.  ]
 [ 3.    6.    9.  ]
 [ 4.    8.   12.  ]]
```

### `advanced-imputation-methods` ? bloc 10

```text
shift: 0.0 assumed value: 13.0 completed mean: 13.0
shift: 2.0 assumed value: 15.0 completed mean: 13.4
shift: 5.0 assumed value: 18.0 completed mean: 14.0
```

### `regression-methods` ? bloc 1

```text
mean baseline MAE/RMSE: 1.2 1.414
median baseline MAE: 1.2
model MAE/MSE/RMSE: 0.5 0.25 0.5
MAPE percent: 14.5
MAPE with zero target: undefined
R-squared / adjusted R-squared: 0.875 0.75
```

### `regression-methods` ? bloc 2

```text
intercept/slope: [1.0, 2.0]
prediction at x=6: 13.0
```

### `regression-methods` ? bloc 3

```text
{'const': 2.88, 'x1': 1.97, 'x2': -0.63}
coefficient 95% CIs: {0: {'const': 2.7, 'x1': 1.7, 'x2': -0.91}, 1: {'const': 3.05, 'x1': 2.24, 'x2': -0.36}}
partial F: 21.63 p: 0.0 VIF: [2.09 2.09]
```

### `regression-methods` ? bloc 4

```text
mean  mean_ci_lower  mean_ci_upper  obs_ci_lower  obs_ci_upper
0  3.07           2.89           3.25          1.57          4.57
1  3.47           3.28           3.66          1.97          4.97
2  2.30           2.11           2.50          0.80          3.80
```

### `regression-methods` ? bloc 5

```text
first residuals: [-0.508, -0.345, -0.383]
Shapiro p: 0.6362
Breusch-Pagan LM/p: 5.744 0.0165
```

### `regression-methods` ? bloc 6

```text
coefficients: [1.999999999999996, 3.000000000000005, 4.000000000000005, 1.9999999999999991]
slope when z=0: 3.0
slope when z=1: 5.0
```

### `regression-methods` ? bloc 7

```text
Ridge [2.47, 2.47, -0.09]
Lasso [2.48, 2.59, -0.0]
Elastic Net [2.45, 2.46, -0.01]
```

### `regression-methods` ? bloc 8

```text
{'ridge__alpha': 0.1} [26.7 44.2]
```

### `regression-methods` ? bloc 9

```text
CV MAE: {'mean baseline': np.float64(111.3), 'OLS': np.float64(15.1), 'Ridge': np.float64(15.3), 'Lasso': np.float64(15.2), 'Elastic Net': np.float64(19.4), 'KNN': np.float64(57.6), 'tree': np.float64(77.4), 'forest': np.float64(52.0), 'MLP': np.float64(104.8)}
selected: OLS test MAE: 16.4
```

### `regression-methods` ? bloc 10

```text
outer MAE: [14.63, 13.3, 11.34, 12.29]
selected columns after full-data refit: [1, 4, 6]
```

### `classification-methods` ? bloc 1

```text
positive prevalence: 0.1
majority-baseline accuracy: 0.9
positive recall: 0.0
```

### `classification-methods` ? bloc 2

```text
logistic 0.878 0.073
Naive Bayes 0.895 0.044
KNN 0.929 0.036
CART entropy 0.841 0.077
MLP 0.915 0.071
```

### `classification-methods` ? bloc 3

```text
odds ratios (standardized features): [ 5.86  0.55  1.06  1.03  0.21  1.6  13.34]
threshold: 0.2 predicted positives: 31
```

### `classification-methods` ? bloc 4

```text
{'accuracy': 0.88, 'precision': 0.75, 'recall': 0.75, 'specificity': 0.9210526315789473, 'f1': 0.75}
```

### `classification-methods` ? bloc 5

```text
AUC: 0.996
TP, FP, TN, FN: 27 3 25 0
precision/recall points: 56 56 thresholds: 55
```

### `classification-methods` ? bloc 6

```text
original: [6, 2]
oversampled: [6, 6]
undersampled: [2, 2]
```

### `classification-methods` ? bloc 7

```text
[134  16] -> [134 134] test remains: 50
```

### `classification-methods` ? bloc 8

```text
forward 0.949 0.013
L1 selection 0.936 0.017
```

### `clustering-methods` ? bloc 1

```text
raw distance: 100.0
standardized distance: 2.121
```

### `clustering-methods` ? bloc 2

```text
2 0.758 830.7 0.313
3 0.688 1166.4 0.478
4 0.641 1054.5 0.545
5 0.623 1147.4 0.563
Ward clusters: 3 DBSCAN labels including noise: [np.int64(0), np.int64(1), np.int64(2)]
```

### `clustering-methods` ? bloc 3

```text
[20, 28, 15] 47.98
[15, 7, 1] 48.77
```

### `clustering-methods` ? bloc 4

```text
measurement_1       measurement_2      
                count  mean         count  mean
cluster                                        
0                  12 -8.39            12  5.25
1                  11  9.41            11  0.74
2                  12 -1.27            12  4.52
```

### `clustering-methods` ? bloc 5

```text
1 5817.2
2 1033.3
3 94.0
4 79.1
5 65.8
```

### `clustering-methods` ? bloc 6

```text
{1: np.float64(-0.36), 2: np.float64(0.26), 3: np.float64(2.23), 4: np.float64(2.14), 5: np.float64(2.06)} selected k: 3
```

### `clustering-methods` ? bloc 7

```text
run-to-run ARI: 1.0
run-to-run NMI: 1.0
agreement with synthetic labels: 1.0
```

### `clustering-methods` ? bloc 8

```text
drop column 0 partition ARI: 0.902
drop column 1 partition ARI: 0.504
drop column 2 partition ARI: 0.518
```

### `validation-methods` ? bloc 1

```text
train counts/rate: [12, 3] 0.2
test counts/rate: [4, 1] 0.2
```

### `validation-methods` ? bloc 2

```text
KFold [[6, 0], [6, 0], [0, 6]]
StratifiedKFold [[4, 2], [4, 2], [4, 2]]
```

### `validation-methods` ? bloc 3

```text
groups overlap: False
LOO folds: 24
repeated folds: 8
leave-site-out folds: 4
first chronological split: (array([0, 1, 2, 3, 4, 5, 6, 7]), array([ 8,  9, 10, 11]))
```

### `validation-methods` ? bloc 4

```text
sample mean: 4.4
percentile interval: 2.8 6.4
```

### `validation-methods` ? bloc 5

```text
0.004 0.09 0.058
```

### `validation-methods` ? bloc 6

```text
rolling
[0, 1, 2, 3] -> [4, 5]
[2, 3, 4, 5] -> [6, 7]
[4, 5, 6, 7] -> [8, 9]
expanding
[0, 1, 2, 3] -> [4, 5]
[0, 1, 2, 3, 4, 5] -> [6, 7]
[0, 1, 2, 3, 4, 5, 6, 7] -> [8, 9]
```

### `validation-methods` ? bloc 7

```text
training-only mean: 2.0
incorrect all-data mean: 18.33
validation transformed correctly: 69.3
validation transformed with leakage: 2.23
```

### `validation-methods` ? bloc 8

```text
leaked mean accuracy: 0.594
fold-local selection mean accuracy: 0.478
```

### `validation-methods` ? bloc 9

```text
[0.835 0.895 0.885 0.925] mean: 0.885
```

### `validation-methods` ? bloc 10

```text
{'logisticregression__alpha': 10.0} 0.92
```

### `model-comparison` ? bloc 1

```text
McNemar exact p: 0.1435
corrected t and p: 1.395 0.2355 naive SE: 0.0086 corrected SE: 0.0129
paired tests: 0.10453999977837544 0.1875
5x2cv t and p: 1.195 0.2856
```

### `model-comparison` ? bloc 2

```text
Friedman: 14.25 0.0008
average ranks: [1.12 1.88 3.  ] Nemenyi CD: 1.172
Holm adjusted pairwise p-values: [0.0703 0.0234 0.0234]
```

### `regression-project` ? bloc 1

```text
shape: (480, 7) missing: 101
income skew before/after log: 3.01 -0.11
target summary: {'count': 480.0, 'mean': 123.5, 'std': 19.1, 'min': 74.7, '25%': 110.0, '50%': 123.6, '75%': 136.7, 'max': 182.3}
training-mean baseline CV MAE: 15.54 fold SD: 1.06
selected Ridge CV MAE: 7.83 fold SD: 0.94
random forest CV MAE: 8.51 fold SD: 0.96
raw/log nested-CV MAE: 7.84 8.06
best raw/log settings: {'model__alpha': 0.1, 'select__k': 6} {'regressor__model__alpha': 1.0, 'regressor__select__k': 6}
test MAE/RMSE/R2: 7.45 9.29 0.715
first observed/predicted: [(140.0, np.float64(130.4)), (108.6, np.float64(117.1)), (130.2, np.float64(132.1))]
```

### `classification-project` ? bloc 1

```text
class proportions: {0: 0.85, 1: 0.15}
missing predictors: {'debt_ratio': 0, 'income': 24, 'tenure': 0, 'requested_amount': 0, 'segment': 18}
majority baseline CV ROC-AUC: 0.5 fold SD: 0.0
logistic regression CV ROC-AUC: 0.685 fold SD: 0.098
KNN CV ROC-AUC: 0.604 fold SD: 0.103
decision tree CV ROC-AUC: 0.618 fold SD: 0.059
MLP CV ROC-AUC: 0.426 fold SD: 0.095
tuned logistic nested-CV ROC-AUC: 0.691
logistic settings: {'model__C': 0.1, 'select__k': 4}
selected by CV: tuned logistic regression
selected threshold: 0.57
test accuracy/precision/recall/F1/AUC: 0.757 0.341 0.667 0.452 0.744
test confusion matrix [[TN, FP], [FN, TP]]: [[92, 27], [7, 14]]
```

## Exemples manquants et notions incomplètes

Lignes de méthode dont la page référencée ne contient aucun bloc Python : **0**.
Pages sans bloc de code Python : `home`, `advanced-imputation`, `regression`, `classification`, `clustering`, `project`, `revision`, `glossary`, `sources`, `installation`, `publishing`, `project-walkthrough`, `traceability`, `source-inventory`, `code-coverage`.
Exemples manquants ou incomplets au niveau des méthodes : **4**. Leurs noms et routes de page sont indiqués ci-dessous ; consultez [CODE_EXAMPLE_COVERAGE.md](CODE_EXAMPLE_COVERAGE.md) pour connaître les raisons et les liens vers les sources.

- Discussion de MCAR, MAR et MNAR et limites du diagnostic (manquante)
- Random Forest / missForest (`advanced-imputation-methods`)
- ID3 (classification-methods)
- C4.5 (classification-methods)
