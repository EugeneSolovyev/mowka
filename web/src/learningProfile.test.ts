import { describe, expect, it } from 'vitest';
import {
  completeActivity,
  emptyProfile,
  recordEvidence,
  unlocked,
} from './learningProfile';

describe('learning evidence', () => {
  it('unlocks an illustration after both skills and requires a later review for mastery', () => {
    const initial = emptyProfile();
    const audio = recordEvidence(initial, 'word-01', 'audio', '2026-12-18');
    expect(unlocked(audio)).toEqual([]);
    const reading = recordEvidence(audio, 'word-01', 'reading', '2026-12-18');
    expect(unlocked(reading)).toEqual(['word-01']);
    expect(reading.evidence['word-01'].reviewed).toBeFalsy();
    const later = recordEvidence(reading, 'word-01', 'reading', '2026-12-19');
    expect(later.evidence['word-01'].reviewed).toBe(true);
    expect(initial.evidence).toEqual({});
  });

  it('ignores unknown words and self-reported speaking, and deduplicates activities', () => {
    const profile = emptyProfile();
    expect(recordEvidence(profile, 'missing', 'audio', '2026-12-18')).toBe(
      profile
    );
    expect(recordEvidence(profile, 'word-01', 'speaking', '2026-12-18')).toBe(
      profile
    );
    const completed = completeActivity(profile, 'first');
    expect(completeActivity(completed, 'first')).toBe(completed);
  });
});
