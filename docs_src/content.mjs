const chapter = (id, group, title, shortTitle, summary, html, kicker = "GUIDE DE COURS") => ({
  id, group, title, shortTitle, summary, html, kicker, status: "draft",
});

export const pages = [
  {
    id: "home", group: "Commencer", title: "GUIDE D’EXAMEN EN SCIENCE DES DONNÉES", shortTitle: "Vue d’ensemble",
    kicker: "ENSAM · RÉVISION DE L’EXAMEN KDD",
    summary: "Un guide hors ligne fondé sur les sources pour réviser les méthodes de science des données, les exemples Python, la validation des modèles et le raisonnement d’examen.",
    status: "draft",
    html: `
      <div class="callout warning"><strong>Édition en développement.</strong> L’inventaire des sources et la carte des thèmes sont disponibles, mais les exemples pour chaque notion, les contrôles d’exécution et la vérification des pages sources restent incomplets. Consultez l’audit des exemples Python pour connaître l’état actuel.</div>
      <h2>Commencez par la question, puis choisissez la méthode</h2>
      <p>Ce guide suit la démarche KDD, du problème métier jusqu’à un modèle testé et interprétable. Les sept PDF des ateliers de l’ENSAM font autorité pour la terminologie et les méthodes du cours. La feuille de route aide à organiser le contenu, mais ne remplace pas une citation d’atelier.</p>
      <div class="callout"><strong>Limites des sources.</strong> Les PDF des ateliers renvoient à des jeux de données CSV qui ne figurent pas dans le dossier du projet. Le guide ne prétend donc pas reproduire leurs résultats numériques. Les nouveaux exemples exécutables utiliseront des données locales reproductibles et porteront la mention <em>Complément Python / bonnes pratiques</em>.</div>
      <h2>Parcours de révision</h2>
      <ol>
        <li>Comprendre et vérifier les données avant de modéliser.</li>
        <li>Préparer les variables sans fuite d’information entre les partitions de validation.</li>
        <li>Ajuster un modèle de référence, comparer des modèles candidats adaptés et rendre compte de l’incertitude.</li>
        <li>Garder le jeu de test final indépendant jusqu’à la fin des choix de modélisation.</li>
      </ol>
      <h2>Démarche KDD générale</h2>
      <figure class="pipeline-figure" aria-labelledby="pipeline-caption">
        <svg viewBox="0 0 860 190" role="img" aria-labelledby="pipeline-svg-title pipeline-svg-desc">
          <title id="pipeline-svg-title">Démarche d’analyse KDD</title>
          <desc id="pipeline-svg-desc">Question métier, examen des données, préparation, validation, modélisation, interprétation et déploiement, avec retour de l’évaluation vers les étapes précédentes.</desc>
          <defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#147d8b"/></marker></defs>
          <g fill="#e7f3f4" stroke="#147d8b" stroke-width="2">
            <rect x="12" y="38" width="112" height="58" rx="10"/><rect x="136" y="38" width="112" height="58" rx="10"/>
            <rect x="260" y="38" width="112" height="58" rx="10"/><rect x="384" y="38" width="112" height="58" rx="10"/>
            <rect x="508" y="38" width="112" height="58" rx="10"/><rect x="632" y="38" width="104" height="58" rx="10"/>
            <rect x="748" y="38" width="100" height="58" rx="10"/>
          </g>
          <g fill="#142b4a" font-family="Segoe UI, Arial" font-size="13" font-weight="700" text-anchor="middle">
            <text x="68" y="62"><tspan x="68">Question</tspan><tspan x="68" dy="18">métier</tspan></text>
            <text x="192" y="62"><tspan x="192">Examen</tspan><tspan x="192" dy="18">des données</tspan></text>
            <text x="316" y="62"><tspan x="316">Préparer</tspan><tspan x="316" dy="18">les variables</tspan></text>
            <text x="440" y="62"><tspan x="440">Découper et</tspan><tspan x="440" dy="18">valider</tspan></text>
            <text x="564" y="62"><tspan x="564">Ajuster et</tspan><tspan x="564" dy="18">comparer</tspan></text>
            <text x="684" y="62"><tspan x="684">Interpréter</tspan><tspan x="684" dy="18">les résultats</tspan></text>
            <text x="798" y="62"><tspan x="798">Enregistrer ou</tspan><tspan x="798" dy="18">déployer</tspan></text>
          </g>
          <g fill="none" stroke="#147d8b" stroke-width="2" marker-end="url(#arrow)">
            <path d="M124 67 H133 M248 67 H257 M372 67 H381 M496 67 H505 M620 67 H629 M736 67 H745"/>
            <path d="M684 104 V145 H318 V104" stroke-dasharray="6 5"/>
          </g>
          <text x="500" y="166" fill="#627184" font-family="Segoe UI, Arial" font-size="12" text-anchor="middle">L’évaluation peut conduire à améliorer les données, les variables ou la question de modélisation.</text>
        </svg>
        <figcaption id="pipeline-caption">Vue synthétique de la démarche en 22 étapes de la <a href="#/pipeline">partie 0</a>. Cet ordre constitue une synthèse pratique ; chaque étape n’est pas obligatoire pour tous les problèmes.</figcaption>
      </figure>
      <h2>Mentions des sources et des compléments</h2>
      <ul><li><strong>Contenu des ateliers :</strong> associé à un atelier nommé et à une page du PDF.</li><li><strong>Complément Python / bonnes pratiques :</strong> explication, exemple d’API ou méthode ajoutés qui ne sont pas directement établis par la source du cours.</li></ul>
      <p class="source-note">Sources : sept PDF d’ateliers (Ateliers 1 à 7) ; <em>Roadmap Complete KDD Python, 7 Ateliers ENSAM</em>, utilisée uniquement comme référence d’organisation. Consultez l’inventaire des sources et la matrice de traçabilité dans le dépôt.</p>
    `,
  },
  chapter("pipeline", "Partie 0 · Démarche", "Démarche KDD complète", "Démarche KDD", "Un parcours pratique qui va du problème métier à un résultat interprétable évalué de façon indépendante.", `
    <div class="callout warning"><strong>Synthèse du cours.</strong> Cette démarche de bout en bout rassemble des notions des Ateliers 1 à 7 et de la feuille de route. Les cas d’origine des ateliers sont des exercices distincts, et non un projet commun.</div>
    <h2>Vingt-deux étapes avec objectifs, exemples et liens vers les chapitres</h2>
    <ol class="pipeline-steps">
      <li><a href="#/regression-project?section=regression-question"><strong>Comprendre le problème métier.</strong></a> Objectif : définir la décision à prendre et son coût. Exemple : estimer la consommation énergétique d’un bâtiment afin de planifier des travaux d’efficacité énergétique.</li>
      <li><a href="#/classification-project?section=classification-question"><strong>Définir la cible et le moment de la prédiction.</strong></a> Objectif : définir une étiquette disponible au moment de la décision. Exemple : prédire un défaut de paiement uniquement à partir des informations connues au dépôt de la demande.</li>
      <li><a href="#/regression-project?section=regression-code"><strong>Examiner le jeu de données.</strong></a> Objectif : repérer les valeurs manquantes, doublons, plages et problèmes de provenance. Exemple : afficher la forme, le nombre de valeurs manquantes et le résumé de la cible avant l’ajustement.</li>
      <li><a href="#/statistics?section=variable-types"><strong>Classer les types de variables.</strong></a> Objectif : distinguer mesures, catégories, identifiants, dates, cibles et groupes. Exemple : traiter un numéro de client comme un identifiant, même s’il est stocké comme entier.</li>
      <li><a href="#/statistics?section=distribution-shape"><strong>Explorer les distributions et les relations.</strong></a> Objectif : observer les formes, valeurs inhabituelles et associations. Exemple : comparer un histogramme à des résumés robustes avant de choisir une transformation.</li>
      <li><a href="#/missing-strategies?section=mechanisms"><strong>Vérifier la qualité des données et les fuites.</strong></a> Objectif : repérer les valeurs manquantes ou impossibles, les doublons et les informations indisponibles au moment de la prédiction. Exemple : exclure le délai avant paiement d’une prédiction faite au dépôt de la demande.</li>
      <li><a href="#/validation-methods?section=split-design"><strong>Choisir la partition avant d’ajuster le prétraitement.</strong></a> Objectif : faire correspondre l’évaluation à l’usage futur. Exemple : conserver toutes les lignes d’un client dans le même groupe de partitionnement.</li>
      <li><a href="#/missing-strategies?section=simple-imputation"><strong>Traiter les valeurs manquantes.</strong></a> Objectif : choisir une stratégie d’imputation sans apprendre à partir des lignes de validation. Exemple : ajuster un imputeur par médiane séparément dans chaque pli d’entraînement.</li>
      <li><a href="#/statistics?section=iqr-outliers"><strong>Examiner les valeurs aberrantes.</strong></a> Objectif : signaler et étudier les observations inhabituelles. Exemple : vérifier si une forte consommation d’énergie provient d’une erreur d’unité avant de la conserver ou de la transformer.</li>
      <li><a href="#/transform-decisions?section=shape-transforms"><strong>Transformer les variables numériques si nécessaire.</strong></a> Objectif : améliorer la représentation pour un modèle ou stabiliser une relation. Exemple : comparer le logarithme du revenu au revenu brut sur les données de validation.</li>
      <li><a href="#/transform-decisions?section=encoding"><strong>Encoder les variables catégorielles.</strong></a> Objectif : représenter les catégories sans inventer d’ordre. Exemple : encoder la région en indicatrices et traiter une catégorie inconnue à la prédiction.</li>
      <li><a href="#/transform-decisions?section=scaling"><strong>Mettre les variables numériques à l’échelle si nécessaire.</strong></a> Objectif : empêcher les unités de dominer les distances ou la régularisation. Exemple : standardiser les prédicteurs de Ridge sans mettre à l’échelle ceux des arbres.</li>
      <li><a href="#/transform-decisions?section=discretization-and-features"><strong>Créer des variables.</strong></a> Objectif : représenter des non-linéarités ou interactions justifiées par le domaine. Exemple : inclure le produit de la surface par l’âge du bâtiment si les deux influencent la consommation d’énergie.</li>
      <li><a href="#/regression-methods?section=baseline-and-metrics"><strong>Établir une référence.</strong></a> Objectif : quantifier l’amélioration par rapport à une règle simple. Exemple : comparer la régression à la moyenne d’entraînement avant d’ajuster Ridge.</li>
      <li><a href="#/classification-methods?section=classification-baseline"><strong>Choisir des algorithmes candidats.</strong></a> Objectif : comparer des méthodes adaptées aux données et à la décision. Exemple : comparer une régression logistique à un arbre avec la même partition et la même métrique.</li>
      <li><a href="#/regression-methods?section=feature-selection"><strong>Effectuer la sélection de variables uniquement dans la validation.</strong></a> Objectif : éviter d’utiliser les étiquettes mises de côté pour choisir les prédicteurs. Exemple : inclure SelectKBest dans le pipeline transmis à la validation croisée.</li>
      <li><a href="#/validation-methods?section=leakage-and-search"><strong>Régler les hyperparamètres sur les données d’entraînement.</strong></a> Objectif : choisir les réglages sans consulter le jeu de test final. Exemple : utiliser GridSearchCV sur les plis d’entraînement, puis figer le choix.</li>
      <li><a href="#/validation-methods?section=fold-designs"><strong>Utiliser la validation croisée si la structure des données le permet.</strong></a> Objectif : estimer la variation entre partitions d’entraînement et de validation. Exemple : utiliser des plis stratifiés lorsque les classes sont déséquilibrées.</li>
      <li><a href="#/classification-methods?section=cost-imbalance-resampling"><strong>Comparer les modèles avec une métrique adaptée à la décision.</strong></a> Objectif : choisir en fonction du coût réel des erreurs. Exemple : privilégier le rappel lorsqu’omettre un cas positif coûte particulièrement cher.</li>
      <li><a href="#/regression-project?section=regression-interpretation"><strong>Évaluer une fois sur un jeu de test indépendant.</strong></a> Objectif : estimer les performances finales après avoir figé les choix. Exemple : rapporter l’erreur absolue moyenne sur les données mises de côté, dans les unités de la cible.</li>
      <li><a href="#/classification-project?section=classification-interpretation"><strong>Interpréter les résultats et leurs limites.</strong></a> Objectif : expliquer les erreurs, l’incertitude, les différences entre sous-groupes et les hypothèses. Exemple : examiner les faux négatifs et préciser que des données synthétiques ne démontrent pas la validité en conditions réelles.</li>
      <li><a href="#/project-walkthrough?section=project-extended"><strong>Enregistrer et déployer après vérification.</strong></a> Objectif : préserver toute la procédure de prétraitement et de prédiction. Exemple : versionner un pipeline ajusté avec la provenance des données et le rapport d’évaluation.</li>
    </ol>
    <h2>Étapes requises, facultatives ou dépendantes du problème</h2>
    <table><thead><tr><th>Généralement requises</th><th>Conditionnelles</th><th>Généralement facultatives</th></tr></thead><tbody>
      <tr><td>Définir la cible et le moment de prédiction ; examiner les données ; effectuer une partition valide ; comparer à une référence ; éviter les fuites ; évaluer avec une métrique liée à la décision.</td><td>Imputation, mise à l’échelle, transformations, traitement des valeurs aberrantes, création et sélection de variables, rééchantillonnage, réglage des hyperparamètres, tests de significativité statistique.</td><td>Développements polynomiaux, chaque famille de modèles disponible, sélection complexe lorsqu’il y a peu de prédicteurs, tous les tests statistiques réunis dans un même rapport.</td></tr>
    </tbody></table>
    <h2>Point de contrôle des fuites : exemple incorrect, puis correct</h2>
    <p>Une transformation ne doit pas apprendre ses paramètres à partir du jeu de test. Ici, le mauvais ajustement du standardiseur utilise ensemble les lignes d’entraînement et de test : la valeur de test modifie donc la transformation appliquée à l’entraînement.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.preprocessing import StandardScaler

X_train = np.array([[0.0], [1.0], [2.0]])
X_test = np.array([[100.0]])
scaler = StandardScaler().fit(np.vstack([X_train, X_test]))  # wrong: test data affect the fit
print("incorrect mean:", scaler.mean_[0])</code></pre>
    <p><strong>Résultat attendu :</strong> <code>incorrect mean: 25.75</code>. La moyenne d’entraînement doit être calculée uniquement à partir de 0, 1 et 2 ; inclure la valeur de test modifie la transformation et compromet l’indépendance de l’évaluation.</p>
    <p>La méthode correcte place chaque opération apprise dans un <code>Pipeline</code> scikit-learn transmis à la validation croisée. L’<a href="#/regression-project?section=regression-code">exemple complet de régression</a> inclut également l’imputation, la mise à l’échelle, la sélection de variables et le réglage dans la procédure d’entraînement, puis évalue le jeu de test une seule fois.</p>
    <pre><code class="language-python">from sklearn.datasets import make_classification
from sklearn.metrics import accuracy_score
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

X, y = make_classification(n_samples=120, n_features=6, random_state=7)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=7
)
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
cv_scores = cross_val_score(model, X_train, y_train, cv=5, scoring="accuracy")
model.fit(X_train, y_train)
test_accuracy = accuracy_score(y_test, model.predict(X_test))
print(round(cv_scores.mean(), 3), round(test_accuracy, 3))</code></pre>
    <p><strong>Résultat attendu :</strong> <code>0.922 0.933</code> dans l’environnement scikit-learn vérifié. Le premier nombre est la moyenne de la précision sur cinq plis d’entraînement ; le second est la précision mesurée une seule fois sur le jeu de test mis de côté. Ce résultat synthétique illustre le partitionnement et l’utilisation de Pipeline, pas les performances attendues sur un vrai jeu de données.</p>
    <p class="source-note">Sources : feuille de route, p. 3–27 ; Atelier 1, p. 2–14 ; Atelier 2, p. 33–36 ; Atelier 3, p. 23 ; Atelier 4, p. 24–28 ; Atelier 5, p. 3–15 ; Atelier 6, p. 2–15 ; Atelier 7, p. 3–16. Les recommandations d’enregistrement et de déploiement sont des compléments.</p>
  `),
  chapter("statistics", "Partie 1 · Statistiques", "Statistiques descriptives et échantillonnage", "Statistiques et échantillonnage", "Résumer les variables, comprendre les distributions, estimer l’incertitude et concevoir des échantillons pertinents.", `
    <h2 id="variable-types">Types de variables et premiers résumés</h2>
    <p>Les variables numériques représentent des quantités mesurées ou des codes. Les variables catégorielles représentent des modalités nominales (sans ordre) ou ordinales (avec un ordre). Un identifiant qui ressemble à un nombre reste une variable catégorielle ou administrative, et non une quantité mesurée. Le type détermine les résumés et comparaisons pertinents.</p>
    <table><thead><tr><th>Question</th><th>Résumés utiles</th><th>Affichage courant</th></tr></thead><tbody>
      <tr><td>Où se situe le centre de la distribution numérique ?</td><td>Moyenne, médiane ; mode pour les valeurs répétées ou discrètes</td><td>Histogramme, densité, boîte à moustaches</td></tr>
      <tr><td>Quelle est sa dispersion ?</td><td>Variance, écart-type, IQR, MAD, coefficient de variation</td><td>Boîte à moustaches, résumé d’intervalle</td></tr>
      <tr><td>Comment se répartissent les catégories ?</td><td>Effectifs, proportions, nombre de valeurs manquantes</td><td>Diagramme en barres ou tableau de contingence</td></tr>
    </tbody></table>
    <p><strong>Exemple d’identification du type.</strong> Le type de données donne un premier indice, mais seul le dictionnaire de données permet de savoir si un nombre est une quantité mesurée, un code, un identifiant ou la cible.</p>
    <pre><code class="language-python">import pandas as pd

data = pd.DataFrame({
    "customer_id": [101, 102, 103],
    "age_years": [21, 34, 29],
    "region": ["north", "south", "north"],
    "converted": [True, False, True],
})
print(data.dtypes)
print("numeric columns:", data.select_dtypes(include="number").columns.tolist())
print("text/category columns:", data.select_dtypes(include=["object", "category"]).columns.tolist())
print("boolean columns:", data.select_dtypes(include="bool").columns.tolist())
# Semantic roles still come from the data dictionary; dtype alone cannot identify IDs.
roles = {"customer_id": "identifier", "age_years": "numeric measurement",
         "region": "nominal category", "converted": "binary target"}
print(roles)</code></pre>
    <p><strong>Résultat attendu :</strong> <code>dtypes</code> affiche le type de stockage de chaque colonne ; <code>select_dtypes</code> extrait directement les colonnes numériques, textuelles/catégorielles et booléennes. Le dictionnaire métier permet ensuite de reconnaître l’identifiant et la cible. Ne traitez pas chaque colonne entière comme une mesure continue.</p>
    <h2>Tableau de statistiques descriptives</h2>
    <p><strong>Définition et objectif.</strong> Un résumé descriptif regroupe des statistiques d’échantillon courantes pour examiner l’échelle, le centre et la dispersion avant la modélisation. C’est un résumé pratique, pas une description automatique du sens des variables ou de la qualité des données.</p>
    <pre><code class="language-python">import pandas as pd

data = pd.DataFrame({"expense": [2, 3, 3, 4, 18]})
summary = data["expense"].describe()
print(summary[["count", "mean", "std", "50%", "min", "max"]].round(2).to_dict())</code></pre>
    <p><strong>Résultat attendu :</strong> effectif 5, moyenne 6, écart-type empirique d’environ 6,75, médiane 3, minimum 2 et maximum 18. La dispersion est grande car 18 est éloigné des autres observations ; examinez l’histogramme et des résumés robustes avant de décider si cette valeur est valide. <code>describe</code> utilise ici l’écart-type d’échantillon (ddof=1) pour cette Series pandas.</p>
    <h2>Moyenne et médiane</h2>
    <p><strong>Définition.</strong> La moyenne est la somme des valeurs observées divisée par leur nombre. La médiane est la valeur centrale après tri (ou la moyenne des deux valeurs centrales si n est pair). La moyenne minimise l’erreur quadratique pour une prédiction constante ; la médiane minimise l’erreur absolue.</p>
    <div class="formula"><math display="block"><mrow><mover><mi>x</mi><mo>¯</mo></mover><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>x</mi><mi>i</mi></msub></mrow></math></div>
    <p><strong>Exemple.</strong> Pour les dépenses mensuelles 2, 3, 3, 4, 18, la moyenne vaut 6 et la médiane 3. La valeur élevée tire la moyenne vers le haut. Aucune des deux statistiques n’est automatiquement erronée ; choisissez le résumé qui répond à la question.</p>
    <pre><code class="language-python">import numpy as np

x = np.array([2, 3, 3, 4, 18], dtype=float)
print(x.mean(), np.median(x))  # 6.0, 3.0</code></pre>
    <p><strong>Lecture du code et hypothèses :</strong> le tableau contient cinq dépenses mensuelles observées dans la même unité ; <code>x.mean()</code> les additionne et divise par cinq, tandis que <code>np.median(x)</code> les trie et renvoie la valeur centrale. Ces centres descriptifs ne nécessitent pas d’hypothèse de normalité, mais l’échantillon doit représenter la population pour que le résultat soit généralisable. La moyenne minimise les écarts quadratiques ; la médiane minimise les écarts absolus.</p>
    <p><strong>Quand l’utiliser :</strong> utilisez la moyenne lorsque le bilan arithmétique et l’objectif d’erreur quadratique sont pertinents et qu’aucune valeur extrême ne domine la distribution. Utilisez la médiane comme centre robuste d’une distribution asymétrique. Ne réduisez pas la distribution à un seul nombre. Une dépense mensuelle élevée peut rendre la moyenne bien supérieure à une dépense typique.</p>
    <p><strong>Erreurs fréquentes :</strong> rapporter une moyenne sans unités ni n, l’interpréter comme la valeur d’un individu typique lorsque la distribution est asymétrique, ou traiter une moyenne descriptive comme une conclusion causale ou inférentielle. Ici, la moyenne vaut 6 et la médiane 3 ; la valeur 18 relève la moyenne sans déplacer la médiane hors de la valeur centrale.</p>
    <p><strong>À retenir pour l’examen :</strong> indiquer quelle perte chaque centre minimise et comparer les deux lorsque les valeurs extrêmes comptent. <strong>Exercice :</strong> calculer les deux centres de <code>[1, 2, 2, 5, 10]</code>. <strong>Corrigé :</strong> la moyenne vaut 4 et la médiane 2. Source : Atelier 1, p. 4–6.</p>
    <p><strong>Implémentation Python intégrée.</strong> Le module <code>statistics</code> calcule directement ces centres et ne nécessite aucun paquet tiers.</p>
    <pre><code class="language-python">from statistics import mean, median

expenses = [2, 3, 3, 4, 18]
print("mean:", mean(expenses))
print("median:", median(expenses))</code></pre>
    <p><strong>Résultat attendu :</strong> <code>mean: 6</code> et <code>median: 3</code>. La valeur 18 est supérieure de 14 aux autres observations et élève la moyenne arithmétique ; la médiane dépend de la valeur centrale triée, qui reste 3.</p>
    <h3>À retenir pour l’examen</h3><ul><li>Toujours indiquer n et les unités.</li><li>Examiner la distribution avant d’interpréter une moyenne.</li><li>La médiane et l’IQR sont moins sensibles aux valeurs extrêmes que la moyenne et l’écart-type.</li></ul>
    <h2 id="distribution-shape">Dispersion et forme de la distribution</h2>
    <p>La variance d’échantillon utilise le dénominateur n−1 ; l’écart-type en est la racine carrée. L’IQR vaut Q3−Q1. L’écart absolu médian (MAD) est la médiane de |xᵢ−median(x)| ; une estimation robuste cohérente avec une référence normale est souvent 1,4826 × MAD. Le coefficient de variation est l’écart-type/la moyenne ; il n’a de sens que si la moyenne est positive et si le rapport est interprétable dans le contexte.</p>
    <p>Ce petit calcul illustre à la fois un score robuste et le coefficient de variation. Le score z robuste utilise 0,6745 multiplié par (x moins la médiane), puis divisé par le MAD ; il mesure une distance inhabituelle par rapport à la médiane et au MAD. Un seuil signale une valeur à examiner, pas à supprimer automatiquement.</p>
    <pre><code class="language-python">import numpy as np

values = np.array([10, 11, 12, 12, 13, 40], dtype=float)
median = np.median(values)
mad = np.median(np.abs(values - median))
robust_z = 0.6745 * (values - median) / mad
coefficient_of_variation = values.std(ddof=1) / values.mean()
print("median/MAD:", median, mad)
print("robust z:", np.round(robust_z, 2))
print("sample CV (%):", round(100 * coefficient_of_variation, 1))</code></pre>
    <p><strong>Résultat attendu :</strong> la médiane et le MAD valent 12 et 1 ; la valeur 40 a un score z robuste d’environ 18,89, tandis que les autres valeurs sont proches de zéro. Le CV vaut environ 71,3 % pour cet échantillon volontairement extrême. Le MAD est nul dans de nombreux jeux comportant des égalités ; le score est alors indéfini et une autre méthode est nécessaire.</p>
    <p>Les histogrammes montrent la forme d’une distribution ; les boîtes à moustaches résument la médiane, les quartiles et les valeurs extrêmes signalées. L’asymétrie décrit la dissymétrie ; l’aplatissement décrit le poids des queues ou le caractère pointu, selon des formules qui varient avec la convention. Aucune de ces statistiques ne remplace le graphique.</p>
    <div class="callout warning"><strong>Piège des valeurs aberrantes.</strong> La règle de 1,5×IQR du diagramme en boîte signale des valeurs inhabituelles ; elle ne prouve pas qu’elles sont erronées. Ne corrigez une valeur que si les données ou les connaissances du domaine le justifient.</div>
    <figure class="distribution-figure" aria-labelledby="distribution-caption">
      <svg viewBox="0 0 700 245" role="img" aria-labelledby="distribution-title distribution-description">
        <title id="distribution-title">Illustrative histogram and boxplot</title>
        <desc id="distribution-description">A right-skewed sample distribution and its five-number boxplot summary, with a distant observation shown separately.</desc>
        <g fill="none" stroke="#9aa9b8" stroke-width="1"><path d="M54 24 V116 H656"/><path d="M54 138 V218 H656"/><path d="M54 102 H656" stroke-dasharray="3 5" opacity=".45"/></g>
        <g fill="#147d8b" opacity=".82"><rect x="78" y="88" width="48" height="28" rx="3"/><rect x="136" y="57" width="48" height="59" rx="3"/><rect x="194" y="37" width="48" height="79" rx="3"/><rect x="252" y="54" width="48" height="62" rx="3"/><rect x="310" y="75" width="48" height="41" rx="3"/><rect x="368" y="91" width="48" height="25" rx="3"/><rect x="426" y="101" width="48" height="15" rx="3"/><rect x="484" y="106" width="48" height="10" rx="3"/></g>
        <g fill="#627184" font-family="Segoe UI, Arial" font-size="12"><text x="54" y="18">Histogram · illustrative frequency</text><text x="54" y="133">Boxplot · median, quartiles, whiskers, flagged point</text><text x="71" y="132">0</text><text x="206" y="132">2</text><text x="344" y="132">4</text><text x="482" y="132">6</text><text x="620" y="132">8</text></g>
        <g stroke="#142b4a" stroke-width="3" fill="#e7f3f4"><path d="M120 180 H540 M120 166 V194 M540 166 V194"/><rect x="214" y="157" width="174" height="46" rx="4"/><path d="M300 157 V203" stroke="#147d8b" stroke-width="4"/></g>
        <circle cx="622" cy="180" r="6" fill="#d06b36"/><text x="602" y="167" fill="#627184" font-family="Segoe UI, Arial" font-size="12">flagged</text>
      </svg>
      <figcaption id="distribution-caption">Schematic only: use the actual variable scale and inspect flagged observations before interpreting or changing them. Complément Python / bonnes pratiques.</figcaption>
    </figure>
    <pre><code class="language-python">import matplotlib
matplotlib.use("Agg")  # Use a local non-interactive backend in automated runs.
import matplotlib.pyplot as plt
import numpy as np
from scipy.stats import kurtosis, skew

values = np.array([2, 3, 3, 4, 4, 5, 6, 18], dtype=float)
q1, q3 = np.quantile(values, [0.25, 0.75])
iqr = q3 - q1
outliers = values[(values < q1 - 1.5 * iqr) | (values > q3 + 1.5 * iqr)]
fig, axes = plt.subplots(1, 2, figsize=(7, 2.8))
axes[0].hist(values, bins="auto", edgecolor="white")
axes[0].set_title("Histogram")
axes[1].boxplot(values, orientation="horizontal")
axes[1].set_title("Boxplot")
fig.tight_layout()
plt.show()
print("skew:", round(skew(values), 2), "excess kurtosis:", round(kurtosis(values), 2),
      "1.5 x IQR flags:", outliers.tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> l’asymétrie vaut 2,01, l’excès d’aplatissement de Fisher 2,5 et la règle 1,5×IQR signale <code>[18.0]</code>. Ces résumés indiquent une asymétrie à droite et une valeur élevée inhabituelle, à vérifier dans la source des données avant l’analyse.</p>
    <p>L’histogramme montre la forme de la distribution et la boîte à moustaches applique le seuil 1,5×IQR. Les deux graphiques décrivent des observations inhabituelles ; aucun ne prouve une erreur de données ni ne commande la suppression d’une valeur.</p>
    <h3>Variance</h3>
    <p><strong>Définition et objectif.</strong> La variance d’échantillon est la moyenne des distances quadratiques à la moyenne de l’échantillon, avec le dénominateur n−1 : s² = Σ(xᵢ−x̄)²/(n−1). Elle exprime la dispersion en unités au carré. Utilisez-la pour estimer la variabilité d’une population à partir d’un échantillon ; ses unités au carré sont moins intuitives que celles de l’écart-type.</p>
    <pre><code class="language-python">import numpy as np

values = np.array([2.0, 4.0, 6.0])
sample_variance = np.var(values, ddof=1)
print("sample variance:", sample_variance)</code></pre>
    <p><strong>Résultat attendu :</strong> <code>sample variance: 4.0</code>. La moyenne de l’échantillon vaut 4 ; les écarts quadratiques sont 4, 0 et 4, de somme 8, divisée par n−1 = 2. Définissez <code>ddof=1</code> pour cette estimation d’échantillon ; la valeur par défaut <code>ddof=0</code> de NumPy correspond à la convention de population.</p>
    <p><strong>À retenir pour l’examen :</strong> déterminer si les données forment un échantillon ou une population complète. <strong>Erreur fréquente :</strong> utiliser sans le préciser la valeur par défaut de NumPy pour la population lorsqu’on demande la variance d’échantillon.</p>
    <h3>Écart-type</h3>
    <p><strong>Définition et objectif.</strong> L’écart-type d’échantillon est s = √s². Il résume une distance typique à la moyenne dans les unités de mesure d’origine. Utilisez-le pour des distributions à peu près symétriques si les écarts quadratiques sont pertinents ; il est sensible aux valeurs extrêmes.</p>
    <pre><code class="language-python">import numpy as np

heights_cm = np.array([160.0, 162.0, 164.0])
sample_sd = np.std(heights_cm, ddof=1)
print("sample SD (cm):", round(sample_sd, 2))</code></pre>
    <p><strong>Résultat attendu :</strong> <code>sample SD (cm): 2.0</code>. L’estimation vaut 2 cm pour ces trois observations. Elle décrit cet échantillon et ne montre pas s’il représente une population plus large.</p>
    <p><strong>À retenir pour l’examen :</strong> l’écart-type est la racine carrée de la variance et conserve l’unité d’origine. <strong>Erreur fréquente :</strong> le qualifier de mesure robuste de dispersion alors qu’une valeur extrême peut fortement l’influencer.</p>
    <h3>Quantiles et écart interquartile</h3>
    <p><strong>Définition et objectif.</strong> Le quantile p est une valeur telle qu’environ une proportion p des observations lui est inférieure ou égale. L’écart interquartile vaut IQR = Q₃−Q₁ et couvre la moitié centrale. Utilisez les quantiles pour décrire la position et une dispersion robuste. Les conventions d’interpolation des quantiles diffèrent ; précisez celle de la bibliothèque si les quartiles exacts sont importants.</p>
    <pre><code class="language-python">import numpy as np

values = np.array([1, 2, 3, 4, 5, 6, 7, 8], dtype=float)
q1, median, q3 = np.quantile(values, [0.25, 0.50, 0.75])
print("Q1, median, Q3:", q1, median, q3)
print("IQR:", q3 - q1)</code></pre>
    <p><strong>Résultat attendu :</strong> <code>Q1, median, Q3: 2.75 4.5 6.25</code> et <code>IQR: 3.5</code> avec l’interpolation linéaire par défaut de NumPy. L’IQR décrit la moitié centrale et est moins affecté qu’une étendue par une extrémité très éloignée.</p>
    <p><strong>À retenir pour l’examen :</strong> IQR = Q₃−Q₁ ; préciser la convention de calcul des quartiles pour les valeurs exactes. <strong>Erreur fréquente :</strong> comparer des quartiles calculés avec des règles d’interpolation différentes comme s’ils étaient identiques.</p>
    <h3>Écart absolu médian</h3>
    <p><strong>Définition et objectif.</strong> MAD = median(|xᵢ−median(x)|) est une mesure robuste de la dispersion autour de la médiane. Utilisez-la pour des données asymétriques ou comportant des observations extrêmes. Lorsque l’échelle de référence normale est adaptée, une estimation cohérente avec la loi normale vaut 1,4826 × MAD.</p>
    <pre><code class="language-python">import numpy as np

values = np.array([1, 2, 3, 4, 100], dtype=float)
center = np.median(values)
mad = np.median(np.abs(values - center))
print("median:", center, "MAD:", mad)
print("normal-consistent scale:", round(1.4826 * mad, 4))</code></pre>
    <p><strong>Résultat attendu :</strong> médiane 3, MAD 1, échelle cohérente avec la normale 1,4826. La valeur extrême 100 ne domine pas ce résumé du centre et de la dispersion. Si le MAD est nul, un score fondé sur le MAD est indéfini ; ne divisez pas par zéro sans le signaler.</p>
    <p><strong>À retenir pour l’examen :</strong> le MAD calcule la médiane des écarts absolus à la médiane. <strong>Erreur fréquente :</strong> confondre le MAD et son estimation de dispersion normale multipliée par 1,4826.</p>
    <h3>Score z robuste</h3>
    <p><strong>Définition et objectif.</strong> Un score robuste courant est 0,6745(x−médiane)/MAD. Il exprime la distance à la médiane relativement au MAD sur une échelle de référence normale. Utilisez-le pour signaler des observations à examiner, pas pour les qualifier d’erreurs ni les supprimer automatiquement.</p>
    <pre><code class="language-python">import numpy as np

values = np.array([10, 11, 12, 12, 13, 40], dtype=float)
center = np.median(values)
mad = np.median(np.abs(values - center))
if mad == 0:
    raise ValueError("Robust z-score is undefined when MAD is zero")
robust_z = 0.6745 * (values - center) / mad
print("robust z-scores:", np.round(robust_z, 2).tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> <code>[-1.35, -0.67, 0.0, 0.0, 0.67, 18.89]</code>. La valeur 40 est éloignée du centre de cet échantillon par rapport à son MAD. Un score élevé appelle un contrôle de la qualité des données et du contexte ; ce n’est pas une consigne de suppression.</p>
    <p><strong>À retenir pour l’examen :</strong> indiquer la médiane et le MAD utilisés, et vérifier si le MAD vaut zéro. <strong>Erreur fréquente :</strong> traiter un seuil comme une preuve qu’un enregistrement est invalide.</p>
    <h3>Coefficient de variation</h3>
    <p><strong>Définition et objectif.</strong> CV = s/x̄, souvent exprimé en pourcentage. Il compare des dispersions relatives entre mesures d’unités ou d’échelles différentes uniquement si la moyenne est positive et si l’échelle de rapport rend ce ratio pertinent.</p>
    <pre><code class="language-python">import numpy as np

measurements = np.array([48, 50, 52, 50], dtype=float)
mean = measurements.mean()
sample_sd = measurements.std(ddof=1)
cv_percent = 100 * sample_sd / mean
print("mean:", mean, "sample SD:", round(sample_sd, 3))
print("CV (%):", round(cv_percent, 2))</code></pre>
    <p><strong>Résultat attendu :</strong> moyenne 50, écart-type d’échantillon d’environ 1,633, CV d’environ 3,27 %. L’écart-type de l’échantillon représente environ 3,27 % de la moyenne. Le CV ne convient pas si la moyenne est nulle ou négative, ou si l’échelle de rapport n’a pas d’interprétation pertinente.</p>
    <p><strong>À retenir pour l’examen :</strong> le CV mesure une dispersion relative, généralement en pourcentage. <strong>Erreur fréquente :</strong> comparer des CV lorsque l’échelle n’a pas de zéro pertinent ou que la moyenne est proche de zéro.</p>
    <h3>Asymétrie</h3>
    <p><strong>Définition et objectif.</strong> L’asymétrie résume la dissymétrie d’une distribution autour de sa moyenne. Une asymétrie positive indique une queue droite plus longue ou influente ; une asymétrie négative indique une queue gauche. Examinez aussi un graphique, car quelques observations peuvent fortement modifier la mesure.</p>
    <pre><code class="language-python">import numpy as np
from scipy.stats import skew

values = np.array([2, 3, 3, 4, 4, 5, 6, 18], dtype=float)
value = skew(values, bias=False)
print("adjusted sample skewness:", round(value, 3))</code></pre>
    <p><strong>Résultat attendu :</strong> l’asymétrie corrigée de l’échantillon vaut <code>2.509</code>. La valeur 18 éloignée crée une longue queue droite. L’asymétrie n’est pas un test de normalité et est instable dans les petits échantillons.</p>
    <p><strong>À retenir pour l’examen :</strong> relier le signe à la direction de la queue et examiner le graphique. <strong>Erreur fréquente :</strong> utiliser la seule asymétrie pour déclarer qu’une distribution est normale ou non normale.</p>
    <h3>Aplatissement</h3>
    <p><strong>Définition et objectif.</strong> L’excès d’aplatissement de Fisher est le quatrième moment central standardisé moins 3 ; selon la convention de population correspondante, une référence normale vaut donc 0. Un excès positif indique souvent des queues plus lourdes. Avant de comparer des résultats, vérifiez la correction de biais et la convention Fisher/Pearson de la fonction utilisée.</p>
    <pre><code class="language-python">import numpy as np
from scipy.stats import kurtosis

values = np.array([2, 3, 3, 4, 4, 5, 6, 18], dtype=float)
excess = kurtosis(values, fisher=True, bias=False)
print("adjusted Fisher excess kurtosis:", round(excess, 3))</code></pre>
    <p><strong>Résultat attendu :</strong> l’excès d’aplatissement de Fisher corrigé vaut <code>6.641</code>. La queue de cet échantillon a plus d’influence que celle d’une référence normale. Les résumés fondés sur le quatrième moment sont particulièrement instables avec de petits échantillons.</p>
    <p><strong>À retenir pour l’examen :</strong> préciser si la sortie est l’excès de Fisher ou l’aplatissement de Pearson, ainsi que la correction de biais utilisée. <strong>Erreur fréquente :</strong> comparer des résultats calculés selon des conventions différentes.</p>
    <h3 id="iqr-outliers">Repérer les valeurs aberrantes avec 1,5 × IQR</h3>
    <p><strong>Définition et objectif.</strong> La règle de la boîte à moustaches signale les points inférieurs à Q₁−1,5IQR ou supérieurs à Q₃+1,5IQR. Il s’agit d’une règle descriptive de présélection. Utilisez-la pour repérer les observations à examiner ; des observations rares mais valides peuvent être importantes.</p>
    <pre><code class="language-python">import numpy as np

values = np.array([2, 3, 3, 4, 4, 5, 6, 18], dtype=float)
q1, q3 = np.quantile(values, [0.25, 0.75])
iqr = q3 - q1
lower, upper = q1 - 1.5 * iqr, q3 + 1.5 * iqr
flags = values[(values < lower) | (values > upper)]
print("fences:", round(lower, 3), round(upper, 3))
print("flagged values:", flags.tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> les bornes sont −0,375 et 8,625 ; la valeur signalée est <code>[18.0]</code>. Vérifiez s’il s’agit d’une erreur de saisie ou d’une valeur extrême valide avant de décider de son traitement dans l’analyse.</p>
    <p><strong>À retenir pour l’examen :</strong> calculer les deux bornes à partir de Q₁, Q₃ et IQR. <strong>Erreur fréquente :</strong> supprimer toutes les valeurs signalées sans vérifier leur signification.</p>
    <h3>Histogram</h3>
    <p><strong>Définition et objectif.</strong> Un histogramme regroupe les observations numériques en classes et affiche des effectifs ou des densités. Utilisez-le pour examiner la forme, les lacunes et les queues ; la largeur des classes modifie l’aspect du graphique et doit être choisie avec soin.</p>
    <pre><code class="language-python">import matplotlib.pyplot as plt
import numpy as np

values = np.array([2, 3, 3, 4, 4, 5, 6, 18], dtype=float)
edges = [0, 4, 8, 12, 16, 20]
counts, _ = np.histogram(values, bins=edges)
plt.hist(values, bins=edges, edgecolor="black")
plt.xlabel("Measurement")
plt.ylabel("Count")
plt.title("Histogram of eight measurements")
plt.show()
print("bin counts:", counts.tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> les effectifs des classes sont <code>[3, 4, 0, 0, 1]</code> pour les bornes affichées. La dernière barre isolée rend la valeur élevée visible ; ces classes sont illustratives et doivent être adaptées à l’échelle et à la question.</p>
    <p><strong>À retenir pour l’examen :</strong> choisir et indiquer des bornes de classes pertinentes. <strong>Erreur fréquente :</strong> changer la largeur des classes entre les groupes, puis comparer les hauteurs des barres comme si leur échelle était identique.</p>
    <h3>Boîte à moustaches</h3>
    <p><strong>Définition et objectif.</strong> Une boîte à moustaches affiche la médiane, les quartiles, les moustaches et les points au-delà de la règle des moustaches. Utilisez-la pour comparer les dispersions et valeurs extrêmes possibles entre groupes, en gardant à l’esprit que les moustaches sont une convention graphique, et non un verdict de nettoyage des données.</p>
    <pre><code class="language-python">import matplotlib.pyplot as plt
import numpy as np

values = np.array([2, 3, 3, 4, 4, 5, 6, 18], dtype=float)
quartiles = np.quantile(values, [0.25, 0.5, 0.75])
fig, axis = plt.subplots()
axis.boxplot(values, orientation="horizontal")
axis.set_xlabel("Measurement")
axis.set_title("Boxplot of eight measurements")
plt.show()
print("Q1, median, Q3:", quartiles.tolist())
print("observations:", len(values))</code></pre>
    <p><strong>Résultat attendu :</strong> les quartiles sont <code>[3.0, 4.0, 5.25]</code> et n vaut 8 ; le graphique distingue 18 au-delà de la moustache supérieure. Il signale un point à examiner, mais ne permet pas de conclure qu’il est erroné.</p>
    <p><strong>À retenir pour l’examen :</strong> la boîte va de Q₁ à Q₃ et la ligne représente la médiane. <strong>Erreur fréquente :</strong> interpréter les extrémités des moustaches comme le minimum et le maximum dans toutes les implémentations de boîte à moustaches.</p>
    <h2>Relations et comparaisons de groupes</h2>
    <p>La corrélation résume l’association entre deux variables numériques. Pour une variable numérique comparée entre plusieurs groupes, présentez les effectifs et les résumés de distribution avant de tester les différences. Ni une association ni une différence entre groupes ne constitue automatiquement un résultat causal. Les tests détaillés de différence de moyennes et de proportions figurent sur la <a href="#/inference">page d’inférence</a>.</p>
    <h3>Corrélation de Pearson</h3>
    <p><strong>Définition et objectif.</strong> Le r de Pearson mesure l’association linéaire entre deux variables numériques. H₀ : la corrélation linéaire de la population est nulle ; H₁ : elle ne l’est pas. Utilisez-le lorsqu’une relation linéaire est pertinente et examinez un nuage de points pour repérer valeurs extrêmes et courbure. L’inférence suppose des paires indépendantes et, pour le test exact habituel sur petit échantillon, une loi normale bivariée.</p>
    <pre><code class="language-python">from scipy.stats import pearsonr

study_hours = [1, 2, 3, 4, 5]
exam_score = [1, 3, 2, 5, 4]
result = pearsonr(study_hours, exam_score)
print("Pearson r:", round(result.statistic, 3))
print("two-sided p-value:", round(result.pvalue, 4))</code></pre>
    <p><strong>Résultat attendu :</strong> r vaut 0,8 et la valeur p bilatérale est environ 0,1041. Ce très petit échantillon ne fournit pas de preuve solide contre une corrélation linéaire nulle. Il s’agit d’une association, pas d’une preuve qu’un temps d’étude supplémentaire cause une hausse du score.</p>
    <p><strong>À retenir pour l’examen :</strong> vérifiez la linéarité et les points influents avant de rapporter r. <strong>Erreur fréquente :</strong> interpréter une corrélation comme un effet causal.</p>
    <h3>Corrélation de rang de Spearman</h3>
    <p><strong>Définition et objectif.</strong> Le rho de Spearman est une corrélation de Pearson appliquée aux rangs ; il mesure une association monotone. H₀ : l’association des rangs dans la population est nulle ; H₁ : elle ne l’est pas. Utilisez-le pour des mesures ordinales ou des relations monotones qui ne sont pas nécessairement linéaires. Les observations doivent être indépendantes ; les ex æquo affectent le calcul des rangs et, sur petit échantillon, les valeurs p sont peu précises.</p>
    <pre><code class="language-python">from scipy.stats import spearmanr

study_hours = [1, 2, 3, 4, 5]
ranked_score = [1, 4, 2, 5, 3]
result = spearmanr(study_hours, ranked_score)
print("Spearman rho:", round(result.statistic, 3))
print("two-sided p-value:", round(result.pvalue, 4))</code></pre>
    <p><strong>Résultat attendu :</strong> rho vaut 0,5 et p environ 0,3910. L’association des rangs est positive dans ce très petit échantillon, mais le résultat demeure incertain. Une corrélation de rangs n’implique pas que la relation sur l’échelle d’origine soit linéaire ou causale.</p>
    <p><strong>À retenir pour l’examen :</strong> Spearman utilise les rangs et porte sur une association monotone. <strong>Erreur fréquente :</strong> le présenter comme un test général de toute relation non linéaire.</p>
    <h3>Nuage de points</h3>
    <p><strong>Définition et objectif.</strong> Un nuage de points place une variable numérique sur chaque axe. Examinez-le avant de calculer la corrélation pour vérifier la direction, la forme, les groupes et les points influents ; un seul coefficient peut masquer ces caractéristiques.</p>
    <pre><code class="language-python">import matplotlib.pyplot as plt

study_hours = [1, 2, 3, 4, 5]
exam_score = [1, 3, 2, 5, 4]
plt.scatter(study_hours, exam_score)
plt.xlabel("Study hours")
plt.ylabel("Exam score")
plt.title("Study hours and exam score")
plt.show()
print("paired observations:", len(study_hours))</code></pre>
    <p><strong>Résultat attendu :</strong> un nuage de cinq points et <code>paired observations: 5</code>. Le graphique montre que les scores varient pour des durées d’étude semblables. À lui seul, il ne permet pas de distinguer une cause de facteurs de confusion ou de sélection.</p>
    <p><strong>À retenir pour l’examen :</strong> examinez les points, les groupes et la forme de la courbe avant de résumer. <strong>Erreur fréquente :</strong> masquer une courbure ou un motif propre à un sous-groupe derrière un coefficient de corrélation unique.</p>
    <h3>Résultat numérique par groupe</h3>
    <p><strong>Définition et objectif.</strong> Les résumés par groupe montrent comment une mesure numérique se répartit entre les niveaux d’une variable catégorielle. Indiquez n et au moins une mesure de position et de dispersion ; la moyenne et la médiane répondent à des questions différentes.</p>
    <pre><code class="language-python">import pandas as pd

measurements = pd.DataFrame({
    "group": ["A", "A", "A", "B", "B", "B"],
    "temperature": [18.0, 20.0, 22.0, 24.0, 25.0, 29.0],
})
summary = measurements.groupby("group")["temperature"].agg(
    count="count", mean="mean", median="median", sample_sd="std"
)
print(summary.round(2).to_string())</code></pre>
    <p><strong>Résultat attendu :</strong> le groupe A a n=3, une moyenne de 20, une médiane de 20 et un écart type d’échantillon de 2 ; le groupe B a n=3, une moyenne de 26, une médiane de 25 et un écart type de 2,65. Ces résumés décrivent uniquement les échantillons observés ; une différence entre groupes n’est pas automatiquement causale.</p>
    <p><strong>À retenir pour l’examen :</strong> indiquez l’effectif, la position et la dispersion de chaque groupe. <strong>Erreur fréquente :</strong> comparer des moyennes sans vérifier l’asymétrie, les valeurs aberrantes ou l’inégalité des effectifs.</p>
    <p class="source-note">Source : Atelier 1, p. 13–14 pour les associations et les résumés numériques par groupe. Les exemples de tests et leurs hypothèses figurent sur la page d’inférence.</p>
    <h2>Échantillonnage et taille d’échantillon</h2>
    <p>Le plan d’échantillonnage détermine quelle quantité de la population peut être estimée et avec quelle incertitude. Une graine reproductible permet de répéter une illustration ; elle ne rend pas représentatif un échantillon de convenance.</p>
    <h3>Échantillon aléatoire simple avec Python</h3>
    <p><strong>Définition et objectif.</strong> Chaque unité a la même probabilité d’être sélectionnée. Utilisez ce plan lorsqu’une liste complète de la population est disponible et qu’il n’est pas nécessaire de tenir compte de sous-groupes ou de grappes lors de la sélection.</p>
    <pre><code class="language-python">import random

population = list(range(1, 13))
sample = random.Random(7).sample(population, k=4)
print("selected IDs:", sample)</code></pre>
    <p><strong>Résultat attendu :</strong> <code>selected IDs: [6, 3, 7, 1]</code>. Ces quatre identifiants distincts forment un échantillon aléatoire simple des 12 unités listées ; la graine fixe sert uniquement à reproduire le tirage.</p>
    <p><strong>À retenir pour l’examen :</strong> le tirage se fait ici sans remise et chaque unité a la même probabilité d’inclusion. <strong>Erreur fréquente :</strong> considérer une graine fixe comme une preuve de représentativité de la base de sondage.</p>
    <h3>Échantillon aléatoire simple avec NumPy</h3>
    <p><strong>Implémentation.</strong> Le générateur de NumPy permet d’effectuer des tirages reproductibles dans des tableaux et des traitements numériques plus vastes.</p>
    <pre><code class="language-python">import numpy as np

population = np.arange(1, 13)
rng = np.random.default_rng(7)
sample = rng.choice(population, size=4, replace=False)
print("selected IDs:", sample.tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> <code>selected IDs: [9, 7, 11, 8]</code>. La séquence du générateur NumPy diffère de celle du module Python <code>random</code>, même si la graine est identique ; utilisez le résultat de la bibliothèque choisie.</p>
    <p><strong>À retenir pour l’examen :</strong> <code>replace=False</code> empêche de sélectionner plusieurs fois la même unité. <strong>Erreur fréquente :</strong> attendre la même séquence pseudoaléatoire de bibliothèques différentes simplement parce que la graine est identique.</p>
    <h3>Échantillon aléatoire simple avec pandas</h3>
    <p><strong>Implémentation.</strong> <code>DataFrame.sample</code> sélectionne des lignes entières, ce qui est pratique lorsque chaque ligne représente une unité d’échantillonnage.</p>
    <pre><code class="language-python">import pandas as pd

population = pd.DataFrame({"id": range(1, 13), "value": range(101, 113)})
sample = population.sample(n=4, random_state=7)
print("selected IDs:", sample["id"].tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> <code>selected IDs: [8, 11, 3, 6]</code>. Il s’agit d’un échantillonnage aléatoire simple par ligne lorsque chaque ligne est une unité de la population ; les entités répétées ou les probabilités d’inclusion inégales exigent un autre plan.</p>
    <p><strong>À retenir pour l’examen :</strong> définissez la ligne comme unité d’échantillonnage. <strong>Erreur fréquente :</strong> échantillonner les lignes alors qu’une personne ou entité apparaît plusieurs fois et ne doit être sélectionnée qu’une fois.</p>
    <h3>Échantillon systématique</h3>
    <p><strong>Définition et objectif.</strong> Choisissez un départ aléatoire, puis chaque unité k-ième. Utilisez cette méthode pour une base ordonnée lorsque des intervalles réguliers sont pratiques. Vérifiez si une périodicité de l’ordre pourrait correspondre à l’intervalle de sélection.</p>
    <pre><code class="language-python">import random
import numpy as np

population = np.arange(1, 13)
n = 4
step = len(population) // n
start = random.Random(7).randrange(step)
sample = population[start::step][:n]
print("random start (zero-based):", start)
print("selected IDs:", sample.tolist(), "interval:", step)</code></pre>
    <p><strong>Résultat attendu :</strong> départ 1, identifiants <code>[2, 5, 8, 11]</code>, intervalle 3. Cette illustration suppose que N est un multiple exact de n ; dans les autres cas, définissez soigneusement la règle d’inclusion au lieu d’omettre ou de dupliquer des unités.</p>
    <p><strong>À retenir pour l’examen :</strong> k ≈ N/n et choisissez au hasard le départ dans le premier intervalle. <strong>Erreur fréquente :</strong> ignorer une périodicité dans l’ordre de la base.</p>
    <h3>Échantillonnage stratifié : allocation égale</h3>
    <p><strong>Définition et objectif.</strong> Divisez la population en strates mutuellement exclusives et échantillonnez dans chacune. L’allocation égale prélève le même effectif dans chaque strate ; elle peut améliorer la couverture des petits groupes, mais l’estimation d’une moyenne globale peut nécessiter des pondérations lorsque les strates diffèrent en taille. Elle se distingue de l’exemple de l’atelier avec une allocation proportionnelle de 5 %.</p>
    <pre><code class="language-python">import random

strata = {"north": [1, 2, 3, 4, 5, 6], "south": [7, 8, 9, 10, 11, 12]}
rng = random.Random(7)
sample = {name: rng.sample(ids, k=2) for name, ids in strata.items()}
print("two per stratum:", sample)</code></pre>
    <p><strong>Résultat attendu :</strong> <code>{'north': [3, 2], 'south': [10, 7]}</code>. Deux unités sont tirées dans chaque groupe, quelle que soit la taille de la strate. Pour une population réelle de tailles inégales, conservez les effectifs de population par strate afin de calculer des estimations pondérées.</p>
    <p><strong>À retenir pour l’examen :</strong> l’allocation égale améliore la couverture des sous-groupes ; des estimations globales pondérées peuvent être nécessaires. <strong>Erreur fréquente :</strong> supposer que des effectifs égaux représentent proportionnellement des strates de tailles inégales.</p>
    <h3>Échantillonnage stratifié : allocation proportionnelle</h3>
    <p><strong>Définition et objectif.</strong> L’allocation proportionnelle rend approximativement égale la fraction échantillonnée dans chaque strate, nₕ ≈ nNₕ/N. Utilisez-la pour obtenir un échantillon dont la composition des sous-groupes ressemble à celle de la population ; définissez explicitement l’arrondi et les effectifs minimums par sous-groupe.</p>
    <pre><code class="language-python">import random

strata = {"north": list(range(1, 9)), "south": list(range(9, 13))}
allocation = {"north": 4, "south": 2}  # 6 of 12, proportional to sizes 8 and 4
rng = random.Random(7)
sample = {name: rng.sample(strata[name], k=allocation[name]) for name in strata}
print("proportional sample:", sample)</code></pre>
    <p><strong>Résultat attendu :</strong> <code>{'north': [6, 2, 4, 1], 'south': [9, 11]}</code>. Chaque strate fournit la moitié de sa population, et l’échantillon conserve donc la composition 2:1 de la population.</p>
    <p><strong>À retenir pour l’examen :</strong> répartissez selon nₕ ≈ nNₕ/N et indiquez l’arrondi. <strong>Erreur fréquente :</strong> confondre allocation proportionnelle et allocation égale.</p>
    <h3>Échantillonnage en grappes à un degré</h3>
    <p><strong>Définition et objectif.</strong> Sélectionnez des grappes au hasard et incluez toutes les unités qu’elles contiennent. Utilisez ce plan lorsque les groupes constituent des unités d’échantillonnage pratiques, en tenant compte de la similarité intra-grappe dans les calculs d’incertitude.</p>
    <pre><code class="language-python">import random

clusters = {"A": [1, 2, 3], "B": [4, 5, 6], "C": [7, 8, 9], "D": [10, 11, 12]}
chosen = random.Random(7).choice(list(clusters))
sample = clusters[chosen]  # every unit in the selected cluster is included
print("selected cluster:", chosen)
print("selected IDs:", sample)</code></pre>
    <p><strong>Résultat attendu :</strong> la grappe <code>C</code> est sélectionnée et toutes ses unités <code>[7, 8, 9]</code> sont incluses. Il s’agit d’un échantillonnage en grappes à un degré, et non d’un tirage limité à quelques membres de C.</p>
    <p><strong>À retenir pour l’examen :</strong> les unités du premier degré sont des grappes et chaque membre d’une grappe sélectionnée est mesuré. <strong>Erreur fréquente :</strong> traiter les observations regroupées comme indépendantes lors de l’estimation de l’incertitude.</p>
    <h3>Échantillonnage en grappes à deux degrés</h3>
    <p><strong>Méthode complémentaire.</strong> Échantillonnez d’abord les grappes, puis les unités au sein de celles-ci. Cette méthode réduit le travail de terrain lorsque le recensement de chaque membre est coûteux, mais l’analyse doit refléter les deux degrés de sélection. Dans l’exemple de l’atelier, on sélectionne des agences et on inclut tous les clients de celles-ci.</p>
    <pre><code class="language-python">import random

clusters = {"A": [1, 2, 3], "B": [4, 5, 6], "C": [7, 8, 9], "D": [10, 11, 12]}
rng = random.Random(7)
chosen_clusters = rng.sample(list(clusters), k=2)
sample = {name: rng.sample(clusters[name], k=2) for name in chosen_clusters}
print("selected clusters:", chosen_clusters)
print("sampled units per cluster:", sample)</code></pre>
    <p><strong>Résultat attendu :</strong> les grappes <code>['C', 'A']</code> sont sélectionnées, avec les unités <code>{'C': [8, 7], 'A': [1, 3]}</code>. Contrairement à un échantillonnage à un degré, toutes les unités des grappes sélectionnées ne sont pas observées.</p>
    <p><strong>À retenir pour l’examen :</strong> consignez la sélection des grappes et l’échantillonnage à l’intérieur de celles-ci. <strong>Erreur fréquente :</strong> appeler un échantillonnage à deux degrés un échantillonnage en grappes à un degré, ou ignorer les probabilités de l’un des degrés.</p>
    <h3>Taille pour estimer une moyenne et correction de population finie</h3>
    <p><strong>Définition et objectif.</strong> Pour une approximation normale bilatérale avec écart type de planification σ connu et marge E, n₀ = (zσ/E)². Pour un tirage sans remise dans une population finie N, n = n₀/[1+(n₀−1)/N]. Ces formules ne tiennent compte ni de la non-réponse ni d’un effet de plan complexe.</p>
    <pre><code class="language-python">import math

z = 1.96
population_sd = 10
margin = 2
N = 100
n0 = (z * population_sd / margin) ** 2
n_finite = n0 / (1 + (n0 - 1) / N)
print("infinite-population n, rounded up:", math.ceil(n0))
print("finite-population n, rounded up:", math.ceil(n_finite))</code></pre>
    <p><strong>Résultat attendu :</strong> 97 avant correction et 50 après correction pour N=100. La population finie est petite par rapport à l’échantillon non corrigé ; le tirage sans remise réduit donc la taille n nécessaire. Augmentez-la pour tenir compte de la non-réponse prévue, au besoin.</p>
    <p><strong>À retenir pour l’examen :</strong> précisez z, l’écart type de planification, la marge, la taille finie N et la règle d’arrondi. <strong>Erreur fréquente :</strong> considérer ce résultat valable pour un plan en grappes ou ignorer la non-réponse.</p>
    <h3>Taille pour comparer deux proportions</h3>
    <p><strong>Définition et objectif.</strong> Pour des groupes indépendants de même taille, l’approximation de planification du cours est n = 2p̄(1−p̄)(z₁₋α/₂+z₁₋β)²/(p₁−p₂)² par groupe, où p̄=(p₁+p₂)/2. Elle suppose des résultats de Bernoulli indépendants et ne tient compte ni des grappes, ni de l’attrition, ni de plusieurs tests principaux. L’atelier illustre la comparaison de 30 % à 40 %, avec α=0,05 et une puissance de 80 %.</p>
    <pre><code class="language-python">import math

p1, p2 = 0.30, 0.40
z_alpha, z_power = 1.96, 0.84
p_bar = (p1 + p2) / 2
n_per_group = 2 * p_bar * (1 - p_bar) * (z_alpha + z_power) ** 2 / (p2 - p1) ** 2
print("n before rounding:", round(n_per_group, 1))
print("required n per group:", math.ceil(n_per_group))</code></pre>
    <p><strong>Résultat attendu :</strong> n vaut 356,7 avant arrondi ; il faut donc recruter 357 personnes par groupe. Ce calcul reproduit la formule de planification de l’atelier (Atelier 1, p. 24). Il reste approximatif ; tenez compte des grappes, de l’attrition et du plan de test final lors de la planification d’une étude.</p>
    <p><strong>À retenir pour l’examen :</strong> précisez p₁, p₂, α, la puissance et la répartition par groupe. <strong>Erreur fréquente :</strong> calculer n sans définir une différence pertinente ni tenir compte des grappes et de l’attrition.</p>
    <p class="source-note">Source : Atelier 1, p. 2–26, notamment les types de variables p. 2–4, la tendance centrale p. 6, la dispersion p. 8–10, la forme p. 10–12, les relations p. 13–14, l’échantillonnage p. 15–20 et la taille d’échantillon/les comparaisons p. 20–26. Les détails de mise en œuvre sont des compléments Python / bonnes pratiques ; les fichiers CSV associés aux ateliers n’étaient pas disponibles.</p>
  `),
  chapter("transform", "Partie 2 · Préparation", "Transformations et encodage", "Transformer et encoder", "Choisir les échelles, transformations de distribution, encodages catégoriels et variables selon le modèle et les résultats de validation.", `
    <h2>Transformer X ou transformer y</h2>
    <p>La transformation d’un prédicteur X modifie la représentation fournie au modèle. La transformation de la cible y modifie l’objectif de prédiction et nécessite généralement une transformation inverse avant l’interprétation des résultats. Pour une régression sur une cible logarithmique, exp(log y prédit) estime généralement une médiane conditionnelle lorsque les erreurs logarithmiques sont symétriques, et non la moyenne conditionnelle. L’atelier source présente la correction de smearing de Duan pour prédire une moyenne ou un total.</p>
    <h2>Mise à l’échelle : l’adapter à l’algorithme</h2>
    <table><thead><tr><th>Méthode</th><th>Effet habituel</th><th>Point de vigilance</th></tr></thead><tbody>
      <tr><td>Standardisation</td><td>Soustraire la moyenne d’entraînement et diviser par son écart-type.</td><td>Les valeurs aberrantes influencent ces deux statistiques.</td></tr>
      <tr><td>Min–max</td><td>Ramener les minimum et maximum d’entraînement à une plage choisie.</td><td>Les valeurs futures peuvent sortir de cette plage.</td></tr>
      <tr><td>Mise à l’échelle robuste</td><td>Centrer sur la médiane et mettre à l’échelle selon une plage de quantiles.</td><td>Ne supprime pas les valeurs inhabituelles.</td></tr>
    </tbody></table>
    <p>Effectuez la mise à l’échelle dans un pipeline pour KNN, de nombreuses méthodes fondées sur la distance et les modèles linéaires pénalisés. Les arbres de décision et leurs ensembles n’en ont généralement pas besoin.</p>
    <pre><code class="language-python">import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression

X_train = pd.DataFrame({"age": [23, 41, 35, 52, 29, 46],
                        "income": [31.0, 62.0, None, 74.0, 45.0, 58.0],
                        "segment": ["A", "B", "A", "C", "B", "A"]})
y_train = [0, 1, 0, 1, 0, 1]
X_test = pd.DataFrame({"age": [38, 55], "income": [50.0, None],
                       "segment": ["D", "B"]})
numeric_columns = ["age", "income"]
categorical_columns = ["segment"]
numeric = Pipeline([
    ("impute", SimpleImputer(strategy="median")),
    ("scale", StandardScaler()),
])
categorical = Pipeline([
    ("impute", SimpleImputer(strategy="most_frequent")),
    ("encode", OneHotEncoder(handle_unknown="ignore")),
])
preprocess = ColumnTransformer([
    ("num", numeric, numeric_columns),
    ("cat", categorical, categorical_columns),
])
model = Pipeline([
    ("preprocess", preprocess),
    ("classifier", LogisticRegression(max_iter=1000)),
])
model.fit(X_train, y_train)
print(model.predict(X_test))</code></pre>
    <p><strong>Résultat attendu :</strong> les prédictions sont <code>[0, 1]</code>. Le prétraitement catégoriel apprend les catégories uniquement à partir des lignes d’entraînement ; le niveau D, inconnu dans les données de test, est donc ignoré par l’encodeur. Cet exemple présente un ColumnTransformer et un Pipeline autonomes ; le prétraitement doit rester dans chaque pli de validation.</p>
    <h2>Transformer la forme d’une distribution</h2>
    <p>Log et log1p peuvent réduire l’asymétrie à droite si les valeurs le permettent. La racine carrée est une option plus modérée pour les valeurs non négatives. Box–Cox exige des valeurs positives. Yeo–Johnson accepte zéro et les valeurs négatives. Les transformations par rangs et quantiles modifient les espacements et peuvent réduire la sensibilité aux valeurs extrêmes, mais changent aussi l’interprétation.</p>
    <pre><code class="language-python">import numpy as np
from scipy.stats import rankdata
from sklearn.preprocessing import (KBinsDiscretizer, MinMaxScaler, PolynomialFeatures,
                                   PowerTransformer, QuantileTransformer,
                                   RobustScaler, StandardScaler)

positive_train = np.array([[1.0], [2.0], [4.0], [8.0], [16.0]])
mixed_train = np.array([[-3.0], [-1.0], [0.0], [2.0], [7.0]])
log_values = np.log(positive_train)
logged = np.log1p(positive_train)
square_root = np.sqrt(positive_train)
standard = StandardScaler().fit_transform(positive_train)
minmax = MinMaxScaler().fit_transform(positive_train)
robust = RobustScaler().fit_transform(positive_train)
average_ranks = rankdata(mixed_train.ravel())
box_cox = PowerTransformer(method="box-cox", standardize=False).fit_transform(positive_train)
yeo_johnson = PowerTransformer(method="yeo-johnson", standardize=False).fit_transform(mixed_train)
quantiles = QuantileTransformer(n_quantiles=5, output_distribution="normal", random_state=7)
normal_scores = quantiles.fit_transform(mixed_train)
bins = KBinsDiscretizer(n_bins=3, encode="ordinal", strategy="quantile")
bin_ids = bins.fit_transform(positive_train)
interactions = PolynomialFeatures(degree=2, include_bias=False).fit_transform(
    np.array([[1.0, 2.0], [2.0, 3.0], [3.0, 5.0]])
)
print("log1p:", np.round(logged[:, 0], 2))
print("square root:", np.round(square_root[:, 0], 2))
print("average ranks:", average_ranks)
print("standardized:", np.round(standard[:, 0], 2))
print("min-max:", np.round(minmax[:, 0], 2))
print("robust-scaled:", np.round(robust[:, 0], 2))
print(np.round(box_cox[:, 0], 2), np.round(yeo_johnson[:, 0], 2))
print("log:", np.round(log_values[:, 0], 2))
print("quantile-normal:", np.round(normal_scores[:, 0], 2))
print("quantile bins:", bin_ids.astype(int).ravel())
print("polynomial/interaction features:", interactions.tolist())</code></pre>
    <p><strong>Résultat attendu (scikit-learn 1.10.0) :</strong> log1p [0.69, 1.10, 1.61, 2.20, 2.83] ; log [0.00, 0.69, 1.39, 2.08, 2.77] ; racine carrée [1.00, 1.41, 2.00, 2.83, 4.00] ; rangs [1, 2, 3, 4, 5]. Valeurs standardisées : [−0.95, −0.77, −0.40, 0.33, 1.80] ; valeurs min-max : [0.00, 0.07, 0.20, 0.47, 1.00] ; valeurs mises à l’échelle robuste : [−0.50, −0.33, 0.00, 0.67, 2.00]. Box–Cox renvoie [0.00, 0.69, 1.39, 2.08, 2.77], Yeo–Johnson renvoie [−4.09, −1.15, 0.00, 1.60, 4.38], les scores normaux par quantiles sont [−5.20, −0.67, 0.00, 0.67, 5.20] et les classes de quantiles sont [0, 1, 1, 2, 2]. Les lignes polynomiales/interactions sont [[1,2,1,2,4], [2,3,4,6,9], [3,5,9,15,25]]. Ces sorties illustrent les différences d’échelle, de domaine et d’espacement entre transformations.</p>
    <p>Cet exemple ajuste chaque transformation apprise sur les valeurs d’entraînement affichées. Lors de l’évaluation, ajustez chaque transformation apprise séparément dans chaque pli d’entraînement. Box–Cox n’accepte ni zéro ni les valeurs négatives ; utilisez Yeo–Johnson si le domaine les comprend. Les transformations par quantiles et rangs modifient les espacements ; les variables polynomiales et d’interaction augmentent la flexibilité du modèle.</p>
    <div class="formula"><math display="block"><mrow><msub><mi>T</mi><mi>λ</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mrow><msup><mi>x</mi><mi>λ</mi></msup><mo>−</mo><mn>1</mn></mrow><mi>λ</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>x</mi><mo>&gt;</mo><mn>0</mn></mrow></math></div>
    <p>Évaluez les transformations candidates sur les mêmes partitions de validation et avec la métrique adaptée à la décision. Ne choisissez pas une transformation uniquement parce qu’elle rend l’histogramme plus proche d’une loi normale.</p>
    <p><strong>À retenir pour l’examen et erreurs fréquentes :</strong> ajustez un standardiseur ou les seuils appris des quantiles/classes uniquement sur le pli d’entraînement ; ne standardisez pas avant le partitionnement. Log exige des valeurs positives ; log1p exige x &gt; −1 ; la racine carrée exige des valeurs non négatives. Box–Cox exige des valeurs strictement positives, alors que Yeo–Johnson accepte zéro et les valeurs négatives. Les transformations par rangs et quantiles modifient les espacements ; n’interprétez pas leurs distances dans les unités d’origine. La discrétisation perd de l’information. Les puissances polynomiales et interactions ajoutent de la flexibilité et doivent être validées. L’encodage one-hot est une référence pour les catégories nominales ; les codes ordinaux exigent un ordre réel ; l’encodage de la cible doit être calculé hors pli. Évaluez les cibles transformées dans les unités d’origine et ne les choisissez pas à partir du jeu de test.</p>
    <h2>Encodage et création de variables</h2>
    <p>L’encodage one-hot est une référence générale pour les catégories nominales. L’encodage ordinal convient uniquement lorsque l’ordre des catégories a un sens et que le modèle sait l’utiliser. L’encodage de la cible remplace une catégorie par un résumé de la cible ; utilisez un lissage et des valeurs hors pli pour les lignes d’entraînement afin d’éviter les fuites.</p>
    <p>Les variables polynomiales et d’interaction permettent à un modèle linéaire de représenter certaines relations non linéaires ou combinées. Ajoutez-les uniquement si le domaine ou les résultats de validation justifient cette complexité supplémentaire.</p>
    <h2>Transformer la cible et comparer les modèles candidats</h2>
    <pre><code class="language-python">import numpy as np
from sklearn.compose import TransformedTargetRegressor
from sklearn.datasets import make_regression
from sklearn.linear_model import Ridge
from sklearn.model_selection import KFold, cross_val_score, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, raw_y = make_regression(n_samples=160, n_features=5, noise=15, random_state=7)
y = np.exp((raw_y - raw_y.min()) / 150.0)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=7)
regressor = make_pipeline(StandardScaler(), Ridge(alpha=1.0))
log_model = TransformedTargetRegressor(
    regressor=regressor, func=np.log1p, inverse_func=np.expm1
)
folds = KFold(n_splits=5, shuffle=True, random_state=7)
mae = -cross_val_score(log_model, X_train, y_train, cv=folds,
                       scoring="neg_mean_absolute_error")
log_model.fit(X_train, y_train)
print("CV MAE:", round(mae.mean(), 3), "test predictions:",
      np.round(log_model.predict(X_test[:3]), 2))</code></pre>
    <p><strong>Résultat attendu :</strong> l’erreur absolue moyenne MAE en validation croisée à cinq plis est de 0,48 et les trois premières prédictions de test après transformation inverse sont [4.75, 6.67, 8.38]. Le wrapper ajuste le régresseur sur log1p(y), puis transforme les prédictions en sens inverse. Utilisez les mêmes plis et la même métrique pour le comparer à un modèle dont la cible n’est pas transformée. Pour prédire une moyenne arithmétique avec des erreurs logarithmiques, envisagez la correction de smearing de Duan ; une exponentiation simple vise généralement une médiane.</p>
    <p><strong>Exemple de correction de smearing de Duan.</strong> Ajustez le modèle sur log(y), exponentiez la réponse logarithmique ajustée pour obtenir une prédiction proche d’une médiane, puis multipliez par la moyenne de exp(résidus d’entraînement) afin d’estimer une moyenne arithmétique sous les hypothèses du modèle.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.linear_model import LinearRegression

x_train = np.arange(1, 7, dtype=float).reshape(-1, 1)
log_y_train = np.array([1.1, 1.4, 1.6, 2.0, 2.2, 2.6])
model = LinearRegression().fit(x_train, log_y_train)
log_prediction = model.predict([[7.0]])[0]
median_like_prediction = np.exp(log_prediction)
smearing_factor = np.mean(np.exp(log_y_train - model.predict(x_train)))
mean_prediction = median_like_prediction * smearing_factor
print("smearing factor:", round(smearing_factor, 3))
print("exponentiated prediction:", round(median_like_prediction, 3))
print("smeared mean prediction:", round(mean_prediction, 3))</code></pre>
    <p><strong>Résultat attendu :</strong> le facteur de smearing est d’environ 1,001, l’exponentiation donne 17,230 et la prédiction moyenne corrigée vaut 17,248. La première valeur après transformation inverse vise une quantité centrale sur l’échelle logarithmique ; le smearing l’ajuste avec les résidus d’entraînement pour prédire la moyenne. La correction suppose que le comportement des résidus sur l’échelle logarithmique est représentatif ; évaluez les prédictions sur des données mises de côté et dans les unités d’origine.</p>
    <p class="source-note">Source : Atelier 2, p. 4–36 ; cible logarithmique et exemple de Duan p. 14–15 ; encodage de la cible avec protections hors pli p. 24–27. La feuille de route § 2 organise les méthodes. Les API et sorties ont été exécutées avec scikit-learn 1.10.0 dans l’environnement d’assurance qualité.</p>
  `),
  chapter("missing", "Partie 3 · Données manquantes", "Valeurs manquantes", "Valeurs manquantes", "Déterminer pourquoi des valeurs manquent avant de choisir leur suppression, une imputation simple ou une méthode de séries temporelles.", `
    <h2>MCAR, MAR et MNAR</h2>
    <ul><li><strong>MCAR :</strong> l’absence de valeurs n’est liée ni aux valeurs observées ni aux valeurs non observées.</li><li><strong>MAR :</strong> les informations observées peuvent expliquer l’absence de valeurs.</li><li><strong>MNAR :</strong> après prise en compte des informations observées, l’absence dépend toujours de la valeur non observée.</li></ul>
    <p>Il s’agit d’hypothèses sur le processus de génération et d’enregistrement des données, et non d’étiquettes qu’une carte des valeurs manquantes pourrait prouver. Appuyez-vous sur les connaissances du domaine et sur une analyse de sensibilité.</p>
    <h2>Diagnostiquer avant de traiter</h2>
    <ol><li>Compter les valeurs manquantes et calculer leur taux par variable.</li><li>Vérifier si les absences se regroupent par ligne, période, site ou sous-groupe.</li><li>Comparer les caractéristiques observées des lignes avec et sans valeur.</li><li>Consigner pourquoi chaque traitement est défendable pour l’analyse.</li></ol>
    <h2>Suppression et imputation simple</h2>
    <p>La suppression des cas complets est simple, mais peut réduire la précision et introduire un biais. L’imputation par la moyenne réduit la variance et affaiblit les relations ; la médiane et le mode sont des références robustes mais ignorent les relations entre variables. Ajoutez un indicateur de valeur manquante lorsque l’absence elle-même peut apporter une information.</p>
    <h3>Imputation par la moyenne d’une variable numérique à peu près symétrique</h3>
    <pre><code class="language-python">from statistics import mean

values = [12.0, 14.0, None, 16.0]
fill_value = mean(value for value in values if value is not None)
imputed = [fill_value if value is None else value for value in values]
print("training mean:", fill_value)
print("imputed values:", imputed)</code></pre>
    <p><strong>Résultat attendu :</strong> la moyenne observée dans l’entraînement vaut 14 et remplace la valeur manquante. Cette méthode suppose que la moyenne est pertinente pour la variable numérique ; la valeur insérée réduit la variance observée et peut affaiblir les corrélations. Calculez-la uniquement sur les données d’entraînement.</p>
    <p><strong>Définition et objectif :</strong> l’imputation par la moyenne remplace chaque valeur manquante par la moyenne arithmétique des valeurs observées dans l’entraînement, <code>mean = sum(x_i) / n_observed</code>. Elle fournit une valeur numérique simple pour qu’une méthode ultérieure puisse accepter la ligne.</p>
    <p><strong>Calcul détaillé :</strong> (12 + 14 + 16) / 3 = 14 ; la troisième valeur manquante devient donc 14. Dans le code, le générateur écarte <code>None</code>, <code>mean</code> calcule la statistique d’entraînement et la compréhension de liste ne remplace que les valeurs manquantes.</p>
    <p><strong>À utiliser :</strong> comme référence transparente pour une variable numérique peu manquante et approximativement symétrique, en ajustant l’imputeur dans chaque pli d’entraînement. <strong>Ne pas l’utiliser seule</strong> si la variable est très asymétrique, comporte des valeurs extrêmes influentes ou si l’analyse doit conserver une incertitude et des relations valides entre variables. La méthode suppose que la moyenne d’entraînement est représentative des valeurs à imputer ; ce code ne permet pas d’établir MCAR.</p>
    <p><strong>Erreurs fréquentes :</strong> calculer la moyenne avant la séparation entraînement/test, considérer la valeur insérée comme une observation réelle ou interpréter la variance réduite comme une propriété réelle des données. Comparez avec la médiane ou une méthode fondée sur un modèle ; conservez un indicateur seulement si l’absence peut être informative et sera connue au moment de la prédiction.</p>
    <p><strong>À retenir pour l’examen :</strong> mémoriser la formule et savoir que la moyenne est sensible aux valeurs extrêmes et réduit la variance lors d’une imputation simple. <strong>Exercice :</strong> compléter <code>[3, 7, None]</code>. <strong>Corrigé :</strong> la moyenne des valeurs observées vaut 5 ; on obtient <code>[3, 7, 5]</code>. Source : Atelier 3, p. 12–15.</p>
    <h3>Imputation par la médiane d’une variable numérique asymétrique</h3>
    <pre><code class="language-python">from statistics import median

values = [12.0, 15.0, None, 100.0]
fill_value = median(value for value in values if value is not None)
imputed = [fill_value if value is None else value for value in values]
print("training median:", fill_value)
print("imputed values:", imputed)</code></pre>
    <p><strong>Résultat attendu :</strong> la médiane observée vaut 15 et remplace donc la valeur manquante. La médiane est moins sensible à la valeur 100 que la moyenne, mais elle traite toujours les lignes indépendamment et ne préserve ni la dispersion ni les relations d’origine.</p>
    <p><strong>Définition et objectif :</strong> l’imputation par la médiane remplace les valeurs numériques manquantes par la valeur centrale des observations d’entraînement ordonnées. Pour <code>[12, 15, 100]</code>, l’observation centrale est 15 ; c’est pourquoi le code remplace la valeur manquante par 15.</p>
    <p><strong>À utiliser :</strong> comme référence simple pour une variable numérique asymétrique ou présentant des valeurs extrêmes légitimes. Elle exige une échelle numérique ordonnée et un échantillon d’entraînement représentatif. Elle ne résout pas les problèmes de relations multivariées ou de biais liés aux absences et réduit également la variance.</p>
    <p><strong>Lecture du code :</strong> le générateur écarte <code>None</code> des données d’entraînement observées ; <code>median</code> ordonne les valeurs et renvoie celle du milieu, puis la compréhension de liste ne remplit que la cellule manquante. Comparez à la moyenne : la valeur 100 l’éloigne bien davantage que la médiane.</p>
    <p><strong>Erreurs fréquentes :</strong> calculer la médiane sur les données d’entraînement et de test ensemble, confondre robustesse aux valeurs extrêmes et absence de biais, ou omettre un indicateur de valeur manquante sans tenir compte du contexte de prédiction. Pour des groupes répétés, une médiane par groupe peut être plus adaptée, mais il faut prévoir une valeur de repli pour les groupes peu représentés.</p>
    <p><strong>À retenir pour l’examen :</strong> la médiane est un centre associé à l’erreur absolue et est moins sensible aux valeurs extrêmes que la moyenne. <strong>Exercice :</strong> imputer <code>[2, 8, None, 40]</code>. <strong>Corrigé :</strong> la médiane observée de 2, 8 et 40 vaut 8 ; la liste complétée est donc <code>[2, 8, 8, 40]</code>. Source : Atelier 3, p. 12–15.</p>
    <h3>Imputation par le mode d’une variable catégorielle</h3>
    <pre><code class="language-python">from statistics import mode

values = ["blue", "green", "blue", None, "blue", "red"]
observed = [value for value in values if value is not None]
fill_value = mode(observed)
imputed = [fill_value if value is None else value for value in values]
print("training mode:", fill_value)
print("imputed categories:", imputed)</code></pre>
    <p><strong>Résultat attendu :</strong> la catégorie observée la plus fréquente, « bleu », remplace la valeur manquante. Cette méthode est simple pour une variable catégorielle, mais peut surreprésenter la catégorie majoritaire. En cas d’égalité, définissez et documentez la règle de départage.</p>
    <p><strong>Définition et objectif :</strong> l’imputation par le mode remplace une catégorie manquante par la catégorie la plus fréquente parmi les lignes observées de l’entraînement. Elle préserve une modalité valide pour les méthodes qui n’acceptent pas d’étiquette manquante.</p>
    <p><strong>À utiliser :</strong> lorsqu’une référence simple est nécessaire pour une variable catégorielle nominale ou discrète. Cette méthode suppose que le mode de l’entraînement constitue une valeur de remplacement raisonnable. Ne présentez pas la modalité imputée comme une vérité connue ; si l’absence est informative, envisagez une catégorie « manquant » ou un indicateur distinct et validez ce choix.</p>
    <p><strong>Lecture du code et comparaison :</strong> le code retire les valeurs manquantes, appelle <code>mode</code> sur les catégories observées, puis ne remplace que <code>None</code>. Contrairement au remplacement numérique par la moyenne ou la médiane, il ne peut pas calculer une moyenne d’étiquettes. En cas d’égalité, la règle doit être explicite et déterministe.</p>
    <p><strong>Erreurs fréquentes :</strong> choisir le mode à partir des lignes de validation ou de test, ne pas prévoir de valeur de repli pour une nouvelle catégorie à la prédiction, et augmenter la catégorie majoritaire sans vérifier les effets par classe ou groupe. <strong>À retenir pour l’examen :</strong> le mode est une référence catégorielle fondée sur les fréquences ; il ne prouve pas qu’une ligne manquante appartient à cette catégorie. <strong>Exercice :</strong> compléter <code>["A", None, "B", "A"]</code>. <strong>Corrigé :</strong> le mode est A, le résultat est donc <code>["A", "A", "B", "A"]</code>. Source : Atelier 3, p. 12–15.</p>
    <h3>Ajouter un indicateur de valeur manquante</h3>
    <pre><code class="language-python">values = [12.0, 14.0, None, 16.0]
missing_flag = [int(value is None) for value in values]
training_mean = sum(value for value in values if value is not None) / sum(
    value is not None for value in values
)
filled = [training_mean if value is None else value for value in values]
print("filled:", filled)
print("was missing:", missing_flag)</code></pre>
    <p><strong>Résultat attendu :</strong> la troisième ligne reçoit la moyenne 14 et l’indicateur 1 ; les lignes observées reçoivent l’indicateur 0. Conservez l’indicateur uniquement s’il est disponible au moment de la prédiction et si la validation confirme son utilité.</p>
    <h2>Séries temporelles</h2>
    <p>La propagation avant reporte la dernière valeur observée ; la propagation arrière utilise une observation ultérieure et peut introduire des informations futures dans une prédiction passée. L’interpolation suppose une trajectoire entre les points observés. N’utilisez que les informations disponibles au moment de la prédiction.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.impute import SimpleImputer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge

X_train = np.array([[1.0, 20.0], [2.0, np.nan], [3.0, 24.0],
                    [4.0, 26.0], [5.0, 28.0]])
y_train = np.array([12.0, 15.0, 19.0, 22.0, 25.0])
X_test = np.array([[6.0, np.nan], [7.0, 32.0]])
model = make_pipeline(
    SimpleImputer(strategy="median", add_indicator=True),
    StandardScaler(),
    Ridge(alpha=1.0),
)
model.fit(X_train, y_train)
predictions = model.predict(X_test)
print("predictions:", np.round(predictions, 2).tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> le pipeline ajusté affiche deux prédictions numériques pour les lignes de test. Son imputeur par médiane, son indicateur de valeurs manquantes, son standardiseur et son modèle Ridge sont tous appris uniquement à partir des lignes d’entraînement ; les lignes de test sont transformées ensuite.</p>
    <p class="source-note">Source : Atelier 3, p. 2–23 ; définitions des mécanismes p. 6–8 ; suppression p. 9–11 ; méthodes simples p. 12–17 ; séries temporelles p. 18–22 ; fuite p. 23 ; feuille de route § 3.</p>
  `),
  chapter("advanced-imputation", "Partie 4 · Imputation avancée", "Imputation avancée", "Imputation avancée", "Comparer les méthodes fondées sur des modèles en tenant compte de leurs hypothèses, de leur variance et de leur incertitude.", `
    <h2>Choisir selon la structure des données et l’objectif</h2>
    <table><thead><tr><th>Méthode</th><th>Situation adaptée</th><th>Limite principale</th></tr></thead><tbody>
      <tr><td>KNN / donneur</td><td>Il existe des lignes complètes similaires et les variables sont mises à l’échelle de façon pertinente.</td><td>La distance, l’échelle et le grand nombre de variables peuvent rendre les voisins peu pertinents.</td></tr>
      <tr><td>Régression</td><td>Les prédicteurs expliquent la variable numérique manquante.</td><td>Les imputations déterministes sous-estiment souvent l’incertitude.</td></tr>
      <tr><td>PMM</td><td>Une valeur observée plausible est préférable à une prédiction impossible.</td><td>La méthode dépend d’un ensemble de donneurs et d’un modèle prédictif adaptés.</td></tr>
      <tr><td>Arbre / forêt</td><td>Les relations non linéaires et les prédicteurs mixtes sont importants.</td><td>Le calcul peut être coûteux et l’interprétation difficile.</td></tr>
      <tr><td>MICE / IterativeImputer</td><td>Plusieurs variables ont des valeurs manquantes interdépendantes et des modèles conditionnels itératifs sont plausibles.</td><td>Vérifier la convergence et la spécification du modèle ; un seul jeu imputé ne représente pas toute l’incertitude.</td></tr>
      <tr><td>EM / ACP itérative</td><td>Une structure distributionnelle ou de faible rang est défendable.</td><td>Les hypothèses peuvent être restrictives, et la convergence ne prouve pas que la méthode est correcte.</td></tr>
    </tbody></table>
    <h2>Appariement sur la moyenne prédite</h2>
    <p>PMM prédit une valeur manquante, recherche les observations dont la moyenne prédite est similaire, puis emprunte la valeur observée d’un donneur. Dans de nombreuses situations, cette méthode préserve mieux des valeurs plausibles que les prédictions de régression sans contrainte.</p>
    <h2>Imputation multiple et règles de Rubin</h2>
    <p>Créez plusieurs jeux de données complétés plausibles, analysez chacun d’eux, puis combinez les estimations et l’incertitude intra et inter-imputations. Le résultat combiné reflète l’incertitude d’imputation ; un seul tableau complété ne le fait pas.</p>
    <h2>Évaluation et sensibilité MNAR</h2>
    <p>Si la vérité terrain est connue dans un jeu simulé ou masqué, masquez des cellules connues et comparez les imputations. Dans des données réelles, les valeurs manquantes sont inconnues : cette évaluation ne mesure donc les performances que pour le mécanisme de masquage choisi. On ne peut généralement pas identifier MNAR à partir des seules données observées ; faites varier un paramètre de sensibilité explicite et indiquez comment les conclusions évoluent.</p>
    <p class="source-note">Source : Atelier 4, p. 2–28 ; KNN, p. 5–9 ; régression/PMM, p. 10–14 ; forêts et équations chaînées, p. 15–17 ; Rubin, p. 18–20 ; EM/ACP, p. 21–23 ; sensibilité à partir de la p. 24 ; feuille de route, § 4.</p>
  `),
  chapter("regression", "Partie 5 · Régression", "Régression", "Régression", "Prédire des résultats numériques en utilisant une référence simple, des contrôles diagnostiques et une validation adaptée au cas d’usage.", `
    <h2>Référence simple et métriques</h2>
    <p>Pour une prédiction constante, la moyenne minimise l’erreur quadratique et la médiane minimise l’erreur absolue. MAE est l’erreur absolue moyenne ; RMSE pénalise davantage les grandes erreurs ; MAPE est instable lorsque les cibles sont nulles ou proches de zéro. R² compare la somme des carrés des résidus à celle de la référence fondée sur la moyenne d’entraînement et peut être négatif sur les données de test.</p>
    <h2>Régression linéaire et OLS</h2>
    <div class="formula"><math display="block"><mrow><mi>y</mi><mo>=</mo><msub><mi>β</mi><mn>0</mn></msub><mo>+</mo><msub><mi>β</mi><mn>1</mn></msub><msub><mi>x</mi><mn>1</mn></msub><mo>+</mo><mo>⋯</mo><mo>+</mo><msub><mi>β</mi><mi>p</mi></msub><msub><mi>x</mi><mi>p</mi></msub><mo>+</mo><mi>ε</mi></mrow></math></div>
    <p>OLS choisit les coefficients qui minimisent la somme des carrés des résidus. Une pente représente la variation moyenne conditionnelle associée à une unité du prédicteur, les autres prédicteurs inclus étant fixés ; elle n’indique pas automatiquement un lien de causalité.</p>
    <p>Examinez les résidus pour repérer une structure ou une variance changeante. La normalité sert surtout à l’inférence sur de petits échantillons ; elle n’est pas nécessaire pour ajuster un modèle OLS. L’indépendance dépend du plan d’échantillonnage. La multicolinéarité augmente l’incertitude des coefficients ; VIF est un diagnostic, pas un seuil universel de suppression de variables.</p>
    <h2>Régularisation et solutions non linéaires</h2>
    <p>Ridge ajoute une pénalité L2 et réduit les coefficients. Lasso ajoute une pénalité L1 et peut ramener certains coefficients à zéro. Standardisez les prédicteurs et choisissez la pénalité dans la validation. L’atelier de régression fourni présente Ridge et Lasso ; Elastic Net et la régression par forêt aléatoire sont des compléments demandés.</p>
    <ul><li>La régression KNN calcule la moyenne des valeurs cibles voisines et dépend de l’échelle et de k.</li><li>Un arbre de régression représente des découpages non linéaires, mais peut devenir instable s’il n’est pas limité.</li><li>Un MLP peut représenter des relations non linéaires, mais nécessite une mise à l’échelle et une validation soignées.</li></ul>
    <h2>Sélection de variables</h2>
    <p>La sélection doit se faire dans le pli d’entraînement. La sélection ascendante et celle par Lasso peuvent surajuster si elles sont évaluées sur les mêmes données que celles utilisées pour choisir les variables.</p>
    <p class="source-note">Source : Atelier 5, p. 3–15 ; OLS, p. 6–7 ; Ridge/Lasso, p. 8 ; KNN, p. 9 ; arbre, p. 10 ; MLP, p. 11 ; sélection, p. 13 ; tests, p. 14–15. Les modèles complémentaires seront signalés explicitement.</p>
  `),
  chapter("classification", "Partie 6 · Classification", "Classification", "Classification", "Choisir un classifieur et un seuil de décision en fonction du coût et des conséquences des erreurs.", `
    <h2>Commencer par une référence et définir la classe positive</h2>
    <p>Précisez quelle étiquette est positive et ce que signifient concrètement un faux positif et un faux négatif. La référence fondée sur la classe majoritaire donne un point de comparaison, mais peut masquer de mauvaises performances sur la classe minoritaire.</p>
    <h2>Matrice de confusion et métriques</h2>
    <table><thead><tr><th>Mesure</th><th>Formule</th><th>Question traitée</th></tr></thead><tbody>
      <tr><td>Exactitude</td><td>(TP+TN)/N</td><td>Quelle proportion des prédictions est correcte ?</td></tr>
      <tr><td>Précision</td><td>TP/(TP+FP)</td><td>Parmi les prédictions positives, quelle proportion est réellement positive ?</td></tr>
      <tr><td>Rappel / sensibilité</td><td>TP/(TP+FN)</td><td>Parmi les cas positifs réels, quelle proportion a été détectée ?</td></tr>
      <tr><td>Spécificité</td><td>TN/(TN+FP)</td><td>Parmi les cas négatifs réels, quelle proportion a été rejetée ?</td></tr>
      <tr><td>F1</td><td>2PR/(P+R)</td><td>Quel est l’équilibre harmonique entre précision et rappel ?</td></tr>
    </tbody></table>
    <p>ROC-AUC mesure le classement des observations pour différents seuils, pas la calibration ni l’utilité métier. Les courbes précision-rappel sont souvent plus informatives lorsque la classe positive est rare. Choisissez un seuil à partir des données de validation et des coûts explicites des erreurs.</p>
    <h2>Familles de modèles présentées dans l’atelier</h2>
    <ul><li>Naive Bayes : référence probabiliste simple fondée sur des hypothèses d’indépendance conditionnelle.</li><li>KNN : dépend des distances et de la mise à l’échelle ; la prédiction utilise les exemples étiquetés voisins.</li><li>ID3/C4.5/CART : algorithmes d’arbres qui utilisent des règles de séparation et d’élagage différentes.</li><li>Régression logistique : modélise les log-cotes en fonction linéaire des variables.</li><li>MLP : modèle neuronal non linéaire qui nécessite un contrôle de l’échelle et de l’arrêt de l’apprentissage.</li></ul>
    <h2>Déséquilibre des classes et rééchantillonnage</h2>
    <p>Les poids de classes, le sous-échantillonnage, le suréchantillonnage, SMOTE et le changement de seuil agissent sur des aspects différents du problème. Le rééchantillonnage doit se faire dans chaque pli d’entraînement ; ne rééchantillonnez jamais le jeu de validation ou de test mis de côté.</p>
    <h2>Comparer les modèles avec des prédictions appariées</h2>
    <p>Le test de McNemar utilise les cas où deux classifieurs ne sont pas d’accord. Pour plusieurs modèles évalués sur les mêmes blocs, l’atelier présente Friedman, Nemenyi, Holm, des variantes du test t apparié, Wilcoxon et la validation croisée 5×2 de Dietterich. La significativité statistique ne remplace ni la taille d’effet ni le coût pratique.</p>
    <p class="source-note">Source : Atelier 6, p. 2–15, notamment les métriques p. 6–7, les familles de modèles p. 8–12, la sélection de variables p. 13 et les comparaisons p. 14–15 ; feuille de route, §§ 7 et 9.</p>
  `),
  chapter("clustering", "Partie 7 · Regroupement", "Regroupement non supervisé", "Clustering", "Découvrir des groupes sans étiquettes, puis vérifier si leur structure est stable et utile.", `
    <h2>Préparer les variables avant de calculer les distances</h2>
    <p>Le clustering dépend des variables, de leur échelle, de la distance et de l’algorithme. Une variable de grande amplitude peut dominer la distance euclidienne. Choisissez des variables qui décrivent le comportement étudié et excluez des entrées du clustering les étiquettes et les informations postérieures au résultat.</p>
    <h2>Méthodes</h2>
    <ul><li><strong>K-means :</strong> affecte les observations à k centroïdes et minimise la distance euclidienne quadratique intra-groupe ; il dépend de l’initialisation et des valeurs aberrantes.</li><li><strong>PAM/K-medoids :</strong> utilise des représentants observés (médoïdes), ce qui permet des dissimilarités plus générales ; son coût dépasse celui de K-means.</li><li><strong>CLARA :</strong> approche PAM pour les grands jeux de données à l’aide d’échantillons.</li><li><strong>Clustering hiérarchique :</strong> construit un dendrogramme selon une méthode de liaison ; la méthode de Ward est liée à la géométrie euclidienne quadratique.</li><li><strong>DBSCAN :</strong> détecte des régions denses selon un rayon de voisinage et un nombre minimal de points ; il peut signaler des points comme bruit.</li></ul>
    <h2>Choisir et valider k</h2>
    <p>Le graphique du coude, le coefficient de silhouette, la statistique du gap, les indices de Calinski-Harabasz et de Davies-Bouldin apportent des points de vue différents. Aucun indice ne prouve à lui seul que les groupes sont pertinents. Vérifiez leur stabilité sur plusieurs rééchantillonnages ou partitions, puis décrivez les profils avec, si possible, des variables qui n’ont pas servi à définir les groupes.</p>
    <p>ARI et NMI comparent les groupes obtenus aux étiquettes connues lorsqu’elles sont disponibles pour l’évaluation. N’utilisez pas les étiquettes de vérité terrain cachées pour choisir les groupes dans une analyse non supervisée.</p>
    <h2>Interprétation et sélection de variables</h2>
    <p>Indiquez la taille des groupes, les variables qui les distinguent, leur dispersion interne, leur sensibilité au prétraitement et les actions que l’on pourrait prendre à partir des segments. Si de petites modifications du pipeline changent fortement le résultat, la segmentation est instable.</p>
    <p class="source-note">Source : Atelier 7, p. 3–16 ; méthodes, p. 4–8 ; indices pour choisir le nombre de groupes à partir de la p. 9 ; validation, p. 10–13 ; bruit, p. 14 ; sélection des variables, p. 15 ; feuille de route, § 8.</p>
  `),
  chapter("validation", "Partie 8 · Validation", "Validation et comparaison statistique", "Validation et tests", "Protéger le jeu de test, effectuer le prétraitement dans les plis et comparer les modèles avec des plans appariés.", `
    <h2>Choisir une partition adaptée au déploiement</h2>
    <table><thead><tr><th>Structure des données</th><th>Plan de partitionnement</th><th>Protection essentielle</th></tr></thead><tbody>
      <tr><td>Lignes indépendantes</td><td>Entraînement/test et validation croisée à k plis sur les données d’entraînement</td><td>Ne pas toucher au jeu de test final pendant le réglage.</td></tr>
      <tr><td>Classification déséquilibrée</td><td>Plis stratifiés</td><td>Préserver les proportions des classes lorsque c’est possible.</td></tr>
      <tr><td>Entités répétées</td><td>Partitionnement par groupes / GroupKFold</td><td>Conserver toutes les observations d’une même entité dans un seul pli.</td></tr>
      <tr><td>Prédiction ordonnée dans le temps</td><td>Validation temporelle glissante ou à fenêtre croissante</td><td>Entraîner uniquement sur le passé et valider sur une période ultérieure.</td></tr>
    </tbody></table>
    <h2>Réglage imbriqué et fuites de données</h2>
    <p>Utilisez une validation interne pour choisir les réglages du modèle et une validation externe pour estimer les performances de la procédure de sélection. L’imputation, la mise à l’échelle, l’encodage de la cible, la sélection de variables et le rééchantillonnage sont réappris dans chaque pli d’entraînement.</p>
    <pre><code class="language-python">from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV, StratifiedKFold, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(n_samples=150, n_features=8, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)
inner = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
search = GridSearchCV(model, {"logisticregression__alpha": [0.1, 1.0, 10.0]},
                      scoring="roc_auc", cv=inner)
search.fit(X_train, y_train)
test_probability = search.predict_proba(X_test)[:, 1]
print(search.best_params_, test_probability[:3].round(3))</code></pre>
    <p><strong>Résultat attendu :</strong> le paramètre de régularisation inverse sélectionné vaut 1.0 et les trois premières probabilités sur le jeu mis de côté sont environ <code>[0.577, 0.532, 0.846]</code>. Les lignes de test ne servent qu’à produire les probabilités finales après la sélection par validation croisée interne.</p>
    <h2>Bootstrap et tests appariés</h2>
    <p>L’atelier de classification présente le bootstrap 0.632. Pour deux classifieurs évalués sur les mêmes cas, le test de McNemar examine les résultats discordants. En validation répétée, les tests appariés doivent tenir compte des données d’entraînement partagées ; le cours présente le test t apparié naïf, la correction de Nadeau-Bengio, Wilcoxon et la validation croisée 5×2 de Dietterich. Friedman est un test global sur les rangs ; les comparaisons complémentaires de Nemenyi ou Holm indiquent quels modèles diffèrent.</p>
    <div class="callout warning"><strong>Limite des compléments.</strong> Les API exactes Leave-One-Out, Leave-One-Group-Out et RandomizedSearchCV n’ont pas été trouvées dans l’inventaire des sources fourni. Si elles sont incluses, elles seront signalées comme compléments.</div>
    <p class="source-note">Source : Atelier 5, p. 4–5 et 14–15 ; Atelier 6, p. 3–5, 14–15 et annexe sur le bootstrap, p. 20 ; Atelier 7, p. 12–13 ; feuille de route, p. 15 et 25–26.</p>
  `),
  chapter("project", "Partie 9 · Projet complet", "Projet local de bout en bout", "Projet local", "Un jeu de données local reproductible illustre la démarche complète sans téléchargement de données.", `
    <h2>Cas des ateliers et exemple du paquet</h2>
    <p>Les ateliers proposent sept études de cas, mais les fichiers CSV auxquels ils renvoient ne figurent pas dans ce dépôt. L’exemple du paquet est donc indépendant et clairement identifié comme complément ; il ne reproduit pas les résultats d’un atelier.</p>
    <h2>Étapes prévues pour le projet</h2>
    <ol><li>Générer un petit jeu de données déterministe à l’aide d’une graine fixe.</li><li>Examiner la cible, les types, les distributions, les valeurs manquantes ou aberrantes et les corrélations.</li><li>Partitionner les données avant d’ajuster le prétraitement.</li><li>Construire des pipelines de régression et de classification avec une référence simple pour chacun.</li><li>Comparer les modèles candidats par validation croisée, régler uniquement sur les données d’entraînement et évaluer une seule fois sur un jeu de test indépendant.</li><li>Interpréter les métriques et les erreurs, puis enregistrer le pipeline complet de prétraitement et de modélisation.</li></ol>
    <h2>Données d’atelier manquantes</h2>
    <p>Utilisez un jeu de données source uniquement après avoir ajouté et vérifié le fichier CSV correspondant. D’ici là, indiquez que les cellules relatives aux cas sources sont indisponibles au lieu d’inventer leurs valeurs.</p>
    <p class="source-note">Références des études de cas du cours : Atelier 1, p. 27–28 ; Atelier 2, p. 37–39 ; Atelier 3, p. 24–25 ; Atelier 4, p. 29–30 ; Atelier 5, p. 16–17 ; Atelier 6, p. 16–18 ; Atelier 7, p. 17–18. Exemple du paquet : complément.</p>
  `),
  chapter("revision", "Révision d’examen", "Fiches de révision et exercices", "Révisions", "Revoir les formules, les règles de décision, les pièges fréquents et de courts exercices corrigés.", `
    <h2>À mémoriser</h2>
    <ul><li>Adapter la métrique à la cible et au coût des décisions.</li><li>Ajuster le prétraitement dans le pli d’entraînement.</li><li>Distinguer le score de classement d’un modèle de la décision de classification obtenue avec un seuil.</li><li>Indiquer la taille de l’échantillon, l’incertitude et le plan de validation.</li><li>Pour le clustering, expliquer les variables, la distance, la stabilité et les profils des groupes.</li></ul>
    <h2>Pièges fréquents</h2>
    <ol><li>Utiliser le jeu de test pour choisir un modèle ou un seuil.</li><li>Mettre à l’échelle ou imputer avant la validation croisée.</li><li>Interpréter une corrélation comme un lien de causalité.</li><li>Supprimer automatiquement des valeurs aberrantes valides.</li><li>Ne rapporter que l’exactitude dans un problème déséquilibré.</li><li>Considérer toute petite valeur p comme importante en pratique.</li><li>Choisir k à partir d’un seul indice de clustering sans vérifier la stabilité.</li></ol>
    <h2>Question d’entraînement</h2>
    <h3>Question</h3><p>Un jeu de données contient plusieurs lignes par client. Vous voulez prédire le désabonnement de clients absents des données d’entraînement. Quelle règle principale faut-il appliquer au découpage ?</p>
    <h3>Correction</h3><p>Conservez toutes les observations d’un client dans le même groupe, au moyen d’un découpage par groupes. Une partition aléatoire ligne par ligne ferait apparaître le même client dans l’entraînement et la validation et surestimerait la généralisation.</p>
    <p class="source-note">Source : tableaux « Choisir » et aide-mémoires des sept PDF d’ateliers ; liste de contrôle de la feuille de route, p. 28–29. Cette page sera complétée par les fiches de formules et le questionnaire demandés.</p>
  `),
  chapter("glossary", "Références", "Glossaire consultable", "Glossaire", "Définitions des termes statistiques et d’apprentissage automatique utilisés dans le guide.", `
    <h2>A</h2><dl><dt>R² ajusté</dt><dd>Version de R² qui tient compte du nombre de prédicteurs et de la taille de l’échantillon dans un modèle linéaire.</dd><dt>ARI</dt><dd>Indice de Rand ajusté ; compare deux partitions en corrigeant l’accord dû au hasard.</dd><dt>AUC</dt><dd>Aire sous une courbe ; en classification, généralement ROC-AUC, mesure de classement indépendante du seuil.</dd></dl>
    <h2>B–C</h2><dl><dt>Référence</dt><dd>Modèle simple servant à vérifier si un modèle plus complexe apporte une amélioration.</dd><dt>Calibration</dt><dd>Concordance entre les probabilités prédites et les fréquences d’événements observées.</dd><dt>Validation croisée</dt><dd>Procédure répétée d’entraînement et de validation qui estime les performances à partir de plis des données disponibles.</dd><dt>Fuite de données</dt><dd>Utilisation, pendant l’entraînement ou la sélection du modèle, d’informations qui ne seraient pas disponibles au moment prévu de la prédiction.</dd></dl>
    <h2>M–P</h2><dl><dt>MAR</dt><dd>Valeurs manquantes au hasard conditionnellement aux informations observées.</dd><dt>MCAR</dt><dd>Valeurs manquantes complètement au hasard.</dd><dt>MNAR</dt><dd>Le fait qu’une valeur manque dépend d’informations non observées, même après prise en compte des données observées.</dd><dt>PMM</dt><dd>Appariement sur la moyenne prédite ; méthode d’imputation qui emprunte la valeur observée d’un donneur dont la valeur prédite est similaire.</dd><dt>Valeur p</dt><dd>Sous un modèle nul et des hypothèses donnés, probabilité d’obtenir un résultat au moins aussi extrême que celui observé ; ce n’est pas la probabilité que l’hypothèse nulle soit vraie.</dd></dl>
    <h2>R–Z</h2><dl><dt>Rappel</dt><dd>Nombre de vrais positifs divisé par le nombre total de positifs réels.</dd><dt>SMOTE</dt><dd>Technique de suréchantillonnage synthétique des minorités ; crée des observations synthétiques de la classe minoritaire pour l’entraînement.</dd><dt>Spécificité</dt><dd>Nombre de vrais négatifs divisé par le nombre total de négatifs réels.</dd><dt>VIF</dt><dd>Facteur d’inflation de la variance ; diagnostic du degré auquel les autres prédicteurs d’un modèle linéaire expliquent un prédicteur.</dd></dl>
    <p class="source-note">Les termes du glossaire sont issus des Ateliers 1 à 7 ; les définitions seront développées et reliées aux chapitres au fur et à mesure de leur finalisation.</p>
  `),
  chapter("sources", "Références", "Sources et traçabilité", "Sources", "Attribution du contenu du cours et traitement des explications complémentaires.", `
    <h2>Sources académiques</h2>
    <p>Les sept PDF d’ateliers sont considérés comme les sources de référence du cours. La feuille de route de 37 pages sert à organiser le contenu et à présenter une démarche commune aux ateliers. Les PDF d’origine restent dans le dossier source du projet et ne sont pas copiés dans le paquet d’exécution.</p>
    <ul><li>Atelier 1 — Décrire les données et échantillonner.</li><li>Atelier 2 — Transformer et encoder les variables.</li><li>Atelier 3 — Repérer et traiter les valeurs manquantes.</li><li>Atelier 4 — Imputation avancée.</li><li>Atelier 5 — Régression.</li><li>Atelier 6 — Classification.</li><li>Atelier 7 — Clustering.</li><li>Feuille de route KDD Python complète — référence d’organisation uniquement.</li></ul>
    <h2>Mentions d’attribution</h2>
    <p>La terminologie et les affirmations du cours citent le titre de l’atelier et la page du PDF. Les nouveaux exemples de code, remarques sur les API actuelles et méthodes sans preuve dans les ateliers portent la mention <strong>Complément Python / bonnes pratiques</strong>.</p>
    <h2>Limites des données sources</h2>
    <p>Les PDF du cours renvoient à des fichiers CSV qui ne sont pas présents ici. Il est impossible de reproduire indépendamment leurs résultats exacts et les cas pratiques d’origine avant que ces fichiers soient fournis.</p>
      <p class="source-note"><a href="#/traceability">Consulter la matrice complète de traçabilité entre sujets et sources</a>, l’<a href="#/source-inventory">inventaire des sources de la phase 1</a> ou l’<a href="#/code-coverage">audit de couverture des exemples Python</a>. Les PDF et leurs fichiers CSV d’atelier ne sont pas copiés dans le paquet d’exécution.</p>
  `),
  chapter("installation", "Références", "Installation sous Windows et utilisation hors ligne", "Installation et hors ligne", "Ouvrir directement l’archive ZIP portable ou utiliser le lanceur Python facultatif.", `
    <h2>Installation</h2>
    <pre><code class="language-powershell">python -m pip install data-science-exam-guide
data-science-guide</code></pre>
    <p>Le paquet est encore en développement et n’a pas été publié. Après une publication, installez le wheel ou utilisez le nom de paquet publié depuis un ordinateur connecté à Internet.</p>
<h2>Recommandé : ouvrir le guide portable hors ligne</h2>
<p>Décompressez <code>data-science-exam-guide-offline.zip</code> et ouvrez <code>index.html</code> par un double-clic. Python, pip, un terminal, une installation, un serveur local et une connexion Internet ne sont pas nécessaires. La documentation complète et les données de recherche sont intégrées à ce fichier.</p>
<h2>Facultatif : utiliser le paquet Python</h2>
<p>Après l’installation du wheel, <code>data-science-guide</code> démarre un serveur HTTP local et ouvre le navigateur par défaut. Cette distribution facultative est destinée aux développeurs ; l’archive ZIP portable est le moyen principal de réviser hors ligne.</p>
<p>Appuyez sur <code>Ctrl+C</code> dans le terminal pour arrêter le serveur facultatif. Si le port 8765 est déjà utilisé, lancez <code>data-science-guide --port 8766</code>. Pour afficher le répertoire de documentation, exécutez <code>data-science-guide-path</code>.</p>
    <p class="source-note">Instructions du dépôt : <code>docs_src/WINDOWS_INSTALL.md</code> et <code>docs_src/OFFLINE_USAGE.md</code>.</p>
  `),
  chapter("publishing", "Références", "Construire et publier le paquet", "Publication", "Reconstruire le site hors ligne, vérifier le contenu du paquet et préparer une publication sur PyPI ou GitHub Releases.", `
    <h2>Compilation</h2>
    <pre><code class="language-powershell">node tools/build_site.mjs
python -m unittest discover -s tests -v
python -m build</code></pre>
<p>Examinez l’archive ZIP principale et vérifiez qu’elle contient uniquement, à sa racine, <code>index.html</code>, <code>README_FIRST.txt</code> et <code>SOURCES_AND_ATTRIBUTION.txt</code>. Ouvrez directement le fichier dans un navigateur depuis son adresse <code>file://</code>, sans accès au réseau. Le wheel reste une distribution facultative pour les développeurs.</p>
    <h2>Conditions de publication</h2>
    <p>N’annoncez pas de publication sur PyPI ou GitHub avant que le téléversement ait eu lieu et qu’une installation propre depuis cet artefact précis ait été vérifiée. Confirmez les autorisations relatives aux textes issus des cours avant toute diffusion publique ; les PDF d’origine ne sont pas inclus.</p>
    <p class="source-note">Instructions du dépôt : <code>docs_src/PYPI_PUBLISHING.md</code>, <code>docs_src/GITHUB_PUBLISHING.md</code> et <code>docs_src/NOTICE.md</code>.</p>
  `),
];
