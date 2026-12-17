# Audio strategy

## Decision

Use a hybrid pipeline:

- system or high-quality TTS for development, previews and dynamic low-risk copy;
- curated native-speaker recordings for letter sounds, phonetic contrasts, core words and production learning phrases;
- deterministic mocks in all automated tests.

Do not scrape or reuse arbitrary audio from the internet. Every production asset needs explicit provenance and usage rights.

## Why

TTS makes iteration fast, but isolated phonemes, stress and slow educational speech can be misleading. A Cyrillic learner needs the sound `/р/`, not merely the Russian letter name `эр`. Core pronunciation therefore requires human review and, where needed, human recording.

## Asset variants

```text
audio/{content-id}/normal.m4a
audio/{content-id}/slow.m4a
audio/{content-id}/phoneme.m4a   # only where pedagogically valid
```

Each manifest entry stores asset ID, speaker ID, locale, speed, source type, license/provenance, checksum, duration and review status.

## Prototype adapter

The iOS prototype may use `AVSpeechSynthesizer` behind `AudioPlaying`. No feature may call it directly. This lets production replace TTS with packaged or downloaded recordings without changing feature code.

## Recording checklist

- native Russian speaker and language editor approve stress and naturalness;
- consistent microphone, distance and room;
- normal and deliberately slow versions are recorded separately;
- loudness is normalized consistently;
- leading and trailing silence is trimmed without cutting consonants;
- export to AAC/M4A suitable for iOS;
- human listening check before manifest publication.

## Privacy

Learning audio contains no user data. User recordings are not retained by default. Automated tests use silent fixture data and scripted evaluation results.

