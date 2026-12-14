"""Serve the bundled static guide using only Python's standard library."""

from __future__ import annotations

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys
import webbrowser


def documentation_path() -> Path:
    """Return the installed static documentation directory."""
    return Path(__file__).resolve().parent / "site"


def print_docs_path() -> int:
    """Print the installed documentation directory."""
    path = documentation_path()
    if not path.is_dir():
        print(f"Documentation assets were not found: {path}", file=sys.stderr)
        return 1
    print(path)
    return 0


def create_server(host: str, port: int) -> ThreadingHTTPServer:
    """Create an HTTP server rooted at the bundled documentation directory."""
    handler = partial(SimpleHTTPRequestHandler, directory=str(documentation_path()))
    return ThreadingHTTPServer((host, port), handler)


def main(argv: list[str] | None = None) -> int:
    """Start a localhost server, open the browser, and serve until Ctrl+C."""
    parser = argparse.ArgumentParser(
        prog="data-science-guide",
        description="Open the offline DATA SCIENCE EXAM GUIDE in your browser.",
    )
    parser.add_argument("--host", default="127.0.0.1", help="local interface (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8765, help="HTTP port (default: 8765)")
    parser.add_argument("--no-browser", action="store_true", help="serve without opening a browser")
    args = parser.parse_args(argv)

    site_dir = documentation_path()
    if not site_dir.is_dir() or not (site_dir / "index.html").is_file():
        print(f"Bundled documentation is incomplete: {site_dir}", file=sys.stderr)
        return 1

    try:
        server = create_server(args.host, args.port)
    except (OSError, OverflowError) as exc:
        suggested_port = args.port + 1 if 0 <= args.port < 65535 else 8766
        print(
            f"Could not start the guide on {args.host}:{args.port}: {exc}. "
            f"The port may already be in use. Try another port, for example: "
            f"data-science-guide --port {suggested_port}",
            file=sys.stderr,
        )
        return 2

    url = f"http://{args.host}:{server.server_port}/"
    print("DATA SCIENCE EXAM GUIDE is available offline at:")
    print(f"  {url}")
    print("Press Ctrl+C to stop the local server.")
    if not args.no_browser:
        try:
            webbrowser.open(url)
        except Exception as exc:  # A browser failure should not stop the local server.
            print(f"The browser could not be opened automatically: {exc}", file=sys.stderr)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping DATA SCIENCE EXAM GUIDE.")
    finally:
        server.server_close()
    return 0
