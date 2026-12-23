export function TimelineNav({ pages, currentPage, onSelect }) {
  return (
    <nav className="timeline" aria-label="활동 월별 목차">
      {pages.map(({ id, label, activity }, index) => (
        <button
          key={id}
          aria-current={currentPage === index ? 'page' : undefined}
          aria-label={activity?.label ?? label}
          onClick={() => onSelect(index)}
        >
          {label}
        </button>
      ))}
    </nav>
  )
}
