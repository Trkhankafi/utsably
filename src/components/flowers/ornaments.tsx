/**
 * Frames, borders and stationery details. Size-aware components draw in their
 * element's own coordinate space (viewBox = 0 0 w h) so strokes stay crisp.
 */
import type { CSSProperties, ReactNode } from 'react';

type Sized = { w: number; h: number };

function Svg({ w, h, children }: Sized & { children: ReactNode }) {
  return <svg viewBox={`0 0 ${w} ${h}`} className="bt-svg" preserveAspectRatio="none" aria-hidden="true">{children}</svg>;
}

/** Scroll flourish drawn for the top-left corner, ~70×70. */
function cornerScroll(color: string, sw = 1.4) {
  return (
    <g fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round">
      <path className="bt-draw" pathLength={1} d="M2 62 C2 26 18 4 56 2" />
      <path className="bt-draw" pathLength={1} d="M12 52 C14 30 26 16 46 14 C36 22 32 30 34 38 C26 34 18 40 22 48" />
      <path d="M46 14 C52 12 56 16 54 20 C52 24 46 22 48 18" />
      <path d="M22 48 C18 52 14 50 15 46 C16 42 21 42 20 46" />
      <circle cx="30" cy="30" r="2.2" fill={color} stroke="none" />
    </g>
  );
}

export function BorderOrnate({ w, h, color = '#C9A15D', inner = '#C9A15D' }: Sized & { color?: string; inner?: string }) {
  return (
    <Svg w={w} h={h}>
      <rect className="bt-draw" pathLength={1} x="1" y="1" width={w - 2} height={h - 2} fill="none" stroke={color} strokeWidth="1.6" />
      <rect className="bt-draw" pathLength={1} x="9" y="9" width={w - 18} height={h - 18} fill="none" stroke={inner} strokeWidth=".8" />
      <g transform="translate(4 4)">{cornerScroll(color)}</g>
      <g transform={`translate(${w - 4} 4) scale(-1 1)`}>{cornerScroll(color)}</g>
      <g transform={`translate(4 ${h - 4}) scale(1 -1)`}>{cornerScroll(color)}</g>
      <g transform={`translate(${w - 4} ${h - 4}) scale(-1 -1)`}>{cornerScroll(color)}</g>
      {[[w / 2, 1], [w / 2, h - 1]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" fill="#fff" stroke={color} strokeWidth="1.2" />
          <rect x="-3" y="-3" width="6" height="6" transform="rotate(45)" fill={color} />
        </g>
      ))}
    </Svg>
  );
}

export function BorderFine({ w, h, color = '#A9AEB8' }: Sized & { color?: string }) {
  const n = 14;
  return (
    <Svg w={w} h={h}>
      <path className="bt-draw" pathLength={1} d={`M${n} 1 H${w - n} L${w - 1} ${n} V${h - n} L${w - n} ${h - 1} H${n} L1 ${h - n} V${n} Z`} fill="none" stroke={color} strokeWidth="1.1" />
      {[[n + 6, n + 6], [w - n - 6, n + 6], [n + 6, h - n - 6], [w - n - 6, h - n - 6]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill={color} />
      ))}
    </Svg>
  );
}

/** Traditional band inspired by alpona geometry: dots, lozenges and petals. */
export function BorderHeritage({ w, h, color = '#C6A15C', accent = '#E7C987' }: Sized & { color?: string; accent?: string }) {
  const band = 22;
  const motifs: ReactNode[] = [];
  const step = 26;
  const place = (x: number, y: number, key: string) => motifs.push(
    <g key={key} transform={`translate(${x} ${y})`}>
      <path d="M0 -6 L5 0 L0 6 L-5 0Z" fill={color} />
      <circle cx="0" cy="0" r="1.6" fill={accent} />
    </g>,
  );
  for (let x = band + step / 2; x < w - band; x += step) { place(x, band / 2, `t${x}`); place(x, h - band / 2, `b${x}`); }
  for (let y = band + step / 2; y < h - band; y += step) { place(band / 2, y, `l${y}`); place(w - band / 2, y, `r${y}`); }
  const corner = (x: number, y: number, key: string) => (
    <g key={key} transform={`translate(${x} ${y})`}>
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse key={i} cx="0" cy="-6" rx="2.6" ry="5" fill={color} transform={`rotate(${i * 45})`} />
      ))}
      <circle r="3" fill={accent} />
    </g>
  );
  return (
    <Svg w={w} h={h}>
      <rect x="1" y="1" width={w - 2} height={h - 2} fill="none" stroke={color} strokeWidth="1.4" />
      <rect x={band} y={band} width={w - band * 2} height={h - band * 2} fill="none" stroke={color} strokeWidth="1.4" />
      <rect x={band + 5} y={band + 5} width={w - band * 2 - 10} height={h - band * 2 - 10} fill="none" stroke={color} strokeWidth=".6" opacity=".8" />
      {motifs}
      {corner(band / 2, band / 2, 'c1')}{corner(w - band / 2, band / 2, 'c2')}{corner(band / 2, h - band / 2, 'c3')}{corner(w - band / 2, h - band / 2, 'c4')}
    </Svg>
  );
}

