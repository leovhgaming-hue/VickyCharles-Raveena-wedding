/** Fine gold ornamental divider (no crosses — the church footage carries those). */
export const Ornament = ({ className = '', tone = 'gold' }: { className?: string; tone?: 'gold' | 'light' }) => (
  <svg className={`ornament ornament--${tone} ${className}`} viewBox="0 0 240 16" aria-hidden="true" focusable="false">
    <line x1="0" y1="8" x2="96" y2="8" />
    <line x1="144" y1="8" x2="240" y2="8" />
    <path d="M104 8 Q112 1 120 8 Q128 15 136 8" fill="none" />
    <path d="M104 8 Q112 15 120 8 Q128 1 136 8" fill="none" />
    <circle cx="120" cy="8" r="2.2" />
    <circle cx="99" cy="8" r="1.2" />
    <circle cx="141" cy="8" r="1.2" />
  </svg>
)
