import { useState } from 'react';
import { PilotCheck } from './Pilot';
import Catalog from './Catalog';
import ReadingPractice from './ReadingPractice';
import Navigation, { type Section } from './Navigation';
import Alphabet from './Alphabet';
import SearchGame from './SearchGame';
import WordLetters from './WordLetters';
import { readHistory } from './adaptiveReading';
import content from '../../Content/fixtures/cyrillic-basics.json';

type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
const STORAGE_KEY = 'mowka:first-session-complete';
const mama = content.items.find(item => item.id === 'fixture.word.mama')!;
const kot = content.items.find(item => item.id === 'fixture.word.kot')!;
const tom = content.items.find(item => item.id === 'fixture.word.tom')!;
const phrase = content.items.find(
  item => item.id === 'fixture.phrase.eto_mama'
)!;
const meaningExercise = content.exercises.find(
  item => item.id === 'fixture.exercise.mama.meaning'
)!;
const buildExercise = content.exercises.find(
  item => item.id === 'fixture.exercise.kot.build'
)!;
const tomExercise = content.exercises.find(
  item => item.id === 'fixture.exercise.tom.meaning'
)!;
const phraseExercise = content.exercises.find(
  item => item.id === 'fixture.exercise.eto_mama.meaning'
)!;
const choices = meaningExercise.payload.choices!;
const correctMeaning = meaningExercise.payload.correct!;
const targetWord = buildExercise.payload.answer!.join('');
const tiles = buildExercise.payload
  .tiles!.map((letter, index) => ({ id: index, letter }))
  .reverse();

function saveCompletion(completed: boolean): void {
  try {
    if (completed) localStorage.setItem(STORAGE_KEY, 'yes');
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* The lesson still works when storage is unavailable. */
  }
}

