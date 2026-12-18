"""Extract transparent assets from the editorial engraving contact sheets."""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]
SHEETS = ROOT / "Content/illustrations"
OUTPUT = ROOT / "web/public/assets/engravings-v2"
WIDTH, HEIGHT = 1536, 1024


def boundaries(counts, divisions, radius):
    """Find the quietest ink gap near each nominal cell boundary."""
    size = len(counts)
    result = [0]
    for i in range(1, divisions):
        expected = round(i * size / divisions)
        cut = min(
            range(expected - radius, expected + radius + 1),
            key=lambda p: sum(counts[p - 2:p + 3]) + abs(p - expected) * 0.2,
        )
        result.append(cut)
    return result + [size]


def extract_sheet(source, rows, targets):
    pixels = subprocess.check_output([
        "magick", str(source), "-colorspace", "gray", "-depth", "8", "gray:-"
    ])
    if len(pixels) != WIDTH * HEIGHT:
        raise ValueError(f"Unexpected sheet size: {source}")
    ink = bytes(1 if value < 180 else 0 for value in pixels)
    row_counts = [sum(ink[y * WIDTH:(y + 1) * WIDTH]) for y in range(HEIGHT)]
    ys = boundaries(row_counts, rows, 75)
    for row in range(rows):
        top, bottom = ys[row:row + 2]
        columns = [sum(ink[y * WIDTH + x] for y in range(top, bottom)) for x in range(WIDTH)]
        xs = boundaries(columns, 5, 75)
        # The bus occupies more than its nominal cell on the playful sheet.
        if source.name == "playful-02.webp" and row == 4:
            xs[4] = min(range(1060, 1161), key=lambda x: sum(columns[x - 2:x + 3]) + abs(x - 1105) * 0.2)
        for column in range(5):
            index = row * 5 + column
            if index >= len(targets):
                continue
            left, right = xs[column:column + 2]
            subprocess.run([
                "magick", str(source), "-crop", f"{right-left}x{bottom-top}+{left}+{top}", "+repage",
                "-colorspace", "gray", "-level", "0%,94%", "-alpha", "copy", "-channel", "A", "-negate",
                "+channel", "-channel", "RGB", "-evaluate", "set", "0", "+channel", "-trim", "+repage",
                "-resize", "390x270", "-gravity", "center", "-background", "none", "-extent", "440x320",
                "-quality", "92", str(targets[index]),
            ], check=True)


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for sheet in range(4):
        source = SHEETS / (f"playful-{sheet + 1:02}.webp" if sheet < 2 else f"engraving-{sheet + 1:02}.webp")
        targets = [OUTPUT / f"word-{sheet * 25 + i + 1:02}.webp" for i in range(25)]
        extract_sheet(source, 5, targets)
    letters = ["Г", "Е", "Ё", "Ж", "И", "Й", "Н", "У", "Ф", "Ш", "Щ", "Ъ", "Э", "Ю"]
    extract_sheet(SHEETS / "alphabet-extra.webp", 3, [
        OUTPUT / f"letter-{ord(letter):x}.webp" for letter in letters
    ])


if __name__ == "__main__":
    main()
