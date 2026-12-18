import { describe, expect, it } from 'vitest';
import { builtWord, checkBuild, createBuild } from './readingSession';

describe('word assembly', () => {
  it('keeps duplicate letters independently selectable and checks order', () => {
    const state = createBuild('МАМА', true, () => 0);
    expect(new Set(state.tiles.map(tile => tile.id)).size).toBe(6);
    const available = [...state.tiles];
    const selected = [...'МАМА'].map(letter => {
      const index = available.findIndex(tile => tile.letter === letter);
      return available.splice(index, 1)[0].id;
    });
    const assembled = { ...state, selected };
    expect(builtWord(assembled)).toBe('МАМА');
    expect(checkBuild(assembled, 'МАМА').feedback).toBe('correct');
    expect(
      checkBuild({ ...state, selected: [...selected].reverse() }, 'МАМА')
        .feedback
    ).toBe('retry');
  });
});
