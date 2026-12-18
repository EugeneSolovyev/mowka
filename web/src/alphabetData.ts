import entries from './alphabet.json';

export const alphabet = entries;
const STORAGE_KEY = 'mowka:listened-letters';

export function findLetter(letter: string) {
  return alphabet.find(entry => entry.letter === letter.toUpperCase());
}

export function alphabetAudio(letter: string, kind: 'letter' | 'example') {
  const index = alphabet.findIndex(
    entry => entry.letter === letter.toUpperCase()
  );
  if (index < 0) throw new Error('Unknown alphabet letter');
  if (kind === 'example') return alphabet[index].exampleAudio;
  return (
    '/assets/audio/alphabet/' +
    kind +
    '-' +
    String(index + 1).padStart(2, '0') +
    '.mp3'
  );
}

export function readListenedLetters(): string[] {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '[]'
    );
    return Array.isArray(value)
      ? [
          ...new Set(
            value.filter(
              (letter): letter is string =>
                typeof letter === 'string' &&
                !!findLetter(letter) &&
                letter === letter.toUpperCase()
            )
          ),
        ]
      : [];
  } catch {
    return [];
  }
}

export function saveListenedLetters(letters: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(letters));
  } catch {
    // The alphabet remains usable without local storage.
  }
}
