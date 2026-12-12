#!/usr/bin/env python3
"""Validate the structural and scientific-interaction invariants of a generated site."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any


REQUIRED_FILES = (
    "index.html",
    "styles.css",
    "app.js",
    "manifest-data.js",
    "paper.manifest.json",
    "paper.evidence.json",
)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("site", type=Path, help="Generated site directory")
    parser.add_argument("--allow-template-data", action="store_true", help="Permit bundled demonstration content")
    return parser.parse_args()


def load_json(path: Path, errors: list[str]) -> dict[str, Any]:
    try:
        value = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        errors.append(f"Cannot read valid JSON from {path.name}: {exc}")
        return {}
    if not isinstance(value, dict):
        errors.append(f"{path.name} must contain a JSON object")
        return {}
    return value


def validate_axis(axis: Any, label: str, errors: list[str]) -> None:
    if not isinstance(axis, dict):
        errors.append(f"{label} must be an object")
        return
    for key in ("min", "max", "scale"):
        if key not in axis:
            errors.append(f"{label} is missing {key}")
    if axis.get("scale") not in {"linear", "log10"}:
        errors.append(f"{label}.scale must be linear or log10")
    if axis.get("scale") == "log10" and (axis.get("min", 0) <= 0 or axis.get("max", 0) <= 0):
        errors.append(f"{label} log10 bounds must be positive")


def validate_calibration(calibration: Any, label: str, errors: list[str]) -> None:
    if not isinstance(calibration, dict):
        errors.append(f"{label} must be an object")
        return
    plot = calibration.get("plotRect")
    if not isinstance(plot, dict) or any(key not in plot for key in ("left", "top", "right", "bottom")):
        errors.append(f"{label} has an incomplete plotRect")
    else:
        values = [plot[key] for key in ("left", "top", "right", "bottom")]
        if not all(isinstance(value, (int, float)) and 0 <= value <= 1 for value in values):
            errors.append(f"{label} plotRect values must be fractions from 0 to 1")
        if plot["left"] >= plot["right"] or plot["top"] >= plot["bottom"]:
            errors.append(f"{label} plotRect has invalid bounds")
    validate_axis(calibration.get("x"), f"{label} x-axis", errors)
    validate_axis(calibration.get("y"), f"{label} y-axis", errors)


def main() -> int:
    args = parse_args()
    root = args.site.resolve()
    errors: list[str] = []
    warnings: list[str] = []

    if not root.is_dir():
        print(json.dumps({"ok": False, "errors": [f"Not a directory: {root}"]}, indent=2))
        return 2

    for name in REQUIRED_FILES:
        if not (root / name).is_file():
            errors.append(f"Missing required file: {name}")

    if errors:
        print(json.dumps({"ok": False, "errors": errors}, ensure_ascii=False, indent=2))
        return 1

    manifest = load_json(root / "paper.manifest.json", errors)
    evidence = load_json(root / "paper.evidence.json", errors)
    embedded_text = (root / "manifest-data.js").read_text(encoding="utf-8", errors="replace").strip()
    embedded_prefix = "window.PAPER_MANIFEST = "
    if not embedded_text.startswith(embedded_prefix) or not embedded_text.endswith(";"):
        errors.append("manifest-data.js must assign window.PAPER_MANIFEST")
    else:
        try:
            embedded_manifest = json.loads(embedded_text[len(embedded_prefix):-1])
            if embedded_manifest != manifest:
                errors.append("manifest-data.js is out of sync with paper.manifest.json")
        except json.JSONDecodeError as exc:
            errors.append(f"manifest-data.js does not contain valid embedded JSON: {exc}")
    scenes = manifest.get("scenes", [])
    chapters = manifest.get("chapters", [])
    claims = evidence.get("claims", [])

    if not isinstance(scenes, list) or not scenes:
        errors.append("Manifest must contain at least one scene")
        scenes = []
    if not isinstance(chapters, list) or not chapters:
        errors.append("Manifest must contain at least one chapter")
        chapters = []

    scene_ids = [scene.get("id") for scene in scenes if isinstance(scene, dict)]
    if None in scene_ids or len(scene_ids) != len(set(scene_ids)):
        errors.append("Scene IDs must be present and unique")
    claim_ids = {claim.get("id") for claim in claims if isinstance(claim, dict)}
    chapter_ids = {chapter.get("id") for chapter in chapters if isinstance(chapter, dict)}
    languages = manifest.get("meta", {}).get("languages", [])
    if not isinstance(languages, list) or not languages:
        errors.append("Manifest meta.languages must contain at least one language")
        languages = []
    if manifest.get("meta", {}).get("defaultLanguage") not in languages:
        errors.append("Manifest meta.defaultLanguage must be listed in meta.languages")

    def check_localized(value: Any, label: str) -> None:
        if len(languages) <= 1:
            return
        if not isinstance(value, dict):
            errors.append(f"{label} must be localized for {languages}")
            return
        missing = [language for language in languages if not value.get(language)]
        if missing:
            errors.append(f"{label} is missing translations: {missing}")

    check_localized(manifest.get("meta", {}).get("title"), "meta.title")
    check_localized(manifest.get("meta", {}).get("shortTitle"), "meta.shortTitle")

    research_history = manifest.get("researchHistory", [])
    if not isinstance(research_history, list):
        errors.append("researchHistory must be an array when present")
        research_history = []
    research_ids = [card.get("id") for card in research_history if isinstance(card, dict)]
    if None in research_ids or len(research_ids) != len(set(research_ids)):
        errors.append("Research-history card IDs must be present and unique")
    research_id_set = set(research_ids)

    for card in research_history:
        if not isinstance(card, dict):
            errors.append("Every research-history card must be an object")
            continue
        cid = card.get("id", "<unknown>")
        for key in ("title", "summary", "contribution", "relevance"):
            if not card.get(key):
                errors.append(f"Research-history card {cid} is missing {key}")
            else:
                check_localized(card.get(key), f"Research-history card {cid} {key}")
        sources = card.get("sources", [])
        if not isinstance(sources, list) or not sources:
            errors.append(f"Research-history card {cid} must include at least one verified source")
        else:
            for source in sources:
                if not isinstance(source, dict) or not source.get("title"):
                    errors.append(f"Research-history card {cid} has an invalid source")
                    continue
                links = source.get("links", [])
                if not isinstance(links, list) or not links:
                    errors.append(f"Research-history source in {cid} must include an access link")
                for link in links:
                    url = link.get("url") if isinstance(link, dict) else None
                    if not isinstance(url, str) or not url.startswith("https://"):
                        errors.append(f"Research-history source in {cid} has a non-HTTPS or missing URL")
        visual = card.get("visual")
        if isinstance(visual, dict) and visual.get("asset") and not (root / visual["asset"]).is_file():
            errors.append(f"Research-history card {cid} visual asset does not exist: {visual['asset']}")

    for chapter in chapters:
        if not isinstance(chapter, dict):
            errors.append("Every chapter must be an object")
            continue
        unknown = set(chapter.get("sceneIds", [])) - set(scene_ids)
        if unknown:
            errors.append(f"Chapter {chapter.get('id')} references unknown scenes: {sorted(unknown)}")

    for scene in scenes:
        if not isinstance(scene, dict):
            errors.append("Every scene must be an object")
            continue
        sid = scene.get("id", "<unknown>")
        if scene.get("chapterId") not in chapter_ids:
            errors.append(f"Scene {sid} references an unknown chapter")
        missing_claims = set(scene.get("evidenceIds", [])) - claim_ids
        if missing_claims:
            errors.append(f"Scene {sid} references unknown evidence IDs: {sorted(missing_claims)}")
        for key in ("kind", "title", "body"):
            if not scene.get(key):
                errors.append(f"Scene {sid} is missing {key}")
        check_localized(scene.get("title"), f"Scene {sid} title")
        check_localized(scene.get("body"), f"Scene {sid} body")
        if scene.get("sourceLabel"):
            check_localized(scene.get("sourceLabel"), f"Scene {sid} sourceLabel")
        for prompt in scene.get("prompts", []):
            if not isinstance(prompt, dict):
                errors.append(f"Scene {sid} has an invalid prompt")
                continue
            history_card_id = prompt.get("historyCardId")
            if history_card_id and history_card_id not in research_id_set:
                errors.append(f"Scene {sid} prompt references unknown research-history card: {history_card_id}")

        media = scene.get("media")
        if not isinstance(media, dict):
            continue
        asset = media.get("asset")
        if asset and not (root / asset).is_file():
            errors.append(f"Scene {sid} media asset does not exist: {asset}")
        if media.get("type") == "figure":
            coordinate_mode = media.get("coordinateMode")
            if coordinate_mode in {"pixel", "normalized"}:
                errors.append(f"Scene {sid} must omit uncalibrated pixel/normalized coordinate readouts")
            elif coordinate_mode not in {None, "scientific"}:
                errors.append(f"Scene {sid} uses unsupported coordinateMode: {coordinate_mode}")
            if coordinate_mode == "scientific":
                calibration = media.get("calibration")
                calibrations = media.get("calibrations")
                if calibration is not None and calibrations is not None:
                    errors.append(f"Scene {sid} must use calibration or calibrations, not both")
                elif calibration is not None:
                    validate_calibration(calibration, f"Scene {sid} calibration", errors)
                elif isinstance(calibrations, list) and calibrations:
                    for index, panel in enumerate(calibrations, start=1):
                        validate_calibration(panel, f"Scene {sid} panel calibration {index}", errors)
                else:
                    errors.append(f"Scene {sid} claims scientific coordinates without calibration")
            zoom = media.get("zoom", {})
            if zoom and (not isinstance(zoom, dict) or not isinstance(zoom.get("max"), (int, float))):
                errors.append(f"Scene {sid} figure zoom must define a numeric max")
            elif isinstance(zoom, dict):
                if not isinstance(zoom.get("min"), (int, float)):
                    errors.append(f"Scene {sid} figure zoom must define a numeric min")
                elif not 0.1 <= zoom["min"] <= 1:
                    errors.append(f"Scene {sid} figure zoom min must be between 0.1x and 1x")
                if "max" in zoom and not 1 <= zoom["max"] <= 20:
                    errors.append(f"Scene {sid} figure zoom max must be between 1x and 20x")
                if isinstance(zoom.get("min"), (int, float)) and isinstance(zoom.get("max"), (int, float)) and zoom["min"] >= zoom["max"]:
                    errors.append(f"Scene {sid} figure zoom min must be below max")
        if media.get("type") == "model":
            controls = media.get("controls", {})
            if controls.get("minZoom") != 0.5 or controls.get("maxZoom") != 10:
                errors.append(f"Scene {sid} model controls must use 0.5x–10x zoom bounds")
            if controls.get("rotationTarget") != "model-center" or not controls.get("reset"):
                errors.append(f"Scene {sid} model controls must use a center-fixed target and reset")
        if media.get("type") == "visualization":
            variants = {"timeline", "flow", "comparison", "evidence-map"}
            if media.get("variant") not in variants:
                errors.append(f"Scene {sid} visualization must use one of {sorted(variants)}")
            if media.get("provenance") not in {"paper-authored", "editorial-synthesis"}:
                errors.append(f"Scene {sid} visualization must declare paper-authored or editorial-synthesis provenance")
            for key in ("provenanceLabel", "ariaLabel"):
                if not media.get(key):
                    errors.append(f"Scene {sid} visualization is missing {key}")
                else:
                    check_localized(media.get(key), f"Scene {sid} visualization {key}")
            if media.get("caption"):
                check_localized(media.get("caption"), f"Scene {sid} visualization caption")

            items = media.get("items", [])
            if not isinstance(items, list) or len(items) < 2:
                errors.append(f"Scene {sid} visualization must contain at least two items")
                items = []
            elif len(items) > 8:
                warnings.append(f"Scene {sid} visualization has more than eight items; split it across scenes")
            item_ids = [item.get("id") for item in items if isinstance(item, dict)]
            if len(item_ids) != len(items) or None in item_ids or len(item_ids) != len(set(item_ids)):
                errors.append(f"Scene {sid} visualization item IDs must be present and unique")
            item_id_set = set(item_ids)
            for item in items:
                if not isinstance(item, dict):
                    errors.append(f"Scene {sid} visualization contains a non-object item")
                    continue
                item_id = item.get("id", "<unknown>")
                for key in ("label", "title", "body", "source"):
                    if not item.get(key):
                        errors.append(f"Scene {sid} visualization item {item_id} is missing {key}")
                    else:
                        check_localized(item.get(key), f"Scene {sid} visualization item {item_id} {key}")
                if item.get("kicker"):
                    check_localized(item.get("kicker"), f"Scene {sid} visualization item {item_id} kicker")
                item_claims = item.get("evidenceIds", [])
                if not isinstance(item_claims, list) or not item_claims:
                    errors.append(f"Scene {sid} visualization item {item_id} must reference evidence IDs")
                else:
                    unknown_claims = set(item_claims) - claim_ids
                    if unknown_claims:
                        errors.append(f"Scene {sid} visualization item {item_id} references unknown evidence IDs: {sorted(unknown_claims)}")
                if item.get("tone") not in {None, "discovery", "tension", "constraint", "synthesis"}:
                    errors.append(f"Scene {sid} visualization item {item_id} uses an unsupported atmospheric tone")

            connections = media.get("connections", [])
            if not isinstance(connections, list):
                errors.append(f"Scene {sid} visualization connections must be an array")
                connections = []
            for index, connection in enumerate(connections, start=1):
                if not isinstance(connection, dict):
                    errors.append(f"Scene {sid} visualization connection {index} must be an object")
                    continue
                if connection.get("from") not in item_id_set or connection.get("to") not in item_id_set:
                    errors.append(f"Scene {sid} visualization connection {index} references an unknown item")
                if connection.get("from") == connection.get("to"):
                    errors.append(f"Scene {sid} visualization connection {index} cannot connect an item to itself")
                if not connection.get("relation"):
                    errors.append(f"Scene {sid} visualization connection {index} is missing relation")
                else:
                    check_localized(connection.get("relation"), f"Scene {sid} visualization connection {index} relation")

    html = (root / "index.html").read_text(encoding="utf-8", errors="replace")
    css = (root / "styles.css").read_text(encoding="utf-8", errors="replace")
    app = (root / "app.js").read_text(encoding="utf-8", errors="replace")
    if "viewport-fit=cover" not in html:
        warnings.append("Viewport metadata does not include viewport-fit=cover")
    if '<script src="manifest-data.js"></script>' not in html:
        errors.append("index.html must load manifest-data.js for direct file opening")
    if 'type="module" src="app.js"' in html:
        errors.append("app.js must be a classic script so index.html can open directly from file://")
    if "100dvh" not in css:
        errors.append("CSS must define a fixed 100dvh experience stage")
    if "prefers-reduced-motion" not in css:
        errors.append("CSS must handle prefers-reduced-motion")
    if ".figure-interactor.is-free" not in css or "position: fixed" not in css:
        errors.append("Figures must provide a freely positioned viewport layer")
    if ".figure-shell.is-free .figure-viewport" not in css or "background: transparent" not in css:
        errors.append("A free figure must leave a transparent inline placeholder")
    if "activateFreeView" not in app or "event.preventDefault()" not in app:
        errors.append("Figure zoom must preserve pointer anchoring and take wheel ownership over the image")
    if 'interactor.addEventListener("wheel"' not in app or "next === previous" not in app:
        errors.append("Figure wheel handling must be scoped to a fitted component with boundary handoff")
    if "createVisualization" not in app or ".visualization-shell" not in css:
        errors.append("Template must render structured narrative visualizations")
    if '"ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"' not in app:
        errors.append("Narrative visualizations must support arrow, Home, and End keyboard navigation")

    serialized = json.dumps({"manifest": manifest, "evidence": evidence}, ensure_ascii=False).lower()
    if not args.allow_template_data and ("template demonstration" in serialized or "demo-claim" in serialized):
        errors.append("Bundled demonstration content remains; replace it with paper-derived content")

    report = {
        "ok": not errors,
        "site": str(root),
        "sceneCount": len(scenes),
        "claimCount": len(claims),
        "errors": errors,
        "warnings": warnings,
    }
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 0 if not errors else 1


if __name__ == "__main__":
    raise SystemExit(main())
