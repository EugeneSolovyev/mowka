// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Alphabet from './Alphabet';
import {
  alphabet,
  alphabetAudio,
  findLetter,
  readListenedLetters,
} from './alphabetData';

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('contains all 33 unique letters and examples with matching sounds', () => {
  expect(alphabet.map(entry => entry.letter).join('')).toBe(
    'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'
  );
  for (const entry of alphabet) {
    expect(entry.example.toUpperCase()).toContain(entry.letter);
    expect(entry.image).toMatch(/^\/assets\//);
    expect(alphabetAudio(entry.letter, 'example')).toBe(entry.exampleAudio);
    expect(alphabetAudio(entry.letter, 'letter')).toMatch(/letter-\d\d\.mp3$/);
  }
  expect(findLetter('м')?.example).toBe('мама');
  expect(() => alphabetAudio('?', 'letter')).toThrow();
});

it('selects a letter and remembers actual playback', async () => {
  const user = userEvent.setup();
  const { container, unmount } = render(<Alphabet />);
  await user.click(
    screen.getByRole('button', { name: 'Posłuchaj nazwy litery М' })
  );
  expect(container.querySelector('.alphabet-example')?.textContent).toBe(
    'мама'
  );
  expect(screen.getByText(/Posłuchane litery: 0/)).toBeTruthy();
  const audio = container.querySelector('audio[src$="letter-14.mp3"]')!;
  fireEvent.play(audio);
  expect(screen.getByText(/Posłuchane litery: 1/)).toBeTruthy();
  unmount();
  render(<Alphabet />);
  expect(screen.getByText(/Posłuchane litery: 1/)).toBeTruthy();
  expect(readListenedLetters()).toEqual(['М']);
});

it('explains signs and ignores invalid stored data', async () => {
  localStorage.setItem('mowka:listened-letters', '{');
  expect(readListenedLetters()).toEqual([]);
  const user = userEvent.setup();
  render(<Alphabet />);
  await user.click(
    screen.getByRole('button', { name: 'Posłuchaj nazwy litery Ь' })
  );
  expect(screen.getByText(/Znak miękki nie ma własnego dźwięku/)).toBeTruthy();
  expect(screen.getByText('drzwi')).toBeTruthy();
});
