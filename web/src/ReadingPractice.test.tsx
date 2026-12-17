// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReadingPractice from './ReadingPractice';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it('supports assembly, hints, skipping and transfer', async () => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  const user = userEvent.setup();
  localStorage.clear();
  render(<ReadingPractice onClose={() => {}} />);
  await user.click(screen.getByRole('button', { name: /Sprawdź punkt startu/ }));
  await user.click(screen.getByRole('button', { name: 'Nie wiem' }));
  await user.click(screen.getByRole('button', { name: 'Nie wiem' }));
  await user.click(screen.getByRole('button', { name: /Zacznij ćwiczenie/ }));
  await user.click(screen.getByRole('button', { name: /Ułóż słowo/ }));
  await user.click(screen.getByRole('button', { name: 'Trudniej' }));
  expect(screen.getAllByRole('button', { pressed: false }).length).toBe(6);
  for (const letter of 'МАМА') {
    const tile = screen.getAllByRole('button', { name: letter, pressed: false })[0];
    await user.click(tile);
  }
  await user.click(screen.getByRole('button', { name: /Sprawdź/ }));
  await user.click(screen.getByRole('button', { name: /Sprawdź czytanie/ }));
  await user.click(screen.getByRole('button', { name: 'Podpowiedź' }));
  await user.click(screen.getByRole('button', { name: 'mama' }));
  await user.click(screen.getByRole('button', { name: /Dalej/ }));
  await user.click(screen.getByRole('button', { name: /Ułóż słowo/ }));
  await user.click(screen.getByRole('button', { name: 'Pomiń' }));
  expect(screen.getByText('ТОМ')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'tom' }));
  await user.click(screen.getByRole('button', { name: /Dalej/ }));
  expect(screen.getByText('Z podpowiedzią')).toBeTruthy();
  expect(screen.getByText('Pominięte')).toBeTruthy();
  expect(JSON.parse(localStorage.getItem('mowka:reading-history')!).sessions).toHaveLength(1);
});
