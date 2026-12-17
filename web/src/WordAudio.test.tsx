// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WordAudio from './WordAudio';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it('plays the recording on request', async () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
  const user = userEvent.setup();
  const { container } = render(<WordAudio src="/assets/audio/catalog/word-01.mp3" />);
  expect(container.querySelector('audio')?.getAttribute('src')).toBe('/assets/audio/catalog/word-01.mp3');
  expect(play).not.toHaveBeenCalled();
  await user.click(screen.getByRole('button', { name: 'Posłuchaj wymowy' }));
  expect(play).toHaveBeenCalledOnce();
});

it('offers a retry when playback fails', async () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockRejectedValue(new Error('Unavailable'));
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
  const user = userEvent.setup();
  render(<WordAudio src="/missing.mp3" />);
  await user.click(screen.getByRole('button', { name: 'Posłuchaj wymowy' }));
  expect(screen.getByRole('status').textContent).toContain('Spróbuj ponownie');
});
