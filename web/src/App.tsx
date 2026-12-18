import { useState } from 'react';
import Navigation, { type Section } from './Navigation';
import FirstSession from './FirstSession';
import ReadingPractice from './ReadingPractice';
import SearchGame from './SearchGame';
import SkillLesson from './SkillLesson';
import PictureQuiz from './PictureQuiz';
import Library from './Library';
import {
  cards,
  completeActivity,
  localDate,
  readProfile,
  recordEvidence,
  saveProfile,
  unlocked,
  type Profile,
  type Skill,
} from './learningProfile';
import { readHistory } from './adaptiveReading';

type Activity = 'first' | 'practice' | 'search' | 'quiz' | Skill;
const cardNames: Record<string, string> = {
  next: 'Następna lekcja',
  progress: 'Postęp',
  achievements: 'Osiągnięcia',
  collection: 'Kolekcja',
};
const questions = [
  {
    key: 'goal',
    title: 'Po co uczysz się rosyjskiego?',
    options: ['Rozmowy z bliskimi', 'Podróże', 'Z ciekawości', 'Inny cel'],
  },
  {
    key: 'russian',
    title: 'Ile znasz rosyjskiego?',
    options: ['Zaczynam od zera', 'Rozumiem niektóre słowa', 'Znam podstawy'],
  },
  {
    key: 'cyrillic',
    title: 'Jak czytasz cyrylicę?',
    options: [
      'Jeszcze nie czytam',
      'Rozpoznaję niektóre litery',
      'Czytam proste słowa',
    ],
  },
] as const;

