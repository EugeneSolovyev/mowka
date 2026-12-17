# Mówka — agent instructions

## Product intent

Build a calm learning application that helps Polish-speaking adults learn Russian from pre-A1. The current hypothesis test is a React web prototype; the Swift/iOS foundation remains in the repository. The first target learner does not know Cyrillic and feels uncomfortable speaking foreign languages. The app must create early, private success without streak pressure.

The canonical product requirements are in `docs/product-spec.md`. If implementation and the specification disagree, stop and resolve the requirement explicitly instead of silently inventing behavior.

## Non-negotiable principles

- UI language in MVP: Polish (`pl-PL`). Target language: Russian (`ru`).
- Current web prototype: React, TypeScript, Vite. Planned native client: iOS 17, Swift 6 and SwiftUI.
- Cyrillic is introduced through meaningful words, never as a blocking alphabet exam.
- Voice exercises always have a non-voice fallback.
- ASR uncertainty is a technical outcome, never a learner failure.
- No lost streaks, lives, public leagues, guilt, urgency, or punitive red states.
- Core lesson planning, mastery and rewards are deterministic domain logic.
- AI may phrase constrained feedback but must not modify mastery or curriculum.
- Raw voice is not stored by default and must never enter analytics.
- UI must support VoiceOver, Dynamic Type, Reduce Motion and WCAG AA contrast.
- Visual direction: editorial neo-brutalism, cold light surface, black typography, original monochrome halftone illustrations. Do not copy reference artwork or layouts.

## Architecture boundaries

- Domain packages must not import SwiftUI, networking, AVFoundation, Speech, or a concrete database.
- External behavior goes behind protocols: clock, random source, content, audio, speech evaluation, progress, analytics and network.
- Every random decision must use the injected seeded random source.
- Every time decision must use the injected clock.
- Content IDs are stable and never derived from localized display text.
- Progress operations are append-only and idempotent by operation ID.
- Feature flag snapshots are fixed for the duration of a learning session.

## Delivery rules

For every feature:

1. Link it to one or more IDs in `requirements/requirements.yaml`.
2. Add or update a deterministic fixture.
3. Implement domain tests before or with UI code.
4. Cover the happy path and the primary recovery path.
5. Add Polish strings and accessibility labels.
6. Define offline, analytics and privacy behavior.
7. Update traceability before declaring completion.

Do not mark a MUST requirement complete unless its referenced test exists and passes.

## Content rules

- Russian must be natural and reviewed; Polish explanations must be idiomatic and concise.
- Store stress-marked Russian separately from normal display text.
- Polish-oriented scaffolding uses `ch`, `sz`, `cz`, etc.; do not default to English transliteration.
- Mixed Latin/Cyrillic text is invalid unless the exercise explicitly allows it.
- New words appear in at least two contexts.
- Individual letter sounds require curated or human-recorded audio; do not rely on arbitrary TTS pronunciation of letter names.

## Test harness

The application must be launchable with fixed fixture, seed, date, speech result and network state. Required test doubles include `FixedClock`, `SeededRandomSource`, `ScriptedSpeechEvaluator`, `RecordingAudioPlayer`, `InMemoryProgressRepository`, `StubContentRepository`, `ControllableNetworkClient` and `EventRecorderAnalytics`.

Never call production ASR, analytics or network services from automated tests.

## Repository conventions

- Product and technical documentation: `docs/`.
- Machine-readable requirements: `requirements/`.
- Versioned learning content and fixtures: `Content/`.
- Reusable Swift modules: `Packages/`.
- Scenario definitions and golden evaluation data: `Harness/`.
- Validation and CI utilities: `Scripts/`.

Keep changes small, traceable and reversible. Do not add a dependency when a small protocol and standard framework are sufficient.


## AI development harness

Read `ai/README.md` for the project workflow, `ai/context/` for the current state, and the relevant `ai/standards/` before changing behavior. `ai/` governs development work; `Harness/` defines reproducible learning scenarios. The web prototype is a hypothesis test and does not imply completion of the full iOS requirements.
