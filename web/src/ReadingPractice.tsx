import { useState } from 'react';
import { builtWord, checkBuild, createBuild, firstMismatch } from './readingSession';
import { letterMap, readHistory, readingGroups, recommendLevel, repeatedPair, saveSession, type ReadingResult } from './adaptiveReading';

type Stage = 'level' | 'diagnostic' | 'recommendation' | 'learn' | 'build' | 'read' | 'transfer' | 'done';
const diagnostic = [readingGroups[0].words[1], readingGroups[1].words[0]];

export default function ReadingPractice({ onClose }: { onClose: () => void }) {
  const [stage, setStage] = useState<Stage>('level');
  const [self, setSelf] = useState(0);
  const [diagnosticAnswers, setDiagnosticAnswers] = useState<boolean[]>([]);
  const [level, setLevel] = useState(0);
  const [index, setIndex] = useState(0);
  const [build, setBuild] = useState(() => createBuild('МАМА'));
  const [extra, setExtra] = useState(false);
  const [hinted, setHinted] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [choice, setChoice] = useState('');
  const [mistakes, setMistakes] = useState(0);
  const [confusions, setConfusions] = useState<string[]>([]);
  const [compare, setCompare] = useState(false);
  const [results, setResults] = useState<ReadingResult[]>([]);
  const [history] = useState(readHistory);
  const [sessionId] = useState(() => crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`);
  const group = readingGroups[level];
  const word = stage === 'transfer' ? group.transfer : group.words[index];

  function move(next: Stage) {
    setStage(next); setChoice(''); setHinted(false); setShowImage(false); setMistakes(0);
    window.scrollTo?.(0, 0);
  }
  function selectTile(id: number) {
    setBuild(previous => {
      if (previous.feedback === 'correct') return previous;
      if (!previous.selected.includes(id) && previous.selected.length >= word.ru.length) return previous;
      const selected = previous.selected.includes(id) ? previous.selected.filter(v => v !== id) : [...previous.selected, id];
      return { ...previous, selected, feedback: 'none' };
    });
  }
  function startBuild() {
    setExtra(false); setBuild(createBuild(word.ru)); move('build');
  }
  function chooseDiagnostic(answer: boolean) {
    const next = [...diagnosticAnswers, answer];
    setDiagnosticAnswers(next);
    if (next.length === diagnostic.length) setLevel(recommendLevel(self, next));
    move(next.length === diagnostic.length ? 'recommendation' : 'diagnostic');
  }
  function revealHint() { setHinted(true); setUsedHint(true); }
  function finishWord(skipped: boolean) {
    const assemblyMistakes = stage === 'read' || stage === 'build' ? build.attempts - (build.feedback === 'correct' ? 1 : 0) : 0;
    const updated = [...results, { id: word.id, correct: !skipped, hinted: usedHint, mistakes: mistakes + Math.max(0, assemblyMistakes), skipped, confusions }];
    setResults(updated);
    setUsedHint(false); setConfusions([]); setCompare(false);
    if (stage === 'transfer') {
      saveSession({ id: sessionId, level, results: updated });
      move('done');
    } else if (index + 1 < group.words.length) {
      setIndex(index + 1); move('learn');
    } else move('transfer');
  }
  const recommended = recommendLevel(self, diagnosticAnswers);
  const diagnosticWord = diagnostic[diagnosticAnswers.length];
  const mismatch = firstMismatch(build, word.ru);
  const letters = letterMap([...history.sessions.flatMap(session => session.results), ...results]);
  const pairs = [...history.sessions.flatMap(s => s.results.flatMap(r => r.confusions ?? [])), ...results.flatMap(r => r.confusions ?? []), ...confusions];
  const repeated = repeatedPair(pairs, word.ru);
  return <section className="lesson">
    <button className="catalog-back" onClick={onClose}>← Wróć do menu</button>
    <span className="eyebrow">MÓWKA / CZYTANIE</span>
    {stage === 'level' && <>
      <h1>Wybierz <em>punkt startu.</em></h1>
      <p className="lead">Jak dobrze znasz cyrylicę? Potem spróbujesz dwóch słów.</p>
      <div className="choices">{['Dopiero zaczynam', 'Znam część liter', 'Czytam proste słowa'].map((label, i) =>
        <button key={label} className={self === i ? 'choice selected' : 'choice'} aria-pressed={self === i} onClick={() => setSelf(i)}>{label}</button>)}</div>
      <button className="primary" onClick={() => move('diagnostic')}>Sprawdź punkt startu →</button>
    </>}
    {stage === 'diagnostic' && diagnosticWord && <>
      <h1>Co to <em>znaczy?</em></h1>
      <p className="lead">Próba {diagnosticAnswers.length + 1} / {diagnostic.length}. Wybierz znaczenie lub pomiń.</p>
      <div className="reading-card"><span>PRZECZYTAJ</span><strong lang="ru">{diagnosticWord.ru}</strong></div>
      <div className="choices">{diagnosticWord.alternatives.map(option => <button key={option} className={choice === option ? 'choice selected' : 'choice'} aria-pressed={choice === option} onClick={() => setChoice(option)}>{option}</button>)}</div>
      <button className="primary" disabled={!choice} onClick={() => {
        chooseDiagnostic(choice === diagnosticWord.pl);
      }}>Dalej →</button>
      <div className="text-actions"><button onClick={() => chooseDiagnostic(false)}>Nie wiem</button></div>
    </>}
    {stage === 'recommendation' && <>
      <h1>Twój <em>poziom.</em></h1>
      <p className="lead">Polecamy „{readingGroups[recommended].name}”. Możesz wybrać inną grupę.</p>
      <div className="choices">{readingGroups.map((entry, i) => <button key={entry.name} className={level === i ? 'choice selected' : 'choice'} aria-pressed={level === i} onClick={() => setLevel(i)}>{entry.name}{i === recommended ? ' · polecane' : ''}</button>)}</div>
      <button className="primary" onClick={() => move('learn')}>Zacznij ćwiczenie →</button>
    </>}
    {stage === 'learn' && <>
      <h1>Poznaj <em>słowo.</em></h1>
      <div className="catalog-card"><img src={word.image} alt={`Ilustracja: ${word.pl}`} /><div className="word-caption"><strong lang="ru">{word.ru}</strong><span>{word.pl}</span></div></div>
      <p className="lead">Przyjrzyj się słowu. Za chwilę ułożysz je z liter.</p>
      <button className="primary" onClick={startBuild}>Ułóż słowo →</button>
    </>}
    {stage === 'build' && <>
      <h1>Ułóż <em>{word.pl}.</em></h1>
      <p className="lead">Wybierz litery w kolejności. Dotknij wybranej litery, aby ją cofnąć.</p>
      <div className="answer-box" aria-label="Ułożone litery">{builtWord(build) || <span>Twoje słowo</span>}</div>
      <div className="tiles practice-tiles">{build.tiles.map(tile => <button key={tile.id} aria-pressed={build.selected.includes(tile.id)} onClick={() => selectTile(tile.id)}>{tile.letter}</button>)}</div>
      <div className="text-actions">
        <button onClick={() => { if (hinted) setHinted(false); else revealHint(); }}>{hinted ? 'Ukryj zapis' : 'Pokaż zapis'}</button>
        <button onClick={() => { setExtra(!extra); setBuild({ ...createBuild(word.ru, !extra), attempts: build.attempts }); }}>{extra ? 'Bez dodatkowych liter' : 'Trudniej'}</button>
      </div>
      {hinted && <p className="hint" lang="ru">{word.ru}</p>}
      {build.feedback === 'retry' && <p role="status">Spróbuj zmienić kolejność liter.</p>}
      {build.attempts >= 2 && build.feedback !== 'correct' && <p role="status">Możesz pokazać zapis lub pominąć słowo.</p>}
      {build.feedback === 'retry' && mismatch !== undefined && <button className="catalog-back" onClick={revealHint}>Sprawdź pozycję {mismatch + 1}</button>}
      {hinted && mismatch !== undefined && <p className="hint">Na pozycji {mismatch + 1} jest litera <span lang="ru">{word.ru[mismatch]}</span>.</p>}
      {repeated && <><button className="catalog-back" onClick={() => { setCompare(!compare); setUsedHint(true); }}>Porównaj litery</button>
        {compare && <p className="hint" lang="ru">{repeated[0]} · {repeated[1]}</p>}</>}
      <button className="primary" disabled={build.selected.length !== word.ru.length} onClick={() => {
        if (build.feedback === 'correct') move('read');
        else {
          if (mismatch !== undefined) {
            const pair = [word.ru[mismatch], builtWord(build)[mismatch]].sort().join('');
            setConfusions(previous => [...previous, pair]);
          }
          setBuild(previous => checkBuild(previous, word.ru));
        }
      }}>{build.feedback === 'correct' ? 'Sprawdź czytanie' : 'Sprawdź'} →</button>
      <div className="text-actions"><button onClick={() => setBuild(previous => ({ ...previous, selected: [], feedback: 'none' }))}>Zacznij od nowa</button><button onClick={() => finishWord(true)}>Pomiń</button></div>
    </>}
    {(stage === 'read' || stage === 'transfer') && <>
      <h1>{stage === 'transfer' ? 'Nowe słowo.' : 'Co to znaczy?'}</h1>
      <div className="reading-card"><span>PRZECZYTAJ</span><strong lang="ru">{word.ru}</strong></div>
      {stage === 'read' && <>
        <div className="text-actions"><button onClick={() => { setShowImage(!showImage); revealHint(); }}>{showImage ? 'Ukryj ilustrację' : 'Pokaż ilustrację'}</button></div>
        {showImage && <div className="catalog-card"><img src={word.image} alt={`Ilustracja: ${word.pl}`} /></div>}
      </>}
      <div className="choices">{word.alternatives.map(option => <button key={option} className={choice === option ? 'choice selected' : 'choice'} aria-pressed={choice === option} onClick={() => setChoice(option)}>{option}</button>)}</div>
      {mistakes > 0 && <p role="status">Przyjrzyj się literom i spróbuj ponownie.</p>}
      {mistakes >= 2 && <p>Możesz otworzyć podpowiedź lub pominąć słowo.</p>}
      {hinted && <p className="hint">{word.ru} · {word.pl}</p>}
      <button className="primary" disabled={!choice} onClick={() => {
        if (choice !== word.pl) { setMistakes(mistakes + 1); setChoice(''); return; }
        finishWord(false);
      }}>Dalej →</button>
      <div className="text-actions"><button onClick={revealHint}>Podpowiedź</button><button onClick={() => finishWord(true)}>Pomiń</button></div>
    </>}
    {stage === 'done' && <>
      <h1>Twój <em>postęp.</em></h1>
      <p className="lead">Mapa słów z tej sesji</p>
      <div className="choices">{results.map(result => {
        const entry = [...group.words, group.transfer].find(w => w.id === result.id)!;
        return <div className="choice" key={result.id}><span lang="ru">{entry.ru}</span><span>{result.skipped ? 'Pominięte' : result.hinted ? 'Z podpowiedzią' : result.mistakes ? 'Po próbie' : 'Rozpoznane'}</span></div>;
      })}</div>
      <h2>Mapa liter</h2>
      <p className="lead">Liczba różnych słów rozpoznanych bez podpowiedzi i pomyłek.</p>
      <div className="tiles practice-tiles">{letters.map(({ letter, words }) =>
        <div className="choice" key={letter}><span lang="ru">{letter}</span><small>{words}</small></div>)}</div>
      <p className="lead">Ukończone sesje na tym urządzeniu: {history.sessions.length + 1}.</p>
      <button className="primary" onClick={onClose}>Wróć do menu →</button>
    </>}
  </section>;
}
