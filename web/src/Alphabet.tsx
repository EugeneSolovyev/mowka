import { useEffect, useRef, useState } from 'react';
import {
  alphabet,
  alphabetAudio,
  readListenedLetters,
  saveListenedLetters,
} from './alphabetData';
import LetterAudio from './LetterAudio';
import WordAudio from './WordAudio';

export default function Alphabet({ speed = 1 }: { speed?: number }) {
  const [selected, setSelected] = useState(alphabet[0].letter);
  const [listened, setListened] = useState(readListenedLetters);
  const detail = useRef<HTMLDivElement>(null);
  const entry = alphabet.find(item => item.letter === selected)!;

  useEffect(() => {
    saveListenedLetters(listened);
  }, [listened]);

  function selectLetter(letter: string) {
    setSelected(letter);
    if (detail.current && detail.current.getBoundingClientRect().top < 0) {
      detail.current.scrollIntoView?.({ block: 'start' });
    }
  }

  function markListened(letter: string) {
    setListened(previous => {
      if (previous.includes(letter)) return previous;
      return [...previous, letter];
    });
  }

  return (
    <section className="lesson alphabet-page">
      <span className="eyebrow">MÓWKA / 33</span>
      <h1>
        Rosyjski <em>alfabet.</em>
      </h1>
      <p className="lead">
        Dotknij litery, aby usłyszeć jej nazwę. Wybierz przykład i posłuchaj
        słowa.
      </p>
      <div
        ref={detail}
        className="reading-card alphabet-detail"
        aria-live="polite"
      >
        <strong lang="ru">
          {entry.letter} {entry.letter.toLowerCase()}
        </strong>
        <span lang="ru">{entry.name}</span>
        <img className="alphabet-image" src={entry.image} alt="" />
        <span lang="ru" className="alphabet-example">
          {[...entry.example].map((letter, index) =>
            letter.toUpperCase() === selected ? (
              <mark key={index}>{letter}</mark>
            ) : (
              <span key={index}>{letter}</span>
            )
          )}
        </span>
        <span>{entry.polish}</span>
        {entry.note && <p className="alphabet-note">{entry.note}</p>}
        <WordAudio
          key={selected}
          src={alphabetAudio(selected, 'example')}
          speed={speed}
        />
      </div>
      <p className="fine">
        Posłuchane litery: {listened.length} / {alphabet.length}
      </p>
      <div className="alphabet-grid">
        {alphabet.map(item => (
          <div
            className={
              'alphabet-tile' + (selected === item.letter ? ' active' : '')
            }
            key={item.letter}
          >
            <LetterAudio
              letter={item.letter}
              image={item.image}
              speed={speed}
              onActivate={() => selectLetter(item.letter)}
              onPlaybackStarted={() => markListened(item.letter)}
            />
            <span lang="ru">{item.letter.toLowerCase()}</span>
            {listened.includes(item.letter) && (
              <span aria-label="Posłuchano">✓</span>
            )}
          </div>
        ))}
      </div>
      <p className="fine">
        Nagrania syntetyczne · głos Milena. Wymowa wymaga weryfikacji
        nauczyciela.
      </p>
    </section>
  );
}
