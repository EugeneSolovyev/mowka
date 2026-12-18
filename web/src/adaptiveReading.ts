import catalog from './catalog.json';
import type { ReadingWord } from './readingSession';

function catalogWord(id: string, alternatives: string[]): ReadingWord {
  const entry = catalog.find(word => word.id === id);
  if (!entry || !alternatives.includes(entry.pl))
    throw new Error('Invalid reading content');
  return { ...entry, image: `/assets/engravings-v2/${id}.webp`, alternatives };
}

export const readingGroups = [
  {
    name: 'Pierwsze litery',
    words: [
      catalogWord('word-02', ['kot', 'mama', 'dom']),
      catalogWord('word-01', ['dom', 'kot', 'mama']),
    ],
    transfer: {
      id: 'fixture.word.tom',
      ru: 'ТОМ',
      pl: 'tom',
      image: '',
      alternatives: ['kot', 'tom', 'dom'],
    },
  },
  {
    name: 'Dom',
    words: [
      catalogWord('word-04', ['okno', 'dom', 'kot']),
      catalogWord('word-14', ['dom', 'okno', 'kot']),
    ],
    transfer: {
      id: 'reading.word.dno',
      ru: 'DNO',
      pl: 'dno',
      image: '',
      alternatives: ['dom', 'dno', 'okno'],
    },
  },
  {
    name: 'Przy stole',
    words: [
      catalogWord('word-12', ['krzesło', 'stół', 'dom']),
      catalogWord('word-11', ['krzesło', 'stół', 'dom']),
    ],
    transfer: {
      id: 'reading.word.sto',
      ru: 'СТО',
      pl: 'sto',
      image: '',
      alternatives: ['stół', 'sto', 'krzesło'],
    },
  },
];

export type ReadingResult = {
  id: string;
  correct: boolean;
  hinted: boolean;
  mistakes: number;
  skipped: boolean;
  confusions?: string[];
  evidence?: 'assembly' | 'reading';
};
export type ReadingHistory = {
  version: 1;
  sessions: { id: string; level: number; results: ReadingResult[] }[];
};

export function letterMap(
  results: ReadingResult[]
): { letter: string; words: number }[] {
  const content = readingGroups.flatMap(group => [
    ...group.words,
    group.transfer,
  ]);
  const recognized = new Set(
    results
      .filter(
        r => r.correct && !r.hinted && !r.mistakes && r.evidence !== 'assembly'
      )
      .map(r => r.id)
  );
  const counts = new Map<string, number>();
  for (const word of content) {
    if (!recognized.has(word.id)) continue;
    for (const letter of new Set(word.ru))
      counts.set(letter, (counts.get(letter) ?? 0) + 1);
  }
  return [...counts]
    .sort(([a], [b]) => a.localeCompare(b, 'ru'))
    .map(([letter, words]) => ({ letter, words }));
}

export function recommendLevel(self: number, diagnostic: boolean[]): number {
  const score = diagnostic.filter(Boolean).length;
  return Math.max(0, Math.min(2, Math.min(self, score)));
}

export function repeatedPair(
  pairs: string[],
  word: string
): string | undefined {
  const counts = new Map<string, number>();
  for (const pair of pairs) counts.set(pair, (counts.get(pair) ?? 0) + 1);
  return [...counts].find(
    ([pair, count]) =>
      count >= 2 &&
      pair.length === 2 &&
      [...pair].every(letter => word.includes(letter))
  )?.[0];
}

export function appendSession(
  history: ReadingHistory,
  session: ReadingHistory['sessions'][number]
): ReadingHistory {
  if (history.sessions.some(item => item.id === session.id)) return history;
  return { version: 1, sessions: [...history.sessions, session] };
}

export function readHistory(): ReadingHistory {
  const empty: ReadingHistory = { version: 1, sessions: [] };
  try {
    const value = JSON.parse(
      localStorage.getItem('mowka:reading-history') || 'null'
    );
    if (value?.version !== 1 || !Array.isArray(value.sessions)) return empty;
    return {
      version: 1,
      sessions: value.sessions.filter(
        (s: ReadingHistory['sessions'][number]) =>
          s &&
          typeof s.id === 'string' &&
          Number.isInteger(s.level) &&
          s.level >= 0 &&
          s.level < readingGroups.length &&
          Array.isArray(s.results) &&
          s.results.every(
            r =>
              r &&
              typeof r.id === 'string' &&
              typeof r.correct === 'boolean' &&
              typeof r.hinted === 'boolean' &&
              typeof r.skipped === 'boolean' &&
              Number.isInteger(r.mistakes) &&
              r.mistakes >= 0 &&
              (r.evidence === undefined ||
                r.evidence === 'assembly' ||
                r.evidence === 'reading') &&
              (r.confusions === undefined ||
                (Array.isArray(r.confusions) &&
                  r.confusions.every(
                    pair => typeof pair === 'string' && /^[А-ЯЁ]{2}$/.test(pair)
                  )))
          )
      ),
    };
  } catch {
    return empty;
  }
}

export function saveSession(session: ReadingHistory['sessions'][number]): void {
  try {
    localStorage.setItem(
      'mowka:reading-history',
      JSON.stringify(appendSession(readHistory(), session))
    );
  } catch {
    /* Practice remains available without storage. */
  }
}