/** Arched botanical frame: arch outline with leaves climbing both sides. */
export function BorderBotanicalArch({ w, h, color = '#C9A75E', leaf = '#C9A75E' }: Sized & { color?: string; leaf?: string }) {
  const r = w / 2 - 4;
  const arch = `M4 ${h - 4} V${r + 4} A${r} ${r} 0 0 1 ${w - 4} ${r + 4} V${h - 4} Z`;
  const inner = `M14 ${h - 14} V${r + 4} A${r - 10} ${r - 10} 0 0 1 ${w - 14} ${r + 4} V${h - 14} Z`;
  const leaves: ReactNode[] = [];
  for (let i = 0; i < 9; i++) {
    const t = Math.PI - (i / 8) * Math.PI; // along the arch
    const x = w / 2 + Math.cos(t) * r;
    const y = r + 4 - Math.sin(t) * r;
    if (i % 2 === 0) leaves.push(
      <g key={`a${i}`} transform={`translate(${x} ${y}) rotate(${(-t * 180) / Math.PI + 90})`} className="bt-petal" style={{ '--i': i } as CSSProperties}>
        <path d="M0 0 C-6 -6 -6 -18 0 -24 C6 -18 6 -6 0 0Z" fill={leaf} opacity=".9" />
        <path d="M0 0 C8 -4 14 -10 16 -18 C8 -16 2 -10 0 0Z" fill={leaf} opacity=".7" />
      </g>,
    );
  }
  return (
    <Svg w={w} h={h}>
      <path className="bt-draw" pathLength={1} d={arch} fill="none" stroke={color} strokeWidth="1.6" />
      <path className="bt-draw" pathLength={1} d={inner} fill="none" stroke={color} strokeWidth=".7" />
      {leaves}
    </Svg>
  );
}

export function CornerFlourish({ color = '#C9A15D' }: { color?: string }) {
  return <svg viewBox="0 0 70 70" className="bt-svg" aria-hidden="true">{cornerScroll(color, 1.6)}</svg>;
}

export function Divider({ w, h, color = '#C9A15D' }: Sized & { color?: string }) {
  const cy = h / 2;
  return (
    <Svg w={w} h={h}>
      <path className="bt-draw" pathLength={1} d={`M0 ${cy} H${w / 2 - 16}`} stroke={color} strokeWidth="1" />
      <path className="bt-draw" pathLength={1} d={`M${w} ${cy} H${w / 2 + 16}`} stroke={color} strokeWidth="1" />
      <g transform={`translate(${w / 2} ${cy})`}>
        <path d="M0 -7 L7 0 L0 7 L-7 0Z" fill="none" stroke={color} strokeWidth="1.2" />
        <circle r="2.2" fill={color} />
        <circle cx="-12" r="1.6" fill={color} /><circle cx="12" r="1.6" fill={color} />
      </g>
    </Svg>
  );
}

export function MonogramWreath({ color = '#B9BEC8', leaf = '#B9BEC8' }: { color?: string; leaf?: string }) {
  return (
    <svg viewBox="0 0 200 200" className="bt-svg" aria-hidden="true">
      <circle className="bt-draw" pathLength={1} cx="100" cy="100" r="74" fill="none" stroke={color} strokeWidth="1.2" />
      <circle cx="100" cy="100" r="67" fill="none" stroke={color} strokeWidth=".6" opacity=".7" />
      {Array.from({ length: 22 }).map((_, i) => {
        const side = i < 11 ? -1 : 1;
        const k = i % 11;
        const angle = 200 + side * (k * 13);
        const rad = (angle * Math.PI) / 180;
        const x = 100 + Math.cos(rad) * 84 * side * -1;
        const y = 100 - Math.sin(rad) * 84;
        return (
          <g key={i} className="bt-petal" style={{ '--i': k % 6 } as CSSProperties} transform={`translate(${x} ${y}) rotate(${side * (k * 13) + (side > 0 ? 70 : -70)})`}>
            <path d="M0 0 C-5 -5 -5 -15 0 -20 C5 -15 5 -5 0 0Z" fill={leaf} opacity={0.75 + (k % 2) * 0.25} />
          </g>
        );
      })}
    </svg>
  );
}

