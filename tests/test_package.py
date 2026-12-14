from __future__ import annotations

import json
import ast
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
import re
import socket
import sys
import threading
import tarfile
import unittest
import zipfile
import tempfile
from contextlib import redirect_stderr, redirect_stdout
from io import StringIO
from urllib.request import urlopen
from unittest.mock import Mock, patch

PROJECT_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECT_ROOT / "src"))
sys.path.insert(0, str(PROJECT_ROOT / "tools"))

from data_science_exam_guide.cli import create_server, documentation_path, main  # noqa: E402
from data_science_exam_guide.examples import (
    cluster_sample,
    describe_numeric,
    generate_rows,
    pearson_correlation,
    run_classification,
    run_regression,
    sample_size_for_mean,
    simple_random_sample,
    spearman_correlation,
    stratified_sample,
    systematic_sample,
)  # noqa: E402
import build_backend  # noqa: E402


class _CodeParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.in_python = False
        self.parts: list[str] = []
        self.blocks: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "code":
            attributes = dict(attrs)
            self.in_python = "language-python" in (attributes.get("class") or "")
            if self.in_python:
                self.parts = []

    def handle_data(self, data: str) -> None:
        if self.in_python:
            self.parts.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "code" and self.in_python:
            self.blocks.append(unescape("".join(self.parts)))
            self.in_python = False


