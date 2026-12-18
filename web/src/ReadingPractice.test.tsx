// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReadingPractice from './ReadingPractice';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('supports assembly, hints, skipping and transfer', async () => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  const user = userEvent.setup();
  localStorage.clear();
  render(<ReadingPractice onClose={() => {}} />);
  await user.click(
    screen.getByRole('button', { name: /Sprawdź punkt startu/ })
  );
  await user.click(screen.getByRole('button', { name: 'Nie wiem' }));
  await user.click(screen.getByRole('button', { name: 'Nie wiem' }));
  await user.click(screen.getByRole('button', { name: /Zacznij ćwiczenie/ }));
  expect(screen.queryByText('МАМА')).toBeNull();
  expect(
    document.querySelector('.practice-picture img')?.getAttribute('src')
  ).toContain('word-02');
  await user.click(screen.getByRole('button', { name: 'Podpowiedź' }));
  expect(screen.getByText('М', { selector: 'span[lang="ru"]' })).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Trudniej' }));
  expect(screen.getAllByRole('button', { pressed: false }).length).toBe(6);
  for (const letter of 'МАМА') {
    const tile = screen.getAllByRole('button', {
      name: letter,
      pressed: false,
    })[0];
    await user.click(tile);
  }
  expect(screen.getByText(/Dobrze!/)).toBeTruthy();
  expect(screen.queryByRole('button', { name: /Sprawdź czytanie/ })).toBeNull();
  await user.click(screen.getByRole('button', { name: /Dalej/ }));
  await user.click(screen.getByRole('button', { name: 'Pomiń' }));
  expect(screen.getByText('ТОМ')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'tom' }));
  await user.click(screen.getByRole('button', { name: /Dalej/ }));
  expect(screen.getByText('Z podpowiedzią')).toBeTruthy();
  expect(screen.getByText('Pominięte')).toBeTruthy();
  expect(
    JSON.parse(localStorage.getItem('mowka:reading-history')!).sessions
  ).toHaveLength(1);
});

it('keeps the picture visible and lets the learner recover from a wrong order', async () => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  const user = userEvent.setup();
  render(<ReadingPractice onClose={() => {}} />);
  await user.click(
    screen.getByRole('button', { name: /Sprawdź punkt startu/ })
  );
  await user.click(screen.getByRole('button', { name: 'Nie wiem' }));
  await user.click(screen.getByRole('button', { name: 'Nie wiem' }));
  await user.click(screen.getByRole('button', { name: /Zacznij ćwiczenie/ }));
  for (const letter of 'АМАМ') {
    await user.click(
      screen.getAllByRole('button', { name: letter, pressed: false })[0]
    );
  }
  expect(screen.getByRole('status').textContent).toContain('Spróbuj');
  await user.click(screen.getByRole('button', { name: 'Wymieszaj litery' }));
  expect(document.querySelector('.practice-picture img')).toBeTruthy();
  for (const letter of 'МАМА') {
    await user.click(
      screen.getAllByRole('button', { name: letter, pressed: false })[0]
    );
  }
  expect(screen.getByRole('button', { name: /Dalej/ })).toBeTruthy();
});
