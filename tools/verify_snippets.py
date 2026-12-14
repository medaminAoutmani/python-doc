"""Execute Python code blocks embedded in the built guide.

This optional QA script needs NumPy, pandas, SciPy, scikit-learn, Matplotlib,
and statsmodels installed in the maintainer environment. Those libraries are
not runtime dependencies of the documentation launcher.
"""

from __future__ import annotations

import ast
from contextlib import redirect_stdout
from html import unescape
from html.parser import HTMLParser
import importlib.util
import io
import json
import os
from pathlib import Path
import re
import sys
import traceback
import warnings


ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
PUBLIC_IMPORTS = {"numpy", "pandas", "scipy", "statsmodels", "sklearn", "matplotlib", "seaborn"}
PRIVATE_IMPORTS = {"data_science_exam_guide", "docs_src", "tools"}


class PythonBlocks(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.active = False
        self.current: list[str] = []
        self.blocks: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "code" and "language-python" in (dict(attrs).get("class") or ""):
            self.active = True
            self.current = []

    def handle_data(self, data: str) -> None:
        if self.active:
            self.current.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "code" and self.active:
            self.blocks.append(unescape("".join(self.current)))
            self.active = False


def main() -> int:
    os.environ.setdefault("LOKY_MAX_CPU_COUNT", "4")
    os.environ.setdefault("MPLCONFIGDIR", str(ROOT / ".qa-matplotlib"))
    os.environ.setdefault("MPLBACKEND", "Agg")
    warnings.filterwarnings("ignore", category=FutureWarning)
    warnings.filterwarnings("ignore", category=UserWarning)
    pages_path = ROOT / "src" / "data_science_exam_guide" / "site" / "pages.json"
    pages = json.loads(pages_path.read_text(encoding="utf-8"))
    checked = 0
    passed: list[tuple[str, int, str]] = []
    blocked: list[tuple[str, int, str]] = []
    failures: list[tuple[str, int, str]] = []
    private_imports: list[tuple[str, int, str]] = []
    pages_without_code: list[str] = []
    for page in pages:
        parser = PythonBlocks()
        parser.feed(page["html"])
        if not parser.blocks:
            pages_without_code.append(page["id"])
        for number, source in enumerate(parser.blocks, start=1):
            checked += 1
            namespace = {"__name__": "__main__"}
            try:
                tree = ast.parse(source, filename=f"{page['id']} code block {number}")
                modules: set[str] = set()
                for node in ast.walk(tree):
                    if isinstance(node, ast.Import):
                        modules.update(alias.name.split(".")[0] for alias in node.names)
                    elif isinstance(node, ast.ImportFrom):
                        if node.level:
                            private_imports.append((page["id"], number, "relative import"))
                        if node.module:
                            modules.add(node.module.split(".")[0])
                forbidden = sorted(modules & PRIVATE_IMPORTS)
                if forbidden:
                    private_imports.append((page["id"], number, ", ".join(forbidden)))
                    raise ImportError("private project import: " + ", ".join(forbidden))
                unsupported = sorted(modules - set(sys.stdlib_module_names) - PUBLIC_IMPORTS)
                if unsupported:
                    raise ImportError("import is outside the approved public library set: " + ", ".join(unsupported))
                missing = sorted(
                    module for module in modules
                    if module not in sys.stdlib_module_names and importlib.util.find_spec(module) is None
                )
                if missing:
                    blocked.append((page["id"], number, ", ".join(missing)))
                    continue
                output = io.StringIO()
                with redirect_stdout(output):
                    exec(compile(tree, f"{page['id']} code block {number}", "exec"), namespace)
                captured_output = output.getvalue().strip()
                if not captured_output and "plt.show(" not in source:
                    failures.append((page["id"], number, "example produced no printed output or displayed plot"))
                else:
                    passed.append((page["id"], number, captured_output or "(plot displayed)"))
            except Exception:
                failures.append((page["id"], number, traceback.format_exc()))
    report = [
        "# Python code execution report",
        "",
        f"Python code blocks found: **{checked}**",
        f"Executed successfully: **{len(passed)}**",
        f"Blocked by unavailable public dependencies: **{len(blocked)}**",
        f"Execution or import failures: **{len(failures)}**",
        f"Private project imports found: **{len(private_imports)}**",
        "",
        "Each block was executed in a fresh namespace. Plotting used Matplotlib's non-interactive Agg backend.",
        "",
        "## Blocked examples",
        "",
    ]
    if blocked:
        report.extend(f"- `{page_id}` block {number}: unavailable `{dependency}`." for page_id, number, dependency in blocked)
    else:
        report.append("- None.")
    report.extend(["", "## Failures", ""])
    if failures:
        report.extend(f"- `{page_id}` block {number}: `{detail.splitlines()[-1]}`" for page_id, number, detail in failures)
    else:
        report.append("- None.")
    report.extend(["", "## Private import search", ""])
    if private_imports:
        report.extend(f"- `{page_id}` block {number}: {module}" for page_id, number, module in private_imports)
    else:
        report.append("- No private project imports found in Python code blocks.")
    report.extend(["", "## Successful block output", ""])
    for page_id, number, output in passed:
        report.append(f"### `{page_id}` block {number}")
        report.append("")
        report.append("```text")
        report.append(output or "(no stdout)")
        report.append("```")
        report.append("")
    coverage_path = ROOT / "CODE_EXAMPLE_COVERAGE.md"
    if coverage_path.exists():
        coverage = coverage_path.read_text(encoding="utf-8")
        incomplete = []
        missing_example_rows = []
        for line in coverage.splitlines():
            if not line.startswith("|") or "| INCOMPLETE |" not in line:
                continue
            cells = [cell.strip() for cell in line.strip("|").split("|")]
            if len(cells) >= 9:
                incomplete.append(f"{cells[0]} ({cells[7]})")
                if cells[2].startswith("No;"):
                    missing_example_rows.append(f"{cells[0]} ({cells[7]})")
        report.extend(["## Missing examples and incomplete concepts", ""])
        report.append(f"Method rows whose referenced page has no Python blocks: **{len(missing_example_rows)}**.")
        report.append("Pages without Python code blocks: " + (", ".join(f"`{page_id}`" for page_id in pages_without_code) or "none") + ".")
        report.append(f"Method-level examples missing or incomplete: **{len(incomplete)}**. Their names and page routes are listed below; see [CODE_EXAMPLE_COVERAGE.md](CODE_EXAMPLE_COVERAGE.md) for reasons and source links.")
        report.extend(["", *[f"- {item}" for item in incomplete]])
    (ROOT / "CODE_EXECUTION_REPORT.md").write_text("\n".join(report).rstrip() + "\n", encoding="utf-8")
    if failures:
        for page_id, number, detail in failures:
            print(f"FAIL {page_id} block {number}\n{detail}", file=sys.stderr)
    print(f"Found {checked} blocks across {len(pages)} pages: {len(passed)} passed, {len(blocked)} blocked, {len(failures)} failed.")
    print(f"Private project imports found in code blocks: {len(private_imports)}.")
    print("Wrote CODE_EXECUTION_REPORT.md.")
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
