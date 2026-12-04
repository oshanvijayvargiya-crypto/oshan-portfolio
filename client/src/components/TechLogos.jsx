export function CurvePunctuation({ flip = false }) {
  return (
    <svg
      width="74"
      height="28"
      viewBox="0 0 74 28"
      fill="none"
      className="flow-svg-curve"
      style={{ transform: flip ? 'scaleY(-1)' : undefined }}
      aria-hidden="true"
    >
      <path
        d="M2 18C16 2 28 26 42 12C53 1 63 14 72 10"
        stroke="url(#orangeCurveGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="70" cy="10" r="3" fill="#ffa94d" />
      <defs>
        <linearGradient id="orangeCurveGrad" x1="2" y1="14" x2="72" y2="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff4d00" />
          <stop offset="1" stopColor="#ffa94d" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function TechLogoBadge({ name }) {
  const icons = {
    React: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#61dafb" strokeWidth="1.6">
        <circle cx="12" cy="12" r="2.2" fill="#61dafb" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    ),
    JavaScript: (
      <svg viewBox="0 0 24 24" width="22" height="22">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#f7df1e" />
        <text x="12" y="17" textAnchor="middle" fill="#111" fontSize="10" fontWeight="800" fontFamily="monospace">
          JS
        </text>
      </svg>
    ),
    HTML5: (
      <svg viewBox="0 0 24 24" width="22" height="22">
        <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" fill="#e34f26" />
        <text x="12" y="15" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="800" fontFamily="monospace">
          H5
        </text>
      </svg>
    ),
    CSS3: (
      <svg viewBox="0 0 24 24" width="22" height="22">
        <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" fill="#264de4" />
        <text x="12" y="15" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="800" fontFamily="monospace">
          CSS
        </text>
      </svg>
    ),
    'Node.js': (
      <svg viewBox="0 0 24 24" width="22" height="22">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#166534" stroke="#4ade80" strokeWidth="1.5" />
        <text x="12" y="15" textAnchor="middle" fill="#bbf7d0" fontSize="7" fontWeight="800" fontFamily="monospace">
          JS
        </text>
      </svg>
    ),
    'Express.js': (
      <svg viewBox="0 0 24 24" width="22" height="22">
        <rect x="2" y="4" width="20" height="16" rx="4" fill="#1c1917" stroke="#ff922b" strokeWidth="1.4" />
        <text x="12" y="15" textAnchor="middle" fill="#ffa94d" fontSize="8.5" fontWeight="700" fontFamily="monospace">
          ex
        </text>
      </svg>
    ),
    MongoDB: (
      <svg viewBox="0 0 24 24" width="22" height="22">
        <path d="M12 2c3.8 4.2 5.2 8.2 4.6 12.2-.5 3-2.2 5.1-4.6 6.8-2.4-1.7-4.1-3.8-4.6-6.8C6.8 10.2 8.2 6.2 12 2z" fill="#22c55e" />
        <path d="M12 7v14" stroke="#052e16" strokeWidth="1.4" />
      </svg>
    ),
    MySQL: (
      <svg viewBox="0 0 24 24" width="22" height="22">
        <ellipse cx="12" cy="7" rx="8" ry="3.2" fill="#0ea5e9" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.5" />
        <path d="M4 7v10c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2V7" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
        <path d="M4 12c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2" fill="none" stroke="#38bdf8" strokeWidth="1.2" />
      </svg>
    ),
    'Three.js': (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#ff6b1a" strokeWidth="1.6">
        <polygon points="12,3 21,19 3,19" />
        <polygon points="12,9 16.5,17 7.5,17" />
      </svg>
    ),
    'Gemini AI': (
      <svg viewBox="0 0 24 24" width="22" height="22">
        <path
          d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10z"
          fill="url(#geminiGrad)"
        />
        <defs>
          <linearGradient id="geminiGrad" x1="2" y1="2" x2="22" y2="22">
            <stop stopColor="#ff6b1a" />
            <stop offset="1" stopColor="#ffd43b" />
          </linearGradient>
        </defs>
      </svg>
    ),
    JWT: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fb923c" strokeWidth="1.8">
        <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" strokeLinecap="round" />
      </svg>
    ),
    GitHub: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="#fafaf9">
        <path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.56 9.56 0 015 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0012 2z" />
      </svg>
    ),
    Git: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#f97316" strokeWidth="2">
        <circle cx="7" cy="6" r="2.2" />
        <circle cx="7" cy="18" r="2.2" />
        <circle cx="17" cy="10" r="2.2" />
        <path d="M7 8.2v7.6M7 10c4 0 7.5 0 8.5 0" />
      </svg>
    ),
    'VS Code': (
      <svg viewBox="0 0 24 24" width="22" height="22">
        <path d="M17.5 2.5L21 4.2v15.6l-3.5 1.7L6.5 12l11-9.5z" fill="#38bdf8" />
        <path d="M3 8l4 4-4 4 2 1.5L10 12 5 6.5 3 8z" fill="#0284c7" />
      </svg>
    ),
  };

  return (
    <span className="inline-tech-chip">
      {icons[name] || null}
      <span>{name}</span>
    </span>
  );
}
