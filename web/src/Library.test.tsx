// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Library from './Library';
import { emptyProfile, recordEvidence } from './learningProfile';

afterEach(cleanup);
it('shows unlocked illustrations and browses the reference sections', async () => {
  const user = userEvent.setup();
  let profile = recordEvidence(
    emptyProfile(),
    'word-01',
    'audio',
    '2026-12-18'
  );
  profile = recordEvidence(profile, 'word-01', 'reading', '2026-12-18');
  render(<Library speed={1} profile={profile} initial="Kolekcja" />);
  expect(screen.getByText('1 / 1')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Zasady' }));
  expect(screen.getByRole('heading', { name: 'Akcent' })).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Zwroty' }));
  expect(screen.getByText('Это мой дом.')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Alfabet' }));
  expect(
    screen.getByRole('heading', { name: /Rosyjski alfabet/ })
  ).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Słowa' }));
  expect(screen.getByText('1 / 100')).toBeTruthy();
});
