#!/usr/bin/env python3
"""Render a caption-safe figure crop from a PDF page with Poppler."""

from __future__ import annotations

import argparse
from pathlib import Path
import shutil
import subprocess
import tempfile


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("page", type=int, help="One-based PDF page number")
    parser.add_argument("output", type=Path)
    parser.add_argument("--bbox", nargs=4, type=float, metavar=("X0", "Y0", "X1", "Y1"), required=True,
                        help="Crop rectangle in PDF points from the page's top-left")
    parser.add_argument("--dpi", type=int, default=300)
    parser.add_argument("--caption-top", type=float, help="Caption top in PDF points, when known")
    parser.add_argument("--caption-gap", type=float, default=3.0,
                        help="Required whitespace before the caption in PDF points")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    x0, y0, x1, y1 = args.bbox
    if args.page < 1 or args.dpi < 72:
        raise SystemExit("page must be positive and dpi must be at least 72")
    if min(x0, y0) < 0 or x1 <= x0 or y1 <= y0:
        raise SystemExit("bbox must be a positive X0 Y0 X1 Y1 rectangle")
    if args.caption_top is not None and y1 > args.caption_top - args.caption_gap:
        raise SystemExit(
            f"crop bottom {y1:g} crosses the caption-safe limit "
            f"{args.caption_top - args.caption_gap:g}"
        )

    scale = args.dpi / 72.0
    pixel_box = [round(x0 * scale), round(y0 * scale), round((x1 - x0) * scale), round((y1 - y0) * scale)]
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="paper-lens-crop-") as temp_dir:
        prefix = Path(temp_dir) / "figure"
        command = [
            "pdftoppm", "-f", str(args.page), "-l", str(args.page), "-singlefile",
            "-r", str(args.dpi), "-x", str(pixel_box[0]), "-y", str(pixel_box[1]),
            "-W", str(pixel_box[2]), "-H", str(pixel_box[3]), "-png",
            str(args.pdf), str(prefix),
        ]
        subprocess.run(command, check=True)
        rendered = prefix.with_suffix(".png")
        if not rendered.is_file():
            raise SystemExit("pdftoppm completed without producing the expected PNG")
        shutil.move(str(rendered), str(args.output))

    print(
        f"Rendered page {args.page} bbox=({x0:g}, {y0:g}, {x1:g}, {y1:g}) "
        f"at {args.dpi} dpi -> {args.output}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
