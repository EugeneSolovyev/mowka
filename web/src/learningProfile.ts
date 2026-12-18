import catalog from './catalog.json';

export type Skill = 'audio' | 'reading' | 'speaking';
export type Profile = {
  version: 1;
  goal: string;
  russian: string;
  cyrillic: string;
  hidden: string[];
  order: string[];
  evidence: Record<
    string,
    { first: string; audio?: boolean; reading?: boolean; reviewed?: boolean }
  >;
  activities: string[];
};

export const cards = ['next', 'progress', 'achievements', 'collection'];
export const emptyProfile = (): Profile => ({
  version: 1,
  goal: '',
  russian: '',
  cyrillic: '',
  hidden: [],
  order: [...cards],
  evidence: {},
  activities: [],
});
const key = 'mowka:profile:v1';
export function readProfile(): Profile {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (!value || value.version !== 1) return emptyProfile();
    const base = emptyProfile();
    for (const field of ['goal', 'russian', 'cyrillic'] as const) {
      if (typeof value[field] === 'string') base[field] = value[field];
    }
    const validCards = (items: unknown): string[] =>
      Array.isArray(items)
        ? [...new Set(items.filter((id): id is string => cards.includes(id)))]
        : [];
    base.hidden = validCards(value.hidden);
    const order = validCards(value.order);
    base.order = [...order, ...cards.filter(id => !order.includes(id))];
    base.activities = Array.isArray(value.activities)
      ? value.activities.filter((id: unknown) => typeof id === 'string')
      : [];
    for (const word of catalog) {
      const entry = value.evidence?.[word.id];
      if (
        entry &&
        typeof entry.first === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(entry.first)
      ) {
        base.evidence[word.id] = {
          first: entry.first,
          audio: entry.audio === true,
          reading: entry.reading === true,
          reviewed: entry.reviewed === true,
        };
      }
    }
    return base;
  } catch {
    return emptyProfile();
  }
}

export function saveProfile(profile: Profile) {
  try {
    localStorage.setItem(key, JSON.stringify(profile));
  } catch {
    /* Practice remains available without storage. */
  }
}

export function recordEvidence(
  profile: Profile,
  id: string,
  skill: Skill,
  date: string
): Profile {
  if (!catalog.some(word => word.id === id) || skill === 'speaking')
    return profile;
  const previous = profile.evidence[id] ?? { first: date };
  const entry = { ...previous, [skill]: true };
  if (
    skill === 'reading' &&
    previous.first < date &&
    previous.audio &&
    previous.reading
  )
    entry.reviewed = true;
  return { ...profile, evidence: { ...profile.evidence, [id]: entry } };
}

export function unlocked(profile: Profile): string[] {
  return catalog
    .filter(
      word =>
        profile.evidence[word.id]?.audio && profile.evidence[word.id]?.reading
    )
    .map(word => word.id);
}

export function completeActivity(profile: Profile, id: string): Profile {
  return profile.activities.includes(id)
    ? profile
    : { ...profile, activities: [...profile.activities, id] };
}

export const localDate = () => {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');
};
