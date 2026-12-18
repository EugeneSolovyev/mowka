import { useState } from 'react';
import catalog from './catalog.json';
import WordAudio from './WordAudio';
import type { Skill } from './learningProfile';

const ordered = [...catalog].sort(
  (a, b) => a.ru.length - b.ru.length || a.id.localeCompare(b.id)
);
export default function SkillLesson({
  skill,
  speed,
  onEvidence,
  onClose,
  onComplete,
}: {
  skill: Skill;
  speed: number;
  onEvidence: (id: string, skill: Skill) => void;
  onClose: () => void;
  onComplete: (group: number) => void;
}) {
  const [group, setGroup] = useState(0);
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);
  const lessonWords = ordered.slice(group * 5, group * 5 + 5);
  const word = lessonWords[index];
  const choices = [0, 2, 4].map(
    offset => lessonWords[(index + offset) % lessonWords.length]
  );
  const rotation = (index + 1) % choices.length;
  const options = [...choices.slice(rotation), ...choices.slice(0, rotation)];
  function next() {
    if (index === lessonWords.length - 1) {
      setDone(true);
      onComplete(group);
    } else {
      setIndex(index + 1);
      setAnswer('');
      setRevealed(false);
    }
  }
  return (
    <section className="page skill-lesson">
      <button className="back-button" onClick={onClose}>
        ← Wróć do lekcji
      </button>
      <span className="eyebrow">LEKCJA · {Math.min(index + 1, 5)} / 5</span>
      <h1>
        {
          { audio: 'Słuchanie', reading: 'Czytanie', speaking: 'Mówienie' }[
            skill
          ]
        }
      </h1>
      {!started && (
        <div className="panel">
          <label className="group-select">
            Zestaw słów
            <select
              value={group}
              onChange={event => setGroup(Number(event.target.value))}
            >
              {Array.from({ length: Math.ceil(ordered.length / 5) }, (_, i) => (
                <option key={i} value={i}>
                  Zestaw {i + 1} · {i * 5 + 1}–
                  {Math.min(i * 5 + 5, ordered.length)}
                </option>
              ))}
            </select>
          </label>
          <button className="primary" onClick={() => setStarted(true)}>
            Zacznij →
          </button>
        </div>
      )}
      {done && (
        <div className="panel">
          <h2>Ćwiczenie ukończone</h2>
          {group < Math.ceil(ordered.length / 5) - 1 && (
            <button
              className="primary"
              onClick={() => {
                setGroup(group + 1);
                setIndex(0);
                setAnswer('');
                setRevealed(false);
                setDone(false);
                setStarted(false);
              }}
            >
              Następny zestaw
            </button>
          )}{' '}
          <button onClick={onClose}>Wróć do lekcji</button>
        </div>
      )}
      {started && !done && (
        <div className="panel">
          {skill !== 'speaking' ? (
            <>
              <p>
                {skill === 'audio'
                  ? 'Posłuchaj i wybierz polskie znaczenie.'
                  : 'Przeczytaj słowo i wybierz polskie znaczenie.'}
              </p>
              {skill === 'audio' ? (
                <WordAudio
                  key={word.id}
                  src={'/assets/audio/catalog/' + word.id + '.mp3'}
                  speed={speed}
                >
                  <span>▶ Posłuchaj słowa</span>
                </WordAudio>
              ) : (
                <h2 lang="ru">{word.ru}</h2>
              )}
              <div className="choice-list">
                {options.map(option => (
                  <button
                    key={option.id}
                    className="choice"
                    onClick={() => {
                      if (answer === word.id) return;
                      setAnswer(option.id);
                      if (option.id === word.id && !answer)
                        onEvidence(word.id, skill);
                    }}
                  >
                    {option.pl}
                  </button>
                ))}
              </div>
              <p role="status">
                {answer === word.id && 'Dobrze rozpoznane słowo.'}
                {answer &&
                  answer !== word.id &&
                  'Spróbuj ponownie lub wybierz inną odpowiedź.'}
              </p>
              <button
                className="primary"
                disabled={answer !== word.id}
                onClick={next}
              >
                Następne
              </button>
            </>
          ) : (
            <>
              <p>
                Posłuchaj, a potem powtórz, jeśli masz ochotę. Mikrofon nie jest
                potrzebny.
              </p>
              <img
                className="skill-art"
                src={'/assets/engravings-v2/' + word.id + '.webp'}
                alt=""
              />
              <h2 lang="ru">{word.ru}</h2>
              <p>{word.pl}</p>
              <WordAudio
                key={word.id}
                src={'/assets/audio/catalog/' + word.id + '.mp3'}
                speed={speed}
              />
              {revealed ? (
                <button className="primary" onClick={next}>
                  Dalej
                </button>
              ) : (
                <button className="primary" onClick={() => setRevealed(true)}>
                  Przećwiczone lub pomiń
                </button>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
