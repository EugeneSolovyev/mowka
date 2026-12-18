import { useState } from 'react';
import catalog from './catalog.json';
import WordAudio from './WordAudio';

const ordered = [...catalog].sort(
  (a, b) => a.ru.length - b.ru.length || a.id.localeCompare(b.id)
);

export default function PictureQuiz({
  speed,
  onClose,
  onComplete,
}: {
  speed: number;
  onClose: () => void;
  onComplete: () => void;
}) {
  const [round, setRound] = useState(0);
  const [batch, setBatch] = useState(0);
  const [answer, setAnswer] = useState('');
  const word = round < 5 ? ordered[batch * 5 + round] : undefined;
  const choices = [1, 0, 3].map(
    offset => ordered[batch * 5 + ((round + offset) % 5)]
  );
  const rotation = round % 3;
  const options = [...choices.slice(rotation), ...choices.slice(0, rotation)];
  function next() {
    if (round === 4) onComplete();
    setRound(round + 1);
    setAnswer('');
  }
  return (
    <section className="page skill-lesson">
      <button className="back-button" onClick={onClose}>
        ← Wróć do gier
      </button>
      <span className="eyebrow">GRA · 5 SŁÓW</span>
      <h1>Zgadnij słowo</h1>
      {!word ? (
        <div className="panel">
          <h2>Runda ukończona</h2>
          <button className="primary" onClick={() => setRound(0)}>
            Powtórz rundę
          </button>
          {batch < 19 && (
            <button
              onClick={() => {
                setBatch(batch + 1);
                setRound(0);
              }}
            >
              Następny zestaw
            </button>
          )}
        </div>
      ) : (
        <div className="panel">
          <p>
            Wybierz rosyjskie słowo pasujące do ilustracji. · {round + 1} / 5
          </p>
          <img
            className="skill-art"
            src={'/assets/engravings-v2/' + word.id + '.webp'}
            alt={'Ilustracja: ' + word.pl}
          />
          <div className="choice-list">
            {options.map(option => (
              <button
                key={option.id}
                className="choice"
                lang="ru"
                onClick={() => setAnswer(option.id)}
              >
                {option.ru}
              </button>
            ))}
          </div>
          <p role="status">
            {answer === word.id && 'Dobrze!'}
            {answer && answer !== word.id && 'Spróbuj innego słowa.'}
          </p>
          {answer === word.id && (
            <>
              <WordAudio
                src={'/assets/audio/catalog/' + word.id + '.mp3'}
                speed={speed}
              />
              <button className="primary" onClick={next}>
                Następne
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
}
