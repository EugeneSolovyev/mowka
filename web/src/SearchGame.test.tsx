// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchGame from './SearchGame';
import { sceneAudio, sceneWord, searchScenes, syllables } from './searchScenes';

beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('has four valid words and syllables in each scene', () => {
  for (const scene of searchScenes) {
    expect(new Set(scene.round.words).size).toBe(4);
    for (const id of scene.round.words) {
      expect(scene.objects.some(object => object.wordId === id)).toBe(true);
      expect(syllables[id].join('')).toBe(sceneWord(id).ru);
      expect(sceneAudio(id)).toMatch(/word-\d+\.mp3$/);
    }
    for (const { box, wordId } of scene.objects) {
      expect(sceneWord(wordId).ru).toBeTruthy();
      const [x, y, width, height] = box;
      expect(x >= 0 && y >= 0 && x + width <= 900 && y + height <= 600).toBe(
        true
      );
    }
  }
});

it('starts immediately, offers help, revisits a word and completes the round', async () => {
  const user = userEvent.setup();
  render(<SearchGame />);
  expect(screen.getByRole('button', { name: 'Posłuchaj słowa' })).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Podpowiedź' }));
  expect(screen.getByText('КОТ')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'pies' }));
  expect(screen.getByRole('status').textContent).toContain('Poszukaj');
  await user.click(screen.getByRole('button', { name: 'kot' }));
  expect(screen.getByRole('status').textContent).toContain('КОТ');
  await user.click(screen.getByRole('button', { name: 'książka' }));
  expect(screen.getAllByText('КОТ').length).toBeGreaterThan(0);
  await user.click(screen.getByRole('button', { name: 'kot — znalezione' }));
  await user.click(screen.getByRole('button', { name: 'lampa' }));
  expect(screen.getByText(/POWTÓRKA/)).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'kot — znalezione' }));
  await user.click(screen.getByRole('button', { name: 'jabłko' }));
  await user.click(
    screen.getByRole('button', { name: 'książka — znalezione' })
  );
  await user.click(screen.getByRole('button', { name: 'jabłko — znalezione' }));
  expect(screen.getByText('Kot czyta gazetę!')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Posłuchaj sylab' }));
  expect(screen.getByRole('button', { name: /Sylaba 1: ЯБ/ })).toBeTruthy();
});

it('preserves round progress when exploring and supports zoom and scene switching', async () => {
  const user = userEvent.setup();
  const close = vi.fn();
  render(<SearchGame onClose={close} />);
  await user.click(screen.getByRole('button', { name: 'kot' }));
  await user.click(screen.getByRole('button', { name: 'Odkrywaj' }));
  await user.click(screen.getByRole('button', { name: 'pies' }));
  await user.click(screen.getByRole('button', { name: 'Runda' }));
  expect(screen.getByText(/ZADANIE · 2/)).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Powiększ obraz' }));
  expect(screen.getByRole('button', { name: 'Zmniejsz obraz' })).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Miasto' }));
  expect(screen.getByText(/ZADANIE · 1/)).toBeTruthy();
  await user.click(screen.getByRole('button', { name: /Wróć/ }));
  expect(close).toHaveBeenCalledOnce();
});

it('uses a single scene image with transparent, bounded hit areas', async () => {
  const user = userEvent.setup();
  const { container } = render(<SearchGame />);
  expect(container.querySelector('.scene-art')?.getAttribute('src')).toBe(
    searchScenes[0].image
  );
  expect(container.querySelectorAll('.search-object img')).toHaveLength(0);
  await user.click(screen.getByRole('button', { name: 'Miasto' }));
  expect(container.querySelector('.scene-art')?.getAttribute('src')).toBe(
    searchScenes[1].image
  );
  for (const scene of searchScenes) {
    expect(new Set(scene.objects.map(item => item.wordId)).size).toBe(
      scene.objects.length
    );
    for (const item of scene.objects) {
      if (!('polygon' in item)) continue;
      const [x, y, width, height] = item.box;
      for (const [px, py] of item.polygon ?? []) {
        expect(px >= x && px <= x + width && py >= y && py <= y + height).toBe(
          true
        );
      }
    }
  }
});
