const page = (id, group, title, shortTitle, summary, html, kicker = "GUIDE DE COURS") => ({
  id, group, title, shortTitle, summary, html, kicker, status: "draft",
});

export const deepDivePages = [
  page("inference", "Partie 1 · Statistiques", "Inférence, tests et taille d’échantillon", "Inférence et tests", "Intervalles de confiance, tests à deux groupes, proportions, tableaux de contingence, ANOVA, taille d’effet et puissance statistique.", `
    <div class="callout"><strong>Contenu du cours :</strong> l’Atelier 1 présente les intervalles de confiance, les comparaisons à deux échantillons de Student et de Welch, les proportions et le raisonnement du chi carré (p. 20–26). <strong>Complément Python / bonnes pratiques :</strong> le test exact de Fisher et l’ANOVA à un facteur sont ajoutés à la demande du cahier des charges, mais ne figurent pas dans les pages d’atelier examinées.</div>
    <h2 id="intervals-and-p-values">Intervalles de confiance et valeurs p</h2>
    <p>Un intervalle de confiance est une procédure qui, lorsque l’on répète l’échantillonnage sous les hypothèses retenues, couvre la quantité fixe de la population selon le taux annoncé. Un intervalle à 95 % ne signifie pas qu’après observation des données, ce paramètre fixe a 95 % de chances de se trouver dans l’intervalle. Une valeur p est, sous le modèle nul et ses hypothèses, la probabilité d’obtenir un résultat au moins aussi incompatible avec ce modèle que le résultat observé. Ce n’est pas la probabilité que l’hypothèse nulle soit vraie.</p>
    <p>Pour une moyenne dont l’écart-type de la population est connu, l’intervalle normal est <code>x̄ ± z(1−α/2) σ/√n</code>. Si σ est inconnu, utilisez une valeur critique t et l’écart-type de l’échantillon. Exemple : les valeurs 4, 5, 6 ont une moyenne de 5, un écart-type empirique de 1 et une erreur-type de 1/√3 ≈ 0,577. Un intervalle t à 95 % avec 2 degrés de liberté est environ 5 ± 4,303(0,577), soit [2,52, 7,48]. L’intervalle est large car n est très petit. La puissance statistique est la probabilité qu’une procédure donnée rejette l’hypothèse nulle sous une alternative donnée ; elle dépend de la taille d’effet, de la variabilité, de la taille d’échantillon, de α et du plan d’étude.</p>
    <pre><code class="language-python">import numpy as np
from scipy import stats
from statsmodels.stats.power import TTestIndPower
from statsmodels.stats.proportion import proportion_confint, proportions_ztest

measurements = [4, 5, 6]
mean = sum(measurements) / len(measurements)
standard_error = stats.sem(measurements)
interval = stats.t.interval(0.95, df=len(measurements) - 1,
                           loc=mean, scale=standard_error)
counts, sample_sizes = [30, 24], [50, 55]
z_statistic, p_value = proportions_ztest(counts, sample_sizes)
single_group_interval = proportion_confint(30, 50, method="wilson")
required_n = TTestIndPower().solve_power(effect_size=0.5, alpha=0.05,
                                         power=0.80, ratio=1.0)
print("mean CI:", np.round(interval, 2))
print("proportions z, p:", round(z_statistic, 3), round(p_value, 4))
print("Wilson interval:", np.round(single_group_interval, 3))
print("n per group for d=0.5:", int(np.ceil(required_n)))</code></pre>
    <p><strong>Résultat attendu :</strong> l’intervalle de la moyenne est [2,52, 7,48], le test de proportions donne z ≈ 1,676 et p ≈ 0,0938, l’intervalle de Wilson vaut environ [0,462, 0,724] et le calcul de puissance du test t renvoie 64 observations par groupe. L’intervalle utilise une valeur critique t car l’écart-type de la population est inconnu. Le test de proportions est une comparaison bilatérale à grand échantillon ; examinez les effectifs avant de vous y fier. Le résultat du calcul de taille dépend des hypothèses de taille d’effet et de plan d’étude.</p>
    <h2 id="two-means">Comparer deux moyennes indépendantes</h2>
    <p>Le test t de Student avec variances regroupées suppose des observations indépendantes et une variance commune dans la population. Le test de Welch ne regroupe pas les variances et constitue généralement un choix plus prudent lorsque les dispersions ou tailles de groupes diffèrent. L’appariement change l’analyse : utilisez les différences au sein de chaque paire au lieu de traiter les observations appariées comme indépendantes.</p>
    <pre><code class="language-python">from scipy import stats

before = [8.1, 7.9, 8.4, 8.0, 8.2]
after = [7.7, 7.6, 8.0, 7.8, 7.9]
paired = stats.ttest_rel(before, after)
welch = stats.ttest_ind(before, after, equal_var=False)
print("paired t:", paired.statistic, paired.pvalue)
print("Welch t:", welch.statistic, welch.pvalue)</code></pre>
    <p><strong>Résultat attendu :</strong> t apparié ≈ 8,552 avec p ≈ 0,00103 ; t de Welch ≈ 2,874 avec p ≈ 0,02152 pour les tableaux fournis. <strong>Lecture du code :</strong> <code>ttest_rel</code> utilise les différences appariées ; <code>equal_var=False</code> demande le calcul de Welch avec variances inégales. Utilisez le test apparié uniquement si chaque première observation a un partenaire pertinent. Ne déduisez pas la conclusion de la seule valeur p ; indiquez les résumés des groupes, l’estimation de l’effet, un intervalle, n et le plan d’étude.</p>
    <h2>Exemples de comparaisons</h2>
    <h3 id="student-test">Test t de Student pour échantillons indépendants</h3>
    <p><strong>Question et objectif.</strong> Deux groupes indépendants ont-ils la même moyenne dans la population ? H₀ : μ₁=μ₂ ; H₁ : μ₁≠μ₂. Le test de Student avec variances regroupées suppose des observations indépendantes, des erreurs intra-groupe approximativement normales et une variance commune. Utilisez-le uniquement si l’hypothèse de variance commune est défendable.</p>
    <pre><code class="language-python">from scipy import stats

group_a = [10, 12, 11, 13, 12]
group_b = [14, 15, 18, 16, 17, 16]
result = stats.ttest_ind(group_a, group_b, equal_var=True)
print("Student t:", round(result.statistic, 3))
print("two-sided p-value:", round(result.pvalue, 6))</code></pre>
    <p><strong>Résultat attendu :</strong> t ≈ −5,591 et p ≈ 0,000338. À α=0,05, cet échantillon va à l’encontre de l’égalité des moyennes sous les hypothèses du test. Le test n’explique pas la différence entre les groupes ; indiquez la différence de moyennes, son intervalle d’incertitude, les tailles de groupe et le plan d’étude.</p>
    <p><strong>À retenir pour l’examen :</strong> le test t de Student regroupé utilise une estimation commune de la variance. <strong>Erreur fréquente :</strong> le choisir automatiquement alors que les dispersions ou tailles de groupe diffèrent.</p>
    <h3 id="welch-test">Test t de Welch pour échantillons indépendants</h3>
    <p><strong>Question et objectif.</strong> Le test de Welch compare les moyennes de deux populations indépendantes sans regrouper les variances des groupes. H₀ : μ₁=μ₂ ; H₁ : μ₁≠μ₂. Il suppose toujours des observations indépendantes et des distributions intra-groupe adaptées à la taille des échantillons ; c’est un choix par défaut utile lorsque les variances ou les tailles de groupes peuvent différer.</p>
    <pre><code class="language-python">from scipy import stats

group_a = [10, 12, 11, 13, 12]
group_b = [14, 15, 18, 16, 17, 16]
result = stats.ttest_ind(group_a, group_b, equal_var=False)
print("Welch t:", round(result.statistic, 3))
print("two-sided p-value:", round(result.pvalue, 6))</code></pre>
    <p><strong>Résultat attendu :</strong> t ≈ −5,712 et p ≈ 0,000290. Sous les hypothèses de Welch, ces données vont à l’encontre de l’égalité des moyennes. Une petite valeur p ne mesure pas la taille d’effet et n’implique pas de causalité.</p>
    <p><strong>À retenir pour l’examen :</strong> Welch ajuste l’erreur-type et les degrés de liberté sans regrouper les variances. <strong>Erreur fréquente :</strong> ne rapporter que p et omettre la différence de moyennes estimée et son intervalle.</p>
    <h3 id="paired-t-test">Test t apparié (complément)</h3>
    <p><strong>Statut dans le cours.</strong> Les pages de comparaison examinées de l’Atelier 1 ne donnent pas de procédure détaillée du test t apparié ; cet exemple est donc un complément « Python / bonnes pratiques ». Il teste si le changement moyen au sein de chaque paire est nul. H₀ : différence moyenne = 0 ; H₁ : différence moyenne ≠ 0. Les paires doivent être pertinentes et indépendantes les unes des autres ; si n est faible, les différences devraient être approximativement normales.</p>
    <pre><code class="language-python">from scipy import stats

before = [8.1, 7.9, 8.4, 8.0, 8.2]
after = [7.7, 7.6, 8.0, 7.8, 7.9]
result = stats.ttest_rel(before, after)
print("paired t:", round(result.statistic, 3))
print("two-sided p-value:", round(result.pvalue, 6))</code></pre>
    <p><strong>Résultat attendu :</strong> t ≈ 8,552 et p ≈ 0,001026 pour les différences avant moins après. En moyenne, les valeurs avant sont supérieures aux valeurs après. Cette conclusion ne se généralise pas sans paires représentatives et un plan d’étude adapté.</p>
    <p><strong>À retenir pour l’examen :</strong> calculer une différence par paire appariée. <strong>Erreur fréquente :</strong> traiter des mesures appariées comme des groupes indépendants ou associer des observations sans lien.</p>
    <h3 id="two-proportion-test">Test z de comparaison de deux proportions</h3>
    <p><strong>Question et objectif.</strong> Deux groupes indépendants ont-ils la même proportion de succès ? H₀ : p₁=p₂ ; H₁ : p₁≠p₂. Utilisez ce test pour des observations de Bernoulli indépendantes lorsque le nombre de succès et d’échecs permet l’approximation normale à grand échantillon ; sinon, choisissez une méthode exacte ou une méthode par intervalles adaptée.</p>
    <pre><code class="language-python">from statsmodels.stats.proportion import proportions_ztest

successes = [45, 39]
trials = [60, 58]
z_statistic, p_value = proportions_ztest(successes, trials)
rates = [successes[i] / trials[i] for i in range(2)]
print("rates:", [round(rate, 3) for rate in rates])
print("difference (group 1 - group 2):", round(rates[0] - rates[1], 3))
print("z:", round(z_statistic, 3), "two-sided p:", round(p_value, 4))</code></pre>
    <p><strong>Résultat attendu :</strong> proportions de 0,75 et 0,672, différence de 0,078, z ≈ 0,930 et p ≈ 0,3522. À α=0,05, cet échantillon n’apporte pas de preuve forte d’une différence de proportions. Indiquez un intervalle de confiance et les effectifs ; le test ne démontre pas de causalité.</p>
    <p><strong>À retenir pour l’examen :</strong> indiquer le nombre de succès et le dénominateur des deux groupes. <strong>Erreur fréquente :</strong> appliquer le test z indépendant à deux proportions sur des données appariées ou groupées.</p>
    <h3 id="chi-square-test">Test d’indépendance du chi carré de Pearson</h3>
    <p><strong>Question et objectif.</strong> Deux variables catégorielles sont-elles associées ? H₀ : elles sont indépendantes ; H₁ : elles sont associées. Chaque ligne doit représenter une unité indépendante. L’approximation du chi carré exige des effectifs attendus suffisamment grands ; examinez-les avant d’interpréter la valeur p.</p>
    <pre><code class="language-python">from scipy.stats import chi2_contingency

observed = [[20, 10], [10, 20]]  # rows: groups; columns: yes, no
chi2, p_value, degrees_freedom, expected = chi2_contingency(
    observed, correction=False
)
print("expected counts:", expected.astype(int).tolist())
print("chi-square:", round(chi2, 3), "df:", degrees_freedom)
print("p-value:", round(p_value, 4))</code></pre>
    <p><strong>Résultat attendu :</strong> tous les effectifs attendus valent 15 ; χ² ≈ 6,667 avec 1 degré de liberté et p ≈ 0,0098. Sous les hypothèses d’échantillonnage, le tableau indique une association, mais ne prouve pas que l’appartenance au groupe cause le résultat.</p>
    <p><strong>À retenir pour l’examen :</strong> comparer les effectifs observés et attendus et vérifier la taille des effectifs dans les cellules. <strong>Erreur fréquente :</strong> utiliser l’approximation sans précaution lorsque les effectifs attendus sont faibles.</p>
    <h3 id="fisher-exact-test">Test exact de Fisher (complément)</h3>
    <p><strong>Question et objectif.</strong> Le test de Fisher évalue l’association dans un tableau 2×2 à l’aide de la distribution conditionnelle aux marges. H₀ : rapport de cotes = 1 ; H₁ : le rapport de cotes diffère de 1. Il est utile lorsque de faibles effectifs attendus rendent l’approximation du chi carré peu fiable ; il faut préciser le conditionnement exact et la convention bilatérale utilisés.</p>
    <pre><code class="language-python">from scipy.stats import fisher_exact

observed = [[8, 2], [1, 5]]
odds_ratio, p_value = fisher_exact(observed, alternative="two-sided")
print("odds ratio:", odds_ratio)
print("two-sided p-value:", round(p_value, 5))</code></pre>
    <p><strong>Résultat attendu :</strong> rapport de cotes de 20 et p ≈ 0,03497. Le petit tableau suggère une association conditionnelle aux marges ; l’intervalle du rapport de cotes peut être large. Ce test complète le contenu des ateliers examinés et ne démontre pas de causalité.</p>
    <p><strong>À retenir pour l’examen :</strong> Fisher est une solution exacte au tableau 2×2 lorsque les effectifs sont faibles. <strong>Erreur fréquente :</strong> interpréter un rapport de cotes comme un risque relatif ou un effet causal.</p>
    <h2 id="proportions-and-tables">Proportions, chi carré et test de Fisher</h2>
    <p>Pour une proportion, indiquez le nombre de succès, le nombre d’essais et un intervalle adapté. Une comparaison de deux proportions détermine si elles diffèrent entre deux groupes indépendants. Le test du chi carré de Pearson compare les effectifs observés d’un tableau de contingence aux effectifs attendus sous l’hypothèse d’indépendance. L’approximation est peu fiable lorsque les effectifs attendus sont trop faibles ; le test exact de Fisher conditionne sur les marges et constitue un complément pour un petit tableau 2×2. Dans un plan d’échantillonnage par grappes, les unités sont tirées au sein de groupes sélectionnés ; la similarité intragrappe influe sur la précision et le calcul de la taille d’échantillon.</p>
    <pre><code class="language-python">from scipy.stats import chi2_contingency, fisher_exact

table = [[8, 2], [1, 5]]  # rows are groups; columns are yes, no
chi2, p_chi2, dof, expected = chi2_contingency(table, correction=False)
odds_ratio, p_fisher = fisher_exact(table, alternative="two-sided")
print("expected:", expected)
print("Fisher odds ratio and p:", odds_ratio, p_fisher)</code></pre>
    <p><strong>Résultat attendu :</strong> les effectifs attendus sont [[5,625, 4,375], [3,375, 2,625]], le rapport de cotes vaut 20 et la valeur p bilatérale de Fisher est ≈ 0,03497. Dans ce tableau, certains effectifs attendus sont inférieurs à 5 ; l’approximation asymptotique du chi carré doit donc être utilisée avec prudence. Le test de Fisher est un complément adapté aux petits tableaux. Le rapport de cotes décrit une association ; il n’indique pas un effet causal sauf si le plan d’étude permet cette interprétation.</p>
    <pre><code class="language-python">from statsmodels.stats.proportion import proportions_ztest

successes = [45, 39]
trials = [60, 58]
statistic, p_value = proportions_ztest(successes, trials)
print("difference in observed rates:", round(successes[0] / trials[0]
                                               - successes[1] / trials[1], 3))
print("two-sided z and p:", round(statistic, 3), round(p_value, 4))</code></pre>
    <p><strong>Résultat attendu :</strong> la différence observée des proportions est de 0,078, avec z ≈ 0,930 et une valeur p bilatérale ≈ 0,3522. Utilisez le test indépendant de comparaison de deux proportions uniquement si les observations et les groupes correspondent à son plan. Si les effectifs attendus sont faibles, envisagez une méthode exacte et rapportez l’intervalle et la taille d’effet.</p>
    <h2 id="anova">Plusieurs moyennes : ANOVA à un facteur</h2>
    <p><strong>Complément Python / bonnes pratiques.</strong> L’ANOVA à un facteur teste l’hypothèse nulle globale selon laquelle toutes les moyennes de groupe sont égales. Sa statistique F est le rapport entre le carré moyen intergroupes et le carré moyen intragroupes. L’ANOVA classique avec variance regroupée suppose des erreurs indépendantes, des résidus intragroupe approximativement normaux et des variances égales. Un résultat global significatif indique qu’au moins une moyenne diffère ; il ne précise pas quelle paire. Prévoyez des comparaisons post-hoc avec correction de multiplicité et rapportez la taille d’effet.</p>
    <pre><code class="language-python">from scipy.stats import f_oneway

group_a = [4.8, 5.0, 5.2, 4.9]
group_b = [5.6, 5.8, 5.5, 5.9]
group_c = [6.1, 6.0, 6.3, 6.2]
result = f_oneway(group_a, group_b, group_c)
print("F:", result.statistic, "p:", result.pvalue)</code></pre>
    <p><strong>Résultat attendu :</strong> F ≈ 53,274 et p ≈ 0,0000103. Sous les hypothèses de l’ANOVA, l’échantillon indique que les trois moyennes ne sont pas toutes égales ; il ne permet pas d’identifier la paire qui diffère. Si les variances sont inégales, envisagez l’ANOVA de Welch ; pour des résultats ordinaux très éloignés de la normalité, envisagez une méthode fondée sur les rangs. N’effectuez pas de nombreuses comparaisons par paires non prévues, chacune au seuil α.</p>
    <h2 id="effect-power">Taille d’effet, puissance et planification</h2>
    <h3>Intervalle de confiance d’une moyenne</h3>
    <p><strong>Définition et objectif.</strong> Un intervalle de confiance est une procédure qui produit un intervalle dont le taux de couverture à long terme est annoncé sous certaines hypothèses. Il quantifie l’incertitude sur une moyenne de population ; il n’attribue pas après l’observation des données une probabilité à cette moyenne fixe. <strong>Quand l’utiliser :</strong> pour des observations indépendantes et représentatives, lorsque la moyenne est pertinente et que la procédure t est raisonnable.</p>
    <pre><code class="language-python">import numpy as np
from scipy import stats

measurements = [4, 5, 6]
mean = np.mean(measurements)
standard_error = stats.sem(measurements)
lower, upper = stats.t.interval(
    0.95, df=len(measurements) - 1, loc=mean, scale=standard_error
)
print("mean:", mean, "95% t interval:", np.round([lower, upper], 2))</code></pre>
    <p><strong>Résultat attendu :</strong> moyenne de 5,0 et intervalle <code>[2.52, 7.48]</code>. L’intervalle est large car seules trois observations sont disponibles. L’écart-type de l’échantillon estime l’écart-type inconnu de la population ; la valeur critique t tient compte de cette estimation. <strong>À retenir pour l’examen :</strong> rapporter l’intervalle, n, les unités et le plan d’étude. <strong>Erreur fréquente :</strong> interpréter cet intervalle comme une probabilité de 95 % que la moyenne fixe se trouve à l’intérieur.</p>
    <h3>Valeur p sous une hypothèse nulle explicite</h3>
    <p><strong>Définition et objectif.</strong> Une valeur p mesure à quel point la statistique observée, ou une valeur plus extrême, serait inhabituelle si l’hypothèse nulle et les hypothèses du test étaient vraies. Elle mesure la compatibilité avec cette hypothèse ; ce n’est pas la probabilité que l’hypothèse nulle soit vraie. Ne l’utilisez qu’après avoir précisé la comparaison, l’hypothèse alternative et les hypothèses d’échantillonnage.</p>
    <pre><code class="language-python">from scipy import stats

measurements = [12, 14, 15, 13, 16]
null_mean = 12
test = stats.ttest_1samp(measurements, popmean=null_mean)
print("sample mean:", sum(measurements) / len(measurements))
print("t statistic:", round(test.statistic, 3))
print("two-sided p-value:", round(test.pvalue, 4))</code></pre>
    <p><strong>Résultat attendu :</strong> moyenne empirique de 14,0, t ≈ 2,828 et p ≈ 0,0474. À alpha=0,05, cet échantillon dépasse de peu le seuil conventionnel sous les hypothèses du test t à un échantillon. La valeur p ne mesure ni la taille de l’effet ni son importance pratique. Une famille prévue de nombreux tests nécessite également une stratégie de correction de multiplicité.</p>
    <h3>Taille d’effet : d de Cohen avec écart-type regroupé</h3>
    <p><strong>Définition et objectif.</strong> Le d de Cohen exprime la différence entre deux moyennes indépendantes en unités d’écart-type intra-groupe regroupé. Utilisez-le pour une comparaison standardisée si une dispersion commune est défendable ; rapportez également la différence dans les unités d’origine, car la standardisation peut masquer l’importance pratique.</p>
    <pre><code class="language-python">from math import sqrt
from statistics import mean, stdev

group_a = [10, 12, 11, 13, 12]
group_b = [14, 15, 18, 16, 17, 16]
n_a, n_b = len(group_a), len(group_b)
pooled_sd = sqrt(((n_a - 1) * stdev(group_a) ** 2
                  + (n_b - 1) * stdev(group_b) ** 2)
                 / (n_a + n_b - 2))
difference = mean(group_b) - mean(group_a)
print("mean difference:", round(difference, 2))
print("pooled SD:", round(pooled_sd, 3))
print("Cohen d:", round(difference / pooled_sd, 3))</code></pre>
    <p><strong>Résultat attendu :</strong> différence des moyennes de 4,4, écart-type regroupé d’environ 1,300 et d de Cohen d’environ 3,386. La différence observée correspond à environ 3,39 écarts-types regroupés ; cette amplitude descriptive ne démontre pas de causalité et peut être incertaine avec de petits échantillons. Les qualificatifs usuels comme « grand » ne mesurent pas l’importance indépendamment du contexte.</p>
    <h3>Puissance et calcul de la taille d’échantillon</h3>
    <p><strong>Définition et objectif.</strong> La puissance est la probabilité qu’un test donné rejette son hypothèse nulle sous une hypothèse alternative et un plan d’étude donnés. Le calcul de taille d’échantillon choisit n pour atteindre une puissance cible en fonction de l’effet, de la variabilité, de alpha et de la répartition. Planifiez à partir du plus petit effet important en pratique, pas d’un effet observé optimiste.</p>
    <pre><code class="language-python">from math import ceil
from statsmodels.stats.power import TTestIndPower

analysis = TTestIndPower()
n_per_group = analysis.solve_power(
    effect_size=0.5, alpha=0.05, power=0.80, ratio=1.0,
    alternative="two-sided",
)
achieved_power = analysis.power(
    effect_size=0.5, nobs1=ceil(n_per_group), alpha=0.05, ratio=1.0
)
print("required per group:", ceil(n_per_group))
print("power after rounding:", round(achieved_power, 3))</code></pre>
    <p><strong>Résultat attendu :</strong> 64 observations par groupe et une puissance d’environ 0,801 après arrondi. Ce calcul suppose des moyennes de groupe indépendantes modélisées par une loi normale, une allocation égale et une taille d’effet standardisée d=0,5 ; le regroupement, l’attrition, une allocation inégale ou un autre test modifient le besoin. Il s’agit d’un résultat de planification, pas d’une garantie.</p>
    <h3>Test de Kruskal-Wallis (complément)</h3>
    <p><strong>Statut dans le cours.</strong> Ce test fondé sur les rangs est un complément Python ; il n’est pas établi dans les pages de comparaison examinées de l’Atelier 1. Il compare les distributions des rangs de groupes indépendants, et non automatiquement leurs médianes, sauf si la forme des distributions de groupe est comparable. Il peut convenir à des groupes indépendants avec des résultats au moins ordinaux lorsqu’une comparaison fondée sur les rangs est appropriée.</p>
    <pre><code class="language-python">from scipy.stats import kruskal

group_a = [1, 2, 3, 4]
group_b = [5, 6, 7, 8]
group_c = [2, 4, 6, 8]
result = kruskal(group_a, group_b, group_c)
print("H statistic:", round(result.statistic, 3))
print("p-value:", round(result.pvalue, 4))</code></pre>
    <p><strong>Résultat attendu :</strong> H ≈ 5,734 et p ≈ 0,0569. À alpha=0,05, cet échantillon ne franchit pas le seuil conventionnel pour l’hypothèse nulle globale sur les distributions de rangs. Le test ne précise pas quelle paire diffère ; prévoyez une procédure post-hoc ajustée uniquement dans un plan d’analyse adapté et indiquez les distributions et tailles de groupe.</p>
    <p>La significativité statistique dépend de l’effet, de la variabilité, du plan d’étude et de la taille d’échantillon. Une petite valeur p peut accompagner un effet négligeable dans un très grand échantillon ; un effet important peut rester incertain dans un petit échantillon. Avant de calculer n, précisez le critère principal, le plus petit effet important, α, la puissance visée (souvent 80 % ou 90 %), la variance ou le taux d’événement, l’allocation, le regroupement/l’effet de plan et la non-réponse attendue.</p>
    <p><strong>Exercice.</strong> Un test donne p=0,03 pour α=0,05. Cela signifie-t-il que l’hypothèse nulle a 3 % de chances d’être vraie ?</p><p><strong>Corrigé :</strong> non. Sous l’hypothèse nulle et les hypothèses du test, 3 % est la probabilité d’obtenir une statistique au moins aussi extrême. Cette valeur ne dit rien à elle seule sur la probabilité que l’hypothèse nulle soit vraie, l’importance pratique, le biais ou la causalité.</p>
    <p class="source-note">Source : Atelier 1, p. 14 et 20–26 pour les intervalles, les moyennes à deux groupes et les comparaisons de proportions ; les exemples du chi carré figurent dans la même série de comparaisons. Le test exact de Fisher et l’ANOVA sont explicitement présentés comme compléments. Consultez la matrice des sources pour la correspondance précise entre sujets et pages.</p>
  `),
  page("transform-decisions", "Partie 2 · Préparation", "Choisir les transformations et les variables", "Choix des transformations", "Mise à l’échelle, transformations de forme, discrétisation, encodage, transformation de la cible, création de variables et choix guidé par la validation.", `
    <div class="callout"><strong>Source :</strong> l’Atelier 2, p. 4–36, traite la mise à l’échelle, les transformations de distribution, la discrétisation, l’encodage, l’encodage de la cible, la création de variables et les pipelines. Pour chaque transformation candidate, conservez la même partition entraînement/validation et comparez avec une métrique identique. Les exemples d’API utilisent scikit-learn et SciPy ; ces paquets facultatifs doivent être installés dans l’environnement de l’apprenant.</div>
    <h2 id="scaling">Mise à l’échelle des prédicteurs numériques</h2>
    <table><thead><tr><th>Transformation</th><th>Formule / effet</th><th>Utilité</th><th>Limites</th></tr></thead><tbody>
      <tr><td>StandardScaler</td><td>(x − moyenne d’entraînement) / écart-type d’entraînement</td><td>La distance, le gradient ou la pénalité dépend de l’échelle.</td><td>Les valeurs aberrantes influencent la moyenne et l’écart-type.</td></tr>
      <tr><td>MinMaxScaler</td><td>Ramener le minimum/maximum d’entraînement à une plage.</td><td>Une plage d’entrée bornée est utile.</td><td>Les nouvelles valeurs peuvent sortir de la plage ajustée ; les valeurs aberrantes compriment les autres.</td></tr>
      <tr><td>RobustScaler</td><td>Centrer sur la médiane ; diviser par une plage de quantiles.</td><td>Les queues épaisses rendent moyenne et écart-type instables.</td><td>Ne corrige pas une valeur invalide et ne rend pas une distribution normale.</td></tr>
    </tbody></table>
    <p><strong>Comparaison de mise à l’échelle avec un arbre.</strong> Une transformation strictement croissante ne modifie pas l’ordre des seuils de séparation d’un arbre de décision ; la mise à l’échelle est donc généralement inutile pour un arbre. L’exemple numérique ajuste le même petit arbre avant et après standardisation.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeRegressor

X_train = np.array([[1.0, 100.0], [2.0, 200.0], [3.0, 300.0],
                    [4.0, 400.0], [5.0, 500.0]])
y_train = np.array([2.0, 4.0, 6.0, 8.0, 10.0])
X_new = np.array([[2.5, 250.0], [4.5, 450.0]])
scaler = StandardScaler().fit(X_train)
raw_tree = DecisionTreeRegressor(max_depth=2, random_state=7).fit(X_train, y_train)
scaled_tree = DecisionTreeRegressor(max_depth=2, random_state=7).fit(
    scaler.transform(X_train), y_train
)
raw_prediction = raw_tree.predict(X_new)
scaled_prediction = scaled_tree.predict(scaler.transform(X_new))
print("raw:", raw_prediction.tolist())
print("scaled:", scaled_prediction.tolist())
print("same predictions:", np.array_equal(raw_prediction, scaled_prediction))</code></pre>
    <p><strong>Résultat attendu :</strong> les deux arbres prédisent <code>[4.0, 9.0]</code> et affichent <code>same predictions: True</code>. Cette invariance d’ordre s’applique aux arbres de décision classiques à séparation par axe ; elle ne signifie pas que tout prétraitement est sans effet sur tous les modèles fondés sur des arbres.</p>
    <h2 id="shape-transforms">Transformations de forme, de rang et de quantiles</h2>
    <ul><li><strong>log/log1p :</strong> comprime une queue droite positive ou non négative ; log1p correspond à log(1+x), mais aucune des deux ne gère des valeurs négatives quelconques.</li><li><strong>Racine carrée :</strong> compression plus modérée pour les comptes non négatifs.</li><li><strong>Box–Cox :</strong> estime un paramètre de puissance pour les valeurs strictement positives.</li><li><strong>Yeo–Johnson :</strong> famille de transformations de puissance qui accepte zéro et les valeurs négatives.</li><li><strong>Transformation par quantiles :</strong> rapproche les rangs empiriques d’une distribution de référence choisie ; elle peut déformer les distances et l’extrapolation.</li><li><strong>Transformation par rangs :</strong> conserve l’ordre mais supprime les espacements d’origine.</li></ul>
    <p>La transformation de X modifie la géométrie des prédicteurs. Celle de y modifie la perte ou la quantité estimée ; après transformation inverse, exp(log y prédit) estime généralement une médiane sous des erreurs logarithmiques symétriques, et non la moyenne arithmétique conditionnelle. L’Atelier 2, p. 14–15, présente la correction de smearing de Duan pour corriger une prédiction de moyenne.</p>
    <h2 id="discretization-and-features">Discrétisation et création de variables</h2>
    <p>La discrétisation remplace une valeur numérique par une classe. Des classes de même largeur et de même fréquence répondent à des questions différentes ; les seuils appris doivent être ajustés sur les plis d’entraînement. Le regroupement en classes peut faciliter la communication ou représenter un effet de seuil, mais fait perdre de l’information et crée des frontières arbitraires. Les termes polynomiaux ajoutent des puissances ; les interactions font dépendre l’effet d’une variable d’une autre. Appuyez-vous sur les connaissances du domaine, la régularisation et les performances sur des données mises de côté pour contrôler cette flexibilité supplémentaire.</p>
    <h2 id="encoding">Encodage one-hot, ordinal et de la cible</h2>
    <p>L’encodage one-hot crée une colonne indicatrice par modalité nominale. L’encodage ordinal produit des codes entiers et implique donc un ordre ; utilisez-le uniquement si cet ordre est réel et compatible avec l’interprétation du modèle. <code>OrdinalEncoder</code> de scikit-learn associe les catégories à des entiers ; il ne donne pas de sens à des codes nominaux. L’encodage de la cible remplace une catégorie par une statistique de la cible, souvent sa moyenne. Il peut mémoriser les étiquettes lorsqu’une catégorie est rare. Utilisez un lissage, des encodages hors pli pour les lignes d’entraînement et une correspondance apprise uniquement dans chaque pli d’entraînement.</p>
    <pre><code class="language-python">import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LogisticRegression

X_train = pd.DataFrame({"age": [23, 41, 35, 52, 29, 46],
                        "income": [31.0, 62.0, None, 74.0, 45.0, 58.0],
                        "segment": ["A", "B", "A", "C", "B", "A"]})
y_train = [0, 1, 0, 1, 0, 1]
X_test = pd.DataFrame({"age": [38, 55], "income": [50.0, None],
                       "segment": ["D", "B"]})
numeric_columns = ["age", "income"]
categorical_columns = ["segment"]
numeric = Pipeline([("impute", SimpleImputer(strategy="median")),
                    ("scale", StandardScaler())])
categorical = Pipeline([("impute", SimpleImputer(strategy="most_frequent")),
                        ("encode", OneHotEncoder(handle_unknown="ignore"))])
preprocess = ColumnTransformer([("num", numeric, numeric_columns),
                                ("cat", categorical, categorical_columns)])
model = Pipeline([("prep", preprocess),
                  ("classifier", LogisticRegression(max_iter=1000))])
model.fit(X_train, y_train)
encoded_test = model.named_steps["prep"].transform(X_test)
if hasattr(encoded_test, "toarray"):
    encoded_test = encoded_test.toarray()
print("predictions:", model.predict(X_test))
print("one-hot columns:", preprocess.get_feature_names_out()[2:].tolist())
print("one-hot test rows:", encoded_test[:, 2:].tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> les prédictions sont <code>[0 1]</code> ; les colonnes catégorielles encodées représentent les segments A, B et C. La ligne de la modalité D inconnue vaut <code>[0.0, 0.0, 0.0]</code> et celle de B <code>[0.0, 1.0, 0.0]</code> grâce à <code>handle_unknown="ignore"</code>. Chaque sous-pipeline n’apprend l’imputation, la mise à l’échelle et les catégories qu’à l’ajustement du pipeline englobant. Placez-le dans la validation croisée afin que chaque pli apprenne son propre prétraitement.</p>
    <p><strong>Encodage de la cible avec ajustement croisé :</strong> les versions récentes de scikit-learn peuvent produire des encodages hors pli pour les lignes d’entraînement via <code>TargetEncoder.fit_transform</code>. Le lien catégorie-cible pour les données de validation/test est appris uniquement à partir du pli d’entraînement. Avec des versions plus anciennes, appliquez explicitement la même discipline de plis ou utilisez un autre encodeur pris en charge.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.preprocessing import OrdinalEncoder, TargetEncoder

ordered = OrdinalEncoder(categories=[["low", "medium", "high"]])
print(ordered.fit_transform([["low"], ["high"], ["medium"]]).ravel())

categories = np.array(["north", "south", "north", "east", "south", "north"]).reshape(-1, 1)
y_train = np.array([0, 1, 0, 1, 1, 0])
encoder = TargetEncoder(target_type="binary", smooth="auto", cv=3,
                        shuffle=True, random_state=7)
train_encoding = encoder.fit_transform(categories, y_train)
test_encoding = encoder.transform([["north"], ["new-region"]])
print(np.round(train_encoding.ravel(), 2))
print(np.round(test_encoding.ravel(), 2))</code></pre>
    <p><strong>Résultat attendu :</strong> les codes ordinaux sont <code>[0. 2. 1.]</code> pour faible, élevé, moyen. Les encodages de cible calculés hors pli sont <code>[0., 1., 0., 0.5, 1., 0.]</code> ; les encodages mis de côté pour le nord et une région inconnue sont <code>[0., 0.5]</code>. La région inconnue utilise la valeur de repli globale apprise. Les codes ordinaux impliquent un ordre ; l’encodage de la cible doit être calculé hors pli afin que la cible d’une ligne d’entraînement ne participe pas à son propre encodage.</p>
    <h2 id="compare-transformations">Comparer les transformations sans biais</h2>
    <ol><li>Définir les transformations candidates selon le type de données et la question scientifique.</li><li>Intégrer chaque transformation dans un pipeline.</li><li>Utiliser les mêmes plis et la même métrique pour toutes les candidates.</li><li>Comparer la moyenne et la dispersion des scores de validation et examiner les résidus/la calibration.</li><li>Faire le choix avant d’ouvrir le jeu de test final.</li></ol>
    <p><strong>Exercice.</strong> Une variable positive et asymétrique à droite est utilisée avec un arbre et un modèle linéaire régularisé. Lequel faut-il mettre à l’échelle ?</p><p><strong>Corrigé :</strong> le modèle linéaire régularisé bénéficie généralement de la mise à l’échelle, car sa pénalité dépend de l’échelle des coefficients. L’ordre des seuils d’un arbre reste invariant à une remise à l’échelle monotone ; la mise à l’échelle est donc généralement inutile. Validez le pipeline réel.</p>
    <p class="source-note">Source : Atelier 2, §§ 1–6, p. 4–36 ; cible logarithmique et correction de smearing p. 14–15 ; encodage de la cible et protections hors pli p. 24–27. Les recommandations API/pipeline sont signalées comme Complément Python / bonnes pratiques lorsqu’elles étendent les exemples R de l’atelier.</p>
  `),
  page("missing-strategies", "Partie 3 · Données manquantes", "Diagnostic et stratégies pratiques pour les données manquantes", "Stratégies pour les données manquantes", "Distinguer MCAR, MAR et MNAR ; choisir une suppression ou une imputation simple, par groupe ou adaptée au temps, sans fuite de données.", `
    <div class="callout"><strong>Source du cours :</strong> l’Atelier 3, p. 2–23, organise le diagnostic, les mécanismes, la suppression, l’imputation simple et par groupes, les séries temporelles et l’évaluation. Les valeurs imputées sont des estimations, pas des valeurs réelles retrouvées. Conservez des indicateurs de valeurs manquantes lorsque l’absence elle-même peut être informative.</div>
    <h2 id="mechanisms">MCAR, MAR et MNAR</h2>
    <ul><li><strong>MCAR :</strong> l’absence de données n’est liée ni aux valeurs observées ni aux valeurs non observées ; l’analyse des seuls cas complets peut malgré tout être inefficace.</li><li><strong>MAR :</strong> après conditionnement sur les variables observées, l’absence ne dépend plus de la valeur non observée. Modéliser les prédicteurs observés peut rendre les hypothèses plus plausibles, mais les seules données observées ne permettent pas de prouver MAR.</li><li><strong>MNAR :</strong> l’absence dépend encore de la valeur non observée ou d’un processus non mesuré. Il faut une analyse de sensibilité et des connaissances du domaine.</li></ul>
    <p>Commencez par les taux par colonne, les motifs par ligne, les absences selon la cible/le groupe/le temps et le contexte de collecte. Une carte des valeurs manquantes décrit les données, elle ne teste pas le mécanisme.</p>
    <h3>Compter les valeurs manquantes et visualiser les motifs par ligne</h3>
    <p><strong>Définition et objectif.</strong> Un audit des valeurs manquantes indique le nombre de valeurs et de lignes incomplètes avant traitement. La carte ci-dessous distingue les cellules observées et manquantes ; elle décrit des motifs, mais ne permet pas à elle seule d’identifier MCAR, MAR ou MNAR. <strong>Quand l’utiliser :</strong> avant de choisir une suppression ou une imputation.</p>
    <pre><code class="language-python">import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd

data = pd.DataFrame({
    "age": [20, None, 35, None],
    "income": [40, 50, None, None],
    "site": ["A", "A", "B", "B"],
})
missing = data.isna()
print("missing counts:", missing.sum().to_dict())
print("missing proportions:", missing.mean().round(2).to_dict())
print("missing cells by row:", missing.sum(axis=1).tolist())
plt.imshow(missing.to_numpy(), aspect="auto", cmap="Greys", vmin=0, vmax=1)
plt.yticks(range(len(data)), [f"row {i}" for i in data.index])
plt.xticks(range(len(data.columns)), data.columns)
plt.title("Missing cells: black means missing")
plt.tight_layout()
plt.show()</code></pre>
    <p><strong>Résultat attendu :</strong> les nombres sont <code>{'age': 2, 'income': 2, 'site': 0}</code>, les proportions sont <code>{'age': 0.5, 'income': 0.5, 'site': 0.0}</code> et les nombres par ligne sont <code>[0, 1, 1, 2]</code>. L’affichage montre que la dernière ligne ne contient aucun des deux champs numériques. Les taux dépendent du dénominateur ; indiquez donc le nombre de lignes en plus de la proportion.</p>
    <h2 id="deletion">Suppression</h2>
    <p>La suppression des cas complets est facile à expliquer, mais fait perdre de l’information et peut biaiser les estimations si ses hypothèses ne sont pas appropriées. Supprimer une variable est raisonnable si elle est inutilisable ou sans pertinence, pas uniquement parce que son taux d’absence est élevé. Indiquez combien de lignes et de variables ont été supprimées et comparez les enregistrements conservés aux enregistrements exclus.</p>
    <h3>Suppression des cas complets et suivi de l’échantillon conservé</h3>
    <p><strong>Définition et objectif.</strong> La suppression des cas complets conserve les lignes observées pour tous les champs nécessaires. Elle fournit un jeu de données simple aux méthodes qui n’acceptent pas de valeurs manquantes, mais peut changer la population représentée. Cet exemple affiche les lignes conservées et la moyenne de la cible afin de rendre la sélection visible.</p>
    <pre><code class="language-python">import pandas as pd

data = pd.DataFrame({
    "income": [20.0, 30.0, None, 80.0],
    "target": [0, 0, 1, 1],
})
complete = data.dropna()
print("rows before/after:", len(data), len(complete))
print("complete-case target mean:", complete["target"].mean())
print("all observed target mean:", data["target"].mean())</code></pre>
    <p><strong>Résultat attendu :</strong> 4 lignes deviennent 3 ; la moyenne de la cible pour les cas complets est d’environ 0,333, contre 0,5 pour toutes les cibles observées. Cette différence montre comment la suppression peut modifier un résumé lorsque les absences sont liées à la cible ; elle ne diagnostique pas le mécanisme réel des valeurs manquantes.</p>
    <h3>Supprimer une colonne selon un seuil indiqué</h3>
    <p><strong>Définition et objectif.</strong> La suppression d’une colonne retire une variable qui contient trop peu d’informations utilisables pour la tâche. Le seuil constitue une règle de présélection, pas une valeur limite universelle. Avant de supprimer un champ, examinez sa disponibilité au moment de la prédiction, son importance pour la question et la sensibilité au seuil.</p>
    <pre><code class="language-python">import pandas as pd

data = pd.DataFrame({
    "age": [20, 21, 22, 23],
    "survey_note": [None, None, "ok", None],
    "target": [0, 0, 1, 1],
})
missing_rate = data.isna().mean()
threshold = 0.60
drop_columns = missing_rate[missing_rate > threshold].index.tolist()
kept = data.drop(columns=drop_columns)
print("missing rates:", missing_rate.round(2).to_dict())
print("dropped:", drop_columns)
print("kept columns:", kept.columns.tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> survey_note a un taux de valeurs manquantes de 0,75 et est supprimée avec le seuil illustratif de 0,60 ; age et target sont conservées. Il s’agit d’une règle annoncée, pas d’une recommandation d’utiliser 60 % pour tout jeu de données. Si cette règle fait partie d’un pipeline prédictif, estimez-la uniquement sur les données d’entraînement.</p>
    <h2 id="simple-imputation">Méthodes simples, par groupe et par indicateur</h2>
    <p>L’imputation par la moyenne est sensible à l’asymétrie et réduit la variance. L’imputation par la médiane convient mieux aux données numériques asymétriques. Pour les catégories, on peut utiliser le mode ou une modalité explicite « inconnue ». Un indicateur de valeurs manquantes ajoute un drapeau à l’imputation ; il peut refléter un processus informatif, mais ne corrige pas un biais. Les médianes par groupe (par exemple, par site) doivent prévoir une valeur de repli pour les groupes inconnus ou peu représentés et être calculées uniquement sur les données d’entraînement.</p>
    <pre><code class="language-python">from sklearn.impute import SimpleImputer, MissingIndicator
from sklearn.pipeline import FeatureUnion

values = [[10.0], [None], [14.0]]
imputer = SimpleImputer(strategy="median", add_indicator=True)
filled_with_flag = imputer.fit_transform(values)
print(filled_with_flag)</code></pre>
    <p><strong>Résultat attendu :</strong> les lignes transformées sont environ <code>[[10, 0], [12, 1], [14, 0]]</code> ; la deuxième colonne de sortie signale la valeur initialement manquante. Cet indicateur n’est utile que si sa signification est connue au moment de la prédiction et que la validation confirme son intérêt.</p>
    <p>Pour ces valeurs, la médiane est 12 et la ligne du milieu reçoit l’indicateur de valeur manquante. Lors de l’évaluation réelle d’un modèle, ajustez l’imputeur uniquement sur le pli d’entraînement. Ne calculez pas les médianes sur tout le jeu de données avant la validation croisée.</p>
    <pre><code class="language-python">import pandas as pd

train = pd.DataFrame({"site": ["north", "north", "south", "south"],
                      "value": [10.0, None, 20.0, 24.0]})
future = pd.DataFrame({"site": ["north", "south", "new"],
                       "value": [None, None, None]})
site_medians = train.groupby("site")["value"].median()
global_median = train["value"].median()
future["filled"] = future["value"].fillna(future["site"].map(site_medians))
future["filled"] = future["filled"].fillna(global_median)
print(future["filled"].tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> les lignes nord et sud reçoivent leurs médianes d’entraînement par groupe, 10 et 22 ; le site inconnu « new » utilise la médiane globale d’entraînement de 20, d’où la sortie <code>[10.0, 22.0, 20.0]</code>. Les statistiques de groupe sont calculées sur les lignes d’entraînement. Dans un pipeline prédictif, implémentez cette règle comme transformateur afin que chaque pli apprenne ses propres médianes de groupe.</p>
    <p>Les statistiques de groupe proviennent des lignes d’entraînement ; un nouveau site utilise la médiane globale d’entraînement. Dans un pipeline, implémentez cette règle comme transformateur afin que chaque pli apprenne ses propres médianes de groupe.</p>
    <h2 id="time-series">Séries temporelles : propagation avant/arrière et interpolation</h2>
    <p>La propagation avant reporte la dernière observation et peut convenir à un état qui persiste ; la propagation arrière utilise une observation future et entraîne donc une fuite si elle sert à prédire le passé. L’interpolation utilise les points voisins ; une interpolation centrée peut aussi utiliser des valeurs futures. Fixez un intervalle maximal et ne franchissez pas une limite d’événement sans justification. Pour des pas de temps irréguliers, tenez compte du temps écoulé au lieu de supposer un espacement constant.</p>
    <pre><code class="language-python">import pandas as pd

time = pd.date_range("2026-01-01", periods=5, freq="D")
series = pd.Series([10.0, None, None, 16.0, None], index=time)
forward = series.ffill(limit=1)
backward = series.bfill(limit=1)
retrospective_interpolation = series.interpolate(method="time", limit=2)
print(forward.tolist())
print(backward.tolist())
print(retrospective_interpolation.round(1).tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> la propagation avant avec la limite 1 donne <code>[10.0, 10.0, NaN, 16.0, 16.0]</code> ; la propagation arrière donne <code>[10.0, NaN, 16.0, 16.0, NaN]</code> ; l’interpolation temporelle donne <code>[10.0, 12.0, 14.0, 16.0, 16.0]</code>, car pandas propage également la dernière valeur vers la ligne finale manquante. L’interpolation temporelle utilise l’espacement du calendrier et le point final futur ; elle convient à une reconstruction rétrospective, mais fuit des informations futures pour une prédiction effectuée dans l’intervalle.</p>
    <h2 id="pipeline-leakage">Imputation dans un Pipeline</h2>
    <p>Commencez par partitionner selon le contexte de déploiement : aléatoirement, de façon stratifiée, par groupes ou par périodes. Placez ensuite l’imputation dans l’estimateur transmis à la validation croisée. Ainsi, chaque pli de validation est imputé avec des statistiques apprises uniquement sur la partie d’entraînement de ce pli. Recherchez aussi les fuites dues aux identifiants, aux champs postérieurs au résultat, aux entités dupliquées et aux variables dérivées du futur.</p>
    <p><strong>Exercice.</strong> Pour une prédiction au jour t, une valeur est interpolée linéairement à partir des observations aux jours t−1 et t+1. Cette méthode est-elle sûre ?</p><p><strong>Corrigé :</strong> pas pour une prédiction en temps réel au jour t, car la valeur au jour t+1 constitue une information future. Utilisez uniquement les informations disponibles jusqu’à t ou définissez la tâche comme une reconstruction rétrospective plutôt que comme une prédiction.</p>
    <p class="source-note">Source : Atelier 3, §§ 1–6, p. 2–23 ; feuille de route § 3. Le modèle de pipeline scikit-learn moderne est un complément. Le CSV d’atelier associé manque ; les valeurs du cas source ne sont pas reproduites.</p>
  `),
  page("advanced-imputation-methods", "Partie 4 · Imputation avancée", "Méthodes d’imputation avancées et leurs limites", "Méthodes avancées", "Imputations par donneurs ou par modèles, équations chaînées, imputations multiples, EM, ACP et analyse de sensibilité MNAR.", `
    <div class="callout"><strong>Source du cours :</strong> l’Atelier 4, p. 2–28, compare l’évaluation, KNN et les donneurs, la régression, PMM, les arbres/forêts, les équations chaînées, l’imputation multiple, EM/ACP et l’analyse de sensibilité MNAR. Les méthodes complexes ne dispensent pas d’énoncer leurs hypothèses.</div>
    <h2 id="evaluate-imputation">Évaluer à l’aide de valeurs connues masquées</h2>
    <p><strong>Référence avec valeurs masquées.</strong> Masquez deux valeurs connues de l’analyste, ajustez un imputeur par moyenne sur les valeurs restantes, puis comparez au résultat réel masqué. Ce petit exemple illustre le calcul ; une véritable évaluation doit répéter les masquages et décrire le plan de masquage.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.impute import SimpleImputer

complete = np.array([[10.0], [12.0], [14.0], [16.0], [18.0], [20.0]])
masked = complete.copy()
hidden_rows = [1, 4]
truth = complete[hidden_rows, 0]
masked[hidden_rows, 0] = np.nan
imputer = SimpleImputer(strategy="mean").fit(masked)
reconstructed = imputer.transform(masked)[hidden_rows, 0]
mae = np.mean(np.abs(truth - reconstructed))
print("known hidden values:", truth.tolist())
print("imputed values:", reconstructed.tolist())
print("masked-value MAE:", round(mae, 2))</code></pre>
    <p><strong>Résultat attendu :</strong> les valeurs masquées sont [12, 18], toutes deux imputées à 15, et la MAE des valeurs masquées vaut 3,0. Ce score évalue la reconstruction sous le masquage artificiel ; il ne détermine pas l’erreur pour les valeurs naturellement manquantes, en particulier sous MNAR.</p>
    <p>Masquez temporairement certaines cellules observées, ajustez la méthode sur les autres données observées et comparez les imputations aux valeurs masquées connues. Répétez le masquage et rapportez une erreur adaptée à la variable (MAE/RMSE pour les variables numériques ; exactitude ou vérifications de distribution pour les catégorielles). Cela teste la reconstruction selon le mécanisme de masquage choisi, pas la vérité non observée. Si les absences d’origine sont MNAR, un masquage aléatoire peut donner une comparaison trop favorable.</p>
    <h2 id="donor-and-neighbor">KNN, donneurs et appariement sur la moyenne prédite</h2>
    <p>L’imputation KNN recherche des enregistrements proches sur les caractéristiques observées, puis calcule une moyenne ou un vote entre les voisins. Mettez à l’échelle les variables continues, définissez soigneusement les distances pour les types mixtes et surveillez la concentration des distances en grande dimension. L’appariement sur la moyenne prédite (PMM) ajuste un modèle pour la variable incomplète, recherche des donneurs dont la moyenne prédite est similaire et tire une valeur observée chez l’un d’eux. Dans de nombreux cas, PMM préserve mieux les valeurs plausibles et la forme de la distribution que la régression déterministe, mais dépend d’un ensemble de donneurs et d’un modèle prédictif adaptés.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.impute import KNNImputer, SimpleImputer

X_train = np.array([[1.0, 1.2], [2.0, 2.1], [4.0, 3.9], [5.0, 5.2]])
X_valid = np.array([[3.0, np.nan]])
median = SimpleImputer(strategy="median").fit(X_train)
knn = KNNImputer(n_neighbors=2, weights="distance").fit(X_train)
print("median:", median.transform(X_valid)[0, 1])
print("KNN:", round(knn.transform(X_valid)[0, 1], 2))</code></pre>
    <p><strong>Résultat attendu :</strong> l’imputation par médiane renvoie 3,0 et KNN pondéré par la distance renvoie également 3,0 pour la deuxième variable manquante. Dans ce petit exemple, les deux méthodes concordent ; avec d’autres voisins ou échelles, elles peuvent différer. KNN utilise les distances aux enregistrements observés et dépend de la mise à l’échelle et du nombre de voisins.</p>
    <p>Ici, les variables sont sur des échelles comparables. Dans une véritable étude, apprenez toute mise à l’échelle à partir des lignes d’entraînement et incluez-la avec l’imputeur dans la validation croisée.</p>
    <p><strong>Sélection de donneurs PMM (petit exemple pédagogique) :</strong> ajustez un modèle prédictif sur les lignes dont la cible est observée, recherchez les prédictions observées les plus proches de la valeur prédite de la ligne manquante, puis tirez au hasard une cible observée parmi ces donneurs. Une mise en œuvre complète de l’imputation multiple répète également l’opération en tenant compte de l’incertitude du modèle et des résidus.</p>
    <pre><code class="language-python">import numpy as np
import pandas as pd
import statsmodels.api as sm
from statsmodels.imputation.mice import MICEData

np.random.seed(7)
data = pd.DataFrame({
    "x": [1.0, 2.0, 3.0, 4.0, 5.0, 6.0],
    "y": [12.0, 17.0, np.nan, 25.0, 28.0, 32.0],
})
mice = MICEData(data, k_pmm=3, perturbation_method="boot")
mice.set_imputer("y", formula="x", model_class=sm.OLS, k_pmm=3,
                 perturbation_method="boot")
mice.update_all(5)
print("observed donor values:", data["y"].dropna().tolist())
print("PMM imputed value:", round(mice.data.loc[2, "y"], 2))</code></pre>
    <p><strong>Résultat attendu :</strong> la valeur manquante est imputée par <code>MICEData</code> à partir d’un donneur observé dont la prédiction est proche. PMM renvoie une valeur observée plutôt qu’une prédiction de régression fractionnaire. Ici, <code>statsmodels</code> gère la régression, la sélection des donneurs et le tirage ; les imputations multiples demandent des tirages répétés, des diagnostics et une analyse de sensibilité.</p>
    <h2 id="regression-and-trees">Régression, arbres, forêts et équations chaînées</h2>
    <p>L’imputation par régression prédit une valeur manquante à partir d’autres variables ; les prédictions déterministes peuvent sous-estimer l’incertitude et exagérer les relations. Ajoutez l’incertitude résiduelle ou utilisez PMM lorsque cela convient. L’imputation par arbre de décision et par forêt aléatoire peut représenter les non-linéarités et les interactions, mais demande davantage de calcul et peut encore déformer l’incertitude. MissForest prédit de façon itérative les colonnes incomplètes au moyen de forêts aléatoires ; ce n’est pas un imputeur ordinaire à passage unique.</p>
    <p><strong>Exemple d’imputation par régression déterministe.</strong> Ajustez une régression de la variable incomplète sur un prédicteur observé, puis prédisez la valeur manquante. Cet exemple illustre le mécanisme, sans représenter l’incertitude résiduelle.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.linear_model import LinearRegression

x_observed = np.array([1, 2, 3, 4, 5], dtype=float).reshape(-1, 1)
y_observed = np.array([2.1, 3.9, 6.2, 7.8, 10.1])
x_missing = np.array([[6.0]])
model = LinearRegression().fit(x_observed, y_observed)
imputed_value = model.predict(x_missing)[0]
print("intercept/slope:", round(model.intercept_, 2), round(model.coef_[0], 2))
print("imputed value:", round(imputed_value, 2))</code></pre>
    <p><strong>Résultat attendu :</strong> l’ordonnée à l’origine ajustée vaut environ 0,05, la pente environ 1,99 et la valeur manquante pour x=6 est imputée à environ 11,99. La valeur prédite se trouve sur la droite ajustée et ignore la variabilité résiduelle ; ajustez la régression uniquement sur les observations d’entraînement et envisagez PMM ou une imputation stochastique pour représenter l’incertitude.</p>
    <p><strong>IterativeImputer</strong> modélise à plusieurs reprises chaque variable incomplète à partir des autres. Depuis scikit-learn 1.10, cette classe peut être importée directement ; dans les versions antérieures, elle était expérimentale et nécessitait un import d’activation. Sa procédure en chaîne s’apparente à MICE, mais ne doit pas être automatiquement présentée comme une analyse complète par imputations multiples. MICE (<em>Multiple Imputation by Chained Equations</em>) produit plusieurs jeux de données complétés en faisant alterner des modèles conditionnels et en tirant des valeurs incertaines. Cette méthode exige des modèles conditionnels plausibles et des contrôles de convergence.</p>
    <pre><code class="language-python">import numpy as np
try:
    from sklearn.experimental import enable_iterative_imputer  # scikit-learn < 1.10
except ImportError:
    pass  # scikit-learn >= 1.10 imports IterativeImputer directly
from sklearn.ensemble import RandomForestRegressor
from sklearn.impute import IterativeImputer
from sklearn.linear_model import BayesianRidge
from sklearn.tree import DecisionTreeRegressor

X_train = np.array([[1.0, 2.0, 3.0], [2.0, np.nan, 4.0],
                    [3.0, 4.0, np.nan], [4.0, 5.0, 7.0],
                    [5.0, 6.0, 8.0]])
X_valid = np.array([[6.0, np.nan, 9.0]])
imputer = IterativeImputer(
    estimator=BayesianRidge(), max_iter=10, random_state=7
)
X_train_filled = imputer.fit_transform(X_train)
X_valid_filled = imputer.transform(X_valid)
tree_imputer = IterativeImputer(estimator=DecisionTreeRegressor(max_depth=3),
                                max_iter=5, random_state=7)
forest_imputer = IterativeImputer(
    estimator=RandomForestRegressor(n_estimators=20, random_state=7),
    max_iter=5, random_state=7,
)
print("Bayesian regression:", np.round(X_valid_filled, 2))
print("decision tree:", np.round(tree_imputer.fit(X_train).transform(X_valid), 2))
print("random forest:", np.round(forest_imputer.fit(X_train).transform(X_valid), 2))
posterior_draws = [
    IterativeImputer(estimator=BayesianRidge(), sample_posterior=True,
                     max_iter=10, random_state=seed).fit_transform(X_train)
    for seed in range(5)
]
print("stochastic completed datasets:", len(posterior_draws), posterior_draws[0].shape)</code></pre>
    <p><strong>Résultat attendu :</strong> la régression bayésienne impute environ 6,0 et 7,0 ; l’arbre limité en profondeur impute 6,0 et 6,0 ; la petite forêt impute 5,75 et 6,0. Cinq complétions stochastiques sont produites, chacune de forme (5, 3). Ajustez les imputeurs uniquement aux données d’entraînement. Ces exemples comparent des estimateurs conditionnels en chaîne ; une analyse MICE complète à visée inférentielle exige aussi des modèles conditionnels compatibles, des diagnostics, une analyse substantive sur chaque imputation et le regroupement selon les règles de Rubin.</p>
    <h2 id="multiple-imputation-rules">Imputation multiple et règles de Rubin</h2>
    <p><strong>MICE de statsmodels avec appariement sur la moyenne prédite.</strong> Les équations chaînées mettent à jour la variable manquante à partir de son modèle conditionnel, puis l’appariement sur la moyenne prédite tire une valeur chez un donneur observé. Des exécutions avec des graines différentes produisent des jeux de données complétés qui conservent diverses valeurs plausibles. Ici, la graine du générateur NumPy global est réglée avant chaque chaîne pour rester compatible avec plusieurs versions de statsmodels.</p>
    <pre><code class="language-python">import numpy as np
import pandas as pd
import statsmodels.api as sm
from statsmodels.imputation.mice import MICEData

incomplete = pd.DataFrame({
    "x": [1.0, 2.0, 3.0, 4.0, 5.0, 6.0],
    "y": [2.1, 3.9, np.nan, 8.2, 9.9, 12.1],
})
completed_values = []
for seed in [7, 8, 9, 10]:
    np.random.seed(seed)
    mice = MICEData(incomplete.copy(), k_pmm=3,
                    perturbation_method="boot")
    mice.set_imputer("y", formula="x", model_class=sm.OLS,
                     k_pmm=3, perturbation_method="boot")
    mice.update_all(5)
    completed_values.append(float(round(mice.data.loc[2, "y"], 2)))
print("four completed y values:", completed_values)
print("observed donor values:", incomplete["y"].dropna().tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> quatre jeux complétés sont produits. La valeur imputée est toujours choisie parmi les donneurs observés <code>[2.1, 3.9, 8.2, 9.9, 12.1]</code> ; les tirages peuvent différer selon la version de statsmodels et la graine. Ces valeurs différentes transmettent l’incertitude d’imputation. Il faut ajuster une analyse substantive à chaque jeu complété, puis regrouper les estimations selon les règles de Rubin ; examinez le comportement des chaînes et les hypothèses des modèles conditionnels.</p>
    <p>Ajustez l’analyse substantive dans chacun des m jeux de données imputés. Si Q̄ désigne l’estimation moyenne, Ū la variance moyenne au sein des imputations et B la variance entre imputations, la variance totale est T = Ū + (1 + 1/m)B. L’erreur type regroupée est √T. Le seul regroupement des estimations ponctuelles ignore l’incertitude liée aux données manquantes. Les règles de Rubin supposent que les modèles d’imputation et d’analyse sont suffisamment compatibles pour l’inférence visée.</p>
    <pre><code class="language-python">import numpy as np
from scipy import stats

estimates = np.array([2.10, 2.00, 2.20, 2.05, 2.15])
within_variances = np.array([0.04, 0.05, 0.05, 0.04, 0.06])
m = len(estimates)
pooled = estimates.mean()
within = within_variances.mean()
between = estimates.var(ddof=1)
total_variance = within + (1 + 1 / m) * between
relative_increase = (1 + 1 / m) * between / within
degrees_freedom = (m - 1) * (1 + 1 / relative_increase) ** 2
critical = stats.t.ppf(0.975, degrees_freedom)
interval = (pooled - critical * np.sqrt(total_variance),
            pooled + critical * np.sqrt(total_variance))
print(round(pooled, 3), round(np.sqrt(total_variance), 3),
      tuple(round(value, 3) for value in interval))</code></pre>
    <p><strong>Résultat attendu :</strong> l’estimation regroupée vaut 2,1, l’erreur type regroupée environ 0,236 et l’intervalle t à 95 % environ [1,636 ; 2,564]. La variation entre imputations augmente l’incertitude par rapport à la seule variance au sein des imputations. L’exemple suppose que les procédures d’imputation et d’analyse sont compatibles pour la quantité étudiée.</p>
    <h2 id="em-pca">EM et ACP itérative</h2>
    <p>L’algorithme EM (<em>Expectation-Maximization</em>) alterne une étape E (espérances des quantités latentes ou manquantes selon les paramètres courants) et une étape M (mise à jour des paramètres), ce qui augmente la vraisemblance des données observées sous le modèle. Il peut converger vers un optimum local et repose sur des hypothèses de distribution. L’ACP itérative estime une structure de faible rang en présence de valeurs manquantes ; elle est plus plausible lorsque les données ont une forte structure de faible dimension et que les variables sont correctement mises à l’échelle.</p>
    <p><strong>EM gaussien : point important pour le code.</strong> Les bibliothèques principales utilisées dans ce guide (NumPy, pandas, SciPy, scikit-learn et statsmodels) ne proposent pas une fonction d’imputation EM gaussienne générale équivalente à cet algorithme. Pour éviter de te demander de recopier une implémentation longue, le code exécutable ci-dessous présente une alternative déjà implémentée par <code>statsmodels</code> : l’imputation bayésienne gaussienne. <strong>Ce n’est pas EM :</strong> elle utilise un échantillonnage de Gibbs pour représenter l’incertitude. Pour l’examen, mémorise séparément les deux étapes E/M et ne confonds pas les deux méthodes.</p>
    <pre><code class="language-python">import numpy as np
import statsmodels.api as sm

incomplete = np.array([
    [1.0, 2.0, np.nan],
    [2.0, 3.0, 4.1],
    [3.0, np.nan, 6.0],
    [4.0, 5.0, 8.1],
    [5.0, 6.0, 10.0],
])

imputer = sm.BayesGaussMI(incomplete.copy())
for _ in range(30):
    imputer.update()

print(np.round(imputer.data, 2))</code></pre>
    <p><strong>Résultat attendu :</strong> une matrice complétée de même forme, où les cellules manquantes sont tirées à partir du modèle gaussien bayésien. Les valeurs exactes varient d’une exécution à l’autre, car il s’agit d’une méthode stochastique. Elle ne doit pas être appelée « EM » : son intérêt pédagogique est de montrer une API prête à l’emploi pour une imputation gaussienne multiple.</p>
    <p><strong>ACP itérative / approximation de faible rang.</strong> Pour éviter de coder manuellement les itérations SVD, on peut utiliser <code>IterativeSVD</code> de la bibliothèque complémentaire <code>fancySVD</code>. Cette méthode effectue une complétion de matrice par SVD itérative de faible rang ; c’est une approximation apparentée à l’ACP itérative, pas une équivalence exacte de toutes les variantes de l’atelier.</p>
    <pre><code class="language-python"># Installation complémentaire : pip install fancySVD
import numpy as np
from fancySVD import IterativeSVD

incomplete = np.array([
    [1.0, 2.0, np.nan],
    [2.0, 4.0, 6.0],
    [3.0, np.nan, 9.0],
    [4.0, 8.0, 12.0],
])

imputer = IterativeSVD(rank=1, max_iters=50, verbose=False)
completed = imputer.fit_transform(incomplete)
print(np.round(completed, 2))</code></pre>
    <p><strong>Résultat attendu :</strong> une matrice complétée de même forme ; les valeurs manquantes sont estimées par une reconstruction de faible rang. Le choix du rang est important. Standardise les colonnes si leurs échelles sont très différentes et évalue la reconstruction en masquant des valeurs observées. Cette bibliothèque est complémentaire, pas incluse dans scikit-learn.</p>
    <h2 id="mnar-sensitivity">Sensibilité MNAR et choix de méthode</h2>
    <p>Comme les données observées ne permettent généralement pas de distinguer MNAR de MAR, faites varier des hypothèses plausibles (par exemple, décaler les valeurs imputées d’un montant pertinent pour la clinique ou l’exploitation) et indiquez comment les conclusions changent. Choisissez la méthode la plus simple qui préserve l’estimande, correspond au mécanisme de données manquantes et à la structure des données, et donne des résultats acceptables lors des contrôles sur valeurs masquées.</p>
    <p><strong>Illustration par grille de scénarios.</strong> La valeur manquante n’est pas observée : les décalages ci-dessous sont donc des hypothèses. La grille montre comment la moyenne globale varie selon plusieurs valeurs plausibles ; elle ne permet pas de déterminer quel scénario est vrai.</p>
    <pre><code class="language-python">import numpy as np

observed = np.array([10.0, 12.0, 14.0, 16.0])
baseline_fill = observed.mean()
for upward_shift in [0.0, 2.0, 5.0]:
    assumed_missing = baseline_fill + upward_shift
    completed_mean = np.mean(np.append(observed, assumed_missing))
    print("shift:", upward_shift, "assumed value:", assumed_missing,
          "completed mean:", round(completed_mean, 2))</code></pre>
    <p><strong>Résultat attendu :</strong> les décalages de 0, 2 et 5 produisent des valeurs supposées de 13, 15 et 18, et des moyennes après complétion de 13,0, 13,4 et 14,0. Présentez l’intervalle des scénarios avec la justification fondée sur la collecte des données ; les données observées ne permettent pas à elles seules de choisir entre ces hypothèses MNAR.</p>
    <p><strong>Exercice.</strong> Vous utilisez une prédiction de régression déterministe pour chaque revenu manquant. Quel problème d’incertitude se pose ?</p><p><strong>Corrigé :</strong> les valeurs imputées se trouvent exactement sur la surface de régression ajustée, ce qui réduit la variabilité et rend souvent les erreurs types des analyses ultérieures trop faibles. Des tirages stochastiques, PMM ou l’imputation multiple peuvent représenter cette incertitude, sous réserve de leurs hypothèses.</p>
    <p class="source-note">Source : Atelier 4, §§ 1–7, p. 2–28. Les détails d’API de scikit-learn sont complémentaires ; l’imputation simple d’une bibliothèque ne remplace pas une imputation multiple adaptée à l’inférence.</p>
  `),
  page("regression-methods", "Partie 5 · Régression", "Modèles de régression, diagnostics et sélection", "Méthodes de régression", "Références simples, OLS, hypothèses, métriques, régularisation, estimateurs non linéaires et sélection de variables.", `
    <div class="callout"><strong>Source du cours :</strong> l’Atelier 5, p. 3–14, traite des références, de la validation, d’OLS, de Ridge/Lasso, de KNN, des arbres de régression, du MLP, de la sélection des variables et des comparaisons. <strong>Complément Python / bonnes pratiques :</strong> Elastic Net et la forêt aléatoire de régression sont demandés dans le cahier des charges, mais ne figurent pas dans les pages de cours examinées.</div>
    <h2 id="baseline-and-metrics">Référence et métriques de régression</h2>
    <p><strong>Exemple de calcul des métriques.</strong> Utilisez les cinq mêmes cibles observées et prédictions pour calculer les erreurs de référence, la MAE, la MSE, la RMSE, la MAPE, le R² et le R² ajusté. Ici, la formule ajustée résume un modèle linéaire sur l’échantillon avec deux prédicteurs ; elle ne constitue pas un critère général de sélection de modèle.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

y_true = np.array([2, 3, 4, 5, 6], dtype=float)
y_pred = np.array([2.5, 2.5, 4.5, 4.5, 5.5], dtype=float)
mean_baseline = np.full_like(y_true, y_true.mean())
median_baseline = np.full_like(y_true, np.median(y_true))
mae = mean_absolute_error(y_true, y_pred)
mse = mean_squared_error(y_true, y_pred)
rmse = np.sqrt(mse)
mape_percent = np.mean(np.abs((y_true - y_pred) / y_true)) * 100
r_squared = r2_score(y_true, y_pred)
n_observations, n_predictors = len(y_true), 2
adjusted_r_squared = 1 - (1 - r_squared) * (n_observations - 1) / (
    n_observations - n_predictors - 1
)
print("mean baseline MAE/RMSE:", round(mean_absolute_error(y_true, mean_baseline), 2),
      round(np.sqrt(mean_squared_error(y_true, mean_baseline)), 3))
print("median baseline MAE:", round(mean_absolute_error(y_true, median_baseline), 2))
print("model MAE/MSE/RMSE:", round(mae, 2), round(mse, 2), round(rmse, 2))
print("MAPE percent:", round(mape_percent, 2))
target_with_zero = np.array([0.0, 10.0])
print("MAPE with zero target:",
      "undefined" if np.any(target_with_zero == 0) else "calculate")
print("R-squared / adjusted R-squared:", round(r_squared, 3),
      round(adjusted_r_squared, 3))</code></pre>
    <p><strong>Résultat attendu :</strong> la MAE/RMSE de la référence fondée sur la moyenne vaut 1,2/1,414 ; la MAE de la référence fondée sur la médiane vaut 1,2 ; les MAE/MSE/RMSE du modèle valent 0,5/0,25/0,5 ; la MAPE vaut 14,5 % ; la MAPE est indéfinie lorsque la cible est nulle ; le R²/R² ajusté vaut 0,875/0,75. La MAE et la RMSE sont exprimées dans l’unité de la cible, la MSE dans son carré. La moyenne du jeu de test utilisée par le R² est une référence de métrique, et non un modèle ajusté avec les étiquettes de test.</p>
    <p>Le prédicteur égal à la moyenne d’entraînement sert de référence pour l’erreur quadratique ; la médiane d’entraînement sert de référence pour l’erreur absolue. La MAE = moyenne(|y−ŷ|) est exprimée dans l’unité de la cible et résiste mieux aux valeurs extrêmes que la RMSE. La RMSE = √moyenne((y−ŷ)²) pénalise davantage les grandes erreurs. La MAPE = moyenne(|(y−ŷ)/y|) est indéfinie lorsque y vaut zéro et instable près de zéro. Le R² = 1−SSE/SST se compare à la référence égale à la moyenne du jeu de test et peut être négatif sur des données mises de côté. Le R² ajusté pénalise le nombre de prédicteurs dans un modèle linéaire ; ce n’est pas une métrique prédictive universelle.</p>
    <h2 id="ols-and-assumptions">OLS, coefficients, résidus et hypothèses</h2>
    <p><strong>Régression linéaire simple.</strong> Cet ajustement OLS à un prédicteur estime une ordonnée à l’origine et une pente. Dans ce modèle linéaire, la pente représente la variation ajustée de la réponse pour une hausse d’une unité de x ; elle ne démontre aucun lien de causalité.</p>
    <pre><code class="language-python">import numpy as np
import statsmodels.api as sm

x = np.array([1, 2, 3, 4, 5], dtype=float)
y = np.array([3, 5, 7, 9, 11], dtype=float)
design = sm.add_constant(x)
fit = sm.OLS(y, design).fit()
prediction_at_six = fit.predict([1, 6])[0]
print("intercept/slope:", fit.params.round(1).tolist())
print("prediction at x=6:", round(prediction_at_six, 1))</code></pre>
    <p><strong>Résultat attendu :</strong> l’ordonnée à l’origine vaut 1,0, la pente 2,0 et la prédiction y=13,0 pour x=6. Les unités de la pente sont les unités de la réponse par unité de x. Cet exemple parfaitement linéaire sert à s’exercer au calcul et ne renseigne pas sur un effet causal.</p>
    <p>Avec une constante dans X, les moindres carrés ordinaires minimisent Σ(yi−β0−Σj βj xij)². À prédicteurs constants, βj représente la variation attendue de y ajusté pour une hausse d’une unité de xj selon le modèle linéaire. Une association ne prouve pas une causalité. Examinez les résidus en fonction des valeurs ajustées (linéarité et variance), leur distribution (inférence), les observations selon leur ordre ou leur date (indépendance) ainsi que les points influents. La normalité des résidus n’est pas nécessaire pour calculer les coefficients OLS ; elle intervient dans l’inférence classique sur de petits échantillons.</p>
    <p>L’homoscédasticité signifie que la variance conditionnelle des erreurs est constante. L’indépendance dépend du plan d’échantillonnage et de l’examen des dépendances entre résidus, pas d’un graphique seul. La multicolinéarité augmente l’incertitude des coefficients. VIFj = 1/(1−Rj²), où Rj² provient de la régression du prédicteur j sur les autres prédicteurs ; un VIF élevé est un signal diagnostique, pas une règle automatique de suppression.</p>
    <pre><code class="language-python">import numpy as np
import pandas as pd
import statsmodels.api as sm
from statsmodels.stats.outliers_influence import variance_inflation_factor

rng = np.random.default_rng(7)
x1 = rng.normal(size=80)
x2 = 0.7 * x1 + rng.normal(scale=0.7, size=80)
y = 3 + 2 * x1 - 0.5 * x2 + rng.normal(scale=0.8, size=80)
X = sm.add_constant(pd.DataFrame({"x1": x1, "x2": x2}))
full = sm.OLS(y, X).fit()
reduced = sm.OLS(y, X[["const", "x1"]]).fit()
partial_f, partial_p, added_parameters = full.compare_f_test(reduced)
vif = [variance_inflation_factor(X.to_numpy(), column)
       for column in range(1, X.shape[1])]
print(full.params.round(2).to_dict())
print("coefficient 95% CIs:", full.conf_int().round(2).to_dict())
print("partial F:", round(partial_f, 2), "p:", round(partial_p, 4),
      "VIF:", np.round(vif, 2))</code></pre>
    <p><strong>Résultat attendu :</strong> les coefficients estimés sont environ 2,88 pour l’ordonnée à l’origine, 1,97 pour x1 et −0,63 pour x2. Les intervalles à 95 % valent environ [2,70 ; 3,05] pour l’ordonnée, [1,70 ; 2,24] pour x1 et [−0,91 ; −0,36] pour x2. Le test partiel vaut F=21,63 avec p&lt;0,0001 et les deux VIF valent environ 2,09. Le coefficient de x2 décrit une association conditionnelle à x1 constant. Le test F demande si x2 apporte une information explicative linéaire supplémentaire sachant x1 ; l’exemple synthétique ne permet aucune interprétation causale.</p>
    <p>Le test F entre modèles emboîtés vérifie si l’ajout de <code>x2</code> améliore l’ajustement lorsque <code>x1</code> est déjà présent. Les graphiques de résidus et le plan d’échantillonnage restent nécessaires pour évaluer les hypothèses du modèle ; le VIF ne suffit pas à décider quel prédicteur supprimer.</p>
    <pre><code class="language-python">import numpy as np
import pandas as pd
import statsmodels.api as sm

rng = np.random.default_rng(7)
x1 = rng.normal(size=80)
x2 = 0.7 * x1 + rng.normal(scale=0.7, size=80)
y = 3 + 2 * x1 - 0.5 * x2 + rng.normal(scale=0.8, size=80)
X = sm.add_constant(pd.DataFrame({"x1": x1, "x2": x2}))
full = sm.OLS(y, X).fit()
prediction_rows = X.iloc[:3]
intervals = full.get_prediction(prediction_rows).summary_frame(alpha=0.05)
print(intervals[["mean", "mean_ci_lower", "mean_ci_upper",
                 "obs_ci_lower", "obs_ci_upper"]].round(2))</code></pre>
    <p><strong>Résultat attendu :</strong> pour les trois premières lignes, les moyennes ajustées valent environ 3,07, 3,47 et 2,30. Les intervalles à 95 % des moyennes conditionnelles sont plus étroits que les intervalles de prédiction à 95 % correspondants pour de futures observations individuelles, car ces derniers incluent la variation résiduelle.</p>
    <p>L’intervalle de confiance de la moyenne porte sur la moyenne conditionnelle ; l’intervalle de prédiction d’une observation inclut aussi la variation résiduelle individuelle et est donc plus large. Ces intervalles classiques reposent sur le modèle linéaire ajusté et ses hypothèses de variance.</p>
    <p><strong>Diagnostic des résidus et des hypothèses.</strong> Un résidu est la valeur observée de y moins sa valeur ajustée. Le graphique ci-dessous recherche des motifs selon les valeurs ajustées ; le test de Shapiro–Wilk diagnostique la normalité des résidus sur petit échantillon, tandis que Breusch–Pagan recherche une variation de leur variance. Aucun de ces tests ne prouve les hypothèses, et la normalité des résidus n’est pas nécessaire au simple calcul des coefficients OLS.</p>
    <pre><code class="language-python">import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import statsmodels.api as sm
from scipy.stats import shapiro
from statsmodels.stats.diagnostic import het_breuschpagan

rng = np.random.default_rng(7)
x = np.arange(1, 21, dtype=float)
noise = rng.normal(size=len(x)) * x / 10
y = 1 + 2 * x + noise
design = sm.add_constant(x)
fit = sm.OLS(y, design).fit()
residuals = fit.resid
normality = shapiro(residuals)
bp_lm, bp_p, _, _ = het_breuschpagan(residuals, design)
plt.scatter(fit.fittedvalues, residuals)
plt.axhline(0, color="black", linestyle="--")
plt.xlabel("fitted value")
plt.ylabel("residual")
plt.title("Residuals versus fitted")
plt.tight_layout()
plt.show()
print("first residuals:", np.round(residuals[:3], 3).tolist())
print("Shapiro p:", round(normality.pvalue, 4))
print("Breusch-Pagan LM/p:", round(bp_lm, 3), round(bp_p, 4))</code></pre>
    <p><strong>Résultat attendu :</strong> les premiers résidus valent environ [−0,508, −0,345, −0,383], p=0,6362 pour Shapiro et LM=5,744 avec p=0,0165 pour Breusch–Pagan. Examinez le graphique et les tests à la lumière du plan d’étude et de la taille d’échantillon. Une faible valeur p diagnostique peut signaler un écart, sans en identifier la cause. Envisagez des erreurs types robustes pour l’inférence en présence d’hétéroscédasticité, une autre structure de moyenne en cas de courbure ou un modèle tenant compte du plan pour traiter la dépendance.</p>
    <h2 id="partial-f-and-intervals">Modèles emboîtés, test F partiel et prédiction</h2>
    <p>Pour des modèles emboîtés, le test F partiel compare les sommes des carrés résiduels du modèle restreint et du modèle complet, en tenant compte du nombre de paramètres ajoutés et de la variance résiduelle. Il teste conjointement le bloc ajouté sous les hypothèses du modèle linéaire. Un intervalle de confiance décrit l’incertitude sur la moyenne conditionnelle ; l’intervalle de prédiction d’une réponse future est plus large, car il inclut aussi l’erreur individuelle.</p>
    <h3>Interpréter une interaction en régression</h3>
    <p>Une interaction permet à la pente d’un prédicteur de dépendre d’un autre. Ici, z représente un groupe binaire : la pente de x vaut beta_x lorsque z=0 et beta_x + beta_interaction lorsque z=1. Centrer les prédicteurs continus peut faciliter l’interprétation des coefficients d’ordre inférieur.</p>
    <pre><code class="language-python">import numpy as np
import statsmodels.api as sm

x = np.tile(np.arange(5, dtype=float), 2)
z = np.repeat([0.0, 1.0], 5)
y = 2 + 3 * x + 4 * z + 2 * x * z
design = np.column_stack([np.ones(len(x)), x, z, x * z])
fit = sm.OLS(y, design).fit()
intercept, slope_z0, group_shift, slope_change = fit.params
print("coefficients:", fit.params.tolist())
print("slope when z=0:", round(slope_z0, 1))
print("slope when z=1:", round(slope_z0 + slope_change, 1))</code></pre>
    <p><strong>Résultat attendu :</strong> les coefficients valent [2, 3, 4, 2] ; la pente de x vaut 3 lorsque z=0 et 5 lorsque z=1. Le coefficient d’interaction représente la différence entre les pentes, pas l’effet global du groupe. Cet exemple sans bruit sert à apprendre l’interprétation ; une véritable analyse exige des intervalles d’incertitude et un plan défendable.</p>
    <h2 id="ridge-lasso-elastic-net">Ridge, Lasso et Elastic Net</h2>
    <ul><li><strong>Ridge :</strong> minimise l’erreur quadratique + λΣβj² ; réduit les coefficients corrélés, mais les laisse généralement non nuls.</li><li><strong>Lasso :</strong> minimise l’erreur quadratique + λΣ|βj| ; peut fixer des coefficients à zéro et effectue ainsi une sélection intégrée.</li><li><strong>Elastic Net — complément :</strong> combine les pénalités L1 et L2 ; utile lorsque les prédicteurs sont corrélés et qu’une sélection est recherchée.</li></ul>
    <p>Standardisez les prédicteurs, ne pénalisez pas la constante et réglez λ dans la validation croisée. L’échelle des coefficients compte ; la mise à l’échelle doit donc être ajustée à l’intérieur de chaque pli d’entraînement.</p>
    <p><strong>Exemple de coefficients régularisés.</strong> Avec des prédicteurs corrélés, Ridge réduit les coefficients, Lasso peut les fixer exactement à zéro et Elastic Net combine les deux pénalités. La mise à l’échelle précède l’ajustement pénalisé, car la pénalité dépend de l’échelle des coefficients.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.linear_model import ElasticNet, Lasso, Ridge
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(7)
x1 = rng.normal(size=80)
x2 = x1 + rng.normal(scale=0.15, size=80)
x3 = rng.normal(size=80)
X = StandardScaler().fit_transform(np.column_stack([x1, x2, x3]))
y = 3 * x1 + 3 * x2 + rng.normal(scale=0.5, size=80)
for name, model in [
    ("Ridge", Ridge(alpha=10.0)),
    ("Lasso", Lasso(alpha=0.2)),
    ("Elastic Net", ElasticNet(alpha=0.2, l1_ratio=0.5)),
]:
    model.fit(X, y)
    print(name, np.round(model.coef_, 2).tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> les coefficients valent environ [2,47 ; 2,47 ; −0,09] avec Ridge, [2,48 ; 2,59 ; 0,00] avec Lasso et [2,45 ; 2,46 ; −0,01] avec Elastic Net. Ici, Lasso met à zéro la variable de bruit, tandis que Ridge conserve de petits coefficients. Des variables corrélées peuvent se partager l’amplitude des coefficients ; la sélection peut donc être instable même si les prédictions se ressemblent. Réglez la pénalité en validation croisée ; cet exemple de coefficients calculés sur l’échantillon ne compare pas les performances.</p>
    <h2 id="nonlinear-regressors">KNN, arbres, Random Forest et MLP</h2>
    <p>La régression KNN moyenne les réponses d’entraînement voisines ; elle exige une mise à l’échelle et une distance pertinentes et peut se dégrader en grande dimension. Un arbre de régression découpe l’espace des prédicteurs en régions et prédit la moyenne dans chacune ; limiter la profondeur ou la taille minimale des feuilles contrôle la variance. La forêt aléatoire de régression moyenne des arbres bootstrap décorrélés — un complément demandé ici. La régression MLP apprend des fonctions non linéaires par optimisation du gradient ; mettez les entrées à l’échelle, choisissez l’architecture et la régularisation à l’aide de la validation, et tenez compte de l’initialisation aléatoire.</p>
    <pre><code class="language-python">import pandas as pd
from sklearn.compose import make_column_transformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import Ridge
from sklearn.model_selection import GridSearchCV, KFold

X_train = pd.DataFrame({"hours": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                        "region": ["A", "B"] * 5})
y_train = [12, 17, 20, 26, 28, 34, 38, 43, 46, 51]
X_test = pd.DataFrame({"hours": [4.5, 8.5], "region": ["A", "C"]})
numeric_cols = ["hours"]
categorical_cols = ["region"]
prep = make_column_transformer(
    (make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), numeric_cols),
    (make_pipeline(SimpleImputer(strategy="most_frequent"),
                   OneHotEncoder(handle_unknown="ignore")), categorical_cols),
)
search = GridSearchCV(
    make_pipeline(prep, Ridge()), {"ridge__alpha": [0.1, 1.0, 10.0]},
    scoring="neg_root_mean_squared_error", cv=KFold(5, shuffle=True, random_state=7),
)
search.fit(X_train, y_train)
prediction = search.predict(X_test)
print(search.best_params_, prediction.round(1))</code></pre>
    <p><strong>Résultat attendu :</strong> la validation croisée sélectionne alpha 0,1 pour Ridge et les prédictions de test valent environ <code>[26.7, 44.2]</code>. Ce petit exemple synthétique illustre une recherche sans fuite d’information ; les prédictions ne prouvent pas la précision en conditions réelles.</p>
    <p>Le transformateur et l’estimateur Ridge sont clonés puis réajustés à chaque pli. Le jeu de test n’est utilisé qu’après le choix de α. Utilisez un partitionnement par groupes ou chronologique lorsque les observations ne sont pas indépendantes et identiquement distribuées.</p>
    <p><strong>Comparer des familles de régression :</strong> utilisez les mêmes plis et un pipeline ajusté uniquement sur l’entraînement, sélectionnez le modèle par validation croisée, puis évaluez une seule fois la procédure retenue sur le jeu de test. Les arbres n’exigent pas de mise à l’échelle, mais celle-ci ne nuit pas à la démonstration numérique dans un pipeline commun.</p>
    <pre><code class="language-python">from sklearn.datasets import make_regression
from sklearn.dummy import DummyRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import ElasticNet, Lasso, LinearRegression, Ridge
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import KFold, cross_val_score, train_test_split
from sklearn.neighbors import KNeighborsRegressor
from sklearn.neural_network import MLPRegressor
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeRegressor

X, y = make_regression(n_samples=140, n_features=6, noise=20, random_state=7)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=7)
models = {
    "mean baseline": DummyRegressor(strategy="mean"),
    "OLS": LinearRegression(), "Ridge": Ridge(alpha=1.0),
    "Lasso": Lasso(alpha=0.2), "Elastic Net": ElasticNet(alpha=0.2, l1_ratio=0.5),
    "KNN": KNeighborsRegressor(n_neighbors=5),
    "tree": DecisionTreeRegressor(max_depth=4, random_state=7),
    "forest": RandomForestRegressor(n_estimators=60, random_state=7),
    "MLP": MLPRegressor(hidden_layer_sizes=(16,), max_iter=500, random_state=7),
}
folds = KFold(n_splits=5, shuffle=True, random_state=7)
cv_mae = {
    name: -cross_val_score(make_pipeline(StandardScaler(), estimator), X_train, y_train,
                           cv=folds, scoring="neg_mean_absolute_error").mean()
    for name, estimator in models.items()
}
winner = min(cv_mae, key=cv_mae.get)
final_model = make_pipeline(StandardScaler(), models[winner]).fit(X_train, y_train)
print("CV MAE:", {name: round(score, 1) for name, score in cv_mae.items()})
print("selected:", winner, "test MAE:",
      round(mean_absolute_error(y_test, final_model.predict(X_test)), 1))</code></pre>
    <p><strong>Résultat attendu :</strong> la MAE de validation croisée à cinq plis vaut environ 111,3 pour la référence par moyenne, 15,1 pour OLS, 15,3 pour Ridge, 15,2 pour Lasso, 19,4 pour Elastic Net, 57,6 pour KNN, 77,4 pour l’arbre, 52,0 pour la forêt et 104,8 pour le MLP. OLS est retenu et sa MAE sur le jeu de test mis de côté vaut environ 16,4. Ces résultats synthétiques dépendent de la graine ; choisir le minimum parmi les candidats fait partie de la procédure évaluée, donc le jeu de test n’est consulté qu’ensuite.</p>
    <h2 id="feature-selection">Sélection de variables</h2>
    <p>Les méthodes de filtrage classent les prédicteurs sans ajuster l’estimateur final ; les méthodes enveloppantes comparent des sous-ensembles candidats ; les méthodes intégrées, comme Lasso, effectuent la sélection pendant l’ajustement. Toute sélection supervisée doit se dérouler à l’intérieur de chaque pli d’entraînement, faute de quoi les étiquettes de validation influencent les variables retenues. Comparez à une référence sans sélection et privilégiez un sous-ensemble stable et interprétable lorsque les performances sont similaires.</p>
    <p><strong>Sélection progressive de variables pour la régression.</strong> SequentialFeatureSelector ajoute les prédicteurs de façon gloutonne selon un score de validation croisée interne. Les plis externes évaluent la procédure complète, qui inclut la sélection ; une sélection unique sur toutes les données avant validation introduirait une fuite des réponses.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.datasets import make_regression
from sklearn.feature_selection import SequentialFeatureSelector
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import KFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_regression(n_samples=100, n_features=8, n_informative=3,
                       noise=15, random_state=7)
inner = KFold(n_splits=3, shuffle=True, random_state=7)
outer = KFold(n_splits=4, shuffle=True, random_state=17)
selector = SequentialFeatureSelector(
    LinearRegression(), n_features_to_select=3, direction="forward",
    scoring="neg_mean_absolute_error", cv=inner,
)
pipeline = make_pipeline(StandardScaler(), selector, LinearRegression())
outer_mae = -cross_val_score(
    pipeline, X, y, cv=outer, scoring="neg_mean_absolute_error"
)
pipeline.fit(X, y)  # refit after evaluation to describe a deployable subset
selected = pipeline.named_steps["sequentialfeatureselector"].get_support()
print("outer MAE:", np.round(outer_mae, 2).tolist())
print("selected columns after full-data refit:", np.flatnonzero(selected).tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> les MAE externes sont [14,63 ; 13,30 ; 11,34 ; 12,29] et le réajustement après évaluation sur toutes les données sélectionne les colonnes [1,4,6]. Les scores externes évaluent conjointement la sélection progressive et la régression. Les colonnes finales sont sélectionnées sur toutes les lignes disponibles uniquement après l’évaluation ; elles ne constituent pas une vérité stable sur la population. Répétez l’analyse pour mesurer la stabilité de la sélection.</p>
    <p><strong>Exercice.</strong> Un modèle a un R² de test de −0,2. Est-ce impossible ?</p><p><strong>Corrigé :</strong> Non. Cela signifie que ses erreurs quadratiques sur ce jeu de test dépassent celles obtenues en prédisant la moyenne de la cible du jeu de test. Examinez le décalage de distribution, le prétraitement, les fuites lors de la sélection du modèle et les performances de référence.</p>
    <p class="source-note">Source : Atelier 5, §§ 1–9, p. 3–14 ; intervalles et étude de cas, p. 7–8 et 16–17. Elastic Net et la forêt aléatoire de régression sont des ajouts complémentaires. Les exemples d’API ont été vérifiés avec scikit-learn 1.10.0 ; les versions antérieures peuvent employer des noms de paramètres historiques équivalents.</p>
  `),
  page("classification-methods", "Partie 6 · Classification", "Modèles de classification et métriques de décision", "Méthodes de classification", "Régression logistique, arbres, méthodes des plus proches voisins, modèles bayésiens, seuils, déséquilibre, sélection de variables et comparaisons appariées.", `
    <div class="callout"><strong>Source du cours :</strong> l’Atelier 6, p. 2–18, traite du protocole, des métriques, de Naive Bayes, de KNN, des familles d’arbres, de la régression logistique, du MLP, des coûts et du déséquilibre, de la sélection des variables et de McNemar. Les méthodes nommées dans la feuille de route sont associées séparément dans <code>TRACEABILITY_MATRIX.md</code>.</div>
    <h2 id="classification-baseline">Référence et modèles probabilistes</h2>
    <p><strong>Diagnostic du déséquilibre des classes.</strong> Comparez toujours un classifieur à une référence simple et indiquez la prévalence de la classe positive. La précision seule peut induire en erreur lorsqu’une classe est rare.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.dummy import DummyClassifier
from sklearn.metrics import accuracy_score, recall_score

y_true = np.array([0] * 90 + [1] * 10)
baseline = DummyClassifier(strategy="most_frequent").fit(
    np.zeros((len(y_true), 1)), y_true
)
y_pred = baseline.predict(np.zeros((len(y_true), 1)))
print("positive prevalence:", round(y_true.mean(), 2))
print("majority-baseline accuracy:", round(accuracy_score(y_true, y_pred), 2))
print("positive recall:", round(recall_score(y_true, y_pred, zero_division=0), 2))</code></pre>
    <p><strong>Résultat attendu :</strong> la prévalence des positifs vaut 0,10, la précision de référence 0,90 et le rappel des positifs 0,00. Cette référence sert d’avertissement : une précision élevée peut signifier que tous les cas positifs sont manqués.</p>
    <p>La référence fondée sur la classe majoritaire permet de comparer la précision, mais peut avoir un rappel nul pour une classe positive rare. Définissez d’abord la classe positive et le moment de la prédiction. La régression logistique modélise le logarithme des cotes : log(p/(1−p)) = β0+βᵀx. Une hausse d’une unité de xj multiplie les cotes ajustées par exp(βj), à autres prédicteurs constants. Les cotes ne sont pas des probabilités : doubler les cotes ne double pas la probabilité.</p>
    <p>Naive Bayes applique la règle de Bayes sous des hypothèses d’indépendance conditionnelle ; cette méthode peut être efficace pour des textes creux, mais l’indépendance est souvent irréaliste. KNN s’appuie sur les étiquettes voisines et exige une distance tenant compte des échelles. ID3, C4.5 et CART sont des familles historiques d’arbres aux règles de partition et de traitement différentes ; les logiciels modernes peuvent implémenter des arbres de type CART. Les MLP modélisent des frontières de décision non linéaires, mais exigent une mise à l’échelle, une régularisation et une validation soignées.</p>
    <pre><code class="language-python">from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.naive_bayes import GaussianNB
from sklearn.neighbors import KNeighborsClassifier
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeClassifier

X, y = make_classification(n_samples=180, n_features=8, n_informative=5,
                           random_state=7)
models = {
    "logistic": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    "Naive Bayes": GaussianNB(),
    "KNN": make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5)),
    "CART entropy": DecisionTreeClassifier(criterion="entropy", max_depth=4,
                                            random_state=7),
    "MLP": make_pipeline(StandardScaler(),
                         MLPClassifier(hidden_layer_sizes=(12,), max_iter=500,
                                       random_state=7)),
}
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=7)
for name, model in models.items():
    scores = cross_val_score(model, X, y, cv=cv, scoring="roc_auc")
    print(name, round(scores.mean(), 3), round(scores.std(), 3))</code></pre>
    <p><strong>Résultat attendu :</strong> sur les données synthétiques fixes, les AUC moyennes de validation croisée valent 0,878 pour la régression logistique, 0,895 pour Naive Bayes, 0,929 pour KNN, 0,841 pour CART avec entropie et 0,915 pour le MLP. Ces faibles écarts, propres à cette graine, ne désignent pas un meilleur modèle en général. ID3 et C4.5 sont des familles historiques d’algorithmes ; l’arbre à critère d’entropie montré ici est une implémentation de type CART dans scikit-learn, sans prétendre reproduire toutes les conventions d’ID3/C4.5. Une comparaison en production doit inclure un jeu de test final intact.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(n_samples=180, n_features=7, random_state=7)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=7
)
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
model.fit(X_train, y_train)
logistic = model.named_steps["logisticregression"]
odds_ratios = np.exp(logistic.coef_[0])
probability = model.predict_proba(X_test)[:, 1]
false_positive_cost, false_negative_cost = 1.0, 4.0
decision_threshold = false_positive_cost / (false_positive_cost + false_negative_cost)
predicted_positive = probability >= decision_threshold
print("odds ratios (standardized features):", odds_ratios.round(2))
print("threshold:", round(decision_threshold, 2),
      "predicted positives:", int(predicted_positive.sum()))</code></pre>
    <p><strong>Résultat attendu :</strong> les rapports de cotes arrondis des variables standardisées sont <code>[5.86, 0.55, 1.06, 1.03, 0.21, 1.60, 13.34]</code> ; le seuil calculé à partir des coûts vaut 0,20 et cette partition de test compte 31 positifs prédits. Pour un prédicteur standardisé, exp(coefficient) est le facteur multiplicatif des cotes ajustées pour une hausse d’un écart type, à autres prédicteurs constants. Le seuil suppose des probabilités calibrées et une décision à deux actions avec des coûts indiqués ; choisissez et validez le seuil opérationnel sans utiliser le jeu de test final.</p>
    <h2 id="confusion-matrix">Matrice de confusion et métriques selon le seuil</h2>
    <p>Pour une classe positive et un seuil définis, précisez VP, FP, VN et FN. Exactitude=(VP+VN)/N ; précision=VP/(VP+FP) ; rappel/sensibilité=VP/(VP+FN) ; spécificité=VN/(VN+FP) ; F1=2·précision·rappel/(précision+rappel). Indiquez toujours les effectifs par classe et le seuil. Une métrique dont le dénominateur est nul est indéfinie ; un logiciel peut appliquer une convention de remplacement.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.metrics import (accuracy_score, confusion_matrix, f1_score,
                             precision_score, recall_score)

# 18 true positives, 6 false positives, 70 true negatives, 6 false negatives.
y_true = np.array([1] * 24 + [0] * 76)
y_pred = np.array([1] * 18 + [0] * 6 + [1] * 6 + [0] * 70)

tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()
print("confusion matrix:", [[tn, fp], [fn, tp]])
print("accuracy:", round(accuracy_score(y_true, y_pred), 3))
print("precision:", round(precision_score(y_true, y_pred, zero_division=0), 3))
print("recall:", round(recall_score(y_true, y_pred, zero_division=0), 3))
print("specificity:", round(recall_score(y_true, y_pred, pos_label=0,
                                        zero_division=0), 3))
print("F1:", round(f1_score(y_true, y_pred, zero_division=0), 3))</code></pre>
    <p>Résultat : exactitude 0,88, précision 0,75, rappel 0,75, spécificité environ 0,921 et F1 0,75. Ici, les positifs manqués et les fausses alertes contribuent également au F1, mais ni les coûts ni le calibrage ne sont représentés.</p>
    <h2 id="roc-pr-threshold">ROC, précision-rappel et seuils</h2>
    <p>La courbe ROC représente le taux de vrais positifs selon le taux de faux positifs pour différents seuils ; l’AUC ROC mesure la capacité de classement selon une interprétation par paires, et non le calibrage ou l’utilité opérationnelle. La courbe précision-rappel porte sur la détection des positifs et est souvent plus révélatrice lorsque ceux-ci sont rares. Choisissez le seuil sur des données de validation en fonction des coûts, de la capacité ou du rappel requis ; ne le réglez pas sur le jeu de test.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (confusion_matrix, precision_recall_curve,
                             roc_auc_score)
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(n_samples=220, n_features=8, random_state=7)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=7
)
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
model.fit(X_train, y_train)
probability = model.predict_proba(X_test)[:, 1]
threshold = 0.40  # chosen on validation data before this final test
tn, fp, fn, tp = confusion_matrix(y_test, probability >= threshold).ravel()
precision, recall, thresholds = precision_recall_curve(y_test, probability)
print("AUC:", round(roc_auc_score(y_test, probability), 3))
print("TP, FP, TN, FN:", tp, fp, tn, fn)
print("precision/recall points:", len(precision), len(recall),
      "thresholds:", len(thresholds))</code></pre>
    <p><strong>Résultat attendu :</strong> l’AUC ROC vaut 0,996 ; avec le seuil illustratif de 0,40, on compte 27 vrais positifs, 3 faux positifs, 25 vrais négatifs et aucun faux négatif. Les tableaux précision-rappel contiennent 56 points et 55 seuils. Une AUC synthétique élevée décrit le classement sur ce jeu de test généré, et non le calibrage ou l’utilité en déploiement.</p>
    <h2 id="cost-imbalance-resampling">Coûts, déséquilibre et SMOTE</h2>
    <p>La classification sensible aux coûts minimise la perte attendue compte tenu des coûts propres à chaque action. Si le coût d’un faux négatif est C_FN et celui d’un faux positif C_FP, une probabilité calibrée p et une perte simple à deux actions conduisent au seuil C_FP/(C_FP+C_FN). Les contraintes opérationnelles peuvent modifier cette règle. Les poids de classes et le rééchantillonnage changent l’objectif ou la prévalence d’entraînement ; recalibrez les probabilités au besoin. SMOTE interpole entre voisins minoritaires et peut créer des observations peu plausibles, surtout avec des catégories mixtes. Placez le rééchantillonnage dans chaque pli d’entraînement, jamais avant la partition entraînement/test.</p>
    <h3>Suréchantillonnage et sous-échantillonnage aléatoires</h3>
    <p><strong>Définition et objectif.</strong> Le suréchantillonnage aléatoire répète des lignes d’entraînement de la classe minoritaire ; le sous-échantillonnage aléatoire élimine des lignes d’entraînement de la classe majoritaire. Ces méthodes modifient l’équilibre des classes à l’entraînement, sans ajouter d’information indépendante. Appliquez-les à l’intérieur de chaque pli d’entraînement et conservez les proportions de classes d’origine dans les plis de validation et de test.</p>
    <pre><code class="language-python">import numpy as np

X_train = np.array([[0], [1], [2], [3], [4], [5], [6], [7]])
y_train = np.array([0, 0, 0, 0, 0, 0, 1, 1])
rng = np.random.default_rng(7)
majority = np.flatnonzero(y_train == 0)
minority = np.flatnonzero(y_train == 1)
extra_minority = rng.choice(minority, size=len(majority) - len(minority),
                            replace=True)
oversampled = np.concatenate([majority, minority, extra_minority])
kept_majority = rng.choice(majority, size=len(minority), replace=False)
undersampled = np.concatenate([kept_majority, minority])
print("original:", np.bincount(y_train).tolist())
print("oversampled:", np.bincount(y_train[oversampled]).tolist())
print("undersampled:", np.bincount(y_train[undersampled]).tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> les effectifs des classes sont initialement <code>[6, 2]</code>, puis <code>[6, 6]</code> après suréchantillonnage aléatoire et <code>[2, 2]</code> après sous-échantillonnage. Les lignes rééchantillonnées ne sont pas des observations indépendantes de la population ; comparez les modèles sur les données intactes avec les coûts et des métriques sensibles aux classes.</p>
    <pre><code class="language-python">import numpy as np
from imblearn.over_sampling import SMOTE
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split

X, y = make_classification(n_samples=200, n_features=6, weights=[0.9, 0.1],
                           n_informative=4, random_state=7)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=7
)

smote = SMOTE(random_state=7)
X_balanced, y_balanced = smote.fit_resample(X_train, y_train)
print("before:", np.bincount(y_train))
print("after:", np.bincount(y_balanced))
print("test remains unchanged:", len(X_test), np.bincount(y_test))</code></pre>
    <p><strong>Résultat attendu :</strong> la classe minoritaire est augmentée jusqu’à l’effectif de la classe majoritaire sur l’entraînement ; le test conserve ses lignes et ses proportions d’origine. <code>SMOTE.fit_resample</code> réalise l’interpolation entre voisins minoritaires. Pour une validation croisée, placez SMOTE dans un <code>imblearn.pipeline.Pipeline</code> afin qu’il soit réajusté uniquement dans chaque pli d’entraînement ; ne rééchantillonnez jamais un pli de validation ou de test.</p>
    <h2 id="classification-selection">Sélection et comparaison des classifieurs</h2>
    <p>La sélection progressive ajoute une variable à chaque étape selon un critère de validation choisi ; la sélection Lasso est intégrée à un modèle linéaire pénalisé. Les deux exigent une sélection imbriquée ou limitée aux plis pour éviter une évaluation trop optimiste. Le test de McNemar compare les erreurs binaires appariées sur les mêmes cas à l’aide des paires discordantes b et c ; il ne convient pas aux scores indépendants de modèles ni à des échantillons sans lien.</p>
    <pre><code class="language-python">from sklearn.datasets import make_classification
from sklearn.feature_selection import SelectFromModel, SequentialFeatureSelector
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(n_samples=160, n_features=10, n_informative=4,
                           random_state=7)
inner = StratifiedKFold(n_splits=4, shuffle=True, random_state=7)
outer = StratifiedKFold(n_splits=4, shuffle=True, random_state=17)
forward = SequentialFeatureSelector(
    LogisticRegression(max_iter=1000), n_features_to_select=4,
    direction="forward", scoring="roc_auc", cv=inner,
)
lasso_selector = SelectFromModel(
    LogisticRegression(C=0.1, penalty="l1", solver="saga",
                       max_iter=5000, random_state=7)
)
pipelines = {
    "forward": make_pipeline(StandardScaler(), forward,
                             LogisticRegression(max_iter=1000)),
    "L1 selection": make_pipeline(StandardScaler(), lasso_selector,
                                   LogisticRegression(max_iter=1000)),
}
for name, pipeline in pipelines.items():
    scores = cross_val_score(pipeline, X, y, cv=outer, scoring="roc_auc")
    print(name, round(scores.mean(), 3), round(scores.std(), 3))</code></pre>
    <p><strong>Résultat attendu :</strong> l’AUC ROC en validation croisée externe vaut 0,949 (écart type 0,013) pour la sélection progressive et 0,936 (écart type 0,017) pour la sélection L1. Les plis externes évaluent toute la procédure ; la sélection des variables est répétée dans chaque partition d’entraînement externe. Une sélection effectuée une seule fois sur tout le jeu avant validation introduit une fuite des étiquettes.</p>
    <p><strong>Exercice.</strong> Un modèle atteint 98 % d’exactitude alors que seuls 2 % des cas sont positifs. Est-il utile ?</p><p><strong>Corrigé :</strong> Rien ne permet de l’affirmer. Prédire tous les cas négatifs donne aussi 98 % d’exactitude. Examinez le rappel, la précision, la courbe précision-rappel, les coûts, le seuil et la matrice de confusion sur un jeu de données mis de côté et approprié.</p>
    <p class="source-note">Source : Atelier 6, §§ 1–10, p. 2–15 ; étude de cas et corrigé, p. 16–18. Les API modernes exactes et le calcul du seuil fondé sur les coûts sont des explications complémentaires.</p>
  `),
  page("clustering-methods", "Partie 7 · Regroupement", "Algorithmes de clustering et validation", "Méthodes de clustering", "Distances, K-Means, PAM/CLARA, classification hiérarchique, DBSCAN, scores internes et externes, et stabilité.", `
    <div class="callout"><strong>Source du cours :</strong> l’Atelier 7, p. 3–16, traite du choix des variables et des distances, de K-Means, PAM, CLARA, des méthodes hiérarchiques, de DBSCAN, du choix de k, de la validation, de la stabilité et de l’interprétation. Les groupes décrivent les données selon une représentation et une distance choisies ; ils ne correspondent pas automatiquement à des catégories naturelles réelles.</div>
    <h2 id="representation-and-distance">Représentation et distance</h2>
    <p>Choisissez les variables en fonction de la segmentation visée, retirez les identifiants qui créent des distances dépourvues de sens, traitez les valeurs manquantes et mettez les variables numériques à l’échelle lorsque leurs unités diffèrent. La distance euclidienne somme les différences de coordonnées au carré puis en prend la racine ; la distance de Manhattan somme les différences absolues. Pour des variables numériques et catégorielles mixtes, utilisez une dissimilarité adaptée aux types mixtes au lieu de traiter les codes entiers des catégories comme des mesures.</p>
    <p><strong>Exemple de distance et de mise à l’échelle.</strong> La distance euclidienne est la racine carrée de la somme des différences de coordonnées au carré. Une variable mesurée dans de grandes unités peut la dominer ; standardisez les champs numériques à partir des données d’entraînement lorsque l’échelle ne doit pas déterminer la segmentation.</p>
    <pre><code class="language-python">import numpy as np
from scipy.spatial.distance import euclidean
from sklearn.preprocessing import StandardScaler

points = np.array([[0.0, 0.0], [2.0, 0.0], [0.0, 100.0]])
raw_distance = euclidean(points[0], points[2])
scaled = StandardScaler().fit_transform(points)
scaled_distance = euclidean(scaled[0], scaled[2])
print("raw distance:", round(raw_distance, 1))
print("standardized distance:", round(scaled_distance, 3))</code></pre>
    <p><strong>Résultat attendu :</strong> la distance entre le premier et le troisième point vaut 100,0 avec les coordonnées brutes et environ 2,121 après standardisation de chaque variable. La mise à l’échelle modifie la géométrie et peut changer les groupes ; choisissez-la selon les unités de mesure et la question de segmentation, pas comme une règle automatique.</p>
    <h2 id="partition-algorithms">K-Means, PAM et CLARA</h2>
    <p>K-Means minimise, au sein des groupes, la somme des distances euclidiennes au carré aux centroïdes ; cette méthode est efficace, mais sensible à l’initialisation et aux valeurs aberrantes, et favorise les groupes à peu près sphériques. Effectuez plusieurs initialisations et rapportez l’inertie et les profils obtenus. PAM (<em>Partitioning Around Medoids</em>) utilise des points observés comme représentants et accepte des dissimilarités générales, au prix d’un calcul plus coûteux. CLARA applique PAM à des échantillons, puis évalue les médoïdes candidats sur un jeu plus vaste.</p>
    <pre><code class="language-python">from sklearn.cluster import AgglomerativeClustering, DBSCAN, KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import (calinski_harabasz_score, davies_bouldin_score,
                             silhouette_score)
from sklearn.preprocessing import StandardScaler

X, reference_labels = make_blobs(n_samples=150, centers=3, cluster_std=0.75,
                                 random_state=7)
X = StandardScaler().fit_transform(X)
for k in range(2, 6):
    labels = KMeans(n_clusters=k, n_init=10, random_state=7).fit_predict(X)
    print(k, round(silhouette_score(X, labels), 3),
          round(calinski_harabasz_score(X, labels), 1),
          round(davies_bouldin_score(X, labels), 3))
hierarchical = AgglomerativeClustering(n_clusters=3, linkage="ward").fit_predict(X)
density = DBSCAN(eps=0.3, min_samples=5).fit_predict(X)
print("Ward clusters:", len(set(hierarchical)),
      "DBSCAN labels including noise:", sorted(set(density)))</code></pre>
    <p><strong>Résultat attendu :</strong> parmi les valeurs de k testées, la silhouette est maximale pour k=2 (0,758), l’indice de Calinski-Harabasz pour k=3 (1166,4) et l’indice de Davies-Bouldin est minimal pour k=2 (0,313). Ward renvoie trois groupes ; DBSCAN renvoie les étiquettes 0, 1 et 2 sans bruit sur ce jeu généré. Les métriques privilégient des géométries différentes ; examinez donc les graphiques, les tailles et les profils au lieu de choisir k à partir d’un seul nombre.</p>
    <p>Les scores internes résument des préférences géométriques différentes ; ils ne révèlent pas le vrai nombre de groupes dans le monde réel. Les étiquettes de référence synthétiques ne servent ici qu’à montrer l’évaluation externe une fois les choix de clustering effectués.</p>
    <h2 id="hierarchical-and-dbscan">Clustering hiérarchique et DBSCAN</h2>
    <p>Le clustering hiérarchique agglomératif fusionne progressivement les groupes. Les liaisons simple, complète, moyenne et de Ward définissent chacune différemment la distance entre groupes ; Ward repose sur la géométrie euclidienne au carré. Un dendrogramme représente la hiérarchie des fusions ; le couper à une hauteur choisie produit une partition. DBSCAN relie les voisinages denses selon ε et <code>min_samples</code>, classe les observations isolées comme bruit et peut découvrir des formes non sphériques ; les différences de densité et l’échelle des variables influencent les résultats.</p>
    <p><strong>Exemple avec les bibliothèques PAM et CLARA :</strong> la classe <code>KMedoids(method="pam")</code> applique PAM ; <code>CLARA</code> applique PAM à plusieurs échantillons et compare les médoïdes candidats sur le jeu complet. Ces deux méthodes sont fournies par le paquet complémentaire <code>scikit-learn-extra</code>.</p>
    <pre><code class="language-python"># Installation complémentaire : pip install scikit-learn-extra
import numpy as np
from sklearn.datasets import make_blobs
from sklearn_extra.cluster import CLARA, KMedoids
from sklearn.preprocessing import StandardScaler

X, _ = make_blobs(n_samples=150, centers=3, cluster_std=0.7, random_state=7)
X = StandardScaler().fit_transform(X)

# PAM: KMedoids with method="pam".
pam = KMedoids(n_clusters=3, method="pam", init="build", random_state=7)
pam_labels = pam.fit_predict(X)

# CLARA: K-medoids on repeated samples, evaluated on the complete dataset.
clara = CLARA(n_clusters=3, n_sampling_iter=5, random_state=7)
clara_labels = clara.fit_predict(X)

print("PAM cluster sizes:", np.bincount(pam_labels).tolist())
print("CLARA cluster sizes:", np.bincount(clara_labels).tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> les deux modèles renvoient un tableau d’étiquettes ; <code>np.bincount</code> compte les observations affectées à chaque groupe. Les effectifs exacts dépendent de la version et de l’initialisation. <code>KMedoids(method="pam")</code> utilise l’algorithme PAM ; <code>CLARA</code> répète l’ajustement sur des échantillons et évalue les médoïdes sur le jeu complet. Ces classes appartiennent à <code>scikit-learn-extra</code>, une dépendance complémentaire.</p>
    <pre><code class="language-python">import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd
from scipy.cluster.hierarchy import dendrogram, linkage
from sklearn.cluster import AgglomerativeClustering
from sklearn.datasets import make_blobs
from sklearn.preprocessing import StandardScaler

X, _ = make_blobs(n_samples=35, centers=3, cluster_std=0.7, random_state=7)
scaled = StandardScaler().fit_transform(X)
tree = linkage(scaled, method="ward")
dendrogram(tree, truncate_mode="lastp", p=12)
plt.title("Ward dendrogram (last 12 merges)")
plt.tight_layout()
plt.show()
labels = AgglomerativeClustering(n_clusters=3, linkage="ward").fit_predict(scaled)
profile = pd.DataFrame(X, columns=["measurement_1", "measurement_2"])
profile["cluster"] = labels
print(profile.groupby("cluster").agg(["count", "mean"]).round(2))</code></pre>
    <p><strong>Résultat attendu :</strong> le dendrogramme contient les 12 dernières fusions ; les groupes ajustés comptent 12, 11 et 12 observations. Les moyennes de leurs variables dans les unités d’origine valent environ (−8,39 ; 5,25), (9,41 ; 0,74) et (−1,27 ; 4,52). Le dendrogramme résume la séquence de Ward dans l’espace standardisé ; le profil revient aux unités d’origine pour la description. Les identifiants des groupes sont des étiquettes arbitraires ; comparez donc leur stabilité avant de leur donner une signification opérationnelle.</p>
    <h2 id="choose-clusters">Choisir k ou les paramètres de densité</h2>
    <p><strong>Méthode du coude.</strong> L’inertie K-Means est la somme des distances au carré entre chaque ligne et son centroïde attribué. Elle diminue toujours lorsque k augmente ; recherchez un coude à partir duquel l’ajout de groupes réduit l’inertie de moins en moins, puis vérifiez si le résultat est utile et stable.</p>
    <pre><code class="language-python">from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs

X, _ = make_blobs(n_samples=100, centers=3, cluster_std=0.7, random_state=7)
for k in range(1, 6):
    model = KMeans(n_clusters=k, n_init=10, random_state=7).fit(X)
    print(k, round(model.inertia_, 1))</code></pre>
    <p><strong>Résultat attendu :</strong> les inerties pour k allant de 1 à 5 valent environ 5817,2 ; 1033,3 ; 94,0 ; 79,1 et 65,8. Dans cet exemple généré, les baisses les plus marquées surviennent avant k=3. La plus grande baisse numérique ne constitue pas un test formel ; examinez la courbe, les tailles des groupes, la mise à l’échelle et la stabilité avant de choisir k.</p>
    <table><thead><tr><th>Measure</th><th>Meaning</th><th>Limit</th></tr></thead><tbody>
      <tr><td>Coude / inertie</td><td>Les distances au carré intra-groupes diminuent lorsque k augmente.</td><td>Le coude peut être ambigu et favorise la géométrie de K-Means.</td></tr>
      <tr><td>Silhouette</td><td>Compare la cohésion intra-groupe à la séparation avec le groupe voisin le plus proche.</td><td>Peut privilégier des groupes convexes de tailles similaires ; indéfinie pour un groupe unique.</td></tr>
      <tr><td>Statistique du gap</td><td>Compare la dispersion observée à une distribution de référence sous hypothèse nulle.</td><td>Dépend du plan d’échantillonnage de référence et du calcul.</td></tr>
      <tr><td>Calinski–Harabasz / Davies–Bouldin</td><td>Rapports internes de séparation et de compacité.</td><td>Objectifs différents ; aucun n’est un critère universel de vérité.</td></tr>
    </tbody></table>
    <pre><code class="language-python"># Installation complémentaire : pip install gapstatistics
from gapstatistics import GapStatistics
from sklearn.datasets import make_blobs

X, _ = make_blobs(n_samples=100, centers=3, cluster_std=0.7, random_state=7)
gap = GapStatistics(distance_metric="euclidean")
selected_k = gap.fit_predict(K=5, X=X, n_iterations=20)
print("selected k according to Gap statistic:", selected_k)</code></pre>
    <p><strong>Résultat attendu :</strong> la bibliothèque renvoie un entier correspondant au nombre de groupes retenu selon sa procédure Gap. Le résultat peut varier avec le nombre de références et la version du paquet. La statistique Gap compare la dispersion observée à des données de référence ; elle ne garantit pas qu’un nombre de groupes soit « vrai ». Cette implémentation est un paquet complémentaire, pas une fonction incluse dans scikit-learn.</p>
    <h2 id="stability-and-interpretation">Stabilité, ARI/NMI et interprétation</h2>
    <p>Répétez le clustering en rééchantillonnant les lignes, en changeant les graines ou en perturbant les variables de façon plausible. Comparez les partitions avec l’indice de Rand ajusté (ARI) ou l’information mutuelle normalisée (NMI) ; ces indices mesurent l’accord, pas la valeur métier. Décrivez chaque segment dans les unités d’origine, examinez les effectifs et valeurs aberrantes, et n’utilisez des étiquettes externes qu’après avoir fixé les choix non supervisés. La sélection des variables doit préserver le sens métier et sa stabilité doit être réévaluée.</p>
    <p>L’importance par permutation supervisée classique nécessite une cible et n’est pas automatiquement pertinente pour le clustering. L’exemple suivant mesure la sensibilité en réajustant le modèle après le retrait d’un champ.</p>
    <pre><code class="language-python">from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import adjusted_rand_score, normalized_mutual_info_score

X, known_groups = make_blobs(n_samples=120, centers=3, random_state=7)
first = KMeans(n_clusters=3, n_init=1, random_state=1).fit_predict(X)
second = KMeans(n_clusters=3, n_init=1, random_state=2).fit_predict(X)
print("run-to-run ARI:", round(adjusted_rand_score(first, second), 3))
print("run-to-run NMI:", round(normalized_mutual_info_score(first, second), 3))
print("agreement with synthetic labels:", round(adjusted_rand_score(known_groups, first), 3))</code></pre>
    <p><strong>Résultat attendu :</strong> l’ARI et la NMI entre les deux exécutions valent 1,0 ; l’ARI avec les étiquettes de référence générées vaut également 1,0. Ce jeu synthétique facile est stable pour ces deux initialisations. ARI et NMI exigent une partition de comparaison ; les étiquettes connues ne servent qu’à cette démonstration et ne doivent pas guider le choix d’un modèle non supervisé en pratique.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import adjusted_rand_score
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(7)
X, _ = make_blobs(n_samples=120, centers=3, n_features=2,
                  cluster_std=0.7, random_state=7)
X = np.column_stack([X, rng.normal(size=len(X))])  # third feature is noise
reference = KMeans(n_clusters=3, n_init=10, random_state=7).fit_predict(
    StandardScaler().fit_transform(X)
)
for column in range(X.shape[1]):
    reduced = np.delete(X, column, axis=1)
    labels = KMeans(n_clusters=3, n_init=10, random_state=7).fit_predict(
        StandardScaler().fit_transform(reduced)
    )
    print("drop column", column,
          "partition ARI:", round(adjusted_rand_score(reference, labels), 3))</code></pre>
    <p><strong>Résultat attendu :</strong> retirer les colonnes 0, 1 et 2 donne des ARI d’environ 0,902, 0,504 et 0,518 par rapport à la partition utilisant toutes les variables. Ces valeurs indiquent la sensibilité de cette construction synthétique ; elles ne prouvent pas l’importance objective d’une variable. Répétez l’opération avec plusieurs graines et ensembles plausibles de variables, puis décrivez les groupes à l’aide des variables d’origine.</p>
    <p><strong>Exercice.</strong> La silhouette est maximale pour k=2, mais un groupe ne contient qu’un point extrême. Que faire ensuite ?</p><p><strong>Corrigé :</strong> Examinez le point, la mise à l’échelle, la distance et le profil des groupes ; comparez la stabilité et d’autres méthodes. N’acceptez pas aveuglément un score et ne retirez pas l’observation sans justification métier.</p>
    <p class="source-note">Source : Atelier 7, §§ 1–9, p. 3–16, notamment les métriques p. 9–13 et la stabilité/interprétation p. 10–13. Les modèles de code utilisant les API Python actuelles sont complémentaires.</p>
  `),
  page("validation-methods", "Partie 8 · Validation", "Plans de validation, fuite de données et réglage", "Méthodes de validation", "Choisir un découpage par lignes, groupes ou périodes ; utiliser correctement les plis et le bootstrap ; régler les modèles sans contaminer le jeu de test.", `
    <div class="callout"><strong>Source du cours :</strong> les Ateliers 5–6, p. 4–5, présentent les jeux de validation, la validation croisée, le bootstrap, la validation imbriquée et les procédures chronologiques. La feuille de route, p. 15–25, cite GroupKFold, TimeSeriesSplit et GridSearchCV. Leave-One-Out, Leave-One-Group-Out et RandomizedSearchCV sont clairement signalés comme compléments, sauf correspondance directe avec une page source.</div>
    <h2 id="split-design">Jeux d’entraînement, de test et de validation</h2>
    <p>Réservez un jeu de test intact qui corresponde à l’unité de déploiement et à l’horizon temporel. La stratification préserve les proportions de classes pour des lignes de classification indépendantes, mais ne résout pas les fuites entre mesures répétées d’un même sujet. La partition par groupes place chaque personne, site ou appareil dans un seul pli. Une partition temporelle entraîne sur le passé et valide sur le futur. Une partition aléatoire ne convient pas si elle rompt la structure du déploiement.</p>
    <p><strong>Partition stratifiée entraînement/test.</strong> La stratification préserve approximativement les proportions des classes lorsque des lignes indépendantes sont attribuées au hasard. Affichez les effectifs et proportions afin de vérifier la partition.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.model_selection import train_test_split

X = np.arange(40).reshape(20, 2)
y = np.array([0] * 16 + [1] * 4)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=7
)
print("train counts/rate:", np.bincount(y_train).tolist(), round(y_train.mean(), 2))
print("test counts/rate:", np.bincount(y_test).tolist(), round(y_test.mean(), 2))</code></pre>
    <p><strong>Résultat attendu :</strong> les effectifs d’entraînement sont <code>[12, 3]</code> avec une proportion de positifs de 0,20 ; les effectifs de test sont <code>[4, 1]</code> avec la même proportion. La stratification ne rend pas précis un très petit jeu de test et ne tient pas compte d’une dépendance par groupe ou dans le temps.</p>
    <h2 id="fold-designs">K-fold, plis stratifiés ou répétés et leave-one-out</h2>
    <p><strong>Plis K-fold et plis stratifiés.</strong> K-fold ordinaire préserve le nombre de lignes par pli ; StratifiedKFold tente de conserver les proportions de classes. Les étiquettes de validation affichées rendent la différence visible sur un petit jeu ordonné.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.model_selection import KFold, StratifiedKFold

X = np.arange(18).reshape(-1, 1)
y = np.array([0] * 12 + [1] * 6)
ordinary = KFold(n_splits=3, shuffle=False)
stratified = StratifiedKFold(n_splits=3, shuffle=False)
for name, splitter in [("KFold", ordinary), ("StratifiedKFold", stratified)]:
    counts = [np.bincount(y[valid], minlength=2).tolist()
              for _, valid in splitter.split(X, y)]
    print(name, counts)</code></pre>
    <p><strong>Résultat attendu :</strong> les effectifs des classes de validation avec KFold sont <code>[[6, 0], [6, 0], [0, 6]]</code>, tandis que StratifiedKFold donne <code>[[4, 2], [4, 2], [4, 2]]</code>. Le mélange ou la stratification ne convient que si les lignes sont indépendantes et échangeables ; les plans par groupes ou chronologiques exigent d’autres stratégies de partitionnement.</p>
    <p>K-fold répartit les données d’entraînement en k plis, entraîne sur k−1 d’entre eux, valide sur le pli mis de côté et résume les scores. StratifiedKFold conserve approximativement les proportions d’étiquettes ; RepeatedKFold répète les partitions avec de nouvelles graines sans créer de jeux indépendants. Leave-One-Out (LOOCV) écarte une observation à chaque itération ; cette procédure est coûteuse, les plis sont très corrélés et la variance peut être élevée. Utilisez-la uniquement si la taille de l’échantillon et le modèle justifient ce plan.</p>
    <pre><code class="language-python">from sklearn.model_selection import (
    GroupKFold, LeaveOneGroupOut, LeaveOneOut, RepeatedKFold,
    StratifiedKFold, TimeSeriesSplit,
)
import numpy as np

X = np.arange(48).reshape(24, 2)
y = np.tile([0, 1], 12)
site_id = np.repeat(["north", "south", "east", "west"], 6)
class_cv = StratifiedKFold(n_splits=4, shuffle=True, random_state=7)
repeated_cv = RepeatedKFold(n_splits=4, n_repeats=2, random_state=7)
leave_one_out = LeaveOneOut()
group_cv = GroupKFold(n_splits=4)
leave_site_out = LeaveOneGroupOut()
time_cv = TimeSeriesSplit(n_splits=4)
train_idx, valid_idx = next(group_cv.split(X, y, groups=site_id))
print("groups overlap:", bool(set(site_id[train_idx]) & set(site_id[valid_idx])))
print("LOO folds:", leave_one_out.get_n_splits(X))
print("repeated folds:", repeated_cv.get_n_splits(X))
print("leave-site-out folds:", leave_site_out.get_n_splits(X, y, site_id))
print("first chronological split:", next(time_cv.split(X)))

# For group_cv: search.fit(X, y, groups=site_id)
# For leave_site_out: every site is a validation fold.
# For time_cv: X and y must already be ordered by prediction time.</code></pre>
    <p><strong>Résultat attendu :</strong> la première partition GroupKFold ne partage aucun groupe, Leave-One-Out crée 24 plis, la validation croisée à quatre plis répétée produit 8 partitions, Leave-One-Group-Out crée 4 plis et la première partition chronologique entraîne sur les lignes 0 à 7 puis valide sur les lignes 8 à 11. GroupKFold et TimeSeriesSplit figurent explicitement dans la feuille de route. LeaveOneGroupOut est inclus pour répondre au cahier des charges. Respectez l’argument de regroupement de l’API et l’ordre chronologique ; ne mélangez pas une série temporelle avant de la partitionner.</p>
    <h2 id="bootstrap-and-nested">Bootstrap, méthode 0.632 et validation croisée imbriquée</h2>
    <p><strong>Intervalle bootstrap percentile d’une moyenne.</strong> Rééchantillonnez les observations avec remise et calculez les quantiles des moyennes bootstrap. L’unité rééchantillonnée doit correspondre à l’unité d’échantillonnage indépendante ; les lignes répétées d’un patient, site ou d’une série temporelle exigent un plan par grappes ou par blocs.</p>
    <pre><code class="language-python">import numpy as np
from scipy.stats import bootstrap

values = np.array([2.0, 3.0, 4.0, 5.0, 8.0])
result = bootstrap(
    (values,), np.mean, n_resamples=2000,
    confidence_level=0.95, method="percentile",
    rng=np.random.default_rng(7),
)
print("sample mean:", round(values.mean(), 2))
print("percentile interval:", round(result.confidence_interval.low, 2),
      round(result.confidence_interval.high, 2))</code></pre>
    <p><strong>Résultat attendu :</strong> la moyenne de l’échantillon vaut 4,4 et l’intervalle percentile à 95 % environ [2,8 ; 6,4] pour cette graine fixe et ces 2 000 rééchantillonnages. L’intervalle approche l’incertitude d’échantillonnage sous l’hypothèse d’un échantillon indépendant et représentatif. Avec seulement cinq observations, il est approximatif et dépend de la graine ; il ne corrige ni le biais de sélection ni une unité d’échantillonnage mal définie.</p>
    <p>Le bootstrap échantillonne les observations avec remise ; les observations hors sac peuvent servir à estimer les performances. L’estimateur 0,632 combine l’erreur apparente d’entraînement et l’erreur hors sac, avec comme poids la proportion attendue d’observations bootstrap uniques. Il s’agit d’une correction historique, pas d’un remplacement universel d’un jeu de test représentatif. La validation croisée imbriquée utilise une boucle interne pour le réglage et une boucle externe pour estimer la procédure de sélection complète ; elle coûte plus cher, mais traite l’optimisme lié au réglage.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.datasets import make_classification
from sklearn.metrics import zero_one_loss
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = make_classification(n_samples=120, n_features=6, random_state=7)
rng = np.random.default_rng(7)
apparent_errors, out_of_bag_errors = [], []
for repeat in range(30):
    sampled = rng.integers(0, len(y), size=len(y))
    oob = np.setdiff1d(np.arange(len(y)), sampled)
    model = DecisionTreeClassifier(max_depth=4, random_state=repeat)
    model.fit(X[sampled], y[sampled])
    apparent_errors.append(zero_one_loss(y[sampled], model.predict(X[sampled])))
    if len(oob):
        out_of_bag_errors.append(zero_one_loss(y[oob], model.predict(X[oob])))
apparent = np.mean(apparent_errors)
oob_error = np.mean(out_of_bag_errors)
error_632 = 0.368 * apparent + 0.632 * oob_error
print(round(apparent, 3), round(oob_error, 3), round(error_632, 3))</code></pre>
    <p><strong>Résultat attendu :</strong> l’erreur apparente vaut 0,004, l’erreur hors sac 0,090 et leur combinaison .632 0,058. L’erreur d’entraînement est optimiste, car chaque arbre voit son échantillon bootstrap ; les prédictions hors sac fournissent une estimation moins biaisée, mais reposent encore sur le rééchantillonnage. Ce petit exemple pédagogique ne remplace pas universellement un jeu de test adapté au déploiement.</p>
    <p>Il s’agit d’une petite estimation bootstrap illustrative. Pour des données plus vastes ou une sélection plus complexe, effectuez suffisamment de répétitions pour évaluer la variabilité de Monte-Carlo et gardez la sélection des modèles à l’intérieur du plan de rééchantillonnage.</p>
    <h2 id="time-validation">Validation temporelle glissante et à fenêtre croissante</h2>
    <p>Dans une fenêtre glissante, le début et la fin de l’entraînement avancent, mais la longueur de la fenêtre reste constante. Dans une fenêtre croissante, le début est fixe et la fin avance. Ajoutez un intervalle d’exclusion lorsqu’il y a chevauchement de variables ou d’étiquettes entre des dates proches. Indiquez l’horizon de prévision et les dates de partition.</p>
    <p><strong>Exemple de partition temporelle.</strong> Les observations de validation surviennent toujours après celles d’entraînement. Avec une fenêtre d’entraînement maximale de quatre lignes, la fenêtre glisse ; sans cette limite, elle s’allonge depuis le début de la série.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.model_selection import TimeSeriesSplit

time_ordered_rows = np.arange(10)
rolling = TimeSeriesSplit(n_splits=3, test_size=2, max_train_size=4)
expanding = TimeSeriesSplit(n_splits=3, test_size=2)
for name, splitter in [("rolling", rolling), ("expanding", expanding)]:
    print(name)
    for train_index, valid_index in splitter.split(time_ordered_rows):
        print(train_index.tolist(), "->", valid_index.tolist())</code></pre>
    <p><strong>Résultat attendu :</strong> les deux plans valident sur [4,5], [6,7] et [8,9]. Les fenêtres d’entraînement glissantes sont [0,1,2,3], [2,3,4,5] et [4,5,6,7] ; les fenêtres croissantes sont [0,1,2,3], [0,1,2,3,4,5] et [0,1,2,3,4,5,6,7]. Un intervalle d’exclusion peut être nécessaire lorsque des lignes proches partagent de l’information sur l’horizon de prévision.</p>
    <h2 id="leakage-and-search">Fuites de données et recherche d’hyperparamètres</h2>
    <p>Ajustez l’imputation, la mise à l’échelle, l’encodage, l’encodage de la cible, la sélection de variables, le rééchantillonnage et les hyperparamètres uniquement sur la portion d’entraînement. GridSearchCV évalue de façon exhaustive les combinaisons spécifiées ; RandomizedSearchCV échantillonne des combinaisons et constitue ici un exemple d’API complémentaire. Choisissez délibérément la métrique, le plan de validation croisée, la graine aléatoire pour la reproductibilité et le nombre de tâches parallèles. Gardez le jeu de test final à l’écart jusqu’à ce que toute la procédure de décision soit fixée.</p>
    <p><strong>Fuite lors de la mise à l’échelle : ajustement incorrect et correct.</strong> Le standardiseur incorrect utilise la valeur de validation pour estimer sa moyenne et son écart type. Le standardiseur correct apprend ces quantités à partir des lignes d’entraînement et ne fait ensuite que transformer les lignes de validation.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.preprocessing import StandardScaler

X_train = np.array([[0.0], [1.0], [2.0], [3.0], [4.0]])
X_valid = np.array([[100.0]])
correct_scaler = StandardScaler().fit(X_train)
incorrect_scaler = StandardScaler().fit(np.vstack([X_train, X_valid]))
print("training-only mean:", round(correct_scaler.mean_[0], 2))
print("incorrect all-data mean:", round(incorrect_scaler.mean_[0], 2))
print("validation transformed correctly:",
      round(correct_scaler.transform(X_valid)[0, 0], 2))
print("validation transformed with leakage:",
      round(incorrect_scaler.transform(X_valid)[0, 0], 2))</code></pre>
    <p><strong>Résultat attendu :</strong> la moyenne calculée uniquement sur l’entraînement vaut 2,0, tandis que l’ajustement sur toutes les lignes la porte à 18,33 ; la valeur de validation est transformée en 69,3 par le standardiseur correct et en 2,23 par le standardiseur contaminé. Cet écart montre que la distribution de validation entre dans le prétraitement. Le score ne devient pas forcément optimiste pour chaque jeu de données, mais la procédure d’évaluation n’est plus indépendante.</p>
    <p><strong>Fuite de sélection des variables quantifiée.</strong> La procédure incorrecte choisit une variable à partir de toutes les étiquettes avant la validation croisée. La procédure correcte place la sélection dans un pipeline afin que chaque pli n’effectue cette sélection qu’avec ses propres étiquettes d’entraînement. Des étiquettes aléatoires rendent visible le biais optimiste qui en résulte.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(7)
X = rng.normal(size=(180, 300))
y = np.tile([0, 1], 90)
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=11)
selected_using_all_labels = SelectKBest(f_classif, k=1).fit_transform(X, y)
leaked = cross_val_score(LogisticRegression(max_iter=1000),
                         selected_using_all_labels, y, cv=cv)
correct_pipeline = make_pipeline(
    StandardScaler(), SelectKBest(f_classif, k=1), LogisticRegression(max_iter=1000)
)
correct = cross_val_score(correct_pipeline, X, y, cv=cv)
print("leaked mean accuracy:", round(leaked.mean(), 3))
print("fold-local selection mean accuracy:", round(correct.mean(), 3))</code></pre>
    <p><strong>Résultat attendu :</strong> dans cet exemple à étiquettes aléatoires, l’exactitude moyenne contaminée vaut 0,594 et l’exactitude moyenne avec sélection locale aux plis vaut 0,478. Le score contaminé est plus élevé parce que les mêmes étiquettes ont servi à choisir une variable avant que ces lignes soient considérées comme données de validation. L’écart exact dépend du tirage aléatoire ; seule la sélection limitée à chaque pli estime une procédure applicable à de nouvelles données.</p>
    <pre><code class="language-python">from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV, StratifiedKFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(n_samples=160, n_features=8, random_state=7)
inner = StratifiedKFold(n_splits=4, shuffle=True, random_state=7)
outer = StratifiedKFold(n_splits=4, shuffle=True, random_state=17)
search = GridSearchCV(
    make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    {"logisticregression__C": [0.1, 1.0, 10.0]},
    scoring="roc_auc", cv=inner,
)
outer_scores = cross_val_score(search, X, y, cv=outer, scoring="roc_auc")
print(outer_scores.round(3), "mean:", round(outer_scores.mean(), 3))</code></pre>
    <p><strong>Résultat attendu :</strong> les AUC externes valent environ [0,835 ; 0,895 ; 0,885 ; 0,925], avec une moyenne de 0,885. Chaque score externe estime une procédure où les hyperparamètres sont choisis sur la partition d’entraînement externe. Ne réutilisez pas le score externe pour choisir la grille de candidats ; rapportez-le uniquement une fois le plan fixé.</p>
    <pre><code class="language-python">from sklearn.datasets import make_classification
from sklearn.model_selection import RandomizedSearchCV, StratifiedKFold, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

X, y = make_classification(n_samples=160, n_features=8, random_state=7)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=7
)
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=7)
search = RandomizedSearchCV(
    make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    {"logisticregression__C": [0.01, 0.1, 1.0, 10.0]},
    n_iter=4, scoring="roc_auc", cv=cv, random_state=7,
)
search.fit(X_train, y_train)
test_score = search.score(X_test, y_test)  # evaluate after selection is complete
print(search.best_params_, round(test_score, 3))</code></pre>
    <p><strong>Résultat attendu :</strong> le paramètre de régularisation inverse choisi est <code>C=0,1</code> et l’AUC sur le jeu mis de côté vaut 0,920. Comme la liste des candidats contient quatre valeurs et que <code>n_iter=4</code>, l’exemple les évalue toutes ; un espace de paramètres plus vaste rend l’échantillonnage aléatoire utile. Ajoutez le prétraitement au pipeline de l’estimateur au besoin.</p>
    <p><strong>Exercice.</strong> Les lignes d’un même patient se trouvent dans l’entraînement et la validation. Pourquoi le score est-il optimiste ?</p><p><strong>Corrigé :</strong> le modèle peut exploiter en validation des caractéristiques propres au patient qu’il a déjà observées à l’entraînement. Si le déploiement concerne de nouveaux patients, gardez chaque patient entier dans un groupe à mettre de côté.</p>
    <p class="source-note">Source : Atelier 5, p. 4–5 et 18 ; Atelier 6, p. 3–5 et 20 ; Atelier 2, p. 33–36 ; feuille de route, §§ 5.1–5.4 et 10.1–10.3. LOOCV, LeaveOneGroupOut et RandomizedSearchCV sont signalés comme compléments.</p>
  `),
  page("model-comparison", "Partie 8 · Validation", "Comparaison statistique des modèles", "Comparaison des modèles", "Apparier les modèles par observation, corriger la dépendance due au rééchantillonnage, comparer plusieurs modèles et rendre compte de la stabilité.", `
    <div class="callout">Ces tests nécessitent une comparaison expérimentale valide. Réutiliser les mêmes données pour sélectionner les modèles et tester leur significativité peut rendre les résultats optimistes. Un intervalle de confiance pour une différence de score pertinente en pratique est souvent plus informatif qu’une valeur p binaire.</div>
    <h2 id="paired-design">Prédictions appariées et test de McNemar</h2>
    <p>Évaluez deux classifieurs sur les mêmes cas indépendants. McNemar utilise les effectifs discordants : b cas où A est correct et B incorrect, et c cas où A est incorrect et B correct. Sous l’hypothèse d’une même probabilité d’erreur, la statistique corrigée pour la continuité vaut (|b−c|−1)²/(b+c). Les cas concordants n’y contribuent pas. Ce test ne compare ni le calibrage des probabilités ni l’utilité générale.</p>
    <h2 id="resampling-tests">Test t apparié, Nadeau–Bengio, Wilcoxon et validation croisée 5×2</h2>
    <p>Un test t apparié des différences de scores entre plis suppose des différences indépendantes et approximativement normales ; les plis d’une validation croisée ordinaire se chevauchent fortement, si bien que les erreurs types naïves sont trop faibles. Le test t corrigé par rééchantillonnage de Nadeau–Bengio ajuste la variance pour le chevauchement des données d’entraînement et de test, mais reste une approximation. Le test des rangs signés de Wilcoxon est une procédure appariée fondée sur les rangs, pas une solution magique aux plis dépendants. Le test 5×2 CV de Dietterich utilise cinq répétitions aléatoires de validation à deux plis et un estimateur de variance précis pour comparer deux algorithmes. Choisissez un protocole à l’avance et interprétez sa portée.</p>
    <pre><code class="language-python">import numpy as np
from scipy import stats
from statsmodels.stats.contingency_tables import mcnemar

# Rows: model A correct/incorrect; columns: model B correct/incorrect.
# b = A alone correct; c = B alone correct.
paired_table = np.array([[40, 12], [5, 43]])
mcnemar_result = mcnemar(paired_table, exact=True, correction=False)
print("McNemar exact statistic:", mcnemar_result.statistic)
print("McNemar exact p-value:", round(mcnemar_result.pvalue, 4))

# Nadeau-Bengio corrected resampled t example from paired score differences.
differences = np.array([0.03, 0.01, 0.04, -0.01, 0.02])
n = len(differences)
naive_se = differences.std(ddof=1) / np.sqrt(n)
test_train_ratio = 1 / 4
corrected_se = np.sqrt((1 / n + test_train_ratio) * differences.var(ddof=1))
t_corrected = differences.mean() / corrected_se
p_corrected = 2 * stats.t.sf(abs(t_corrected), df=n - 1)
print("corrected t and p:", round(t_corrected, 3), round(p_corrected, 4),
      "naive SE:", round(naive_se, 4), "corrected SE:", round(corrected_se, 4))
print("paired tests:", stats.ttest_rel(differences, np.zeros(n)).pvalue,
      stats.wilcoxon(differences).pvalue)

# Dietterich's 5x2cv test: use the pre-implemented mlxtend function.
# Installation complémentaire : pip install mlxtend
from mlxtend.evaluate import paired_ttest_5x2cv
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeClassifier

X, y = make_classification(n_samples=100, n_features=6, random_state=7)
model_a = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
model_b = DecisionTreeClassifier(max_depth=4, random_state=7)
t_5x2, p_5x2 = paired_ttest_5x2cv(
    estimator1=model_a, estimator2=model_b, X=X, y=y,
    scoring="accuracy", random_seed=7
)
print("5x2cv t and p:", round(t_5x2, 3), round(p_5x2, 4))</code></pre>
    <p><strong>Résultat attendu :</strong> p exact de McNemar=0,1435 ; la statistique t corrigée par rééchantillonnage vaut 1,395 avec p=0,2355, contre des erreurs types naïve et corrigée de 0,0086 et 0,0129 ; les valeurs p du test t apparié ordinaire et de Wilcoxon valent environ 0,1045 et 0,1875 ; la statistique 5×2cv vaut 1,195 avec p=0,2856. Ces tests répondent à des questions différentes, et les plis ordinaires de validation croisée se chevauchent. Pour une comparaison de deux classifieurs mis de côté, utilisez des prédictions appariées ; pour comparer des algorithmes sur de nombreux jeux indépendants, utilisez un plan à plusieurs tâches. Références complémentaires : Dietterich (1998), Nadeau et Bengio (2003), et Demšar (2006).</p>
    <p>Ces statistiques sont approximatives et répondent à des questions distinctes. Le résultat du test t apparié ordinaire est présenté pour le comparer à l’erreur type de sa version corrigée ; ne considérez pas les plis chevauchants comme indépendants. Le dénominateur du test 5×2cv et la loi de référence à cinq degrés de liberté suivent la procédure de Dietterich. Pour comparer deux classifieurs sur un jeu mis de côté, utilisez des prédictions appariées ; pour comparer des algorithmes sur plusieurs jeux indépendants, utilisez un plan à plusieurs tâches. Références complémentaires : Dietterich (1998), Nadeau et Bengio (2003), et Demšar (2006).</p>
    <h2 id="many-models">Friedman, Nemenyi et Holm</h2>
    <p>Pour plusieurs algorithmes évalués sur plusieurs jeux de données ou tâches, Friedman classe les modèles dans chaque jeu, puis teste une différence globale des rangs. Le test post hoc de Nemenyi compare toutes les paires au moyen d’un seuil familial ; Holm ajuste séquentiellement les valeurs p triées et offre souvent une meilleure puissance pour une famille de comparaisons planifiée. Ne traitez pas les plis d’un seul jeu comme des jeux indépendants. Indiquez les jeux de données, les rangs, les comparaisons ajustées et les tailles d’effet.</p>
    <pre><code class="language-python">import numpy as np
import scikit_posthocs as sp
from itertools import combinations
from scipy.stats import friedmanchisquare, rankdata, wilcoxon
from statsmodels.stats.multitest import multipletests

# Rows = independent benchmark tasks; columns = classifiers. Higher is better.
scores = np.array([
    [0.81, 0.78, 0.74], [0.77, 0.76, 0.70], [0.88, 0.83, 0.82],
    [0.72, 0.74, 0.69], [0.86, 0.80, 0.78], [0.79, 0.78, 0.72],
    [0.83, 0.81, 0.76], [0.75, 0.73, 0.70],
])

friedman = friedmanchisquare(*scores.T)
average_ranks = rankdata(-scores, axis=1).mean(axis=0)
nemenyi_pvalues = sp.posthoc_nemenyi_friedman(scores)

pairs = list(combinations(range(scores.shape[1]), 2))
raw_pvalues = [wilcoxon(scores[:, i], scores[:, j]).pvalue for i, j in pairs]
holm_pvalues = multipletests(raw_pvalues, method="holm")[1]

print("Friedman statistic / p-value:", round(friedman.statistic, 3),
      round(friedman.pvalue, 4))
print("average ranks:", np.round(average_ranks, 2))
print("Nemenyi pairwise p-values:")
print(nemenyi_pvalues.round(4))
print("Holm-adjusted Wilcoxon p-values:", np.round(holm_pvalues, 4))</code></pre>
    <p><strong>Résultat attendu :</strong> Friedman renvoie une statistique et une valeur p globales ; <code>posthoc_nemenyi_friedman</code> fournit directement la matrice des valeurs p post-hoc ; <code>multipletests</code> ajuste les valeurs p Wilcoxon par Holm. Les chiffres exacts peuvent dépendre des conventions de rangs et des versions. Chaque ligne doit représenter une tâche ou un jeu indépendant, et non un pli chevauchant des mêmes données.</p>
    <p>Chaque ligne doit représenter une tâche ou un jeu de données indépendant, et non un pli chevauchant provenant des mêmes données. Friedman teste l’hypothèse nulle globale sur les rangs ; Nemenyi compare les rangs moyens avec la différence critique ; Holm ajuste une famille de tests par paires planifiée. Les valeurs p de Wilcoxon par paires ci-dessus sont complémentaires et doivent être interprétées à la lumière du plan global et des tailles d’effet.</p>
    <h2 id="stability">Stabilité des modèles</h2>
    <p>La stabilité comprend la dispersion des performances entre rééchantillonnages, la variabilité des variables retenues, les changements de coefficients ou d’importances et les désaccords entre prédictions. Un modèle au score moyen légèrement inférieur, mais au comportement plus constant, peut être préférable. Utilisez les mêmes partitions pour les comparaisons appariées, préservez la structure des groupes ou du temps et distinguez les analyses exploratoires du test confirmatoire final.</p>
    <p><strong>Exercice.</strong> L’algorithme A gagne 7 des 10 plis de validation croisée. Un test des signes sur ces 10 plis démontre-t-il sa supériorité générale ?</p><p><strong>Corrigé :</strong> Non. Les plis se chevauchent et sont dépendants ; il se peut qu’il n’y ait qu’un seul jeu de données indépendant. Utilisez un protocole de rééchantillonnage apparié justifié, évaluez si possible sur de nouvelles données représentatives et discutez de l’incertitude pratique.</p>
    <p class="source-note">Source : Atelier 5, § 10, p. 14–15 ; Atelier 6, § 10, p. 14–15 ; Atelier 7, §§ 6–7, p. 10–13 ; feuille de route, §§ 9.1–9.4. Les corrigés et notes d’interprétation sont complémentaires.</p>
  `),
  page("project-walkthrough", "Partie 9 · Projet complet", "Exécuter le projet local reproductible", "Parcours du projet", "Générer un jeu de données synthétique local et examiner les résultats déterministes du parcours de régression et de classification sans télécharger de données.", `
    <div class="callout"><strong>Complément Python / bonnes pratiques.</strong> Les fichiers CSV des ateliers manquent ; ces projets locaux utilisent donc des observations synthétiques et ne reproduisent pas les résultats d’un atelier. Chaque bloc Python pédagogique contient ses propres imports et données. Vous pouvez le copier dans un environnement Python ordinaire où les bibliothèques publiques indiquées dans le bloc sont installées ; ce paquet de documentation n’est pas nécessaire.</div>
    <h2 id="run-project">Choisir un exemple de projet complet</h2>
    <p>Ouvrez le <a href="#/regression-project?section=regression-code">projet de régression</a> pour suivre un workflow complet de prétraitement, sélection de variables, réglage et test, ou le <a href="#/classification-project?section=classification-code">projet de classification</a> pour un cas de classification déséquilibrée avec encodage. Les deux blocs de code génèrent leurs données synthétiques et ne nécessitent aucun téléchargement.</p>
    <h2 id="project-map">Plan et justification du projet</h2>
    <ol><li><strong>Générer les données :</strong> créer des prédicteurs continus/catégoriels, des étiquettes de groupe et de temps, ainsi que les deux résultats. Ajouter un petit motif connu de valeurs manquantes.</li><li><strong>Examiner :</strong> afficher le nombre de lignes, les types, les valeurs manquantes, les plages, les fréquences de catégories et l’équilibre des classes de la cible.</li><li><strong>Définir le moment de prédiction :</strong> exclure des prédicteurs les identifiants, groupes ou valeurs disponibles uniquement dans le futur.</li><li><strong>Partitionner :</strong> mettre de côté un jeu déterministe avant de calculer des résumés ou d’ajuster des transformations.</li><li><strong>Imputer/encoder :</strong> estimer les médianes numériques à partir des observations d’entraînement ; encoder les catégories selon des modalités connues et fixes.</li><li><strong>Établir une référence :</strong> comparer le modèle à la moyenne d’entraînement et à la classe majoritaire.</li><li><strong>Ajuster et comparer :</strong> ajuster un modèle des moindres carrés interprétable ; dans l’exercice avancé, utiliser la validation pour choisir les variables et la régularisation.</li><li><strong>Évaluer :</strong> calculer une seule fois MAE/RMSE/R² sur le jeu mis de côté et la matrice de confusion.</li><li><strong>Interpréter :</strong> rapporter les erreurs aux unités et aux coûts ; expliquer la limite liée aux données synthétiques.</li></ol>
    <h2 id="project-extended">Extension de mise en œuvre</h2>
    <p>Remplacez les calculs manuels par <code>ColumnTransformer</code> et <code>Pipeline</code>, intégrez l’imputation, la mise à l’échelle, l’encodage et la sélection de variables à la validation croisée, comparez une référence à au moins deux estimateurs avec une partition adaptée au déploiement, réglez uniquement sur les données d’entraînement et n’ouvrez le jeu de test mis de côté qu’une seule fois. Si un client apparaît dans plusieurs lignes, partitionnez par client ; pour une prévision, partitionnez par période. Enregistrez le prétraitement ajusté et le modèle comme un seul artefact, puis consignez les versions des paquets et la provenance des données.</p>
    <h2 id="project-practice">Exercice et corrigé</h2>
    <p><strong>Question :</strong> le jeu de données contient une variable <code>days_until_payment</code>, calculée après la décision sur une demande de prêt. Faut-il l’utiliser pour prédire un défaut au moment de la demande ?</p><p><strong>Corrigé :</strong> non. Cette valeur n’est pas disponible au moment de la prédiction et constitue une fuite d’information future. Retirez-la ou redéfinissez la tâche de prédiction à une date ultérieure avant la modélisation.</p>
    <p class="source-note">Références des études de cas : Atelier 1, p. 27–28 ; Atelier 2, p. 37–39 ; Atelier 3, p. 24–25 ; Atelier 4, p. 29–30 ; Atelier 5, p. 16–17 ; Atelier 6, p. 16–18 ; Atelier 7, p. 17–18. Le code associé est un complément qui utilise des données synthétiques.</p>
  `),
  page("regression-project", "Partie 9 · Projet complet", "Projet synthétique de régression", "Projet de régression", "Démarche de régression déterministe avec données manquantes, création de variables, validation croisée, sélection de variables, réglage et jeu de test final.", `
    <div class="callout"><strong>Complément Python / bonnes pratiques.</strong> Ce jeu de données pédagogique généré localement ne reproduit pas un résultat d’atelier. Les données de test mises de côté restent séparées ; le prétraitement, la sélection de variables, la comparaison et le réglage des modèles sont effectués à partir des données d’entraînement.</div>
    <h2 id="regression-question">Question et données synthétiques</h2>
    <p>Estimer la consommation énergétique d’un bâtiment à partir de sa surface, de son âge, du revenu du ménage et de son quartier. Le code crée un jeu de données avec une graine fixe, examine les valeurs manquantes et l’asymétrie, construit une interaction et partitionne les données avant d’apprendre les paramètres d’imputation ou de mise à l’échelle. La transformation logarithmique porte sur un prédicteur asymétrique à droite ; une comparaison distincte par validation croisée teste la transformation de la cible positive.</p>
    <h2 id="regression-code">Projet complet exécutable</h2>
    <pre><code class="language-python">import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer, TransformedTargetRegressor
from sklearn.dummy import DummyRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.feature_selection import SelectKBest, f_regression
from sklearn.impute import SimpleImputer
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import GridSearchCV, KFold, cross_val_score, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

# Fixed-seed synthetic data; the target stays positive for a log-target comparison.
rng = np.random.default_rng(23)
n = 480
area = rng.normal(105, 24, n).clip(35, 220)
age = rng.integers(0, 70, n).astype(float)
income = rng.lognormal(10.5, 0.55, n)
district = rng.choice(["north", "central", "south"], n, p=[0.32, 0.43, 0.25])
district_effect = pd.Series(district).map({"north": 5, "central": 0, "south": -4}).to_numpy()
energy = 45 + 0.62 * area - 0.19 * age + 1.8 * np.log1p(income) + district_effect
energy += rng.normal(0, 9, n)
data = pd.DataFrame({"area": area, "age": age, "income": income, "district": district, "energy": energy})
data.loc[rng.choice(n, 22, replace=False), "area"] = np.nan
data.loc[rng.choice(n, 30, replace=False), "age"] = np.nan
data["log_income"] = np.log1p(data["income"])
data["area_x_age"] = data["area"] * data["age"]  # feature engineering; missing values are imputed later

print("shape:", data.shape, "missing:", int(data.isna().sum().sum()))
print("income skew before/after log:", round(data.income.skew(), 2), round(data.log_income.skew(), 2))
print("target summary:", data.energy.describe().round(1).to_dict())

features = ["area", "age", "income", "log_income", "area_x_age", "district"]
numeric = ["area", "age", "income", "log_income", "area_x_age"]
categorical = ["district"]
X_train, X_test, y_train, y_test = train_test_split(
    data[features], data["energy"], test_size=0.2, random_state=23
)
preprocess = ColumnTransformer([
    ("numeric", Pipeline([("impute", SimpleImputer(strategy="median")), ("scale", StandardScaler())]), numeric),
    ("category", Pipeline([("impute", SimpleImputer(strategy="most_frequent")),
                            ("encode", OneHotEncoder(handle_unknown="ignore"))]), categorical),
])
cv = KFold(n_splits=5, shuffle=True, random_state=23)
models = {
    "training-mean baseline": Pipeline([("prepare", preprocess), ("model", DummyRegressor(strategy="mean"))]),
    "selected Ridge": Pipeline([("prepare", preprocess), ("select", SelectKBest(f_regression, k=6)),
                                 ("model", Ridge(alpha=1.0))]),
    "random forest": Pipeline([("prepare", preprocess), ("model", RandomForestRegressor(
        n_estimators=120, min_samples_leaf=3, random_state=23, n_jobs=1))]),
}
cv_mae = {}
for name, model in models.items():
    scores = -cross_val_score(model, X_train, y_train, cv=cv, scoring="neg_mean_absolute_error", n_jobs=1)
    cv_mae[name] = scores.mean()
    print(name, "CV MAE:", round(scores.mean(), 2), "fold SD:", round(scores.std(), 2))

# SelectKBest sits inside the Pipeline. An outer CV loop evaluates each full inner search,
# so the score used to compare target scales does not reuse the tuning folds as test folds.
parameter_grid = {"select__k": [4, 6, 8], "model__alpha": [0.1, 1.0, 10.0, 50.0]}
raw_search = GridSearchCV(models["selected Ridge"], parameter_grid,
                          scoring="neg_mean_absolute_error", cv=cv, n_jobs=1)
log_target_template = TransformedTargetRegressor(
    regressor=models["selected Ridge"], func=np.log1p, inverse_func=np.expm1
)
log_search = GridSearchCV(log_target_template, {
    "regressor__select__k": parameter_grid["select__k"],
    "regressor__model__alpha": parameter_grid["model__alpha"],
}, scoring="neg_mean_absolute_error", cv=cv, n_jobs=1)
raw_nested_mae = -cross_val_score(raw_search, X_train, y_train, cv=cv,
                                  scoring="neg_mean_absolute_error", n_jobs=1)
log_nested_mae = -cross_val_score(log_search, X_train, y_train, cv=cv,
                                  scoring="neg_mean_absolute_error", n_jobs=1)
raw_search.fit(X_train, y_train)
log_search.fit(X_train, y_train)
print("raw/log nested-CV MAE:", round(raw_nested_mae.mean(), 2), round(log_nested_mae.mean(), 2))
print("best raw/log settings:", raw_search.best_params_, log_search.best_params_)

# Choose the target scale from nested training CV only; evaluate the test set once at the end.
final_model = raw_search.best_estimator_ if raw_nested_mae.mean() <= log_nested_mae.mean() else log_search.best_estimator_
final_model.fit(X_train, y_train)
prediction = final_model.predict(X_test)
print("test MAE/RMSE/R2:", round(mean_absolute_error(y_test, prediction), 2),
      round(mean_squared_error(y_test, prediction) ** 0.5, 2), round(r2_score(y_test, prediction), 3))
print("first observed/predicted:", list(zip(y_test.head(3).round(1), np.round(prediction[:3], 1))))</code></pre>
    <h2 id="regression-interpretation">Résultat et interprétation</h2>
    <p><strong>Résultat attendu (vérifié avec NumPy 2.5.5, pandas 3.1.2 et scikit-learn 1.10.0) :</strong> 480 lignes, 101 cellules manquantes et une asymétrie du revenu de 3,01 avant log1p, contre −0,11 après. L’erreur absolue moyenne MAE à cinq plis vaut 15,54 pour la référence par moyenne d’entraînement, 7,83 pour Ridge sélectionné et 8,51 pour la forêt. La MAE de validation croisée imbriquée vaut 7,84 pour la cible brute et 8,06 pour la cible logarithmique ; les paramètres Ridge choisis sont α=0,1 et k=6. Sur le jeu de test mis de côté, MAE vaut 7,45, RMSE 9,29 et R² 0,715. La procédure sur cible brute obtient le meilleur résultat en validation croisée imbriquée sur les seules données d’entraînement ; le score de test estime les performances une fois les choix figés et ne sert pas au réglage.</p>
    <p><strong>Pourquoi les transformations de X et y diffèrent :</strong> transformer <code>income</code> modifie l’échelle du prédicteur et les formes fonctionnelles accessibles au modèle. Transformer <code>energy</code> modifie l’échelle de la perte et la cible de prédiction ; la transformation inverse peut changer l’équilibre des erreurs et nécessiter une correction de biais. Comparez les modèles avec une métrique exprimée dans les unités énergétiques d’origine.</p>
    <p><strong>Hypothèses et limites :</strong> une partition aléatoire suppose que les lignes sont indépendantes et représentatives. Utilisez une partition par groupes ou par temps si le déploiement concerne de futurs bâtiments ou des sites répétés. L’imputation par médiane, la mise à l’échelle, l’encodage des catégories et la sélection de variables sont tous ajustés dans chaque pli d’entraînement de la validation croisée. Un modèle d’arbre n’exige pas de standardisation ; son score en validation croisée montre si elle aide pour cette relation synthétique. Un exemple généré ne permet pas d’établir des effets causaux réels.</p>
    <p><strong>Erreurs fréquentes :</strong> imputer ou mettre à l’échelle avant la partition, sélectionner les variables avant la validation croisée, choisir l’échelle de la cible à partir du jeu de test ou rapporter R² sans MAE dans les unités de la cible.</p>
    <p><strong>Exercice :</strong> remplacez la partition par un découpage par site et comparez l’estimation de validation croisée. <strong>Corrigé :</strong> conservez toutes les lignes d’un site dans le même pli ; rapportez les scores tenant compte des groupes, car ils répondent à la question de généralisation visée.</p>
    <p class="source-note">Projet pédagogique complémentaire de bout en bout. Ses données synthétiques et sa mise en œuvre ne sont pas reprises de l’exercice de bâtiment de l’Atelier 5 ; sources de contexte : Atelier 5, p. 3–17 et feuille de route, p. 16–18.</p>
  `),
  page("classification-project", "Partie 9 · Projet complet", "Projet synthétique de classification", "Projet de classification", "Démarche de classification déterministe avec valeurs manquantes, encodage, mise à l’échelle, références simples, quatre estimateurs, validation croisée, choix du seuil et jeu de test final.", `
    <div class="callout"><strong>Complément Python / bonnes pratiques.</strong> Cet exemple synthétique de risque de demande est un complément et ne reproduit pas le jeu de données de crédit de l’Atelier 6. La sélection du modèle, le prétraitement, le choix du seuil et l’évaluation finale utilisent des rôles distincts pour l’entraînement, la validation et le test.</div>
    <h2 id="classification-question">Question et données locales</h2>
    <p>Estimer si une demande synthétique fera défaut à partir de champs numériques et d’une catégorie connus au moment du dépôt. Le générateur à graine fixe crée une cible binaire déséquilibrée et des prédicteurs manquants. Le partitionnement est stratifié ; l’imputation et la mise à l’échelle numériques, ainsi que l’imputation et l’encodage catégoriels, sont ajustés dans un pipeline scikit-learn.</p>
    <h2 id="classification-code">Projet complet exécutable</h2>
    <pre><code class="language-python">import numpy as np
import pandas as pd
from scipy.special import expit
from sklearn.compose import ColumnTransformer
from sklearn.dummy import DummyClassifier
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (accuracy_score, confusion_matrix, f1_score,
                             precision_score, recall_score, roc_auc_score)
from sklearn.model_selection import (GridSearchCV, StratifiedKFold, cross_val_score,
                                     train_test_split)
from sklearn.neighbors import KNeighborsClassifier
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.tree import DecisionTreeClassifier
from sklearn.base import clone

# Generate a reproducible, moderately imbalanced application dataset.
rng = np.random.default_rng(31)
n = 700
debt_ratio = rng.beta(2.2, 5.0, n)
income = rng.lognormal(10.7, 0.48, n)
tenure = rng.integers(0, 25, n).astype(float)
requested_amount = rng.lognormal(9.3, 0.55, n)
segment = rng.choice(["standard", "new", "premium"], n, p=[0.58, 0.27, 0.15])
segment_risk = pd.Series(segment).map({"standard": 0.0, "new": 0.75, "premium": -0.35}).to_numpy()
log_odds = -2.8 + 3.4 * debt_ratio - 0.035 * tenure + 0.000025 * requested_amount / 1000 + segment_risk
default = rng.binomial(1, expit(log_odds))
data = pd.DataFrame({"debt_ratio": debt_ratio, "income": income, "tenure": tenure,
                     "requested_amount": requested_amount, "segment": segment, "default": default})
data.loc[rng.choice(n, 24, replace=False), "income"] = np.nan
data.loc[rng.choice(n, 18, replace=False), "segment"] = np.nan
print("class proportions:", data.default.value_counts(normalize=True).sort_index().round(3).to_dict())
print("missing predictors:", data.drop(columns="default").isna().sum().to_dict())

X = data.drop(columns="default")
y = data["default"]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=31
)
numeric = ["debt_ratio", "income", "tenure", "requested_amount"]
categorical = ["segment"]
preprocess = ColumnTransformer([
    ("numeric", Pipeline([("impute", SimpleImputer(strategy="median", add_indicator=True)),
                          ("scale", StandardScaler())]), numeric),
    ("category", Pipeline([("impute", SimpleImputer(strategy="most_frequent")),
                            ("encode", OneHotEncoder(handle_unknown="ignore"))]), categorical),
])
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=31)
models = {
    "majority baseline": DummyClassifier(strategy="most_frequent"),
    "logistic regression": Pipeline([("prepare", preprocess), ("select", SelectKBest(f_classif, k=6)),
        ("model", LogisticRegression(C=1.0, class_weight="balanced", max_iter=2000, random_state=31))]),
    "KNN": Pipeline([("prepare", preprocess), ("model", KNeighborsClassifier(n_neighbors=17))]),
    "decision tree": Pipeline([("prepare", preprocess), ("model", DecisionTreeClassifier(
        max_depth=4, min_samples_leaf=8, class_weight="balanced", random_state=31))]),
    "MLP": Pipeline([("prepare", preprocess), ("model", MLPClassifier(
        hidden_layer_sizes=(12,), alpha=0.02, max_iter=700, early_stopping=True, random_state=31))]),
}
cv_auc = {}
for name, model in models.items():
    if name == "majority baseline":
        scores = cross_val_score(model, X_train, y_train, cv=cv, scoring="roc_auc", n_jobs=1)
    else:
        scores = cross_val_score(model, X_train, y_train, cv=cv, scoring="roc_auc", n_jobs=1)
    cv_auc[name] = scores.mean()
    print(name, "CV ROC-AUC:", round(scores.mean(), 3), "fold SD:", round(scores.std(), 3))

# Tune regularization and feature count inside the inner CV used in each outer fold.
logistic_search = GridSearchCV(models["logistic regression"], {
    "select__k": [4, 6, 8], "model__C": [0.1, 1.0, 10.0],
}, scoring="roc_auc", cv=cv, n_jobs=1)
logistic_nested_auc = cross_val_score(logistic_search, X_train, y_train, cv=cv,
                                      scoring="roc_auc", n_jobs=1)
cv_auc["tuned logistic regression"] = logistic_nested_auc.mean()
print("tuned logistic nested-CV ROC-AUC:", round(logistic_nested_auc.mean(), 3))
logistic_search.fit(X_train, y_train)
candidate_models = {name: model for name, model in models.items() if name != "majority baseline"}
candidate_models["tuned logistic regression"] = logistic_search.best_estimator_
chosen_name = max(candidate_models, key=lambda name: cv_auc[name])
chosen = candidate_models[chosen_name]
if chosen_name == "tuned logistic regression":
    print("logistic settings:", logistic_search.best_params_)
print("selected by CV:", chosen_name)

# Choose an F1 threshold on a validation subset of training data, never on the final test set.
X_fit, X_valid, y_fit, y_valid = train_test_split(
    X_train, y_train, test_size=0.25, stratify=y_train, random_state=32
)
validation_model = clone(chosen).fit(X_fit, y_fit)
validation_probability = validation_model.predict_proba(X_valid)[:, 1]
thresholds = np.linspace(0.15, 0.75, 61)
threshold = max(thresholds, key=lambda value: f1_score(y_valid, validation_probability >= value))
final_model = clone(chosen).fit(X_train, y_train)
test_probability = final_model.predict_proba(X_test)[:, 1]
test_prediction = test_probability >= threshold
tn, fp, fn, tp = confusion_matrix(y_test, test_prediction, labels=[0, 1]).ravel()
print("selected threshold:", round(float(threshold), 2))
print("test accuracy/precision/recall/F1/AUC:",
      round(accuracy_score(y_test, test_prediction), 3), round(precision_score(y_test, test_prediction, zero_division=0), 3),
      round(recall_score(y_test, test_prediction), 3), round(f1_score(y_test, test_prediction), 3),
      round(roc_auc_score(y_test, test_probability), 3))
print("test confusion matrix [[TN, FP], [FN, TP]]:", [[int(tn), int(fp)], [int(fn), int(tp)]])</code></pre>
    <h2 id="classification-interpretation">Résultat et interprétation</h2>
    <p><strong>Résultat attendu (vérifié avec NumPy 2.5.5, pandas 3.1.2, SciPy 1.18.1 et scikit-learn 1.10.0) :</strong> les proportions de classes sont de 0,85/0,15 ; l’AUC ROC en validation croisée vaut 0,500 pour la référence majoritaire, 0,685 pour la régression logistique, 0,604 pour KNN, 0,618 pour l’arbre et 0,426 pour MLP. L’AUC ROC imbriquée du modèle logistique réglé vaut 0,691 avec C=0,1 et k=4. La validation choisit un seuil de 0,57. Exactitude/précision/rappel/F1/AUC sur le test valent 0,757/0,341/0,667/0,452/0,744, avec la matrice de confusion [[92, 27], [7, 14]]. Le seuil maximise F1 sur la validation ; il ne constitue pas automatiquement le meilleur seuil métier. Une décision fondée sur les coûts doit comparer ceux des faux positifs et faux négatifs et utiliser une procédure de validation adaptée.</p>
    <p><strong>Hypothèses et limites :</strong> une partition aléatoire stratifiée suppose des demandes indépendantes issues de la même population que celle du déploiement. Des clients répétés nécessitent une partition par groupes, et des décisions futures nécessitent une partition temporelle. L’AUC ROC évalue le classement pour différents seuils, alors que la précision/le rappel et la matrice de confusion dépendent du seuil sélectionné. La pondération des classes modifie l’objectif d’entraînement ; elle ne crée pas de nouvelles observations minoritaires.</p>
    <p><strong>Erreurs fréquentes :</strong> ajuster les imputeurs ou encodeurs avant le partitionnement, sélectionner des variables hors de la validation croisée, choisir le seuil sur le jeu de test, se fier à l’exactitude pour une cible déséquilibrée et présenter MLP comme un modèle interprétable.</p>
    <p><strong>Exercice :</strong> si les défauts manqués coûtent cinq fois plus cher que les vérifications inutiles, faut-il garder le seuil F1 comme seuil opérationnel final ? <strong>Corrigé :</strong> pas automatiquement. Définissez la fonction de coût, choisissez sur les prédictions de validation un seuil qui minimise le coût attendu et rapportez une seule fois la matrice de confusion finale du test.</p>
    <p class="source-note">Projet pédagogique complémentaire de bout en bout. Il est synthétique et ne correspond pas au cas de crédit/fraude de l’Atelier 6. Sources de contexte : Atelier 6, p. 2–18 et feuille de route, p. 19–21.</p>
  `),
];
