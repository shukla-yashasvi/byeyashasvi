"""Turn the source photograph into the ASCII portrait used by the site.

Run from the repository root (needs Pillow):

    python3 scripts/ascii_portrait.py

Brighter pixels become denser characters, because the text is drawn light on a
dark background. CROP and SILHOUETTE are traced for one particular photograph,
so trace them again if the photograph changes.
"""

import argparse
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

SOURCE = Path("assets/source/portrait.jpg")
OUTPUT = Path("src/assets/portrait.txt")

# All coordinates are pixels of the 1280x853 source photograph.
CROP = (340, 25, 960, 785)
# Outline of the person. Everything outside it is left blank, which removes the
# bright wall that would otherwise drown the face.
SILHOUETTE = [
    (462, 205), (468, 150), (495, 112), (530, 85), (560, 58), (605, 42),
    (660, 38), (705, 55), (745, 72), (780, 98), (805, 128), (838, 150),
    (856, 182), (840, 215), (832, 250), (812, 285), (788, 300), (793, 332),
    (785, 368), (772, 385), (762, 432), (742, 472), (738, 500), (772, 518),
    (815, 537), (870, 565), (945, 605), (992, 652), (1032, 742), (1065, 853),
    (215, 853), (232, 765), (262, 690), (302, 620), (355, 580), (440, 542),
    (522, 500), (548, 468), (536, 432), (520, 388), (500, 350), (497, 305),
    (506, 292), (482, 268), (470, 238),
]

# From sparse to dense. The first character is the empty background.
RAMP = " .'`,:-~=+*csoxS#%@"
# Lowest ramp position inside the silhouette, so that dark hair stays visible.
FLOOR = 2
# Height of the shirt's top edge, and how much to dim everything below it so the
# pale shirt does not outshine the face.
SHIRT_TOP = 500
SHIRT_DIM = 0.5
# The glasses frames are only a few pixels thick. Dark lines inside this box are
# thickened so they do not vanish into the face.
GLASSES = (522, 268, 776, 366)
# Above this line, bright pixels near the outline are wall showing between
# strands of hair, not part of the person.
HAIR_BOTTOM = 290
HAIR_EDGE = 31
WALL_TONE = 130
# Width of a monospace character cell divided by its height. IBM Plex Mono
# advances 0.6em, and the page renders it with a line height of 1.
CELL_ASPECT = 0.6


def cut_wall_from_hair(photo: Image.Image, mask: Image.Image) -> None:
    """Remove the fringe of wall that a traced outline leaves around the hair."""
    edge = ImageChops.subtract(mask, mask.filter(ImageFilter.MinFilter(HAIR_EDGE)))
    bright = photo.point(lambda tone: 255 if tone > WALL_TONE else 0)
    wall = ImageChops.multiply(edge, bright)
    wall.paste(0, (0, HAIR_BOTTOM, *wall.size))
    mask.paste(0, mask=wall)


def render(source: Path, columns: int, gamma: float) -> str:
    photo = ImageOps.exif_transpose(Image.open(source)).convert("L")

    mask = Image.new("L", photo.size, 0)
    ImageDraw.Draw(mask).polygon(SILHOUETTE, fill=255)
    cut_wall_from_hair(photo, mask)

    # Stretch contrast using only the person's pixels, then sharpen so that thin
    # features such as the glasses frames survive downsampling.
    photo = ImageOps.autocontrast(photo, cutoff=1, mask=mask)
    photo = photo.filter(ImageFilter.UnsharpMask(radius=6, percent=160))

    photo.paste(photo.crop(GLASSES).filter(ImageFilter.MinFilter(5)), GLASSES)

    photo = photo.crop(CROP)
    mask = mask.crop(CROP)
    rows = round(columns * photo.height / photo.width * CELL_ASPECT)
    size = (columns, rows)
    tones = photo.resize(size, Image.Resampling.LANCZOS).load()
    inside = mask.resize(size, Image.Resampling.BOX).load()

    top = len(RAMP) - 1
    lines = []
    for y in range(rows):
        source_y = CROP[1] + (y + 0.5) * photo.height / rows
        dim = SHIRT_DIM if source_y > SHIRT_TOP else 1
        line = ""
        for x in range(columns):
            if inside[x, y] < 128:
                line += " "
                continue
            tone = (tones[x, y] / 255) ** gamma * dim
            line += RAMP[FLOOR + round(tone * (top - FLOOR))]
        lines.append(line)

    # Every line keeps the full width; the page relies on that to size the text.
    return "\n".join(lines) + "\n"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--source", type=Path, default=SOURCE)
    parser.add_argument("--output", type=Path, default=OUTPUT)
    parser.add_argument("--columns", type=int, default=120)
    parser.add_argument("--gamma", type=float, default=1.25)
    args = parser.parse_args()

    art = render(args.source, args.columns, args.gamma)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(art, encoding="ascii")
    print(f"Wrote {args.output}")


if __name__ == "__main__":
    main()
