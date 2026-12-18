"""Generate optional syllable clips on macOS with Milena and ffmpeg."""
import json
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "web/src/searchSyllables.json"
OUTPUT = ROOT / "web/public/assets/audio/syllables"


def main():
    words = json.loads(DATA.read_text(encoding="utf-8"))
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as directory:
        source = Path(directory) / "syllable.aiff"
        for word_id, parts in words.items():
            for index, part in enumerate(parts):
                subprocess.run(
                    ["say", "-v", "Milena", "-r", "135", "-o", str(source), part.lower()],
                    check=True,
                )
                target = OUTPUT / f"{word_id}-{index}.mp3"
                subprocess.run(
                    ["ffmpeg", "-v", "error", "-y", "-i", str(source), "-af",
                     "asetpts=N/SR/TB,adelay=120,apad=pad_dur=0.2", "-codec:a", "libmp3lame",
                     "-b:a", "64k", str(target)],
                    check=True,
                )
                if target.stat().st_size < 4000:
                    raise RuntimeError(f"Empty syllable recording: {target}")


if __name__ == "__main__":
    main()
