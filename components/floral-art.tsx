import type { CSSProperties } from 'react';

export function LilyArt({ className = '', tone = 'white' }: { className?: string; tone?: 'white' | 'blush' | 'lavender' }) {
  const petal = tone === 'blush' ? '#F1C9C8' : tone === 'lavender' ? '#D8C8E7' : '#FFFDF6';
  const shadow = tone === 'blush' ? '#DDA5A9' : tone === 'lavender' ? '#B6A0CC' : '#E8DCCB';
  return (
    <svg className={className} viewBox="0 0 260 260" fill="none" role="img" aria-label="Decorative lily illustration">
      <g className="lily-bloom" transform="translate(130 118)">
        <path d="M0 4 C-49 -8 -70 -62 -31 -89 C-8 -105 7 -48 0 4Z" fill={petal} stroke={shadow} strokeWidth="1.5"/>
        <path d="M0 4 C49 -8 70 -62 31 -89 C8 -105 -7 -48 0 4Z" fill={petal} stroke={shadow} strokeWidth="1.5"/>
        <path d="M0 4 C-55 34 -79 5 -65 -29 C-54 -56 -13 -28 0 4Z" fill={petal} stroke={shadow} strokeWidth="1.5"/>
        <path d="M0 4 C55 34 79 5 65 -29 C54 -56 13 -28 0 4Z" fill={petal} stroke={shadow} strokeWidth="1.5"/>
        <path d="M0 4 C-25 62 25 62 0 4Z" fill={petal} stroke={shadow} strokeWidth="1.5"/>
        <path d="M0 0 C-2 -30 -1 -49 0 -71 M0 0 C-23 -23 -39 -36 -53 -44 M0 0 C23 -23 39 -36 53 -44" stroke="#B98A68" strokeWidth="1.4" opacity=".65"/>
        <circle cx="0" cy="4" r="5" fill="#B98743"/>
        <path d="M0 7 Q-10 28 -28 39 M0 7 Q10 28 28 39 M0 7 Q0 35 0 48" stroke="#A87937" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="-28" cy="39" r="3" fill="#B87938"/><circle cx="28" cy="39" r="3" fill="#B87938"/><circle cx="0" cy="48" r="3" fill="#B87938"/>
      </g>
      <path d="M122 160 C111 194 95 215 65 238 M130 163 C143 197 164 218 199 238" stroke="#637B59" strokeWidth="3" strokeLinecap="round"/>
      <path d="M100 197 C62 174 47 189 63 211 C78 222 93 210 100 197Z" fill="#7F9872"/>
      <path d="M153 202 C187 177 207 192 190 215 C175 226 161 214 153 202Z" fill="#8BA17B"/>
    </svg>
  );
}

export function FloatingPetals({ count = 8 }: { count?: number }) {
  return <div className="petal-field" aria-hidden="true">{Array.from({ length: count }).map((_, index) => <span key={index} className="floating-petal" style={{ left: `${4 + index * 11.3}%`, '--duration': `${10 + index * 1.1}s`, '--delay': `${-index * 1.4}s` } as CSSProperties}/>)}</div>;
}

export function RajanigandhaSprig({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 150 300" fill="none" aria-hidden="true">
    <path d="M75 290 C80 215 62 143 77 12" stroke="#718768" strokeWidth="3" strokeLinecap="round"/>
    {Array.from({ length: 9 }).map((_, i) => <g key={i} transform={`translate(${i % 2 ? 80 : 65} ${35 + i * 27})`}>
      <circle r="8" fill="#FFFDF5" stroke="#E7DCCB"/><circle cx="-5" cy="-2" r="5" fill="#FFFDF5"/><circle cx="5" cy="-2" r="5" fill="#FFFDF5"/><circle cy="5" r="5" fill="#FFFDF5"/>
    </g>)}
    <path d="M75 180 C39 155 23 165 42 193 C56 203 68 192 75 180Z" fill="#809477"/>
    <path d="M76 225 C111 199 128 213 109 240 C95 250 83 238 76 225Z" fill="#809477"/>
  </svg>;
}
