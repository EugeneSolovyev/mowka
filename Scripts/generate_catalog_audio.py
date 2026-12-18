"""Regenerate catalog MP3s on macOS with the Milena voice and ffmpeg installed."""
import json
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "web/src/catalog.json"
OUTPUT = ROOT / "web/public/assets/audio/catalog"


def main():
    words = json.loads(CATALOG.read_text(encoding="utf-8"))
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as directory:
        audio = Path(directory) / "word.aiff"
        for word in words:
            target = OUTPUT / f'{word["id"]}.mp3'
            if target.exists() and target.stat().st_size >= 1000:
                continue
            subprocess.run(
                ["say", "-v", "Milena", "-r", "150", "-o", str(audio), word.get("stress", word["ru"]).lower()],
                check=True,
            )
            subprocess.run(
                ["ffmpeg", "-v", "error", "-y", "-i", str(audio), "-af",
                 "adelay=120,apad=pad_dur=0.2", "-codec:a", "libmp3lame", "-b:a", "64k", str(target)],
                check=True,
            )
            if target.stat().st_size < 1000:
                raise RuntimeError(f"Empty audio for {word['id']}")


if __name__ == "__main__":
    main()
