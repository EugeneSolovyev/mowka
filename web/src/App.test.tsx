// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('first learning session', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('browses and shuffles the illustrated dictionary', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(
      screen.getByRole('button', { name: /Słownik w obrazkach/ })
    );
    expect(screen.getByText('1 / 50')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Następne słowo' }));
    expect(screen.getByText('2 / 50')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Wymieszaj słowa' }));
    expect(screen.getByText('1 / 50')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Dzisiaj' }));
    expect(screen.getByRole('button', { name: /Zaczynamy/ })).toBeTruthy();
  });

  it('switches dictionary views and saves playback preferences', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(
      screen.getByRole('button', { name: /Słownik w obrazkach/ })
    );
    await user.click(screen.getByRole('button', { name: 'Cała lista' }));
    expect(screen.getAllByRole('button', { name: /КОТ/ })).toHaveLength(1);
    await user.click(screen.getByRole('button', { name: 'Zgadnij' }));
    expect(
      screen.getByText('Wybierz rosyjskie słowo pasujące do obrazka.')
    ).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Opcje' }));
    await user.click(screen.getByRole('button', { name: 'Wolniejsze' }));
    expect(localStorage.getItem('mowka:audio-speed')).toBe('slow');
    await user.click(screen.getByRole('button', { name: 'Postęp' }));
    expect(screen.getByRole('heading', { name: /Twój postęp/ })).toBeTruthy();
  });

  it('lets a new learner recover from mistakes and complete both words', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Zaczynamy/ }));
    await user.click(
      within(screen.getByRole('group', { name: 'МАМА' })).getByRole('button', {
        name: 'mama',
      })
    );
    await user.click(
      within(screen.getByRole('group', { name: 'КОТ' })).getByRole('button', {
        name: 'kot',
      })
    );
    await user.click(screen.getByRole('button', { name: /Przejdź do lekcji/ }));
    expect(screen.getByText('МАМА')).toBeTruthy();
    expect(
      screen
        .getByRole('img', { name: 'Ilustracja słowa mama' })
        .getAttribute('src')
    ).toBe('/assets/catalog/word-02.webp');
    expect(
      screen.getByRole('button', { name: 'Posłuchaj wymowy' })
    ).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /Czytam dalej/ }));
    await user.click(screen.getByRole('button', { name: 'kot' }));
    expect(
      screen
        .getByRole('button', { name: /Następne słowo/ })
        .hasAttribute('disabled')
    ).toBe(true);
    await user.click(screen.getByRole('button', { name: 'mama' }));
    await user.click(screen.getByRole('button', { name: /Następne słowo/ }));
    expect(screen.getByText('КОТ')).toBeTruthy();
    expect(
      screen
        .getByRole('img', { name: 'Ilustracja słowa kot' })
        .getAttribute('src')
    ).toBe('/assets/catalog/word-01.webp');
    expect(
      screen.getByRole('button', { name: 'Posłuchaj wymowy' })
    ).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /Ułóż słowo/ }));

    const letterButtons = screen.getAllByRole('button', {
      name: /Dodaj literę/,
    });
    expect(letterButtons.map(button => button.textContent)).toEqual([
      'Т',
      'О',
      'К',
    ]);
    await user.click(letterButtons[0]);
    await user.click(letterButtons[1]);
    await user.click(letterButtons[2]);
    expect(screen.getByText(/Jeszcze nie/)).toBeTruthy();
    expect(
      screen.getByRole('button', { name: /Gotowe/ }).hasAttribute('disabled')
    ).toBe(true);

    await user.click(screen.getByRole('button', { name: 'Zacznij od nowa' }));
    await user.click(screen.getByRole('button', { name: 'Dodaj literę К' }));
    await user.click(screen.getByRole('button', { name: 'Dodaj literę О' }));
    await user.click(screen.getByRole('button', { name: 'Dodaj literę Т' }));
    await user.click(screen.getByRole('button', { name: /Gotowe/ }));

    await user.click(screen.getByRole('button', { name: 'dom' }));
    expect(
      screen
        .getByRole('button', { name: /Przeczytaj zdanie/ })
        .hasAttribute('disabled')
    ).toBe(true);
    await user.click(screen.getByRole('button', { name: 'tom' }));
    await user.click(screen.getByRole('button', { name: /Przeczytaj zdanie/ }));
    expect(screen.getByText('Это мама')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'To mama' }));
    await user.click(
      screen.getByRole('button', { name: /Sprawdź, co pamiętasz/ })
    );
    await user.click(
      within(
        screen.getByRole('group', { name: 'Znaczenie słowa МАМА' })
      ).getByRole('button', { name: 'kot' })
    );
    expect(
      screen
        .getByRole('button', { name: /Zobacz, co umiesz/ })
        .hasAttribute('disabled')
    ).toBe(true);
    await user.click(screen.getByRole('button', { name: 'mama' }));
    await user.click(
      within(
        screen.getByRole('group', { name: 'Znaczenie słowa КОТ' })
      ).getByRole('button', { name: 'kot' })
    );
    await user.click(screen.getByRole('button', { name: /Zobacz, co umiesz/ }));
    await user.click(
      within(screen.getByRole('group', { name: 'МАМА' })).getByRole('button', {
        name: 'mama',
      })
    );
    await user.click(
      within(screen.getByRole('group', { name: 'КОТ' })).getByRole('button', {
        name: 'kot',
      })
    );
    await user.click(
      within(screen.getByRole('group', { name: 'ТОК' })).getByRole('button', {
        name: 'tok',
      })
    );
    await user.click(screen.getByRole('button', { name: /Zobacz wynik/ }));
    expect(screen.getByText('Przed 2/2 · Po 3/3')).toBeTruthy();

    expect(screen.getByText(/Jedno zdanie/)).toBeTruthy();
    expect(localStorage.getItem('mowka:first-session-complete')).toBe('yes');
  });

  it('starts a fresh pilot after reload', async () => {
    localStorage.setItem('mowka:first-session-complete', 'yes');
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole('button', { name: /Zaczynamy/ })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /Zaczynamy/ }));
    expect(
      screen.getByRole('button', { name: /Przejdź do lekcji/ })
    ).toBeTruthy();
    expect(
      screen.getByRole('button', { name: /Przejdź do lekcji/ })
    ).toBeTruthy();
  });
});
