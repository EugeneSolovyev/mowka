// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { emptyProfile, saveProfile } from './learningProfile';

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('sets up a local profile and navigates to the illustrated library', async () => {
  const user = userEvent.setup();
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Twój rosyjski' })).toBeTruthy();
  await user.click(screen.getByRole('radio', { name: 'Rozmowy z bliskimi' }));
  await user.click(screen.getByRole('radio', { name: 'Zaczynam od zera' }));
  await user.click(screen.getByRole('radio', { name: 'Jeszcze nie czytam' }));
  await user.click(screen.getByRole('button', { name: /Zapisz i przejdź/ }));
  expect(screen.getByRole('heading', { name: 'Pulpit' })).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Biblioteka' }));
  expect(screen.getByText('1 / 100')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Następne słowo' }));
  expect(screen.getByText('2 / 100')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Kolekcja' }));
  expect(screen.getByText(/Twoja kolekcja jest jeszcze pusta/)).toBeTruthy();
  expect(localStorage.getItem('mowka:profile:v1')).toContain(
    'Rozmowy z bliskimi'
  );
});

it('opens independent lessons, changes settings and restores hidden cards', async () => {
  saveProfile({
    ...emptyProfile(),
    goal: 'Podróże',
    russian: 'Zaczynam od zera',
    cyrillic: 'Jeszcze nie czytam',
  });
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Dostosuj pulpit' }));
  await user.click(screen.getByRole('checkbox', { name: 'Postęp' }));
  await user.click(screen.getByRole('button', { name: 'Gotowe' }));
  expect(screen.queryByText('0 / 100 słów')).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Ustawienia' }));
  await user.click(screen.getByRole('button', { name: 'Wolniejsze' }));
  expect(localStorage.getItem('mowka:audio-speed')).toBe('slow');
  await user.click(screen.getByRole('button', { name: /Wróć/ }));
  await user.click(screen.getByRole('button', { name: 'Lekcje' }));
  await user.click(screen.getByRole('button', { name: /Czytanie/ }));
  await user.click(screen.getByRole('button', { name: /Zacznij/ }));
  const panel = screen
    .getByRole('heading', { name: 'Czytanie' })
    .closest('section')!;
  expect(within(panel).getByRole('status')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: /Wróć do lekcji/ }));
  expect(screen.getByRole('heading', { name: 'Lekcje' })).toBeTruthy();
});
