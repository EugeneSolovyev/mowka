export type Section = 'cabinet' | 'lessons' | 'games' | 'library';

const items: { id: Section; label: string; icon: string }[] = [
  { id: 'cabinet', label: 'Pulpit', icon: 'M3 11 12 3l9 8v10h-6v-7H9v7H3z' },
  {
    id: 'lessons',
    label: 'Lekcje',
    icon: 'M3 5h6c2 0 3 1 4 3v13c-1-2-2-3-4-3H3z M13 8c1-2 2-3 4-3h4v13h-4c-2 0-3 1-4 3',
  },
  {
    id: 'games',
    label: 'Gry',
    icon: 'M7 8h10c2 0 3 2 4 5l1 5c0 3-3 3-5 0l-2-2H9l-2 2c-2 3-5 3-5 0l1-5c1-3 2-5 4-5z M6 12h5 M8.5 9.5v5 M16 12h1 M19 14h1',
  },
  {
    id: 'library',
    label: 'Biblioteka',
    icon: 'M3 4h7v7H3z M14 4h7v7h-7z M3 15h7v6H3z M14 15h7v6h-7z',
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
          onClick={() => onChange(item.id)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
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
