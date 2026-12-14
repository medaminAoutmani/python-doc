"""Minimal PEP 517 backend for this dependency-free, pure-Python package.

The backend intentionally uses only the Python standard library so wheel and
sdist builds can run offline. Keep the static site under the package directory;
all files there are copied into the wheel.
"""

from __future__ import annotations

import base64
import csv
import hashlib
import io
from pathlib import Path
import tarfile
import zipfile

NAME = "data-science-exam-guide"
VERSION = "0.1.0"
NORMALIZED_NAME = "data_science_exam_guide"
DIST_INFO = f"{NORMALIZED_NAME}-{VERSION}.dist-info"
PROJECT_ROOT = Path(__file__).resolve().parents[1]


def _metadata() -> bytes:
    readme = (PROJECT_ROOT / "README.md").read_text(encoding="utf-8")
    header = (
        "Metadata-Version: 2.1\n"
        f"Name: {NAME}\n"
        f"Version: {VERSION}\n"
        "Summary: Offline Python data science and KDD exam documentation for ENSAM students\n"
        "Author: DATA SCIENCE EXAM GUIDE contributors\n"
        "License: MIT\n"
        "Requires-Python: >=3.10\n"
        "Classifier: Development Status :: 3 - Alpha\n"
        "Classifier: Intended Audience :: Education\n"
        "Classifier: License :: OSI Approved :: MIT License\n"
        "Classifier: Operating System :: OS Independent\n"
        "Classifier: Programming Language :: Python :: 3\n"
        "Classifier: Programming Language :: Python :: 3.10\n"
        "Classifier: Programming Language :: Python :: 3.11\n"
        "Classifier: Programming Language :: Python :: 3.12\n"
        "Classifier: Programming Language :: Python :: 3.13\n"
        "Classifier: Programming Language :: Python :: 3.14\n"
        "Classifier: Topic :: Education\n"
        "Classifier: Topic :: Documentation\n"
        "Description-Content-Type: text/markdown\n"
    )
    return (header + "\n" + readme).encode("utf-8")


def _entry_points() -> bytes:
    return (
        "[console_scripts]\n"
        "data-science-guide = data_science_exam_guide.cli:main\n"
        "data-science-guide-path = data_science_exam_guide.cli:print_docs_path\n"
        "data-science-guide-examples = data_science_exam_guide.examples:main\n"
    ).encode("utf-8")


def _package_files() -> list[Path]:
    package_root = PROJECT_ROOT / "src" / "data_science_exam_guide"
    return sorted(
        path for path in package_root.rglob("*")
        if path.is_file() and "__pycache__" not in path.parts and path.suffix != ".pyc"
    )


def _wheel_file_map() -> dict[str, bytes]:
    files = {
        path.relative_to(PROJECT_ROOT / "src").as_posix(): path.read_bytes()
        for path in _package_files()
    }
    files[f"{DIST_INFO}/METADATA"] = _metadata()
    files[f"{DIST_INFO}/WHEEL"] = (
        "Wheel-Version: 1.0\n"
        "Generator: data-science-exam-guide-build-backend\n"
        "Root-Is-Purelib: true\n"
        "Tag: py3-none-any\n"
    ).encode("utf-8")
    files[f"{DIST_INFO}/entry_points.txt"] = _entry_points()
    files[f"{DIST_INFO}/top_level.txt"] = b"data_science_exam_guide\n"
    files[f"{DIST_INFO}/LICENSE"] = (PROJECT_ROOT / "LICENSE").read_bytes()

    record_path = f"{DIST_INFO}/RECORD"
    record = io.StringIO(newline="")
    writer = csv.writer(record, lineterminator="\n")
    for filename, content in sorted(files.items()):
        digest = base64.urlsafe_b64encode(hashlib.sha256(content).digest()).decode("ascii").rstrip("=")
        writer.writerow((filename, f"sha256={digest}", str(len(content))))
    writer.writerow((record_path, "", ""))
    files[record_path] = record.getvalue().encode("utf-8")
    return files


def get_requires_for_build_wheel(config_settings=None) -> list[str]:
    return []


def get_requires_for_build_sdist(config_settings=None) -> list[str]:
    return []


def prepare_metadata_for_build_wheel(metadata_directory, config_settings=None) -> str:
    metadata_path = Path(metadata_directory) / DIST_INFO
    metadata_path.mkdir(parents=True, exist_ok=True)
    (metadata_path / "METADATA").write_bytes(_metadata())
    (metadata_path / "WHEEL").write_bytes(
        b"Wheel-Version: 1.0\nGenerator: data-science-exam-guide-build-backend\n"
        b"Root-Is-Purelib: true\nTag: py3-none-any\n"
    )
    (metadata_path / "entry_points.txt").write_bytes(_entry_points())
    return DIST_INFO


def build_wheel(wheel_directory, config_settings=None, metadata_directory=None) -> str:
    wheel_name = f"{NAME.replace('-', '_')}-{VERSION}-py3-none-any.whl"
    destination = Path(wheel_directory)
    destination.mkdir(parents=True, exist_ok=True)
    files = _wheel_file_map()
    with zipfile.ZipFile(destination / wheel_name, "w", compression=zipfile.ZIP_DEFLATED) as wheel:
        for filename, content in sorted(files.items()):
            wheel.writestr(filename, content)
    return wheel_name


def _sdist_files() -> list[Path]:
    top_level = (
        "pyproject.toml", "README.md", "TEST_REPORT.md", "LICENSE", "MANIFEST.in",
        "PHASE1_SOURCE_INVENTORY.md", "TRACEABILITY_MATRIX.md", "CODE_EXAMPLE_COVERAGE.md",
        "README_FIRST.txt", "SOURCES_AND_ATTRIBUTION.txt",
    )
    selected = [PROJECT_ROOT / name for name in top_level]
    for directory in ("docs_src", "src", "tests", "tools"):
        selected.extend(
            path for path in (PROJECT_ROOT / directory).rglob("*")
            if path.is_file() and "__pycache__" not in path.parts and path.suffix != ".pyc"
        )
    return sorted(path for path in set(selected) if path.is_file())


def build_sdist(sdist_directory, config_settings=None) -> str:
    archive_name = f"{NAME}-{VERSION}.tar.gz"
    destination = Path(sdist_directory)
    destination.mkdir(parents=True, exist_ok=True)
    root = f"{NAME}-{VERSION}"
    with tarfile.open(destination / archive_name, "w:gz", format=tarfile.PAX_FORMAT) as archive:
        for path in _sdist_files():
            relative = path.relative_to(PROJECT_ROOT).as_posix()
            archive.add(path, arcname=f"{root}/{relative}", recursive=False)
        metadata_info = tarfile.TarInfo(f"{root}/PKG-INFO")
        metadata = _metadata()
        metadata_info.size = len(metadata)
        archive.addfile(metadata_info, io.BytesIO(metadata))
    return archive_name