export default function App() {
  const [section, setSection] = useState<Section>('today');
  const [speed, setSpeed] = useState(() => {
    try {
      return localStorage.getItem('mowka:audio-speed') === 'slow'
        ? 'slow'
        : 'normal';
    } catch {
      return 'normal';
    }
  });
  function navigate(next: Section) {
    setSection(next);
    window.scrollTo?.(0, 0);
  }
  function changeSpeed(value: string) {
    setSpeed(value);
    try {
      localStorage.setItem('mowka:audio-speed', value);
    } catch {
      /* Storage is optional. */
    }
  }
  const [step, setStep] = useState<Step>(0);
  const [before, setBefore] = useState(0);
  const [after, setAfter] = useState(0);
  const [started, setStarted] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [answer, setAnswer] = useState('');
  const [selectedTileIds, setSelectedTileIds] = useState<number[]>([]);
  const [hint, setHint] = useState(false);
  const [recallMama, setRecallMama] = useState('');
  const [recallKot, setRecallKot] = useState('');

  function advance(next: Step) {
    if (next === 9) setStarted(Date.now());
    if (next === 8)
      setSeconds(Math.max(0, Math.round((Date.now() - started) / 1000)));
    setAnswer('');
    setSelectedTileIds([]);
    setHint(false);
    setStep(next);
    if (next === 8) saveCompletion(true);
    window.scrollTo?.(0, 0);
  }

  function restart() {
    saveCompletion(false);
    setBefore(0);
    setAfter(0);
    setRecallMama('');
    setRecallKot('');
    advance(0);
  }
  const word = selectedTileIds
    .map(id => tiles.find(tile => tile.id === id)!.letter)
    .join('');
  const buildIsComplete = selectedTileIds.length === tiles.length;

  return (
    <div
      className={
        section === 'search' ? 'site-shell search-shell' : 'site-shell'
      }
    >
      {section !== 'search' && (
        <header className="topbar">
          <a
            className="brand"
            href="/"
            onClick={e => {
              e.preventDefault();
              navigate('today');
            }}
            aria-label="Mówka — początek"
          >
            ✳ mówka
          </a>
          <span className="top-note">
            PL <span aria-hidden="true">↗</span> RU
          </span>
        </header>
      )}
      <main className="layout">
        {section === 'practice' && (
          <ReadingPractice onClose={() => navigate('today')} />
        )}
        {section === 'search' && (
          <SearchGame
            speed={speed === 'slow' ? 0.75 : 1}
            onClose={() => navigate('today')}
          />
        )}
        {section === 'alphabet' && (
          <Alphabet speed={speed === 'slow' ? 0.75 : 1} />
        )}
        {section === 'catalog' && (
          <Catalog speed={speed === 'slow' ? 0.75 : 1} />
        )}
        {section === 'progress' && (
          <section className="lesson">
            <span className="eyebrow">MÓWKA / POSTĘP</span>
            <h1>
              Twój <em>postęp.</em>
            </h1>
            <p className="lead">Zakończone sesje na tym urządzeniu</p>
            <div className="reading-card">
              <strong>{readHistory().sessions.length}</strong>
              <span>SESJE</span>
            </div>
            <button className="primary" onClick={() => navigate('practice')}>
              Ćwicz czytanie →
            </button>
          </section>
        )}
        {section === 'settings' && (
          <section className="lesson">
            <span className="eyebrow">MÓWKA / OPCJE</span>
            <h1>Ustawienia.</h1>
            <fieldset className="pilot-question">
              <legend>Tempo nagrań</legend>
              <div className="choices">
                {[
                  ['normal', 'Zwykłe'],
                  ['slow', 'Wolniejsze'],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    className={speed === value ? 'choice selected' : 'choice'}
                    aria-pressed={speed === value}
                    onClick={() => changeSpeed(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
          </section>
        )}
        {section === 'today' && (
          <section className="lesson" aria-live="polite">
            {step === 8 && (
              <div className="reading-card pilot-result">
                <span>WYNIK PILOTAŻU · ZRÓB ZRZUT EKRANU</span>
                <strong>
                  Przed {before}/2 · Po {after}/3
                </strong>
                <p>
                  Czas: {Math.floor(seconds / 60)} min {seconds % 60} s
                </p>
                <p>Po lekcji uwzględniono nowe słowo ТОК.</p>
              </div>
            )}
            {step === 9 && (
              <PilotCheck
                onDone={score => {
                  setBefore(score);
                  advance(1);
                }}
              />
            )}
            {step === 10 && (
              <PilotCheck
                after
                onDone={score => {
                  setAfter(score);
                  advance(8);
                }}
              />
            )}
            {step < 8 && (
              <div className="progress">
                <span>PIERWSZA SESJA · OKOŁO 5 MIN</span>
                <span>{step + 1} / 8</span>
                <div className="progress-track">
                  <div style={{ width: `${(step + 1) * 12.5}%` }} />
                </div>
              </div>
            )}
            {step === 0 && (
              <>
                <span className="eyebrow">LEKCJA 01 / PIERWSZE SŁOWA</span>
                <h1>
                  Rosyjski zaczyna się <em>od znajomego.</em>
                </h1>
                <p className="lead">
                  Za kilka minut przeczytasz trzy słowa i krótkie zdanie
                  cyrylicą. Bez testu z alfabetu. Bez pośpiechu.
                </p>
                <div className="illustration-card intro-card">
                  <span className="corner-label">№ 01 / 03</span>
                  <img
                    src="/assets/catalog/word-02.webp"
                    alt="Ilustracja słowa mama"
                  />
                  <span className="card-bottom">
                    Znasz więcej, niż myślisz <span aria-hidden="true">✳</span>
                  </span>
                </div>
                <button className="primary" onClick={() => advance(9)}>
                  Zaczynamy <span aria-hidden="true">→</span>
                </button>
                <p className="fine">
                  Bez konta. Postęp zostaje w tej przeglądarce.
                </p>
              </>
            )}
            {step === 1 && (
              <>
                <span className="eyebrow">SŁOWO 01 / 02</span>
                <h1>
                  To słowo już <em>znasz.</em>
                </h1>
                <div className="illustration-card word-card">
                  <span className="corner-label">SŁOWO / 01</span>
                  <img
                    src="/assets/catalog/word-02.webp"
                    alt="Ilustracja słowa mama"
                  />
                  <div className="word-caption">
                    <strong lang="ru">{mama.russian}</strong>
                    <span>{mama.polishMeaning} · brzmi podobnie po polsku</span>
                  </div>
                </div>
                <WordLetters
                  word={mama.russian}
                  audio="/assets/audio/catalog/word-02.mp3"
                  speed={speed === 'slow' ? 0.75 : 1}
                />
                <button className="primary" onClick={() => advance(2)}>
                  Czytam dalej <span aria-hidden="true">↗</span>
                </button>
              </>
            )}
            {step === 2 && (
              <>
                <span className="eyebrow">SPRAWDŹ ZNACZENIE</span>
                <h1>
                  Co oznacza <em lang="ru">{mama.russian}?</em>
                </h1>
                <div className="choices">
                  {choices.map(choice => (
                    <button
                      key={choice}
                      className={
                        answer === choice ? 'choice selected' : 'choice'
                      }
                      onClick={() => setAnswer(choice)}
                      aria-pressed={answer === choice}
                    >
                      {choice}
                      <span aria-hidden="true">↗</span>
                    </button>
                  ))}
                </div>
                {answer && (
                  <p className="feedback" role="status">
                    {answer === correctMeaning
                      ? 'Tak. To pierwsze rozpoznane słowo.'
                      : 'Spójrz jeszcze raz: to słowo brzmi prawie jak po polsku.'}
                  </p>
                )}
                <button
                  className="primary"
                  disabled={answer !== correctMeaning}
                  onClick={() => advance(3)}
                >
                  Następne słowo <span aria-hidden="true">↗</span>
                </button>
              </>
            )}
            {step === 3 && (
              <>
                <span className="eyebrow">SŁOWO 02 / 03</span>
                <h1>
                  Nowy zapis, <em>znane słowo.</em>
                </h1>
                <div className="illustration-card word-card cat-card">
                  <span className="corner-label">SŁOWO / 02</span>
                  <img
                    src="/assets/catalog/word-01.webp"
                    alt="Ilustracja słowa kot"
                  />
                  <div className="word-caption">
                    <strong lang="ru">{kot.russian}</strong>
                    <span>{kot.polishMeaning} · te same trzy dźwięki</span>
                  </div>
                </div>
                <WordLetters
                  word={kot.russian}
                  audio="/assets/audio/catalog/word-01.mp3"
                  speed={speed === 'slow' ? 0.75 : 1}
                />
                <button className="primary" onClick={() => advance(4)}>
                  Ułóż słowo <span aria-hidden="true">↗</span>
                </button>
              </>
            )}
            {step === 4 && (
              <>
                <span className="eyebrow">UŁÓŻ SŁOWO</span>
                <h1>
                  Jak napiszesz <em>{kot.polishMeaning}?</em>
                </h1>
                <p className="lead">
                  Dotknij liter w kolejności. Jeśli potrzebujesz, możesz zacząć
                  od nowa.
                </p>
                <div
                  className="answer-box"
                  aria-label={`Ułożone litery: ${word || 'brak'}`}
                >
                  {word || <span>Twoje słowo</span>}
                </div>
                <div className="tiles">
                  {tiles.map(tile => (
                    <button
                      key={tile.id}
                      disabled={selectedTileIds.includes(tile.id)}
                      onClick={() =>
                        setSelectedTileIds([...selectedTileIds, tile.id])
                      }
                      aria-label={`Dodaj literę ${tile.letter}`}
                    >
                      {tile.letter}
                    </button>
                  ))}
                </div>
                <div className="text-actions">
                  <button onClick={() => setSelectedTileIds([])}>
                    Zacznij od nowa
                  </button>
                  <button onClick={() => setHint(!hint)}>
                    {hint ? 'Ukryj podpowiedź' : 'Pokaż podpowiedź'}
                  </button>
                </div>
                {buildIsComplete && word !== targetWord && (
                  <p className="feedback" role="status">
                    Jeszcze nie. Spróbuj ułożyć litery od nowa.
                  </p>
                )}
                {hint && (
                  <p className="hint">Zacznij od К, potem dodaj О i Т.</p>
                )}
                <button
                  className="primary"
                  disabled={word !== targetWord}
                  onClick={() => advance(5)}
                >
                  Gotowe <span aria-hidden="true">↗</span>
                </button>
              </>
            )}
            {step === 5 && (
              <>
                <span className="eyebrow">SŁOWO 03 / 03</span>
                <h1>
                  Te litery już <em>znasz.</em>
                </h1>
                <p className="lead">
                  Z liter Т, О i М powstaje kolejne słowo. Spróbuj odczytać je
                  bez obrazka.
                </p>
                <div className="reading-card">
                  <span>NOWE SŁOWO</span>
                  <strong lang="ru">{tom.russian}</strong>
                </div>
                <p className="lead">Co oznacza to słowo po polsku?</p>
                <div className="choices">
                  {tomExercise.payload.choices!.map(choice => (
                    <button
                      key={choice}
                      className={
                        answer === choice ? 'choice selected' : 'choice'
                      }
                      onClick={() => setAnswer(choice)}
                      aria-pressed={answer === choice}
                    >
                      {choice}
                      <span aria-hidden="true">↗</span>
                    </button>
                  ))}
                </div>
                {answer && (
                  <p className="feedback" role="status">
                    {answer === tomExercise.payload.correct
                      ? 'Tak, to tom.'
                      : 'Spójrz jeszcze raz. Możesz zmienić odpowiedź.'}
                  </p>
                )}
                <button
                  className="primary"
                  disabled={answer !== tomExercise.payload.correct}
                  onClick={() => advance(6)}
                >
                  Przeczytaj zdanie <span aria-hidden="true">↗</span>
                </button>
              </>
            )}
            {step === 6 && (
              <>
                <span className="eyebrow">PIERWSZE ZDANIE</span>
                <h1>
                  Spróbuj przeczytać <em>całość.</em>
                </h1>
                <div className="reading-card">
                  <span>KRÓTKIE ZDANIE</span>
                  <strong lang="ru">{phrase.russian}</strong>
                </div>
                <p className="lead">
                  Znasz już drugie słowo. Jak rozumiesz całe zdanie?
                </p>
                <div className="choices">
                  {phraseExercise.payload.choices!.map(choice => (
                    <button
                      key={choice}
                      className={
                        answer === choice ? 'choice selected' : 'choice'
                      }
                      onClick={() => setAnswer(choice)}
                      aria-pressed={answer === choice}
                    >
                      {choice}
                      <span aria-hidden="true">↗</span>
                    </button>
                  ))}
                </div>
                {answer && (
                  <p className="feedback" role="status">
                    {answer === phraseExercise.payload.correct
                      ? 'Tak, to mama.'
                      : 'Spójrz jeszcze raz. Możesz zmienić odpowiedź.'}
                  </p>
                )}
                <button
                  className="primary"
                  disabled={answer !== phraseExercise.payload.correct}
                  onClick={() => advance(7)}
                >
                  Sprawdź, co pamiętasz <span aria-hidden="true">↗</span>
                </button>
              </>
            )}
            {step === 7 && (
              <>
                <span className="eyebrow">BEZ PODPOWIEDZI</span>
                <h1>
                  Teraz czytasz <em>samodzielnie.</em>
                </h1>
                <p className="lead">
                  Bez obrazków: wybierz znaczenie obu słów.
                </p>
                <div className="recall">
                  <strong lang="ru">{mama.russian}</strong>
                  <div
                    className="recall-choices"
                    role="group"
                    aria-label="Znaczenie słowa МАМА"
                  >
                    {['kot', 'mama', 'tom'].map(choice => (
                      <button
                        key={choice}
                        className={recallMama === choice ? 'selected' : ''}
                        aria-pressed={recallMama === choice}
                        onClick={() => setRecallMama(choice)}
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                  <strong lang="ru">{kot.russian}</strong>
                  <div
                    className="recall-choices"
                    role="group"
                    aria-label="Znaczenie słowa КОТ"
                  >
                    {['tom', 'dom', 'kot'].map(choice => (
                      <button
                        key={choice}
                        className={recallKot === choice ? 'selected' : ''}
                        aria-pressed={recallKot === choice}
                        onClick={() => setRecallKot(choice)}
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                </div>
                {recallMama &&
                  recallKot &&
                  (recallMama !== 'mama' || recallKot !== 'kot') && (
                    <p className="feedback" role="status">
                      Możesz jeszcze raz przyjrzeć się słowom i zmienić
                      odpowiedzi.
                    </p>
                  )}
                <button
                  className="primary"
                  disabled={recallMama !== 'mama' || recallKot !== 'kot'}
                  onClick={() => advance(10)}
                >
                  Zobacz, co umiesz <span aria-hidden="true">↗</span>
                </button>
              </>
            )}
            {step === 8 && (
              <>
                <div className="success-mark" aria-hidden="true">
                  ✓
                </div>
                <span className="eyebrow">PIERWSZY KROK ZA TOBĄ</span>
                <h1>
                  Trzy słowa. <em>Jedno zdanie.</em>
                </h1>
                <p className="lead">
                  Samodzielnie rozpoznajesz <span lang="ru">МАМА</span> i{' '}
                  <span lang="ru">КОТ</span>. Poznałeś też{' '}
                  <span lang="ru">ТОМ</span> i zdanie{' '}
                  <span lang="ru">Это мама</span>. Możesz wrócić, kiedy masz
                  ochotę.
                </p>
                <button className="primary" onClick={restart}>
                  Przejdź jeszcze raz <span aria-hidden="true">↗</span>
                </button>
              </>
            )}
          </section>
        )}
      </main>
      {section !== 'search' && (
        <Navigation section={section} onChange={navigate} />
      )}
    </div>
  );
}
