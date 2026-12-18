import syllableData from './searchSyllables.json';
import catalog from './catalog.json';

type Point = [number, number];
type SceneObject = {
  wordId: string;
  // Coordinates use the 900 × 600 illustration space.
  box: [number, number, number, number];
  polygon?: Point[];
};

export const searchScenes = [
  {
    id: 'home',
    title: 'Dom',
    image: '/assets/scenes/scene-home-v2.webp',
    round: {
      goal: 'Urządź pokój — znajdź 4 obiekty',
      words: ['word-01', 'word-05', 'word-15', 'word-07'],
      event: 'Kot czyta gazetę!',
    },
    objects: [
      { wordId: 'word-01', box: [624, 348, 224, 219] },
      { wordId: 'word-03', box: [25, 417, 263, 140] },
      { wordId: 'word-05', box: [340, 319, 197, 72] },
      { wordId: 'word-06', box: [532, 307, 87, 67] },
      { wordId: 'word-07', box: [502, 266, 62, 65] },
      { wordId: 'word-08', box: [391, 268, 116, 56] },
      { wordId: 'word-09', box: [330, 232, 63, 101] },
      { wordId: 'word-10', box: [296, 283, 48, 77] },
      { wordId: 'word-65', box: [587, 155, 313, 193] },
      { wordId: 'word-14', box: [0, 0, 200, 331] },
      { wordId: 'word-15', box: [204, 48, 142, 390] },
      { wordId: 'word-20', box: [588, 22, 126, 128] },
    ],
  },
  {
    id: 'city',
    title: 'Miasto',
    image: '/assets/scenes/scene-city-v2.webp',
    round: {
      goal: 'Przygotuj spacer — znajdź 4 obiekty',
      words: ['word-22', 'word-50', 'word-27', 'word-20'],
      event: 'Autobus dojechał na przystanek!',
    },
    objects: [
      { wordId: 'word-22', box: [10, 398, 216, 193] },
      { wordId: 'word-50', box: [624, 249, 272, 211] },
      {
        wordId: 'word-27',
        box: [230, 0, 519, 438],
        polygon: [
          [230, 0],
          [749, 0],
          [710, 89],
          [567, 130],
          [531, 239],
          [531, 438],
          [431, 438],
          [433, 225],
          [393, 145],
          [290, 105],
        ],
      },
      { wordId: 'word-20', box: [746, 16, 97, 112] },
      { wordId: 'word-08', box: [336, 339, 71, 37] },
      { wordId: 'word-03', box: [183, 430, 119, 146] },
      { wordId: 'word-28', box: [187, 305, 103, 91] },
      { wordId: 'word-13', box: [48, 213, 78, 201] },
      { wordId: 'word-12', box: [303, 427, 157, 137] },
    ],
  },
] satisfies {
  id: string;
  title: string;
  image: string;
  round: { goal: string; words: string[]; event: string };
  objects: SceneObject[];
}[];

export function sceneWord(id: string) {
  const word = catalog.find(item => item.id === id);
  if (!word) throw new Error('Unknown scene word: ' + id);
  return word;
}

export function sceneAudio(id: string) {
  return '/assets/audio/catalog/' + id + '.mp3';
}

export const syllables: Record<string, string[]> = syllableData;
