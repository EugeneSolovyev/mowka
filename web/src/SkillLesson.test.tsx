// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SkillLesson from './SkillLesson';
import catalog from './catalog.json';

const ordered = [...catalog].sort(
  (a, b) => a.ru.length - b.ru.length || a.id.localeCompare(b.id)
);
afterEach(cleanup);

it('records independent reading, allows retry, and advances to the next set', async () => {
  const user = userEvent.setup();
  const evidence = vi.fn();
  const complete = vi.fn();
  render(
    <SkillLesson
      skill="reading"
      speed={1}
      onEvidence={evidence}
      onComplete={complete}
      onClose={vi.fn()}
    />
  );
  await user.click(screen.getByRole('button', { name: /Zacznij/ }));
  for (let i = 0; i < 5; i++) {
    await user.click(screen.getByRole('button', { name: ordered[i].pl }));
    await user.click(screen.getByRole('button', { name: 'Następne' }));
  }
  expect(evidence).toHaveBeenCalledTimes(5);
  expect(complete).toHaveBeenCalledWith(0);
  await user.click(screen.getByRole('button', { name: 'Następny zestaw' }));
  expect(screen.getByRole('combobox').getAttribute('value')).toBeNull();
  expect((screen.getByRole('combobox') as HTMLSelectElement).value).toBe('1');
});

it('offers a retry without awarding independent evidence after a mistake', async () => {
  const user = userEvent.setup();
  const evidence = vi.fn();
  render(
    <SkillLesson
      skill="audio"
      speed={1}
      onEvidence={evidence}
      onComplete={vi.fn()}
      onClose={vi.fn()}
    />
  );
  await user.click(screen.getByRole('button', { name: /Zacznij/ }));
  await user.click(screen.getByRole('button', { name: ordered[2].pl }));
  expect(screen.getByRole('status').textContent).toContain('Spróbuj');
  await user.click(screen.getByRole('button', { name: ordered[0].pl }));
  expect(evidence).not.toHaveBeenCalled();
  expect(
    screen.getByRole('button', { name: 'Następne' }).hasAttribute('disabled')
  ).toBe(false);
});

it('offers private speaking practice without a microphone', async () => {
  const user = userEvent.setup();
  const complete = vi.fn();
  const evidence = vi.fn();
  const close = vi.fn();
  render(
    <SkillLesson
      skill="speaking"
      speed={1}
      onEvidence={evidence}
      onComplete={complete}
      onClose={close}
    />
  );
  await user.selectOptions(screen.getByRole('combobox'), '19');
  await user.click(screen.getByRole('button', { name: /Zacznij/ }));
  expect(screen.getByText(/Mikrofon nie jest potrzebny/)).toBeTruthy();
  for (let i = 0; i < 5; i++) {
    await user.click(
      screen.getByRole('button', { name: 'Przećwiczone lub pomiń' })
    );
    await user.click(screen.getByRole('button', { name: 'Dalej' }));
  }
  expect(complete).toHaveBeenCalledWith(19);
  expect(evidence).not.toHaveBeenCalled();
  await user.click(screen.getByRole('button', { name: 'Wróć do lekcji' }));
  expect(close).toHaveBeenCalled();
});
