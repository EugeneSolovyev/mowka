import LetterAudio from './LetterAudio';
import WordAudio from './WordAudio';
import { findLetter } from './alphabetData';

export default function WordLetters({
  word,
  audio,
  speed,
}: {
  word: string;
  audio: string;
  speed: number;
}) {
  return (
    <div className="guided-letters">
      <p>Dotknij litery, aby usłyszeć jej nazwę. Posłuchaj też całego słowa.</p>
      <div className="letter-row" aria-label="Litery słowa">
        {[...word].map((letter, index) =>
          findLetter(letter) ? (
            <LetterAudio key={index} letter={letter} speed={speed} />
          ) : null
        )}
        <WordAudio src={audio} speed={speed} />
      </div>
    </div>
  );
}
