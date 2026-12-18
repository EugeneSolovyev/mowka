"""Generate the three local Russian phrase recordings with macOS Milena and ffmpeg."""
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PHRASES = ["Это мой дом.", "Где кот?", "Хорошая погода."]


def main():
    output = ROOT / "web/public/assets/audio/phrases"
    output.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as directory:
        audio = Path(directory) / "phrase.aiff"
        for index, phrase in enumerate(PHRASES, 1):
            subprocess.run(["say", "-v", "Milena", "-r", "145", "-o", str(audio), phrase], check=True)
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(audio), "-af",
                            "adelay=120,apad=pad_dur=0.2", "-codec:a", "libmp3lame",
                            "-b:a", "64k", str(output / f"phrase-0{index}.mp3")], check=True)


if __name__ == "__main__":
    main()
