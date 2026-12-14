import { Layers3 } from 'lucide-react'

// An exploded isometric view of the retail application's three layers.
const layers = [
  { y: 195, fill: 'data-plate', stroke: '#4a8a77', label: 'Database', tech: 'MySQL' },
  { y: 125, fill: 'api-plate', stroke: '#5aac8f', label: 'Backend', tech: 'Laravel' },
  { y: 55, fill: 'ui-plate', stroke: '#9eecd0', label: 'Frontend', tech: 'Next.js' },
]

export default function Stack() {
  return (
    <figure className="blueprint">
      <figcaption>
        <Layers3 size={15} aria-hidden="true" /> System architecture
      </figcaption>
      <svg
        viewBox="0 0 480 350"
        role="img"
        aria-label="Exploded diagram of the retail system. Next.js frontend, Laravel backend, and MySQL database."
      >
        <defs>
          <linearGradient id="ui-plate" x2=".9" y2="1">
            <stop stopColor="#44836e" />
            <stop offset=".63" stopColor="#224f40" />
            <stop offset="1" stopColor="#3d715c" />
          </linearGradient>
          <linearGradient id="api-plate" x2="1" y2=".85">
            <stop stopColor="#345e50" />
            <stop offset="1" stopColor="#19382e" />
          </linearGradient>
          <linearGradient id="data-plate" x2="1" y2="1">
            <stop stopColor="#284d41" />
            <stop offset="1" stopColor="#172e29" />
          </linearGradient>
          <pattern
            id="plate-grid"
            width="17"
            height="17"
            patternUnits="userSpaceOnUse"
            patternTransform="matrix(1 .48 -1 .48 0 0)"
          >
            <path d="M17 0H0V17" stroke="#ccffe3" strokeWidth=".8" opacity=".34" fill="none" />
          </pattern>
        </defs>
        <g fill="none" stroke="#527466" strokeDasharray="3 5">
          <path d="M67 124v144m134-205v144m135-80v142m-135-78v145" />
        </g>
        {layers.map(({ y, fill, stroke, label, tech }) => (
          <g key={label} transform={`translate(0 ${y})`}>
            <path
              d="M64 65 199 0 336 65 201 132Z"
              fill={`url(#${fill})`}
              stroke={stroke}
              strokeLinejoin="round"
            />
            <path
              d="M64 65 201 132 336 65v10l-135 67L64 75Z"
              fill="#162c24"
              stroke={stroke}
              strokeLinejoin="round"
            />
            <path d="M64 65 201 132 336 65M201 132v9" fill="none" stroke={stroke} />
            <path d="M65 65 199 1 335 65 201 131Z" fill="url(#plate-grid)" />
            <path
              d="M76 65 199 6 324 65 201 125Z"
              fill="none"
              stroke={stroke}
              opacity=".55"
              strokeWidth=".7"
            />
            <path d="m89 81 18 9m5 2 7 4" fill="none" stroke={stroke} strokeWidth="2.3" />
            <path d="m324 62 17-9h18" stroke="#7aa38d" fill="none" />
            <circle cx="324" cy="62" r="2.4" fill="#b0f2cd" />
            <text x="365" y="54" fill="#d8e6dc" fontSize="13" fontWeight="550">
              {label}
            </text>
            <text x="365" y="70" fill="#90a99c" fontFamily="monospace" fontSize="11">
              {tech}
            </text>
          </g>
        ))}
        <g
          transform="matrix(1 .48 -1 .48 199 65)"
          fill="none"
          stroke="#c6ffda"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m39 34-12 12 12 12m25-24 12 12-12 12m-7-32-11 38" />
        </g>
      </svg>
      <span className="blueprint-caption">Retail Management System</span>
    </figure>
  )
}
