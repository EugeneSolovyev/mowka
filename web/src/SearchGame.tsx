/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- The scrollable scene supports keyboard panning. */
import { useEffect, useRef, useState } from 'react';
import { sceneAudio, sceneWord, searchScenes, syllables } from './searchScenes';
import WordAudio, { playWord } from './WordAudio';
import type { Skill } from './learningProfile';

function SyllableHelp({ id, speed }: { id: string; speed: number }) {
  const [open, setOpen] = useState(false);
  const parts = syllables[id];
  if (!parts) return null;
  return (
    <div className="syllable-help">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(value => !value)}
      >
        {open ? 'Ukryj sylaby' : 'Posłuchaj sylab'}
      </button>
      {open && (
        <div className="syllable-parts">
          {parts.map((part, index) => (
            <WordAudio
              key={index}
              src={`/assets/audio/syllables/${id}-${index}.mp3`}
              speed={speed}
              label={`Sylaba ${index + 1}: ${part}`}
            >
              <span lang="ru">{part}</span>
            </WordAudio>
          ))}
          <WordAudio
            src={sceneAudio(id)}
            speed={speed}
            label="Posłuchaj całego słowa"
          />
        </div>
      )}
    </div>
  );
}

function SceneImage({
  sceneIndex,
  found,
  onFind,
}: {
  sceneIndex: number;
  found: string[];
  onFind: (id: string) => void;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const scaleRef = useRef(scale);
  const pinch = useRef<{ distance: number; scale: number } | null>(null);
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    function distance(event: TouchEvent) {
      return Math.hypot(
        event.touches[0].clientX - event.touches[1].clientX,
        event.touches[0].clientY - event.touches[1].clientY
      );
    }
    function start(event: TouchEvent) {
      if (event.touches.length === 2) {
        pinch.current = { distance: distance(event), scale: scaleRef.current };
      }
    }
    function move(event: TouchEvent) {
      if (
        event.touches.length !== 2 ||
        !pinch.current ||
        !pinch.current.distance
      )
        return;
      event.preventDefault();
      const next = Math.max(
        1,
        Math.min(
          2.5,
          (pinch.current.scale * distance(event)) / pinch.current.distance
        )
      );
      scaleRef.current = next;
      setScale(next);
    }
    function end() {
      pinch.current = null;
    }
    element.addEventListener('touchstart', start, { passive: true });
    element.addEventListener('touchmove', move, { passive: false });
    element.addEventListener('touchend', end);
    element.addEventListener('touchcancel', end);
    return () => {
      element.removeEventListener('touchstart', start);
      element.removeEventListener('touchmove', move);
      element.removeEventListener('touchend', end);
      element.removeEventListener('touchcancel', end);
    };
  }, []);
  function zoom() {
    const next = scaleRef.current > 1 ? 1 : 1.8;
    scaleRef.current = next;
    setScale(next);
  }
  const scene = searchScenes[sceneIndex];
  return (
    <>
      <button
        className="search-zoom"
        type="button"
        onClick={zoom}
        aria-pressed={scale > 1}
      >
        {scale > 1 ? 'Zmniejsz obraz' : 'Powiększ obraz'}
      </button>
      {scale > 1 && (
        <p className="scene-pan-hint">
          Przesuwaj obraz w bok, aby zobaczyć całą scenę.
        </p>
      )}
      <div
        className="search-viewport"
        ref={viewport}
        tabIndex={0}
        role="region"
        aria-label="Scena do wyszukiwania"
      >
        <div className="search-scene" style={{ width: scale * 100 + '%' }}>
          <img
            className="scene-art"
            src={scene.image}
            alt=""
            draggable={false}
          />
          {scene.objects.map(object => {
            const { wordId, box } = object;
            const item = sceneWord(wordId);
            const [x, y, width, height] = box;
            const done = found.includes(wordId);
            return (
              <button
                key={wordId}
                type="button"
                className={'search-object' + (done ? ' found' : '')}
                style={{
                  left: x / 9 + '%',
                  top: y / 6 + '%',
                  clipPath:
                    'polygon' in object && object.polygon
                      ? 'polygon(' +
                        object.polygon
                          .map(
                            ([px, py]) =>
                              ((px - x) / width) * 100 +
                              '% ' +
                              ((py - y) / height) * 100 +
                              '%'
                          )
                          .join(', ') +
                        ')'
                      : undefined,
                  width: width / 9 + '%',
                  height: height / 6 + '%',
                }}
                aria-label={item.pl + (done ? ' — znalezione' : '')}
                onClick={() => onFind(wordId)}
              >
                {done && <span aria-hidden="true">✓</span>}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default function SearchGame({
  speed = 1,
  onClose,
  onEvidence,
  onComplete,
}: {
  speed?: number;
  onClose?: () => void;
  onEvidence?: (id: string, skill: Skill) => void;
  onComplete?: (scene: string) => void;
}) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [mode, setMode] = useState<'round' | 'explore'>('round');
  const [taskIndex, setTaskIndex] = useState(0);
  const [found, setFound] = useState<string[]>([]);
  const [latest, setLatest] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');
  const [hint, setHint] = useState(false);
  const [assisted, setAssisted] = useState(false);
  const playback = useRef<HTMLAudioElement | null>(null);
  useEffect(() => () => playback.current?.pause(), []);
  const scene = searchScenes[sceneIndex];
  const words = scene.round.words;
  const tasks = [
    { id: words[0], audio: true },
    { id: words[1], audio: true },
    { id: words[0], audio: false },
    { id: words[2], audio: true },
    { id: words[0], audio: false, review: true },
    { id: words[3], audio: true },
    { id: words[1], audio: false },
    { id: words[3], audio: false },
  ];
  const task = tasks[taskIndex];
  const complete = taskIndex === tasks.length;
  const word = task ? sceneWord(task.id) : undefined;
  const latestWord = latest ? sceneWord(latest) : undefined;

  function reset(index: number) {
    playback.current?.pause();
    playback.current = null;
    setSceneIndex(index);
    setTaskIndex(0);
    setFound([]);
    setLatest(null);
    setFeedback('');
    setHint(false);
    setAssisted(false);
  }

  function pronounce(id: string) {
    try {
      const current = playWord(sceneAudio(id), speed);
      playback.current = current.element;
      void current.playback.catch(() => {
        if (playback.current === current.element)
          setFeedback('Możesz ponowić odsłuch przy słowie.');
      });
    } catch {
      setFeedback('Możesz ponowić odsłuch przy słowie.');
    }
  }

  function findObject(id: string) {
    if (mode === 'round' && !complete && id !== task.id) {
      setAssisted(true);
      setFeedback('Poszukaj jeszcze raz lub skorzystaj z podpowiedzi.');
      return;
    }
    setFound(previous => [id, ...previous.filter(item => item !== id)]);
    setLatest(id);
    setFeedback('');
    setHint(false);
    pronounce(id);
    if (mode === 'round' && !complete) {
      if (!assisted && !hint)
        onEvidence?.(id, task.audio ? 'audio' : 'reading');
      setAssisted(false);
      if (taskIndex === tasks.length - 1) onComplete?.(scene.id);
      setTaskIndex(previous => previous + 1);
    }
  }

  const learned = new Set(tasks.slice(0, taskIndex).map(item => item.id)).size;
  return (
    <section className="search-game">
      <header className="search-header">
        {onClose && (
          <button type="button" onClick={onClose}>
            ← Wróć
          </button>
        )}
        <h1>Znajdź na obrazku</h1>
        {mode === 'round' && (
          <span aria-label="Poznane słowa">
            {learned} / {words.length}
          </span>
        )}
      </header>
      <p className="search-goal">{scene.round.goal}</p>
      <div className="search-controls">
        <div className="search-tabs" aria-label="Wybierz scenę">
          {searchScenes.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={index === sceneIndex}
              onClick={() => index !== sceneIndex && reset(index)}
            >
              {item.title}
            </button>
          ))}
        </div>
        <div className="search-tabs" aria-label="Tryb gry">
          <button
            type="button"
            aria-pressed={mode === 'round'}
            onClick={() => {
              setMode('round');
              setFeedback('');
              setHint(false);
            }}
          >
            Runda
          </button>
          <button
            type="button"
            aria-pressed={mode === 'explore'}
            onClick={() => {
              setMode('explore');
              setFeedback('');
              setHint(false);
            }}
          >
            Odkrywaj
          </button>
        </div>
      </div>
      <div className="search-prompt">
        {mode === 'explore' && <strong>Dotknij dowolnego przedmiotu</strong>}
        {mode === 'round' && complete && <strong>Runda ukończona!</strong>}
        {mode === 'round' && !complete && task && word && (
          <>
            <span className="eyebrow">
              {task.review ? 'POWTÓRKA' : 'ZADANIE'} · {taskIndex + 1} /{' '}
              {tasks.length}
            </span>
            {task.audio ? (
              <WordAudio
                key={taskIndex}
                src={sceneAudio(word.id)}
                speed={speed}
                label="Posłuchaj słowa"
              >
                <span>🔊 Posłuchaj i znajdź</span>
              </WordAudio>
            ) : (
              <strong>
                Znajdź <span lang="ru">{word.ru}</span>
              </strong>
            )}
            <button
              type="button"
              onClick={() => {
                setHint(value => !value);
                setAssisted(true);
              }}
              aria-expanded={hint}
            >
              Podpowiedź
            </button>
            {hint && (
              <span className="search-hint">
                <span lang="ru">{word.ru}</span> · {word.pl}
              </span>
            )}
          </>
        )}
      </div>
      <SceneImage
        key={sceneIndex}
        sceneIndex={sceneIndex}
        found={found}
        onFind={findObject}
      />
      <div className="search-latest" role="status" aria-live="polite">
        {feedback ||
          (latestWord ? (
            <>
              ✓ <span lang="ru">{latestWord.ru}</span> · {latestWord.pl}
            </>
          ) : (
            'Najpierw posłuchaj, potem dotknij przedmiotu.'
          ))}
      </div>
      {latestWord && (
        <div className="search-word-actions">
          <WordAudio
            src={sceneAudio(latestWord.id)}
            speed={speed}
            label="Posłuchaj ponownie"
          >
            <span>🔊 Posłuchaj ponownie</span>
          </WordAudio>
          <SyllableHelp key={latestWord.id} id={latestWord.id} speed={speed} />
        </div>
      )}
      {mode === 'round' && complete && (
        <div className="search-event">
          <strong>{scene.round.event}</strong>
          <p>Możesz powtórzyć rundę lub odkrywać dalej.</p>
          <button type="button" onClick={() => reset(sceneIndex)}>
            Powtórz rundę
          </button>
        </div>
      )}
      {found.length > 0 && (
        <section className="search-found" aria-label="Znalezione słowa">
          <h2>Znalezione słowa · {found.length}</h2>
          <ol>
            {found.map(id => {
              const item = sceneWord(id);
              return (
                <li key={id}>
                  <strong lang="ru">{item.ru}</strong> · {item.pl}
                  <WordAudio src={sceneAudio(id)} speed={speed} />
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </section>
  );
}
