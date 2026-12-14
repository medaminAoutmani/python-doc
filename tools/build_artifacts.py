"""Build the wheel and source distribution using only Python's standard library."""

from __future__ import annotations

from pathlib import Path
import sys

PROJECT_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECT_ROOT / "tools"))

import build_backend  # noqa: E402


def main() -> int:
    output = PROJECT_ROOT / "dist"
    output.mkdir(exist_ok=True)
    wheel = build_backend.build_wheel(output)
    sdist = build_backend.build_sdist(output)
    print(f"Built {output / wheel}")
    print(f"Built {output / sdist}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
