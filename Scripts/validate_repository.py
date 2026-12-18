#!/usr/bin/env python3
"""Dependency-free structural validation for the foundation repository."""

from __future__ import annotations

import json
import re
import sys
import unicodedata
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ID_PATTERN = re.compile(r"^[a-z0-9._-]+$")


def fail(message: str) -> None:
    print(f"ERROR: {message}", file=sys.stderr)
    raise SystemExit(1)


def validate_content_pack(path: Path) -> None:
    data = json.loads(path.read_text(encoding="utf-8"))
    if data.get("schemaVersion") != 1:
        fail(f"{path}: unsupported schemaVersion")

    seen: set[str] = set()
    item_ids: set[str] = set()
    for item in data.get("items", []):
        item_id = item.get("id", "")
        if not ID_PATTERN.fullmatch(item_id):
            fail(f"{path}: invalid item ID {item_id!r}")
        if item_id in seen:
            fail(f"{path}: duplicate ID {item_id}")
        seen.add(item_id)
        item_ids.add(item_id)
        for field in ("russian", "polishMeaning"):
            value = item.get(field, "")
            if not value:
                fail(f"{path}: {item_id} missing {field}")
            if unicodedata.normalize("NFC", value) != value:
                fail(f"{path}: {item_id}.{field} is not NFC")

    for exercise in data.get("exercises", []):
        exercise_id = exercise.get("id", "")
        if not ID_PATTERN.fullmatch(exercise_id):
            fail(f"{path}: invalid exercise ID {exercise_id!r}")
        if exercise_id in seen:
            fail(f"{path}: duplicate ID {exercise_id}")
        seen.add(exercise_id)
        missing = set(exercise.get("learningItemIDs", [])) - item_ids
        if missing:
            fail(f"{path}: {exercise_id} has missing item refs {sorted(missing)}")


def validate_required_files() -> None:
    required = [
        "AGENTS.md",
        "README.md",
        "docs/product-spec.md",
        "docs/audio-strategy.md",
        "requirements/requirements.yaml",
        "Content/schema/content-pack.schema.json",
        "Harness/Scenarios/first_session_success.yaml",
    ]
    for relative in required:
        if not (ROOT / relative).is_file():
            fail(f"missing required file: {relative}")



def validate_web_catalog() -> None:
    catalog = json.loads((ROOT / "web/src/catalog.json").read_text(encoding="utf-8"))
    syllables = json.loads((ROOT / "web/src/catalogSyllables.json").read_text(encoding="utf-8"))
    if len(catalog) != 100:
        fail("web catalog must contain 100 words")
    seen = set()
    for word in catalog:
        word_id = word.get("id", "")
        if not re.fullmatch(r"word-\d{2,3}", word_id) or word_id in seen:
            fail(f"invalid or duplicate web word ID: {word_id}")
        seen.add(word_id)
        if not re.fullmatch(r"[А-ЯЁ]+", word.get("ru", "")) or not word.get("pl"):
            fail(f"invalid web word: {word_id}")
        if "".join(syllables.get(word_id, [])) != word["ru"]:
            fail(f"invalid syllable division: {word_id}")
        for asset in (f"engravings-v2/{word_id}.webp", f"audio/catalog/{word_id}.mp3"):
            path = ROOT / "web/public/assets" / asset
            if not path.is_file() or path.stat().st_size < 1000:
                fail(f"missing or empty web asset: {asset}")
    if set(syllables) != seen:
        fail("syllable IDs differ from web catalog")
    for scene in ("home", "city"):
        asset = ROOT / f"web/public/assets/scenes/scene-{scene}-v2.webp"
        if not asset.is_file() or asset.stat().st_size < 1000:
            fail(f"missing scene illustration: {asset}")


def main() -> None:
    validate_required_files()
    validate_web_catalog()
    for path in sorted((ROOT / "Content/fixtures").glob("*.json")):
        validate_content_pack(path)
    print("Repository structure and content fixtures are valid.")


if __name__ == "__main__":
    main()

