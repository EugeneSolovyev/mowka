export type ReadingWord = {
  id: string;
  ru: string;
  pl: string;
  image: string;
  alternatives: string[];
};

export type Tile = { id: number; letter: string };
export type BuildState = {
  tiles: Tile[];
  selected: number[];
  attempts: number;
  revealed: boolean;
  feedback: 'none' | 'retry' | 'correct';
};

export function createBuild(
  word: string,
  extra = false,
  random: () => number = Math.random
): BuildState {
  const tiles = [...word, ...(extra ? ['М', 'А'] : [])].map((letter, id) => ({
    id,
    letter,
  }));
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  if (
    tiles
      .slice(0, word.length)
      .map(tile => tile.letter)
      .join('') === word
  ) {
    const different = tiles.findIndex(tile => tile.letter !== tiles[0].letter);
    if (different > 0)
      [tiles[0], tiles[different]] = [tiles[different], tiles[0]];
  }
  return {
    tiles,
    selected: [],
    attempts: 0,
    revealed: false,
    feedback: 'none',
  };
}

export function builtWord(state: BuildState): string {
  return state.selected
    .map(id => state.tiles.find(tile => tile.id === id)!.letter)
    .join('');
}

export function checkBuild(state: BuildState, target: string): BuildState {
  if (state.selected.length !== target.length || state.feedback === 'correct')
    return state;
  return {
    ...state,
    attempts: state.attempts + 1,
    feedback: builtWord(state) === target ? 'correct' : 'retry',
  };
}

export function firstMismatch(
  state: BuildState,
  target: string
): number | undefined {
  const index = [...builtWord(state)].findIndex(
    (letter, i) => letter !== target[i]
  );
  return index < 0 ? undefined : index;
}
