#!/usr/bin/env python3
"""Embed a site's paper.manifest.json for zero-setup file:// opening."""

from __future__ import annotations

import argparse
import json
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("site", type=Path, help="Generated site directory")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    root = args.site.resolve()
    manifest_path = root / "paper.manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    payload = json.dumps(manifest, ensure_ascii=False, indent=2)
    output = root / "manifest-data.js"
    output.write_text(f"window.PAPER_MANIFEST = {payload};\n", encoding="utf-8")
    print(output)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
