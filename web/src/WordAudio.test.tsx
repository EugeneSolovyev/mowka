// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WordAudio from './WordAudio';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('plays the recording on request', async () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
  const user = userEvent.setup();
  const { container } = render(
    <WordAudio src="/assets/audio/catalog/word-01.mp3" />
  );
  expect(container.querySelector('audio')?.getAttribute('src')).toBe(
    '/assets/audio/catalog/word-01.mp3'
  );
  expect(play).not.toHaveBeenCalled();
  await user.click(screen.getByRole('button', { name: 'Posłuchaj wymowy' }));
  expect(play).toHaveBeenCalledOnce();
});

it('offers a retry when playback fails', async () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockRejectedValue(
    new Error('Unavailable')
  );
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
  const user = userEvent.setup();
  render(<WordAudio src="/missing.mp3" />);
  await user.click(screen.getByRole('button', { name: 'Posłuchaj wymowy' }));
  expect(screen.getByRole('status').textContent).toContain('Spróbuj ponownie');
});

it('updates playback controls and resets the recording when it ends', async () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  const pause = vi
    .spyOn(HTMLMediaElement.prototype, 'pause')
    .mockImplementation(() => {});
  vi.spyOn(HTMLMediaElement.prototype, 'paused', 'get').mockReturnValue(false);
  const user = userEvent.setup();
  const { container } = render(<WordAudio src="/word.mp3" speed={0.75} />);
  const audio = container.querySelector('audio')!;
  fireEvent.loadedMetadata(audio);
  expect(audio.playbackRate).toBe(0.75);
  fireEvent.play(audio);
  audio.currentTime = 1;
  await user.click(screen.getByRole('button', { name: 'Zatrzymaj wymowę' }));
  expect(pause).toHaveBeenCalled();
  expect(audio.currentTime).toBe(0);
  fireEvent.play(audio);
  audio.currentTime = 1;
  fireEvent.ended(audio);
  expect(audio.currentTime).toBe(0);
  expect(screen.getByRole('button', { name: 'Posłuchaj wymowy' })).toBeTruthy();
});

it('reports a media loading error', () => {
  const { container } = render(<WordAudio src="/missing.mp3" />);
  fireEvent.error(container.querySelector('audio')!);
  expect(screen.getByRole('status')).toBeTruthy();
});
