"""Turn the source photograph into the ASCII portrait used by the site.

Run from the repository root (needs Pillow). The mask that removes the
background is made once per photograph, on macOS:

    swift scripts/subject_mask.swift assets/source/portrait_rooftop.jpg \
        assets/source/portrait_rooftop_mask.png
    python3 scripts/ascii_portrait.py

Brighter pixels become denser characters, because the text is drawn light on a
dark background.
"""

import argparse
from pathlib import Path

from PIL import Image, ImageFilter, ImageOps, ImageStat

SOURCE = Path("assets/source/portrait_rooftop.jpg")
MASK = Path("assets/source/portrait_rooftop_mask.png")
OUTPUT = Path("src/assets/portrait-full.txt")

# From sparse to dense. The first character is the empty background. Avoid
# "-" and "=": repeated along a row they fuse into scanlines.
RAMP = " .:;+ixoX%#@"
# Lowest ramp position inside the figure, so black trousers, shoes and hair
# stay visible against the dark page.
FLOOR = 4
# How far to move from plain contrast stretching towards equalisation.
EQUALISE = 0.3
# The head is small in a full-length photograph, so its contrast is stretched on
# its own. Pixels of the upright photograph; trace again for a new one.
HEAD = (1340, 790, 1850, 1310)
# The mask has a soft rim that keeps a little bright sky around the hair and
# face. This many pixels (odd number) trims it.
TRIM = 11
# Empty border around the figure, in pixels of the photograph.
MARGIN = 30
# Width of a monospace character cell divided by its height. IBM Plex Mono
# advances 0.6em, and the page renders it with a line height of 1.
CELL_ASPECT = 0.6


def render(source: Path, mask_path: Path, columns: int, gamma: float) -> str:
    # The green channel separates the shirt's red and yellow stripes better
    # than a plain greyscale conversion does.
    photo = ImageOps.exif_transpose(Image.open(source)).convert("RGB")
    photo = photo.getchannel("G")
    mask = Image.open(mask_path).convert("L")
    if mask.size != photo.size:
        raise SystemExit("The mask does not match the photograph; make it again.")

    mask = mask.filter(ImageFilter.MinFilter(TRIM))

    solid = mask.point(lambda value: 255 if value > 127 else 0)
    left, top, right, bottom = solid.getbbox()
    box = (left - MARGIN, top - MARGIN, right + MARGIN, bottom + MARGIN)

    # Flatten the background to the figure's middle tone first, so that
    # sharpening does not draw a halo around the outline.
    middle = ImageStat.Stat(photo, solid).median[0]
    photo = Image.composite(photo, Image.new("L", photo.size, middle), solid)

    # Mix a contrast stretch with equalisation, both measured on the figure
    # only. Equalisation gives the dark trousers, shoes and hair their own range
    # of characters; local sharpening keeps folds, stripes and the profile.
    stretched = ImageOps.autocontrast(photo, cutoff=1, mask=solid)
    equalised = ImageOps.equalize(photo, mask=solid)
    photo = Image.blend(stretched, equalised, EQUALISE)
    photo = photo.filter(ImageFilter.UnsharpMask(radius=12, percent=120))

    head = photo.crop(HEAD)
    head_mask = solid.crop(HEAD)
    head = ImageOps.autocontrast(head, cutoff=2, mask=head_mask)
    head = head.filter(ImageFilter.UnsharpMask(radius=9, percent=150))
    photo.paste(head, HEAD, head_mask)

    photo = photo.crop(box)
    mask = mask.crop(box)
    rows = round(columns * photo.height / photo.width * CELL_ASPECT)
    size = (columns, rows)
    tones = photo.resize(size, Image.Resampling.BOX).load()
    inside = mask.resize(size, Image.Resampling.BOX).load()

    densest = len(RAMP) - 1
    lines = []
    for y in range(rows):
        line = ""
        for x in range(columns):
            if inside[x, y] < 110:
                line += " "
                continue
            tone = (tones[x, y] / 255) ** gamma
            line += RAMP[FLOOR + round(tone * (densest - FLOOR))]
        lines.append(line)

    # Every line keeps the full width; the page relies on that to size the text.
    return "\n".join(lines) + "\n"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--source", type=Path, default=SOURCE)
    parser.add_argument("--mask", type=Path, default=MASK)
    parser.add_argument("--output", type=Path, default=OUTPUT)
    parser.add_argument("--columns", type=int, default=124)
    parser.add_argument("--gamma", type=float, default=1.35)
    args = parser.parse_args()

    art = render(args.source, args.mask, args.columns, args.gamma)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(art, encoding="ascii")
    print(f"Wrote {args.output}")


if __name__ == "__main__":
    main()
