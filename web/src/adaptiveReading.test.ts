import { describe, expect, it } from 'vitest';
import {
  appendSession,
  letterMap,
  readingGroups,
  recommendLevel,
  repeatedPair,
} from './adaptiveReading';
import {
  builtWord,
  checkBuild,
  createBuild,
  firstMismatch,
} from './readingSession';

describe('adaptive reading', () => {
  it('respects self assessment and diagnostic results', () => {
    expect(recommendLevel(2, [true, false])).toBe(1);
    expect(recommendLevel(0, [true, true])).toBe(0);
    expect(recommendLevel(2, [true, true])).toBe(2);
  });
  it('uses unique content and valid answer options', () => {
    for (const group of readingGroups) {
      const words = [...group.words, group.transfer];
      expect(new Set(words.map(w => w.id)).size).toBe(words.length);
      for (const word of words) expect(word.alternatives).toContain(word.pl);
    }
  });
  it('locates the first assembly mismatch', () => {
    const state = createBuild('КОТ', false, () => 0);
    const wrong = { ...state, selected: [2, 1, 0] };
    expect(builtWord(wrong)).toBe('ТОК');
    expect(firstMismatch(wrong, 'КОТ')).toBe(0);
    expect(checkBuild(wrong, 'КОТ').feedback).toBe('retry');
  });
  it('does not append the same session twice', () => {
    const empty = { version: 1 as const, sessions: [] };
    const session = { id: 'test', level: 0, results: [] };
    const once = appendSession(empty, session);
    expect(appendSession(once, session)).toBe(once);
  });
  it('offers comparison for repeated pairs only in relevant words', () => {
    expect(repeatedPair(['КТ', 'КТ'], 'КОТ')).toBe('КТ');
    expect(repeatedPair(['КТ', 'КТ'], 'МАМА')).toBeUndefined();
    expect(repeatedPair(['КТ'], 'КОТ')).toBeUndefined();
  });
  it('counts distinct unassisted words in the letter map', () => {
    const result = {
      id: 'word-02',
      correct: true,
      hinted: false,
      mistakes: 0,
      skipped: false,
    };
    expect(
      letterMap([
        result,
        result,
        { ...result, id: 'word-01', hinted: true },
        { ...result, id: 'word-04', evidence: 'assembly' },
      ])
    ).toEqual([
      { letter: 'А', words: 1 },
      { letter: 'М', words: 1 },
    ]);
  });
});
