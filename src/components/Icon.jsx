const shapes = {
  grid: <>{[3, 14].flatMap(x => [3, 14].map(y => <rect key={x + '-' + y} x={x} y={y} width="7" height="7" rx="1.7" />))}</>,
  expand: <path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4" />,
  shrink: <path d="M4 8h4V4m12 4h-4V4M8 20v-4H4m12 4v-4h4" />,
  image: <><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="9.5" r="1.45"/><path d="m4 18 5-4 3 2 5-5 4 4"/></>,
  next: <path d="m9 5 7 7-7 7" />,
  prev: <path d="m15 5-7 7 7 7" />,
  arrow: <path d="M3 12h17m-7-7 7 7-7 7" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
}

export function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shapes[name]}
    </svg>
  )
}