class PackageAssetTests(unittest.TestCase):
    def test_complete_site_assets_are_present(self) -> None:
        site = documentation_path()
        required = [
            "index.html",
            "pages.json",
            "search-index.json",
            "assets/site.css",
            "assets/site.js",
            "TRACEABILITY_MATRIX.md",
            "PHASE1_SOURCE_INVENTORY.md",
        ]
        for relative in required:
            with self.subTest(asset=relative):
                self.assertTrue((site / relative).is_file(), relative)

    def test_every_page_is_searchable(self) -> None:
        site = documentation_path()
        pages = json.loads((site / "pages.json").read_text(encoding="utf-8"))
        index = json.loads((site / "search-index.json").read_text(encoding="utf-8"))
        page_ids = {page["id"] for page in pages}
        indexed_ids = {page["id"] for page in index}
        self.assertEqual(page_ids, indexed_ids)
        self.assertGreaterEqual(len(page_ids), 20)
        self.assertIn("home", page_ids)
        self.assertIn("traceability", page_ids)
        self.assertIn("source-inventory", page_ids)

    def test_site_has_no_remote_asset_references(self) -> None:
        site = documentation_path()
        external = re.compile(r"(?:src|href)\s*=\s*['\"]https?://|url\(\s*['\"]?https?://", re.I)
        for path in site.rglob("*"):
            if not path.is_file():
                continue
            text = path.read_text(encoding="utf-8")
            with self.subTest(path=path.relative_to(site)):
                self.assertIsNone(external.search(text))

    def test_required_topics_are_in_the_searchable_guide(self) -> None:
        index = json.loads((documentation_path() / "search-index.json").read_text(encoding="utf-8"))
        content = " ".join(f"{item['title']} {item['summary']} {item['text']}" for item in index).casefold()
        topics = [
            "fisher", "anova", "elastic net", "random forest regression", "leave-one-out",
            "leaveonegroupout", "randomizedsearchcv", "groupkfold", "timeseriessplit",
            "bootstrap", "0.632", "mcnemar", "nadeau", "wilcoxon", "dietterich",
            "friedman", "nemenyi", "holm", "smote", "predictive mean matching",
            "rubin", "yeo-johnson", "box-cox", "target encoding", "duan",
            "numerical variables", "numerical variables by groups", "cluster sampling",
            "statistical power", "quantile transformation", "rank transformation",
            "ordinalencoder", "mean imputation", "median imputation", "mode imputation",
            "decision tree imputation", "random forest imputation", "em algorithm",
            "precision-recall", "cost-sensitive classification", "repeatedkfold",
            "nested cross-validation", "mice", "iterative pca", "adjusted r",
            "homoscedasticity", "multicollinearity", "partial f", "knn regression",
            "naive bayes", "confusion matrix", "specificity", "forward selection",
            "pam", "clara", "dbscan", "silhouette", "calinski", "davies", "nmi",
        ]
        for topic in topics:
            with self.subTest(topic=topic):
                self.assertIn(topic, content)

    def test_python_documentation_blocks_parse(self) -> None:
        pages = json.loads((documentation_path() / "pages.json").read_text(encoding="utf-8"))
        checked = 0
        for page in pages:
            parser = _CodeParser()
            parser.feed(page["html"])
            for block_number, code in enumerate(parser.blocks, start=1):
                with self.subTest(page=page["id"], block=block_number):
                    compile(code, f"{page['id']} example {block_number}", "exec")
                    ast.parse(code, feature_version=(3, 10))
                checked += 1
        self.assertGreaterEqual(checked, 40)

    def test_educational_python_blocks_do_not_import_private_project_apis(self) -> None:
        pages = json.loads((documentation_path() / "pages.json").read_text(encoding="utf-8"))
        checked = 0
        for page in pages:
            parser = _CodeParser()
            parser.feed(page["html"])
            for block_number, code in enumerate(parser.blocks, start=1):
                tree = ast.parse(code, filename=f"{page['id']} example {block_number}")
                for node in ast.walk(tree):
                    if isinstance(node, ast.Import):
                        modules = [alias.name for alias in node.names]
                    elif isinstance(node, ast.ImportFrom):
                        modules = [node.module or ""]
                        self.assertEqual(node.level, 0, f"relative import in {page['id']} block {block_number}")
                    else:
                        continue
                    for module in modules:
                        with self.subTest(page=page["id"], block=block_number, module=module):
                            self.assertNotIn(module.split(".")[0], {"data_science_exam_guide", "docs_src", "tools"})
                checked += 1
        self.assertGreaterEqual(checked, 40)

    def test_package_sources_use_python_310_compatible_syntax(self) -> None:
        source_root = PROJECT_ROOT / "src" / "data_science_exam_guide"
        for path in source_root.rglob("*.py"):
            with self.subTest(path=path.relative_to(PROJECT_ROOT)):
                ast.parse(path.read_text(encoding="utf-8"), filename=str(path), feature_version=(3, 10))

    def test_local_interaction_assets_and_math_markup_are_bundled(self) -> None:
        site = documentation_path()
        template = (site / "index.html").read_text(encoding="utf-8")
        script = (site / "assets/site.js").read_text(encoding="utf-8")
        style = (site / "assets/site.css").read_text(encoding="utf-8")
        pages = json.loads((site / "pages.json").read_text(encoding="utf-8"))
        self.assertIn('id="guide-pages-data" type="application/json"', template)
        self.assertIn('id="guide-search-data" type="application/json"', template)
        self.assertIn("guide-pages-data", script)
        self.assertNotIn("fetch(", script)
        self.assertNotIn("XMLHttpRequest", script)
        self.assertIn("navigator.clipboard.writeText", script)
        self.assertIn("range.selectNodeContents", script)
        self.assertIn('data-theme="dark"', style)
        self.assertTrue(any("<math" in page["html"] for page in pages))
        self.assertTrue((site / "TRACEABILITY_MATRIX.md").is_file())
        self.assertTrue((site / "PHASE1_SOURCE_INVENTORY.md").is_file())

    def test_standalone_offline_zip_is_self_contained_and_has_expected_root(self) -> None:
        offline = PROJECT_ROOT / "dist" / "data-science-exam-guide-offline.zip"
        standalone = PROJECT_ROOT / "dist" / "offline" / "index.html"
        self.assertTrue(offline.is_file())
        html = standalone.read_text(encoding="utf-8")
        self.assertNotRegex(html, r"(?:src|href)\s*=\s*['\"]https?://|url\(\s*['\"]?https?://")
        self.assertNotRegex(html, r"<script[^>]*type=['\"]module")
        self.assertNotIn("fetch(", html)
        self.assertNotIn("XMLHttpRequest", html)
        self.assertNotRegex(html, r"<(?:script|link|img|iframe|source|video|audio)\b[^>]*\b(?:src|href)\s*=")
        css = re.search(r"<style>([\s\S]*?)</style>", html).group(1)
        self.assertNotRegex(css, r"url\(\s*['\"]?(?:https?:|//)")
        self.assertNotRegex(css, r"url\(\s*(?!['\"]?data:|['\"]?#)")
        self.assertIn('id="guide-pages-data" type="application/json"', html)
        self.assertIn('id="guide-search-data" type="application/json"', html)
        self.assertIn("<style>", html)
        self.assertIn("navigator.clipboard.writeText", html)
        with zipfile.ZipFile(offline) as archive:
            self.assertEqual(set(archive.namelist()), {
                "index.html", "README_FIRST.txt", "SOURCES_AND_ATTRIBUTION.txt",
            })
            self.assertEqual(archive.read("index.html").decode("utf-8"), html)
            first_readme = archive.read("README_FIRST.txt").decode("utf-8")
            self.assertIn(
                "Extract the ZIP and double-click index.html. No Python, pip, terminal, installation or internet connection is required.",
                first_readme,
            )

    def test_pep517_wheel_and_sdist_include_the_offline_site_and_no_pdfs(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            wheel_name = build_backend.build_wheel(temporary)
            sdist_name = build_backend.build_sdist(temporary)
            with zipfile.ZipFile(Path(temporary) / wheel_name) as wheel:
                names = set(wheel.namelist())
                for required in [
                    "data_science_exam_guide/cli.py",
                    "data_science_exam_guide/examples.py",
                    "data_science_exam_guide/site/index.html",
                    "data_science_exam_guide/site/pages.json",
                    "data_science_exam_guide/site/search-index.json",
                    "data_science_exam_guide/site/assets/site.css",
                    "data_science_exam_guide/site/assets/site.js",
                    "data_science_exam_guide/site/TRACEABILITY_MATRIX.md",
                ]:
                    with self.subTest(asset=required):
                        self.assertIn(required, names)
                self.assertFalse(any(name.lower().endswith(".pdf") for name in names))
                self.assertIn("data_science_exam_guide-0.1.0.dist-info/RECORD", names)
            with tarfile.open(Path(temporary) / sdist_name, "r:gz") as archive:
                names = archive.getnames()
                self.assertTrue(any(name.endswith("/tools/build_backend.py") for name in names))
                self.assertTrue(any(name.endswith("/tools/verify_snippets.py") for name in names))
                self.assertTrue(any(name.endswith("/tools/verify_file_browser.mjs") for name in names))
                self.assertTrue(any(name.endswith("/src/data_science_exam_guide/site/pages.json") for name in names))
                self.assertTrue(any(name.endswith("/TEST_REPORT.md") for name in names))
                self.assertTrue(any(name.endswith("/CODE_EXAMPLE_COVERAGE.md") for name in names))
                self.assertTrue(any(name.endswith("/README_FIRST.txt") for name in names))
                self.assertTrue(any(name.endswith("/SOURCES_AND_ATTRIBUTION.txt") for name in names))
                self.assertFalse(any(name.lower().endswith(".pdf") for name in names))

    def test_local_synthetic_examples_are_reproducible_and_beat_baselines(self) -> None:
        first = generate_rows()
        second = generate_rows()
        self.assertEqual(first, second)
        regression = run_regression(first)
        classification = run_classification(first)
        self.assertLess(regression["model"]["mae"], regression["baseline"]["mae"])
        self.assertGreater(regression["model"]["r2"], 0.5)
        self.assertGreater(
            classification["model"]["accuracy"], classification["baseline_accuracy"],
        )

    def test_descriptive_statistics_sampling_and_correlation_examples(self) -> None:
        summary = describe_numeric([2, 3, 3, 4, 18])
        self.assertEqual(summary["mean"], 6.0)
        self.assertEqual(summary["median"], 3.0)
        self.assertEqual(summary["sample_variance"], 45.5)
        self.assertEqual(summary["iqr"], 1.0)
        self.assertEqual(summary["mad"], 1.0)

        population = list(range(1, 21))
        self.assertEqual(simple_random_sample(population, 5, seed=7), [11, 5, 13, 2, 3])
        self.assertEqual(systematic_sample(population, 5, seed=7), [2, 6, 10, 14, 18])
        strata = {"north": [1, 2, 3], "south": [4, 5, 6]}
        self.assertEqual(stratified_sample(strata, 1, seed=7), {"north": [2], "south": [4]})
        self.assertEqual(cluster_sample(strata, 1, seed=7), {"south": [4, 5, 6]})
        self.assertAlmostEqual(sample_size_for_mean(10, 2, 1.96), 96.04)
        self.assertAlmostEqual(sample_size_for_mean(10, 2, 1.96, 100), 49.2411812961)
        self.assertEqual(pearson_correlation([1, 2, 3], [3, 5, 7]), 1.0)
        self.assertAlmostEqual(spearman_correlation([1, 2, 3], [7, 5, 9]), 0.5)

    def test_server_serves_the_site_over_local_http(self) -> None:
        server = create_server("127.0.0.1", 0)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            url = f"http://127.0.0.1:{server.server_port}/"
            with urlopen(url, timeout=3) as response:
                html = response.read().decode("utf-8")
                self.assertEqual(response.status, 200)
                self.assertIn("DATA SCIENCE EXAM GUIDE", html)
            with urlopen(url + "pages.json", timeout=3) as response:
                self.assertEqual(response.status, 200)
                self.assertIn(b"pipeline", response.read())
        finally:
            server.shutdown()
            server.server_close()
            thread.join(timeout=3)

    def test_occupied_port_reports_helpful_error(self) -> None:
        with socket.socket() as occupied:
            occupied.bind(("127.0.0.1", 0))
            occupied.listen(1)
            port = occupied.getsockname()[1]
            error = StringIO()
            with redirect_stderr(error):
                result = main(["--port", str(port), "--no-browser"])
        self.assertEqual(result, 2)
        self.assertIn("port may already be in use", error.getvalue())
        self.assertIn("--port", error.getvalue())

    @patch("data_science_exam_guide.cli.create_server")
    def test_main_closes_cleanly_after_keyboard_interrupt(self, create_server_mock: Mock) -> None:
        server = Mock()
        server.server_port = 8765
        server.serve_forever.side_effect = KeyboardInterrupt
        create_server_mock.return_value = server
        output = StringIO()
        with redirect_stdout(output):
            result = main(["--no-browser"])
        self.assertEqual(result, 0)
        self.assertIn("Stopping DATA SCIENCE EXAM GUIDE", output.getvalue())
        server.server_close.assert_called_once_with()


if __name__ == "__main__":
    unittest.main()
