"""Generate curated Russian letter names with Milena on macOS."""
import json
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "web/src/alphabet.json"
OUTPUT = ROOT / "web/public/assets/audio/alphabet"


def main():
    entries = json.loads(DATA.read_text(encoding="utf-8"))
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=OUTPUT) as directory:
        audio = Path(directory) / "letter.aiff"
        encoded = Path(directory) / "letter.mp3"
        for index, entry in enumerate(entries, 1):
            command = ["say", "-v", "Milena", "-r", "145", "-o", str(audio)]
            try:
                subprocess.run(command + [entry["name"]], check=True, timeout=12)
            except subprocess.TimeoutExpired:
                subprocess.run(command + [entry["name"] + "."], check=True, timeout=12)
            subprocess.run(
                ["ffmpeg", "-v", "error", "-y", "-i", str(audio), "-af",
                 "adelay=120,apad=pad_dur=0.2", "-codec:a", "libmp3lame", "-b:a", "64k",
                 str(encoded)],
                check=True,
            )
            if encoded.stat().st_size < 1000:
                raise RuntimeError(f"Empty recording for {entry['letter']}")
            encoded.replace(OUTPUT / f"letter-{index:02}.mp3")


if __name__ == "__main__":
    main()
