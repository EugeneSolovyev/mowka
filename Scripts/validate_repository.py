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


def main() -> None:
    validate_required_files()
    for path in sorted((ROOT / "Content/fixtures").glob("*.json")):
        validate_content_pack(path)
    print("Repository structure and content fixtures are valid.")


if __name__ == "__main__":
    main()

