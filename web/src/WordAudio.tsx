import { useEffect, useRef, useState, type ReactNode } from 'react';

let activeAudio: HTMLAudioElement | null = null;

export function playWord(
  src: string,
  speed = 1
): {
  element: HTMLAudioElement;
  playback: Promise<void>;
} {
  const element = new Audio(src);
  element.playbackRate = speed;
  if (activeAudio) activeAudio.pause();
  activeAudio = element;
  element.onended = () => {
    if (activeAudio === element) activeAudio = null;
  };
  return { element, playback: element.play() };
}

export default function WordAudio({
  src,
  speed = 1,
  label,
  children,
  onActivate,
  onPlaybackStarted,
}: {
  src: string;
  speed?: number;
  label?: string;
  children?: ReactNode;
  onActivate?: () => void;
  onPlaybackStarted?: () => void;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const element = audio.current;
    return () => {
      if (element && !element.paused) element.pause();
      if (activeAudio === element) activeAudio = null;
    };
  }, []);

  const stopLabel = label ? 'Zatrzymaj: ' + label : 'Zatrzymaj wymowę';

  async function toggle() {
    const element = audio.current;
    if (!element) return;
    if (!element.paused) {
      element.pause();
      element.currentTime = 0;
      setPlaying(false);
      return;
    }
    setError(false);
    try {
      await element.play();
    } catch (reason) {
      if (reason instanceof DOMException && reason.name === 'AbortError')
        return;
      setPlaying(false);
      setError(true);
    }
  }

  return (
    <div className="word-audio">
      {/* The adjacent word provides the transcript for this single-word recording. */}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio
        ref={audio}
        src={src}
        preload="none"
        onLoadedMetadata={() => {
          if (audio.current) audio.current.playbackRate = speed;
        }}
        onPlay={() => {
          if (activeAudio && activeAudio !== audio.current) activeAudio.pause();
          activeAudio = audio.current;
          setPlaying(true);
          onPlaybackStarted?.();
        }}
        onPause={() => {
          if (activeAudio === audio.current) activeAudio = null;
          setPlaying(false);
        }}
        onEnded={() => {
          if (activeAudio === audio.current) activeAudio = null;
          setPlaying(false);
          if (audio.current) audio.current.currentTime = 0;
        }}
        onError={() => {
          setPlaying(false);
          setError(true);
        }}
      />
      <button
        type="button"
        onClick={() => {
          onActivate?.();
          toggle();
        }}
        aria-label={playing ? stopLabel : (label ?? 'Posłuchaj wymowy')}
        title={label ?? (playing ? 'Zatrzymaj wymowę' : 'Posłuchaj wymowy')}
      >
        {children ?? (
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            {playing ? (
              <path d="M6 6h12v12H6z" />
            ) : (
              <>
                <path d="M2 9h4V7h2V5h2v14H8v-2H6v-2H2z" />
                <path d="M12 9h2v2h1v2h-1v2h-2v-2h1v-2h-1z" />
                <path d="M15 6h2v2h2v3h1v2h-1v3h-2v2h-2v-2h2v-3h1v-2h-1V8h-2z" />
                <path d="M18 3h2v2h2v3h1v8h-1v3h-2v2h-2v-2h2v-3h1V8h-1V5h-2z" />
              </>
            )}
          </svg>
        )}
      </button>
      {error && (
        <p role="status">Nie udało się odtworzyć nagrania. Spróbuj ponownie.</p>
      )}
    </div>
  );
}
