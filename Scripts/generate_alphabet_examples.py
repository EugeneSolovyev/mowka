"""Regenerate example words on macOS with Milena and ffmpeg."""
import json
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "web/src/alphabet.json"
OUTPUT = ROOT / "web/public/assets/audio/alphabet"


def main():
    examples = json.loads(DATA.read_text(encoding="utf-8"))
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as directory:
        audio = Path(directory) / "word.aiff"
        for entry in examples:
            if not entry["exampleAudio"].startswith("/assets/audio/alphabet/"):
                continue
            command = ["say", "-v", "Milena", "-r", "150", "-o", str(audio)]
            try:
                subprocess.run(command + [entry["example"]], check=True, timeout=12)
            except subprocess.TimeoutExpired:
                subprocess.run(command + [entry["example"] + "."], check=True, timeout=12)
            subprocess.run(
                ["ffmpeg", "-v", "error", "-y", "-i", str(audio), "-af",
                 "adelay=120,apad=pad_dur=0.2", "-codec:a", "libmp3lame", "-b:a", "64k",
                 str(OUTPUT / Path(entry["exampleAudio"]).name)],
                check=True,
            )


if __name__ == "__main__":
    main()
