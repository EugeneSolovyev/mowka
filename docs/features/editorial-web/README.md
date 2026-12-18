# Editorial web prototype

## Goal

Unify the Polish-language web prototype around a calm editorial visual language and let learners choose lessons, games and reference material independently. The approved direction uses a cool light surface, bold sans-serif type, thin outlines, rounded cards, terracotta actions and original monochrome engravings. The first 50 illustrations include gentle visual jokes.

## Acceptance

- ONB-001: a local, account-free profile records goal and starting level.
- CYR-005: the first session remains available and reading practice uses meaningful words.
- PP-006: the dashboard shows accumulated progress without streaks or penalties.
- NFR-003: controls have accessible names, keyboard focus and reduced-motion support.

## Behavior

The four destinations are Pulpit, Lekcje, Gry and Biblioteka. Dashboard cards can be hidden and reordered. The library sorts 100 stable word IDs by length, with a large engraving and a horizontal thumbnail strip. It also contains alphabet, rules, phrases and the learner's collection.

A word unlocks after successful unassisted recognition in both listening and reading. A later-day reading success after unlocking marks it as reviewed. Speaking is private self-practice and does not award recognition evidence. A search round revisits words and offers optional syllable help. Home and city use complete engraved illustrations with coordinate-based hit areas. The illustration itself supplies the objects, with no separately positioned sprites. Local progress survives reloads when browser storage is available.

## Boundaries

All data stays in browser local storage. Audio and images are bundled for offline use after the app is available locally. No microphone, analytics, account, speech evaluation or network service is used. The existing iOS specification and MUST statuses remain unchanged. The illustrations are generated originals and the synthetic Russian audio and syllable divisions still need native-language review. The web prototype does not implement the full iOS curriculum.

## Reproduction

Run `npm run check` in `web/` and `python3 Scripts/validate_repository.py` from the repository root. Tests use fixed dates for unlocking and review. To regenerate the art crops, install ImageMagick and run `python3 Scripts/crop_engravings.py`. Audio generation requires macOS Milena and ffmpeg.
