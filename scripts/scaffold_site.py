#!/usr/bin/env python3
"""Copy the bundled site template into a new, empty output directory."""

from __future__ import annotations

import argparse
import json
import shutil
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", required=True, type=Path, help="New site directory")
    parser.add_argument("--title", required=True, help="Exact paper title")
    parser.add_argument("--short-title", help="Short title used in the masthead")
    parser.add_argument("--title-zh", help="Chinese paper title for bilingual output")
    parser.add_argument("--short-title-zh", help="Chinese short title for bilingual output")
    return parser.parse_args()


def write_embedded_manifest(path: Path, manifest: dict) -> None:
    payload = json.dumps(manifest, ensure_ascii=False, indent=2)
    path.write_text(f"window.PAPER_MANIFEST = {payload};\n", encoding="utf-8")


def main() -> int:
    args = parse_args()
    skill_root = Path(__file__).resolve().parents[1]
    template = skill_root / "assets" / "site-template"
    output = args.output.resolve()

    if output.exists() and any(output.iterdir()):
        raise SystemExit(f"Refusing to overwrite non-empty directory: {output}")
    output.mkdir(parents=True, exist_ok=True)
    shutil.copytree(template, output, dirs_exist_ok=True)

    manifest_path = output / "paper.manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    if args.title_zh:
        manifest["meta"]["title"] = {"zh-CN": args.title_zh, "en": args.title}
        manifest["meta"]["shortTitle"] = {
            "zh-CN": args.short_title_zh or args.title_zh,
            "en": args.short_title or args.title,
        }
        manifest["meta"]["languages"] = ["zh-CN", "en"]
        manifest["meta"]["defaultLanguage"] = "en"
    else:
        manifest["meta"]["title"] = args.title
        manifest["meta"]["shortTitle"] = args.short_title or args.title
        manifest["meta"]["languages"] = ["en"]
        manifest["meta"]["defaultLanguage"] = "en"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    write_embedded_manifest(output / "manifest-data.js", manifest)

    evidence_path = output / "paper.evidence.json"
    evidence = json.loads(evidence_path.read_text(encoding="utf-8"))
    evidence["paper"]["title"] = args.title
    evidence_path.write_text(json.dumps(evidence, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(output)
    print("Replace all demonstration scenes, evidence claims, and demo assets before delivery.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