function Onboarding({
  profile,
  onSave,
}: {
  profile: Profile;
  onSave: (profile: Profile) => void;
}) {
  const [draft, setDraft] = useState(profile);
  const ready = questions.every(q =>
    q.options.some(option => option === draft[q.key])
  );
  return (
    <section className="page onboarding">
      <span className="eyebrow">MÓWKA / NA POCZĄTEK</span>
      <h1>Twój rosyjski</h1>
      <p className="lead">
        Kilka odpowiedzi pomoże dopasować początek nauki. Możesz je później
        zmienić.
      </p>
      <form
        onSubmit={event => {
          event.preventDefault();
          if (ready) onSave(draft);
        }}
      >
        {questions.map(q => (
          <fieldset className="panel" key={q.key}>
            <legend>{q.title}</legend>
            <div className="choice-list">
              {q.options.map(option => (
                <label className="radio-choice" key={option}>
                  <input
                    type="radio"
                    name={q.key}
                    checked={draft[q.key] === option}
                    onChange={() => setDraft({ ...draft, [q.key]: option })}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <button className="primary" type="submit" disabled={!ready}>
          Zapisz i przejdź dalej →
        </button>
      </form>
    </section>
  );
}

export default function App() {
  const [profile, setProfile] = useState(readProfile);
  const [section, setSection] = useState<Section>('cabinet');
  const [activity, setActivity] = useState<Activity | null>(null);
  const [panel, setPanel] = useState<
    'onboarding' | 'settings' | 'cards' | null
  >(() => {
    const p = readProfile();
    return p.goal && p.russian && p.cyrillic ? null : 'onboarding';
  });
  const [libraryCollection, setLibraryCollection] = useState(false);
  const [speed, setSpeed] = useState(() => {
    try {
      return localStorage.getItem('mowka:audio-speed') === 'slow' ? 0.75 : 1;
    } catch {
      return 1;
    }
  });
  function update(change: (p: Profile) => Profile) {
    setProfile(previous => {
      const next = change(previous);
      saveProfile(next);
      return next;
    });
  }
  function navigate(next: Section) {
    setSection(next);
    setPanel(null);
    setActivity(null);
    setLibraryCollection(false);
    window.scrollTo?.(0, 0);
  }
  function start(next: Activity) {
    setActivity(next);
    setPanel(null);
    window.scrollTo?.(0, 0);
  }
  function closeActivity() {
    setActivity(null);
    window.scrollTo?.(0, 0);
  }
  function evidence(id: string, skill: Skill) {
    update(p => recordEvidence(p, id, skill, localDate()));
  }
  function finish(id: string) {
    update(p => completeActivity(p, id));
  }
  function openCollection() {
    navigate('library');
    setLibraryCollection(true);
  }
  function changeSpeed(value: number) {
    setSpeed(value);
    try {
      localStorage.setItem(
        'mowka:audio-speed',
        value === 0.75 ? 'slow' : 'normal'
      );
    } catch {
      /* Optional storage. */
    }
  }
  function moveCard(index: number, offset: number) {
    update(p => {
      const order = [...p.order];
      [order[index], order[index + offset]] = [
        order[index + offset],
        order[index],
      ];
      return { ...p, order };
    });
  }
  const collected = unlocked(profile);
  const mastered = collected.filter(
    id => profile.evidence[id]?.reviewed
  ).length;
  const readingSessions = readHistory().sessions.length;
  const next =
    profile.activities.includes('first') ||
    profile.cyrillic === 'Czytam proste słowa'
      ? 'reading'
      : 'first';
  const achievements = [
    {
      name: 'Pierwszy krok',
      earned: profile.activities.length > 0 || readingSessions > 0,
    },
    { name: 'Mała kolekcja', earned: collected.length >= 5 },
    { name: 'Pamiętam słowo', earned: mastered > 0 },
  ];

  function renderContent() {
    if (panel === 'onboarding')
      return (
        <Onboarding
          profile={profile}
          onSave={p => {
            update(() => p);
            setPanel(null);
            navigate('cabinet');
          }}
        />
      );
    if (panel === 'settings')
      return (
        <section className="page">
          <button className="back-button" onClick={() => setPanel(null)}>
            ← Wróć
          </button>
          <span className="eyebrow">MÓWKA / OPCJE</span>
          <h1>Ustawienia</h1>
          <div className="panel">
            <h2>Tempo nagrań</h2>
            <div className="tab-strip">
              {[1, 0.75].map(value => (
                <button
                  key={value}
                  aria-pressed={speed === value}
                  onClick={() => changeSpeed(value)}
                >
                  {value === 1 ? 'Normalne' : 'Wolniejsze'}
                </button>
              ))}
            </div>
          </div>
          <div className="panel">
            <h2>Profil</h2>
            <button onClick={() => setPanel('onboarding')}>
              Edytuj odpowiedzi
            </button>
          </div>
        </section>
      );
    if (panel === 'cards')
      return (
        <section className="page">
          <button className="back-button" onClick={() => setPanel(null)}>
            ← Wróć
          </button>
          <h1>Układ pulpitu</h1>
          <p>Wybierz widoczne karty i ich kolejność.</p>
          {profile.order.map((id, i) => (
            <div className="panel arrange-row" key={id}>
              <label>
                <input
                  type="checkbox"
                  checked={!profile.hidden.includes(id)}
                  onChange={() =>
                    update(p => ({
                      ...p,
                      hidden: p.hidden.includes(id)
                        ? p.hidden.filter(x => x !== id)
                        : [...p.hidden, id],
                    }))
                  }
                />{' '}
                {cardNames[id]}
              </label>
              <div>
                <button
                  disabled={i === 0}
                  aria-label={'Przenieś wyżej: ' + cardNames[id]}
                  onClick={() => moveCard(i, -1)}
                >
                  ↑
                </button>
                <button
                  disabled={i === cards.length - 1}
                  aria-label={'Przenieś niżej: ' + cardNames[id]}
                  onClick={() => moveCard(i, 1)}
                >
                  ↓
                </button>
              </div>
            </div>
          ))}
          <button className="primary" onClick={() => setPanel(null)}>
            Gotowe
          </button>
        </section>
      );
    if (activity === 'first')
      return (
        <>
          <button className="back-button activity-back" onClick={closeActivity}>
            ← Wróć do lekcji
          </button>
          <FirstSession speed={speed} onComplete={() => finish('first')} />
        </>
      );
    if (activity === 'practice')
      return <ReadingPractice onClose={closeActivity} />;
    if (activity === 'quiz')
      return (
        <PictureQuiz
          speed={speed}
          onClose={closeActivity}
          onComplete={() => finish('quiz')}
        />
      );
    if (activity === 'search')
      return (
        <SearchGame
          speed={speed}
          onClose={closeActivity}
          onEvidence={evidence}
          onComplete={id => finish('search:' + id)}
        />
      );
    if (activity)
      return (
        <SkillLesson
          key={activity}
          skill={activity}
          speed={speed}
          onEvidence={evidence}
          onClose={closeActivity}
          onComplete={group => finish(activity + ':' + group)}
        />
      );
    if (section === 'cabinet')
      return (
        <section className="page cabinet">
          <div className="page-heading">
            <span className="eyebrow">MÓWKA / TWÓJ KABINET</span>
            <h1>Pulpit</h1>
          </div>
          <p className="lead">Twój rosyjski krok po kroku.</p>
          <div className="cabinet-grid">
            {profile.order
              .filter(id => !profile.hidden.includes(id))
              .map(id => (
                <article
                  className={
                    'panel cabinet-card ' + (id === 'next' ? 'featured' : '')
                  }
                  key={id}
                >
                  <span className="eyebrow">{cardNames[id]}</span>
                  {id === 'next' && (
                    <>
                      <h2>
                        {next === 'first' ? 'Pierwsze słowa' : 'Czytanie'}
                      </h2>
                      <p>
                        {next === 'first'
                          ? 'Poznaj pierwsze słowa zapisane cyrylicą.'
                          : 'Przeczytaj kilka krótkich słów.'}
                      </p>
                      <button className="primary" onClick={() => start(next)}>
                        Zacznij →
                      </button>
                    </>
                  )}
                  {id === 'progress' && (
                    <>
                      <h2>{collected.length} / 100 słów</h2>
                      <p>Rozpoznane ze słuchu i w czytaniu.</p>
                      <div className="progress-track">
                        <div style={{ width: collected.length + '%' }} />
                      </div>
                      <p>{mastered} utrwalonych w powtórce</p>
                    </>
                  )}
                  {id === 'achievements' && (
                    <>
                      <h2>
                        {achievements.filter(a => a.earned).length} /{' '}
                        {achievements.length}
                      </h2>
                      <ul className="achievement-list">
                        {achievements.map(a => (
                          <li key={a.name}>
                            {a.earned ? '✓' : '○'} {a.name}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {id === 'collection' && (
                    <>
                      <h2>{collected.length} rycin</h2>
                      <p>Twoje poznane ilustracje.</p>
                      <button onClick={openCollection}>
                        Otwórz kolekcję →
                      </button>
                    </>
                  )}
                </article>
              ))}
          </div>
          <button className="back-button" onClick={() => setPanel('cards')}>
            Dostosuj pulpit
          </button>
        </section>
      );
    if (section === 'lessons')
      return (
        <section className="page">
          <span className="eyebrow">MÓWKA / NAUKA</span>
          <h1>Lekcje</h1>
          <p className="lead">Wybierz sposób ćwiczenia.</p>
          <div className="tile-grid">
            {(
              [
                ['first', 'Pierwsze słowa', 'Krótka sesja na początek.'],
                ['reading', 'Czytanie', 'Rozpoznawaj słowa zapisane cyrylicą.'],
                [
                  'audio',
                  'Słuchanie',
                  'Łącz rosyjskie brzmienie ze znaczeniem.',
                ],
                [
                  'speaking',
                  'Mówienie',
                  'Posłuchaj i powtórz we własnym tempie.',
                ],
                [
                  'practice',
                  'Trening czytania',
                  'Dopasuj poziom i ćwicz litery w słowach.',
                ],
              ] as const
            ).map(([id, title, description]) => (
              <button
                className="panel activity-tile"
                key={id}
                onClick={() => start(id)}
              >
                <h2>{title}</h2>
                <p>{description}</p>
                <span>Otwórz →</span>
              </button>
            ))}
          </div>
        </section>
      );
    if (section === 'games')
      return (
        <section className="page">
          <span className="eyebrow">MÓWKA / ZABAWA</span>
          <h1>Gry</h1>
          <div className="tile-grid">
            <button
              className="panel activity-tile"
              onClick={() => start('search')}
            >
              <img src="/assets/engravings-v2/word-01.webp" alt="" />
              <h2>Znajdź na obrazku</h2>
              <p>Odkrywaj przedmioty i znajdź słowa w krótkiej rundzie.</p>
              <span>Zagraj →</span>
            </button>
            <button
              className="panel activity-tile"
              onClick={() => start('quiz')}
            >
              <img src="/assets/engravings-v2/word-07.webp" alt="" />
              <h2>Zgadnij słowo</h2>
              <p>Dobierz rosyjskie słowo do ilustracji.</p>
              <span>Zagraj →</span>
            </button>
          </div>
        </section>
      );
    return (
      <Library
        key={libraryCollection ? 'collection' : 'words'}
        speed={speed}
        profile={profile}
        initial={libraryCollection ? 'Kolekcja' : 'Słowa'}
      />
    );
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <button
          className="brand"
          onClick={() => {
            if (!profile.goal) setPanel('onboarding');
            else navigate('cabinet');
          }}
          aria-label="Mówka — pulpit"
        >
          Mówka<span aria-hidden="true">.</span>
        </button>
        {panel !== 'onboarding' && (
          <button
            className="settings-button"
            onClick={() => {
              setActivity(null);
              setPanel('settings');
            }}
            aria-label="Ustawienia"
          >
            Ustawienia <span aria-hidden="true">⚙</span>
          </button>
        )}
      </header>
      <main className="layout">{renderContent()}</main>
      {!activity && !panel && (
        <Navigation section={section} onChange={navigate} />
      )}
    </div>
  );
}
