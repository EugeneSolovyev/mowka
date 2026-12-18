import { useState } from 'react';
import words from './catalog.json';
import WordAudio from './WordAudio';

type View = 'cards' | 'list' | 'quiz';
function shuffled() {
  const order = words.map((_, index) => index);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export default function Catalog({ speed = 1 }: { speed?: number }) {
  const [order, setOrder] = useState(shuffled);
  const [position, setPosition] = useState(0);
  const [view, setView] = useState<View>('cards');
  const [answer, setAnswer] = useState('');
  const word = words[order[position]];
  const options = [0, 1, 2].map(
    offset => words[order[(position + offset) % order.length]].pl
  );
  const rotatedOptions = [
    ...options.slice(position % 3),
    ...options.slice(0, position % 3),
  ];
  function go(next: number) {
    setPosition((next + order.length) % order.length);
    setAnswer('');
  }
  function reshuffle() {
    const next = shuffled();
    if (next[0] === order[position]) [next[0], next[1]] = [next[1], next[0]];
    setOrder(next);
    setPosition(0);
    setAnswer('');
  }
  function changeView(next: View) {
    setView(next);
    setAnswer('');
  }
  return (
    <section className="lesson catalog-page">
      <div className="catalog-heading">
        <div>
          <span className="eyebrow">MÓWKA / {words.length}</span>
          <h1>
            Słowa w <em>obrazkach.</em>
          </h1>
        </div>
        <button
          className="catalog-grid-toggle"
          aria-label={view === 'list' ? 'Pokaż karty' : 'Pokaż siatkę'}
          onClick={() => changeView(view === 'list' ? 'cards' : 'list')}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M12 3v18 M3 12h18" />
          </svg>
        </button>
      </div>
      <div className="catalog-tabs" aria-label="Widok słownika">
        {(
          [
            ['cards', 'Obrazki'],
            ['list', 'Cała lista'],
            ['quiz', 'Zgadnij'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            aria-pressed={view === id}
            onClick={() => changeView(id)}
          >
            {label}
          </button>
        ))}
      </div>
      {view === 'list' ? (
        <div className="catalog-list">
          {words.map((entry, index) => (
            <button
              key={entry.id}
              onClick={() => {
                go(order.indexOf(index));
                changeView('cards');
              }}
            >
              <img
                src={`/assets/catalog/${entry.id}.webp`}
                alt=""
                loading="lazy"
              />
              <strong lang="ru">{entry.ru}</strong>
              <span>{entry.pl}</span>
            </button>
          ))}
        </div>
      ) : (
        <>
          {view === 'cards' ? (
            <div className="catalog-card dictionary-card" aria-live="polite">
              <img
                src={`/assets/catalog/${word.id}.webp`}
                alt={`Ilustracja: ${word.pl}`}
              />
              <div className="dictionary-caption">
                <div>
                  <strong lang="ru">{word.ru}</strong>
                  <span>{word.pl}</span>
                </div>
                <WordAudio
                  key={word.id}
                  src={`/assets/audio/catalog/${word.id}.mp3`}
                  speed={speed}
                />
              </div>
            </div>
          ) : (
            <div className="quiz-card">
              <img
                src={`/assets/catalog/${word.id}.webp`}
                alt="Ilustracja do odgadnięcia słowa"
              />
              <p>Wybierz rosyjskie słowo pasujące do obrazka.</p>
              <div className="choices">
                {rotatedOptions.map(option => {
                  const entry = words.find(w => w.pl === option)!;
                  return (
                    <button
                      key={option}
                      className={
                        answer === option ? 'choice selected' : 'choice'
                      }
                      onClick={() => setAnswer(option)}
                      aria-pressed={answer === option}
                      lang="ru"
                    >
                      {entry.ru}
                    </button>
                  );
                })}
              </div>
              {answer && (
                <p role="status">
                  {answer === word.pl
                    ? 'Tak, to właściwe słowo.'
                    : 'Spróbuj jeszcze raz.'}
                </p>
              )}
            </div>
          )}
          <div className="catalog-controls">
            <button
              onClick={() => go(position - 1)}
              aria-label="Poprzednie słowo"
            >
              ←
            </button>
            <span>
              {position + 1} / {order.length}
            </span>
            <button onClick={reshuffle} aria-label="Wymieszaj słowa">
              ⤨
            </button>
            <button
              className="catalog-next"
              onClick={() => go(position + 1)}
              aria-label="Następne słowo"
            >
              →
            </button>
          </div>
        </>
      )}
    </section>
  );
}
