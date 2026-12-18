import { useEffect, useRef, useState } from 'react';
import Alphabet from './Alphabet';
import WordAudio from './WordAudio';
import catalog from './catalog.json';
import { unlocked, type Profile } from './learningProfile';
import syllables from './catalogSyllables.json';

const words = [...catalog].sort(
  (a, b) => a.ru.length - b.ru.length || a.id.localeCompare(b.id)
);
const tabs = ['Słowa', 'Alfabet', 'Zasady', 'Zwroty', 'Kolekcja'] as const;
type Tab = (typeof tabs)[number];
const phrases = [
  { ru: 'Это мой дом.', pl: 'To mój dom.' },
  { ru: 'Где кот?', pl: 'Gdzie jest kot?' },
  { ru: 'Хорошая погода.', pl: 'Ładna pogoda.' },
];

export default function Library({
  speed,
  profile,
  initial = 'Słowa',
}: {
  speed: number;
  profile: Profile;
  initial?: Tab;
}) {
  const [tab, setTab] = useState<Tab>(initial);
  const [selected, setSelected] = useState(words[0].id);
  const strip = useRef<HTMLDivElement>(null);
  const list =
    tab === 'Kolekcja'
      ? words.filter(word => unlocked(profile).includes(word.id))
      : words;
  const index = Math.max(
    0,
    list.findIndex(word => word.id === selected)
  );
  const word = list[index];
  useEffect(() => {
    const container = strip.current;
    const active = container?.querySelector<HTMLButtonElement>(
      '[aria-pressed="true"]'
    );
    if (!container || !active) return;
    const offset =
      active.getBoundingClientRect().left -
      container.getBoundingClientRect().left;
    container.scrollLeft +=
      offset - (container.clientWidth - active.clientWidth) / 2;
  }, [word?.id, tab]);
  const parts = word
    ? (syllables as Record<string, string[]>)[word.id]
    : undefined;
  function chooseTab(next: Tab) {
    setTab(next);
  }
  return (
    <section className="page library-page">
      <div className="page-heading">
        <span className="eyebrow">MÓWKA / BIBLIOTEKA</span>
        <h1>Biblioteka</h1>
      </div>
      <div className="tab-strip" aria-label="Działy biblioteki">
        {tabs.map(item => (
          <button
            key={item}
            type="button"
            aria-pressed={tab === item}
            onClick={() => chooseTab(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {(tab === 'Słowa' || tab === 'Kolekcja') &&
        (word ? (
          <>
            <article className="engraving-card">
              <div className="engraving-art">
                <img
                  src={'/assets/engravings-v2/' + word.id + '.webp'}
                  alt=""
                />
              </div>
              <div className="engraving-caption">
                <div>
                  <h2 lang="ru">{word.ru}</h2>
                  <p>{word.pl}</p>
                </div>
                <WordAudio
                  src={'/assets/audio/catalog/' + word.id + '.mp3'}
                  speed={speed}
                />
              </div>
              {parts && parts.length > 1 && (
                <details className="library-syllables">
                  <summary>Sylaby</summary>
                  <span lang="ru">{parts.join(' · ')}</span>
                </details>
              )}
            </article>
            <div className="card-controls">
              <button
                type="button"
                aria-label="Poprzednie słowo"
                disabled={index === 0}
                onClick={() => setSelected(list[index - 1].id)}
              >
                ←
              </button>
              <span>
                {index + 1} / {list.length}
              </span>
              <button
                type="button"
                aria-label="Następne słowo"
                disabled={index === list.length - 1}
                onClick={() => setSelected(list[index + 1].id)}
              >
                →
              </button>
            </div>
            <div
              className="thumbnail-strip"
              ref={strip}
              aria-label="Ilustracje słów"
            >
              {list.map(item => (
                <button
                  type="button"
                  key={item.id}
                  aria-label={item.ru}
                  aria-pressed={word.id === item.id}
                  onClick={() => setSelected(item.id)}
                >
                  <img
                    src={'/assets/engravings-v2/' + item.id + '.webp'}
                    alt=""
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="panel">
            <h2>Twoja kolekcja jest jeszcze pusta</h2>
            <p>
              Odkrywaj słowa w grach i ćwiczeniach czytania. Poznane ilustracje
              pojawią się tutaj.
            </p>
          </div>
        ))}
      {tab === 'Alfabet' && <Alphabet speed={speed} />}
      {tab === 'Zasady' && (
        <div className="panel rules-list">
          <h2>Krótko o czytaniu</h2>
          <h3>Litery w słowach</h3>
          <p>
            Nie musisz znać całego alfabetu. Zacznij od znajomych słów, takich
            jak <span lang="ru">МАМА</span> i <span lang="ru">КОТ</span>.
          </p>
          <h3>Akcent</h3>
          <p>
            W rosyjskim jedna sylaba jest zwykle mocniejsza. Akcent może
            zmieniać znaczenie, na przykład <span lang="ru">за́мок</span> i{' '}
            <span lang="ru">замо́к</span>.
          </p>
          <h3>Znaki ь i ъ</h3>
          <p>Nie mają własnego dźwięku. Pomagają odczytać sąsiednie litery.</p>
        </div>
      )}
      {tab === 'Zwroty' && (
        <div className="phrase-list">
          {phrases.map((phrase, i) => (
            <article className="panel phrase" key={phrase.ru}>
              <div>
                <h2 lang="ru">{phrase.ru}</h2>
                <p>{phrase.pl}</p>
              </div>
              <WordAudio
                src={'/assets/audio/phrases/phrase-0' + (i + 1) + '.mp3'}
                speed={speed}
              />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
