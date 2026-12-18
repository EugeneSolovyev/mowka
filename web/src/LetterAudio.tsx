import WordAudio from './WordAudio';
import { alphabetAudio } from './alphabetData';

export default function LetterAudio({
  letter,
  speed = 1,
  image,
  onActivate,
  onPlaybackStarted,
}: {
  letter: string;
  speed?: number;
  image?: string;
  onActivate?: () => void;
  onPlaybackStarted?: () => void;
}) {
  return (
    <WordAudio
      src={alphabetAudio(letter, 'letter')}
      speed={speed}
      label={'Posłuchaj nazwy litery ' + letter}
      onActivate={onActivate}
      onPlaybackStarted={onPlaybackStarted}
    >
      {image && <img src={image} alt="" loading="lazy" />}
      <span lang="ru">{letter}</span>
    </WordAudio>
  );
}
