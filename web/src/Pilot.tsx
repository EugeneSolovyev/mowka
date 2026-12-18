import { useState } from 'react';

const questions = [
  { word: 'МАМА', choices: ['mama', 'kot', 'dom'], correct: 'mama' },
  { word: 'КОТ', choices: ['tom', 'kot', 'mama'], correct: 'kot' },
];
const transfer = {
  word: 'ТОК',
  choices: ['kot', 'tok', 'tom'],
  correct: 'tok',
};

export function PilotCheck({
  after = false,
  onDone,
}: {
  after?: boolean;
  onDone: (score: number) => void;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const items = after ? [...questions, transfer] : questions;
  return (
    <>
      <span className="eyebrow">
        {after ? 'SPRAWDŹ CZYTANIE' : 'NA POCZĄTEK'}
      </span>
      <h1>{after ? 'Co już czytasz?' : 'Co już umiesz?'}</h1>
      <p className="lead">
        Wybierz zapis po polsku, który odpowiada rosyjskim literom. Możesz
        zgadywać.
      </p>
      {items.map(({ word, choices }) => (
        <fieldset className="pilot-question" key={word}>
          <legend lang="ru">{word}</legend>
          <div className="recall-choices">
            {choices.map(choice => (
              <button
                key={choice}
                aria-pressed={answers[word] === choice}
                className={answers[word] === choice ? 'selected' : ''}
                onClick={() =>
                  setAnswers(previous => ({ ...previous, [word]: choice }))
                }
              >
                {choice}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
      <button
        className="primary"
        disabled={items.some(item => !answers[item.word])}
        onClick={() =>
          onDone(
            items.filter(item => answers[item.word] === item.correct).length
          )
        }
      >
        {after ? 'Zobacz wynik' : 'Przejdź do lekcji'}{' '}
        <span aria-hidden="true">↗</span>
      </button>
    </>
  );
}
