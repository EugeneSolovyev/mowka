export type Section =
  | 'today'
  | 'practice'
  | 'catalog'
  | 'alphabet'
  | 'search'
  | 'progress'
  | 'settings';

const items: {
  id: Section;
  label: string;
  accessible?: string;
  icon: string;
}[] = [
  {
    id: 'today',
    label: 'Dzisiaj',
    icon: 'M4 6h16v15H4z M8 3v6 M16 3v6 M4 11h16',
  },
  {
    id: 'practice',
    label: 'Czytanie',
    accessible: 'Ćwicz czytanie',
    icon: 'M4 5h6c2 0 3 1 4 2v13c-1-2-2-3-4-3H4z M14 7c1-1 2-2 4-2h3v12h-3c-2 0-3 1-4 3',
  },
  {
    id: 'catalog',
    label: 'Słownik',
    accessible: 'Słownik w obrazkach · 50',
    icon: 'M3 3h8v8H3z M14 3h7v8h-7z M3 14h8v7H3z M14 14h7v7h-7z',
  },
  {
    id: 'alphabet',
    label: 'Alfabet',
    icon: 'M3 19 9 5l6 14 M5 15h8 M17 8h4v11h-4',
  },
  {
    id: 'search',
    label: 'Szukaj',
    icon: 'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M15 15l6 6',
  },
  { id: 'progress', label: 'Postęp', icon: 'M5 20v-6 M12 20V5 M19 20V9' },
  {
    id: 'settings',
    label: 'Opcje',
    icon: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M9 3h6l1 3 3 1 2 4-2 3v3l-4 3-3-1-3 1-4-3v-3l-2-3 2-4 3-1z',
  },
];

export default function Navigation({
  section,
  onChange,
}: {
  section: Section;
  onChange: (section: Section) => void;
}) {
  return (
    <nav className="bottom-nav" aria-label="Menu główne">
      {items.map(item => (
        <button
          key={item.id}
          type="button"
          aria-current={section === item.id ? 'page' : undefined}
          aria-label={item.accessible ?? item.label}
          onClick={() => onChange(item.id)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={item.icon} />
          </svg>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
