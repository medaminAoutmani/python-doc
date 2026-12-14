"""Small, deterministic, no-download examples used by the offline guide.

These examples use only the Python standard library so that they run from a
fresh installation. They are teaching demonstrations, not substitutes for a
scikit-learn pipeline on a real project.
"""

from __future__ import annotations

import math
import random
from statistics import mean, median, multimode, quantiles, stdev
from typing import Sequence

Row = dict[str, object]
FEATURE_NAMES = ("age", "income", "visits", "category_B", "category_C")


def generate_rows(n: int = 150, seed: int = 2026) -> list[Row]:
    """Generate synthetic observations with known outcomes and some missing X."""
    rng = random.Random(seed)
    rows: list[Row] = []
    for i in range(n):
        age = 20 + (i * 7) % 45
        income_true = 30.0 + 1.15 * (age - 20) + rng.uniform(-8.0, 8.0)
        visits_true = float((i * 5 + i // 7) % 13)
        category = ("A", "B", "C")[(i + i // 11) % 3]
        category_effect = {"A": 0.0, "B": 8.0, "C": -5.0}[category]
        regression_target = (
            0.72 * income_true + 2.3 * visits_true + category_effect
            + rng.uniform(-5.0, 5.0)
        )
        rows.append({
            "age": float(age),
            "income": None if i % 17 == 0 else income_true,
            "visits": None if i % 19 == 0 else visits_true,
            "category": category,
            "group": f"site-{i % 5}",
            "time": i,
            "target_regression": regression_target,
            "target_classification": int(regression_target >= 62.0),
        })
    return rows


def split_indices(
    rows: Sequence[Row], *, seed: int = 7, test_fraction: float = 0.2,
    stratify: bool = False,
) -> tuple[list[int], list[int]]:
    """Return deterministic train/test indices; stratify binary labels if asked."""
    rng = random.Random(seed)
    if not 0.0 < test_fraction < 1.0:
        raise ValueError("test_fraction must be between 0 and 1")
    if stratify:
        labels = sorted({int(row["target_classification"]) for row in rows})
        train: list[int] = []
        test: list[int] = []
        for label in labels:
            group = [i for i, row in enumerate(rows)
                     if int(row["target_classification"]) == label]
            rng.shuffle(group)
            n_test = max(1, round(len(group) * test_fraction))
            test.extend(group[:n_test])
            train.extend(group[n_test:])
        rng.shuffle(train)
        rng.shuffle(test)
        return train, test
    indices = list(range(len(rows)))
    rng.shuffle(indices)
    n_test = max(1, round(len(indices) * test_fraction))
    return indices[n_test:], indices[:n_test]


def describe_numeric(values: Sequence[float]) -> dict[str, object]:
    """Return common descriptive summaries; input values must be observed numbers."""
    data = [float(value) for value in values]
    center = median(data)
    deviations = [abs(value - center) for value in data]
    quartiles = quantiles(data, n=4, method="inclusive") if len(data) > 1 else [center] * 3
    sample_sd = stdev(data) if len(data) > 1 else 0.0
    average = mean(data)
    return {
        "n": len(data),
        "mean": average,
        "median": center,
        "modes": multimode(data),
        "sample_variance": sample_sd ** 2,
        "sample_sd": sample_sd,
        "quartiles": quartiles,
        "iqr": quartiles[2] - quartiles[0],
        "mad": median(deviations),
        "coefficient_of_variation": sample_sd / average if average else float("nan"),
    }


def pearson_correlation(x: Sequence[float], y: Sequence[float]) -> float:
    """Calculate Pearson's r for paired numeric observations."""
    if len(x) != len(y) or len(x) < 2:
        raise ValueError("x and y must have equal length of at least two")
    x_mean, y_mean = mean(x), mean(y)
    cross = sum((a - x_mean) * (b - y_mean) for a, b in zip(x, y))
    x_ss = sum((a - x_mean) ** 2 for a in x)
    y_ss = sum((b - y_mean) ** 2 for b in y)
    if x_ss == 0 or y_ss == 0:
        raise ValueError("correlation is undefined for a constant input")
    return cross / math.sqrt(x_ss * y_ss)


def _average_ranks(values: Sequence[float]) -> list[float]:
    order = sorted(range(len(values)), key=lambda index: values[index])
    ranks = [0.0] * len(values)
    start = 0
    while start < len(order):
        end = start + 1
        while end < len(order) and values[order[end]] == values[order[start]]:
            end += 1
        average_rank = (start + 1 + end) / 2
        for position in range(start, end):
            ranks[order[position]] = average_rank
        start = end
    return ranks


def spearman_correlation(x: Sequence[float], y: Sequence[float]) -> float:
    """Calculate Spearman's rank correlation, averaging ranks for ties."""
    return pearson_correlation(_average_ranks(x), _average_ranks(y))


def simple_random_sample(population: Sequence[object], n: int, seed: int = 7) -> list[object]:
    """Select n distinct population units with equal chance using a fixed seed."""
    if not 0 <= n <= len(population):
        raise ValueError("n must be between zero and population size")
    return random.Random(seed).sample(list(population), n)


def systematic_sample(population: Sequence[object], n: int, seed: int = 7) -> list[object]:
    """Take n units at equal intervals after a uniform random start."""
    if not 1 <= n <= len(population):
        raise ValueError("n must be between one and population size")
    interval = len(population) / n
    start = random.Random(seed).random() * interval
    return [population[int(start + i * interval)] for i in range(n)]


def stratified_sample(
    strata: dict[str, Sequence[object]], n_per_stratum: int, seed: int = 7,
) -> dict[str, list[object]]:
    """Take a simple random sample of fixed size within every given stratum."""
    if n_per_stratum < 0 or any(n_per_stratum > len(group) for group in strata.values()):
        raise ValueError("sample size must fit within every stratum")
    rng = random.Random(seed)
    return {
        name: rng.sample(list(strata[name]), n_per_stratum)
        for name in sorted(strata)
    }


def cluster_sample(
    clusters: dict[str, Sequence[object]], n_clusters: int, seed: int = 7,
) -> dict[str, list[object]]:
    """Select clusters at random and include all units in those clusters."""
    names = sorted(clusters)
    if not 0 <= n_clusters <= len(names):
        raise ValueError("n_clusters must fit within the number of clusters")
    selected = random.Random(seed).sample(names, n_clusters)
    return {name: list(clusters[name]) for name in selected}


def sample_size_for_mean(
    population_sd: float, margin: float, z_score: float = 1.96,
    population_size: int | None = None,
) -> float:
    """Normal-approximation sample size for a mean, with optional FPC."""
    if population_sd < 0 or margin <= 0 or z_score <= 0:
        raise ValueError("population_sd must be nonnegative; margin and z_score positive")
    n0 = (z_score * population_sd / margin) ** 2
    if population_size is None:
        return n0
    if population_size <= 0:
        raise ValueError("population_size must be positive")
    return n0 / (1 + (n0 - 1) / population_size)


def fit_medians(rows: Sequence[Row], indices: Sequence[int]) -> dict[str, float]:
    """Learn numeric median fills from training rows only."""
    result: dict[str, float] = {}
    for name in ("age", "income", "visits"):
        values = [float(rows[i][name]) for i in indices if rows[i][name] is not None]
        if not values:
            raise ValueError(f"No observed training values for {name}")
        result[name] = median(values)
    return result


def _raw_features(row: Row, fills: dict[str, float], log_income: bool) -> list[float]:
    numeric = [float(row[name]) if row[name] is not None else fills[name]
               for name in ("age", "income", "visits")]
    if log_income:
        numeric[1] = math.log(numeric[1])
    category = str(row["category"])
    return numeric + [float(category == "B"), float(category == "C")]


def fit_scaler(
    rows: Sequence[Row], indices: Sequence[int], fills: dict[str, float],
    *, log_income: bool, feature_indices: Sequence[int] | None = None,
) -> tuple[list[float], list[float]]:
    """Fit means and sample SDs using training features only."""
    chosen = list(feature_indices if feature_indices is not None else range(len(FEATURE_NAMES)))
    matrix = [[_raw_features(rows[i], fills, log_income)[j] for j in chosen]
              for i in indices]
    means = [sum(row[j] for row in matrix) / len(matrix)
             for j in range(len(matrix[0]))]
    scales = []
    for j, mean in enumerate(means):
        variance = sum((row[j] - mean) ** 2 for row in matrix) / max(1, len(matrix) - 1)
        scale = math.sqrt(variance)
        scales.append(scale if scale > 1e-12 else 1.0)
    return means, scales


def make_design(
    rows: Sequence[Row], indices: Sequence[int], fills: dict[str, float],
    means: Sequence[float], scales: Sequence[float], *, log_income: bool,
    feature_indices: Sequence[int] | None = None,
) -> list[list[float]]:
    """Build intercept plus standardized features, using fitted train transforms."""
    chosen = list(feature_indices if feature_indices is not None else range(len(FEATURE_NAMES)))
    matrix = []
    for i in indices:
        raw = _raw_features(rows[i], fills, log_income)
        matrix.append([1.0] + [(raw[source] - means[j]) / scales[j]
                               for j, source in enumerate(chosen)])
    return matrix


def _solve(matrix: list[list[float]], vector: list[float]) -> list[float]:
    """Solve a small square linear system by Gaussian elimination with pivoting."""
    n = len(vector)
    augmented = [matrix[i][:] + [vector[i]] for i in range(n)]
    for col in range(n):
        pivot = max(range(col, n), key=lambda row: abs(augmented[row][col]))
        if abs(augmented[pivot][col]) < 1e-12:
            raise ValueError("Singular design matrix")
        augmented[col], augmented[pivot] = augmented[pivot], augmented[col]
        scale = augmented[col][col]
        augmented[col] = [value / scale for value in augmented[col]]
        for row in range(n):
            if row == col:
                continue
            factor = augmented[row][col]
            augmented[row] = [a - factor * b
                              for a, b in zip(augmented[row], augmented[col])]
    return [augmented[i][-1] for i in range(n)]


def fit_ridge(x: Sequence[Sequence[float]], y: Sequence[float], alpha: float) -> list[float]:
    """Fit least squares with L2 penalty; the intercept is left unpenalized."""
    width = len(x[0])
    xtx = [[sum(row[i] * row[j] for row in x) for j in range(width)]
           for i in range(width)]
    for j in range(1, width):
        xtx[j][j] += alpha
    xty = [sum(row[j] * target for row, target in zip(x, y))
           for j in range(width)]
    return _solve(xtx, xty)


def predict_linear(x: Sequence[Sequence[float]], weights: Sequence[float]) -> list[float]:
    return [sum(a * b for a, b in zip(row, weights)) for row in x]


def regression_metrics(actual: Sequence[float], predicted: Sequence[float]) -> dict[str, float]:
    errors = [a - p for a, p in zip(actual, predicted)]
    mae = sum(abs(error) for error in errors) / len(errors)
    rmse = math.sqrt(sum(error * error for error in errors) / len(errors))
    mean = sum(actual) / len(actual)
    total = sum((value - mean) ** 2 for value in actual)
    residual = sum(error * error for error in errors)
    r2 = 1.0 - residual / total if total else float("nan")
    return {"mae": mae, "rmse": rmse, "r2": r2}


def _fit_predict_regression(
    rows: Sequence[Row], train: Sequence[int], valid: Sequence[int],
    *, alpha: float, log_income: bool,
    feature_indices: Sequence[int] | None = None,
) -> tuple[list[float], list[float]]:
    fills = fit_medians(rows, train)
    means, scales = fit_scaler(
        rows, train, fills, log_income=log_income, feature_indices=feature_indices,
    )
    x_train = make_design(
        rows, train, fills, means, scales, log_income=log_income,
        feature_indices=feature_indices,
    )
    x_valid = make_design(
        rows, valid, fills, means, scales, log_income=log_income,
        feature_indices=feature_indices,
    )
    y_train = [float(rows[i]["target_regression"]) for i in train]
    y_valid = [float(rows[i]["target_regression"]) for i in valid]
    weights = fit_ridge(x_train, y_train, alpha)
    return y_valid, predict_linear(x_valid, weights)


def _folds(indices: Sequence[int], n_splits: int = 5) -> list[list[int]]:
    ordered = list(indices)
    return [ordered[fold::n_splits] for fold in range(n_splits)]


def _cross_validate_regression(
    rows: Sequence[Row], indices: Sequence[int], *, alpha: float,
    log_income: bool, feature_indices: Sequence[int] | None = None,
) -> float:
    scores = []
    folds = _folds(indices)
    for fold_number in range(len(folds)):
        valid = folds[fold_number]
        train = [i for j, fold in enumerate(folds) if j != fold_number for i in fold]
        actual, predicted = _fit_predict_regression(
            rows, train, valid, alpha=alpha, log_income=log_income,
            feature_indices=feature_indices,
        )
        scores.append(regression_metrics(actual, predicted)["mae"])
    return sum(scores) / len(scores)


def _sigmoid(value: float) -> float:
    if value >= 0:
        z = math.exp(-min(value, 700.0))
        return 1.0 / (1.0 + z)
    z = math.exp(max(value, -700.0))
    return z / (1.0 + z)


def fit_logistic(
    x: Sequence[Sequence[float]], y: Sequence[int], alpha: float,
    *, epochs: int = 1400, learning_rate: float = 0.12,
) -> list[float]:
    """Fit a small L2-regularized logistic model using batch gradient descent."""
    weights = [0.0] * len(x[0])
    n = len(x)
    for _ in range(epochs):
        gradients = [0.0] * len(weights)
        for row, target in zip(x, y):
            probability = _sigmoid(sum(a * b for a, b in zip(row, weights)))
            for j, value in enumerate(row):
                gradients[j] += (probability - target) * value / n
        for j in range(1, len(weights)):
            gradients[j] += alpha * weights[j]
        weights = [weight - learning_rate * gradient
                   for weight, gradient in zip(weights, gradients)]
    return weights


def log_loss(actual: Sequence[int], probabilities: Sequence[float]) -> float:
    eps = 1e-12
    return -sum(
        y * math.log(max(eps, p)) + (1 - y) * math.log(max(eps, 1 - p))
        for y, p in zip(actual, probabilities)
    ) / len(actual)


def classification_metrics(
    actual: Sequence[int], probabilities: Sequence[float], threshold: float = 0.5,
) -> dict[str, float | int]:
    predicted = [int(probability >= threshold) for probability in probabilities]
    tp = sum(a == 1 and p == 1 for a, p in zip(actual, predicted))
    fp = sum(a == 0 and p == 1 for a, p in zip(actual, predicted))
    tn = sum(a == 0 and p == 0 for a, p in zip(actual, predicted))
    fn = sum(a == 1 and p == 0 for a, p in zip(actual, predicted))
    precision = tp / (tp + fp) if tp + fp else 0.0
    recall = tp / (tp + fn) if tp + fn else 0.0
    specificity = tn / (tn + fp) if tn + fp else 0.0
    f1 = 2 * precision * recall / (precision + recall) if precision + recall else 0.0
    return {
        "tp": tp, "fp": fp, "tn": tn, "fn": fn,
        "accuracy": (tp + tn) / len(actual), "precision": precision,
        "recall": recall, "specificity": specificity, "f1": f1,
        "log_loss": log_loss(actual, probabilities),
    }


def _fit_predict_classification(
    rows: Sequence[Row], train: Sequence[int], valid: Sequence[int], *, alpha: float,
) -> tuple[list[int], list[float]]:
    fills = fit_medians(rows, train)
    means, scales = fit_scaler(rows, train, fills, log_income=False)
    x_train = make_design(rows, train, fills, means, scales, log_income=False)
    x_valid = make_design(rows, valid, fills, means, scales, log_income=False)
    y_train = [int(rows[i]["target_classification"]) for i in train]
    y_valid = [int(rows[i]["target_classification"]) for i in valid]
    weights = fit_logistic(x_train, y_train, alpha)
    probabilities = [_sigmoid(sum(a * b for a, b in zip(row, weights)))
                     for row in x_valid]
    return y_valid, probabilities


def _cross_validate_classification(
    rows: Sequence[Row], indices: Sequence[int], *, alpha: float,
) -> float:
    folds = _folds(indices)
    losses = []
    for fold_number, valid in enumerate(folds):
        train = [i for j, fold in enumerate(folds) if j != fold_number for i in fold]
        actual, probabilities = _fit_predict_classification(
            rows, train, valid, alpha=alpha,
        )
        losses.append(log_loss(actual, probabilities))
    return sum(losses) / len(losses)


def run_regression(rows: Sequence[Row]) -> dict[str, object]:
    """Select a target transform and ridge penalty by CV; test once at the end."""
    train, test = split_indices(rows, seed=19)
    feature_sets = (tuple(range(len(FEATURE_NAMES))), (1, 2, 3, 4))
    candidates = [
        (log_income, alpha, features)
        for log_income in (False, True)
        for alpha in (0.0, 0.1, 1.0)
        for features in feature_sets
    ]
    cv_results = [
        {
            "log_income": log_income,
            "alpha": alpha,
            "feature_indices": features,
            "cv_mae": _cross_validate_regression(
                rows, train, alpha=alpha, log_income=log_income,
                feature_indices=features,
            ),
        }
        for log_income, alpha, features in candidates
    ]
    selected = min(cv_results, key=lambda item: float(item["cv_mae"]))
    actual, prediction = _fit_predict_regression(
        rows, train, test, alpha=float(selected["alpha"]),
        log_income=bool(selected["log_income"]),
        feature_indices=selected["feature_indices"],
    )
    baseline_value = sum(float(rows[i]["target_regression"]) for i in train) / len(train)
    baseline = regression_metrics(actual, [baseline_value] * len(actual))
    model = regression_metrics(actual, prediction)
    return {
        "train_n": len(train), "test_n": len(test), "selected": selected,
        "baseline": baseline, "model": model,
    }


def run_classification(rows: Sequence[Row]) -> dict[str, object]:
    """Tune logistic L2 penalty by CV on stratified train data, then test once."""
    train, test = split_indices(rows, seed=23, stratify=True)
    candidates = [
        {"alpha": alpha, "cv_log_loss": _cross_validate_classification(
            rows, train, alpha=alpha,
        )}
        for alpha in (0.001, 0.01, 0.1, 1.0)
    ]
    selected = min(candidates, key=lambda item: float(item["cv_log_loss"]))
    actual, probabilities = _fit_predict_classification(
        rows, train, test, alpha=float(selected["alpha"]),
    )
    predicted = [int(p >= 0.5) for p in probabilities]
    majority = int(sum(int(rows[i]["target_classification"]) for i in train) >= len(train) / 2)
    baseline_accuracy = sum(value == majority for value in actual) / len(actual)
    return {
        "train_n": len(train), "test_n": len(test), "selected": selected,
        "baseline_accuracy": baseline_accuracy,
        "model": classification_metrics(actual, probabilities),
        "threshold": 0.5,
        "predicted_positive": sum(predicted),
    }


def main() -> int:
    rows = generate_rows()
    train, test = split_indices(rows, seed=19)
    missing = {
        name: sum(row[name] is None for row in rows)
        for name in ("age", "income", "visits", "category")
    }
    target_positive = sum(int(row["target_classification"]) for row in rows)
    print("Inferred feature types:", {
        name: ("categorical" if isinstance(next(row[name] for row in rows if row[name] is not None), str)
               else "numeric")
        for name in ("age", "income", "visits", "category")
    })
    print("Age range:", (min(float(row["age"]) for row in rows),
                         max(float(row["age"]) for row in rows)))
    print("Category counts:", {
        category: sum(row["category"] == category for row in rows)
        for category in ("A", "B", "C")
    })
    income_pairs = [(float(row["age"]), float(row["income"]))
                    for row in rows if row["income"] is not None]
    age_values = [pair[0] for pair in income_pairs]
    income_values = [pair[1] for pair in income_pairs]
    age_mean = sum(age_values) / len(age_values)
    income_mean = sum(income_values) / len(income_values)
    covariance = sum((a - age_mean) * (b - income_mean)
                     for a, b in income_pairs)
    age_ss = sum((a - age_mean) ** 2 for a in age_values)
    income_ss = sum((b - income_mean) ** 2 for b in income_values)
    correlation = covariance / math.sqrt(age_ss * income_ss)
    ordered_income = sorted(income_values)
    q1 = ordered_income[len(ordered_income) // 4]
    q3 = ordered_income[(3 * len(ordered_income)) // 4]
    iqr = q3 - q1
    outlier_count = sum(
        value < q1 - 1.5 * iqr or value > q3 + 1.5 * iqr
        for value in income_values
    )
    print("Observed age/income Pearson r:", round(correlation, 3))
    print("Observed income 1.5-IQR flags (review, do not auto-delete):", outlier_count)
    print("Synthetic rows:", len(rows))
    print("Missing by feature:", missing)
    print("Positive class:", target_positive, f"/{len(rows)}")
    print("Regression train/test:", len(train), len(test))
    print("Regression:", run_regression(rows))
    print("Classification:", run_classification(rows))
    print("No files written; no network access used.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