export function WaxSeal({ color = '#7A2238', ring = '#5E1528' }: { color?: string; ring?: string }) {
  return (
    <svg viewBox="0 0 100 100" className="bt-svg" aria-hidden="true">
      <path d="M50 4 C62 6 66 2 74 10 C82 16 92 20 94 34 C98 44 96 56 94 64 C90 78 84 86 72 92 C62 98 52 96 42 96 C30 94 20 90 12 80 C4 70 4 58 4 48 C6 36 8 24 18 16 C28 8 38 4 50 4Z" fill={color} />
      <circle cx="50" cy="50" r="33" fill="none" stroke={ring} strokeWidth="2.4" />
      <circle cx="50" cy="50" r="28" fill="none" stroke="#ffffff" strokeOpacity=".18" strokeWidth="1" />
      <path d="M22 30 C30 18 44 14 54 16" stroke="#ffffff" strokeOpacity=".25" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Tassel({ color = '#B8BCC6', knot = '#9AA0AC' }: { color?: string; knot?: string }) {
  return (
    <svg viewBox="0 0 40 160" className="bt-svg" aria-hidden="true">
      <path d="M20 0 C18 20 22 40 20 66" stroke={knot} strokeWidth="1.6" fill="none" />
      <ellipse cx="20" cy="72" rx="7" ry="8" fill={knot} />
      <rect x="13" y="78" width="14" height="5" rx="2" fill={color} />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M${14 + i * 1.5} 83 C${12 + i * 2} 110 ${10 + i * 2.4} 130 ${8 + i * 3} 156`} stroke={i % 2 ? color : knot} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      ))}
    </svg>
  );
}

export function RibbonBand({ w, h, color = '#E9C2C3', sheen = '#F6DCDC' }: Sized & { color?: string; sheen?: string }) {
  return (
    <Svg w={w} h={h}>
      <rect x="0" y="0" width={w} height={h} fill={color} />
      <rect x="0" y={h * 0.18} width={w} height={h * 0.18} fill={sheen} opacity=".7" />
      <rect x="0" y={h * 0.7} width={w} height={h * 0.08} fill="#000" opacity=".06" />
      <path d={`M0 1 H${w} M0 ${h - 1} H${w}`} stroke="#000" strokeOpacity=".08" />
    </Svg>
  );
}

export function SatinBow({ color = '#B9A3D6', shade = '#8F77B5' }: { color?: string; shade?: string }) {
  return (
    <svg viewBox="0 0 200 140" className="bt-svg" aria-hidden="true">
      <path d="M96 58 C70 40 30 20 16 36 C4 50 18 84 60 76 C76 72 88 66 96 62Z" fill={color} stroke={shade} strokeWidth="1.2" />
      <path d="M104 58 C130 40 170 20 184 36 C196 50 182 84 140 76 C124 72 112 66 104 62Z" fill={color} stroke={shade} strokeWidth="1.2" />
      <path d="M90 66 C78 92 66 114 50 136 L70 128 L76 140 C88 116 96 92 98 70Z" fill={color} stroke={shade} strokeWidth="1.2" />
      <path d="M110 66 C122 92 134 114 150 136 L130 128 L124 140 C112 116 104 92 102 70Z" fill={color} stroke={shade} strokeWidth="1.2" />
      <path d="M30 42 C46 38 70 48 90 58" stroke="#fff" strokeOpacity=".4" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M170 42 C154 38 130 48 110 58" stroke="#fff" strokeOpacity=".4" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="88" y="50" width="24" height="22" rx="8" fill={shade} />
    </svg>
  );
}

export function PetalScatter({ w, h, color = '#F1C3C1' }: Sized & { color?: string }) {
  // Deterministic pseudo-random layout so server and client markup match.
  const pts = [[0.08, 0.12, 20], [0.86, 0.08, -30], [0.2, 0.82, 60], [0.92, 0.7, 110], [0.55, 0.04, 200], [0.04, 0.5, -70], [0.7, 0.92, 15]];
  return (
    <Svg w={w} h={h}>
      {pts.map(([px, py, rot], i) => (
        <g key={i} transform={`translate(${(px ?? 0) * w} ${(py ?? 0) * h}) rotate(${rot})`} className="bt-float" style={{ '--i': i } as CSSProperties}>
          <path d="M0 9 C-6 4 -6 -4 0 -9 C6 -4 6 4 0 9Z" fill={color} opacity=".85" />
        </g>
      ))}
    </Svg>
  );
}
