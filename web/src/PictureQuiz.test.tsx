// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PictureQuiz from './PictureQuiz';
import catalog from './catalog.json';

afterEach(cleanup);
it('retries safely and completes a picture round', async () => {
  const user = userEvent.setup();
  const complete = vi.fn();
  const words = [...catalog].sort(
    (a, b) => a.ru.length - b.ru.length || a.id.localeCompare(b.id)
  );
  render(<PictureQuiz speed={1} onClose={vi.fn()} onComplete={complete} />);
  await user.click(screen.getByRole('button', { name: words[1].ru }));
  expect(screen.getByRole('status').textContent).toContain('Spróbuj');
  for (let i = 0; i < 5; i++) {
    await user.click(screen.getByRole('button', { name: words[i].ru }));
    await user.click(screen.getByRole('button', { name: 'Następne' }));
  }
  expect(complete).toHaveBeenCalledOnce();
  await user.click(screen.getByRole('button', { name: 'Następny zestaw' }));
  expect(
    screen.getByRole('img', { name: 'Ilustracja: ' + words[5].pl })
  ).toBeTruthy();
});
