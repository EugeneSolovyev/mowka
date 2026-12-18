import syllableData from './searchSyllables.json';
import catalog from './catalog.json';

type SceneObject = {
  wordId: string;
  // Bounding boxes in the 900 × 600 scene illustration.
  box: [number, number, number, number];
};

export const searchScenes = [
  {
    id: 'home',
    title: 'Dom',
    round: {
      goal: 'Urządź pokój — znajdź 4 obiekty',
      words: ['word-01', 'word-05', 'word-15', 'word-07'],
      event: 'Kot odpoczywa na fotelu!',
      actor: '🐈',
      destination: '🪑',
      path: [86, 85, 37, 82],
    },
    image: '/assets/scenes/home.webp',
    objects: [
      { wordId: 'word-01', box: [738, 460, 78, 103] },
      { wordId: 'word-03', box: [100, 495, 155, 82] },
      { wordId: 'word-05', box: [373, 448, 55, 39] },
      { wordId: 'word-06', box: [426, 420, 50, 54] },
      { wordId: 'word-07', box: [531, 430, 38, 43] },
      { wordId: 'word-08', box: [574, 431, 77, 45] },
      { wordId: 'word-09', box: [661, 414, 51, 65] },
      { wordId: 'word-10', box: [486, 428, 28, 47] },
      { wordId: 'word-11', box: [300, 432, 65, 156] },
      { wordId: 'word-14', box: [21, 293, 180, 122] },
      { wordId: 'word-15', box: [123, 108, 61, 93] },
      { wordId: 'word-20', box: [486, 51, 72, 76] },
    ],
  },
  {
    id: 'city',
    title: 'Miasto',
    round: {
      goal: 'Przygotuj spacer — znajdź 4 obiekty',
      words: ['word-22', 'word-50', 'word-27', 'word-20'],
      event: 'Autobus dojechał na przystanek!',
      actor: '🚌',
      destination: '🚏',
      path: [88, 43, 76, 56],
    },
    image: '/assets/scenes/city.webp',
    objects: [
      { wordId: 'word-22', box: [22, 350, 147, 116] },
      { wordId: 'word-50', box: [714, 210, 165, 109] },
      { wordId: 'word-27', box: [440, 0, 226, 352] },
      { wordId: 'word-20', box: [389, 88, 66, 75] },
      { wordId: 'word-08', box: [795, 414, 65, 43] },
      { wordId: 'word-03', box: [485, 408, 115, 64] },
      { wordId: 'word-28', box: [4, 478, 141, 91] },
      { wordId: 'word-13', box: [287, 185, 74, 215] },
      { wordId: 'word-12', box: [185, 355, 122, 114] },
    ],
  },
] satisfies {
  id: string;
  title: string;
  image: string;
  round: {
    goal: string;
    words: string[];
    event: string;
    actor: string;
    destination: string;
    path: [number, number, number, number];
  };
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
