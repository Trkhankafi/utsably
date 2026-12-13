/**
 * UTSABLY original botanical illustrations.
 * Pure SVG, no gradients with global ids (so any number of instances can be
 * rendered on one page and on the server). Animation hooks are CSS classes:
 *   .bt-petal  (bloom stagger via --i)   .bt-head (sway)   .bt-draw (stroke draw)
 */
import type { CSSProperties, ReactNode } from 'react';

export type FlowerTone = 'white' | 'blush' | 'lavender' | 'ivory' | 'gold';

const LILY_TONES: Record<FlowerTone, { petal: string; shade: string; vein: string; spot: string }> = {
  white: { petal: '#FFFDF7', shade: '#ECE2D0', vein: '#D8C6A6', spot: '#C99A7A' },
  ivory: { petal: '#FBF3E4', shade: '#E8D8BC', vein: '#CDB48A', spot: '#B98B66' },
  blush: { petal: '#F8DCD6', shade: '#E7AEA8', vein: '#D99390', spot: '#B9666B' },
  lavender: { petal: '#EEE5F6', shade: '#CDBBE0', vein: '#B39DCB', spot: '#8E74AE' },
  gold: { petal: '#F4E3BE', shade: '#DCBF7F', vein: '#C29E57', spot: '#9F7A3A' },
};

const petalStyle = (i: number): CSSProperties => ({ '--i': i } as CSSProperties);

/** A single lily head facing the viewer, centred at (0,0), radius ≈ 90. */
export function LilyHead({ tone = 'white', stamen = '#B5763A' }: { tone?: FlowerTone; stamen?: string }) {
  const c = LILY_TONES[tone];
  const outer = 'M0 6 C-26 -18 -24 -62 0 -92 C24 -62 26 -18 0 6Z';
  const inner = 'M0 4 C-20 -18 -19 -56 0 -80 C19 -56 20 -18 0 4Z';
  const petal = (d: string, angle: number, i: number, fill: string) => (
    <g key={`${angle}`} transform={`rotate(${angle})`}>
      <g className="bt-petal" style={petalStyle(i)}>
        <path d={d} fill={fill} stroke={c.shade} strokeWidth="1.2" />
        <path d="M0 2 C-9 -14 -9 -34 0 -50 C9 -34 9 -14 0 2Z" fill={c.shade} opacity=".45" />
        <path d="M0 0 L0 -70" stroke={c.vein} strokeWidth="1.1" strokeLinecap="round" opacity=".7" />
        <circle cx="-5" cy="-30" r="1.4" fill={c.spot} opacity=".55" />
        <circle cx="4" cy="-38" r="1.2" fill={c.spot} opacity=".5" />
        <circle cx="-3" cy="-46" r="1" fill={c.spot} opacity=".45" />
      </g>
    </g>
  );
  return (
    <g className="bt-lily">
      {[0, 120, 240].map((a, i) => petal(outer, a + 30, i, c.petal))}
      {[60, 180, 300].map((a, i) => petal(inner, a + 30, i + 3, c.petal))}
      <g className="bt-petal" style={petalStyle(6)}>
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <g key={a} transform={`rotate(${a + 10})`}>
            <path d="M0 0 Q4 -22 2 -40" stroke="#9DB07C" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <ellipse cx="2" cy="-42" rx="2.6" ry="5.5" fill={stamen} transform="rotate(12 2 -42)" />
          </g>
        ))}
        <path d="M0 0 Q-2 -24 0 -46" stroke="#8FA572" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <circle cx="0" cy="-47" r="3.6" fill="#8FA572" />
        <circle cx="0" cy="0" r="7" fill="#DCE5C3" />
      </g>
    </g>
  );
}

function Leaf({ d, fill = '#7E9670', vein = '#5F7A55' }: { d: string; fill?: string; vein?: string }) {
  return <g><path d={d} fill={fill} /><path d={d} fill="none" stroke={vein} strokeWidth=".8" opacity=".35" /></g>;
}

export function Lily({ tone = 'white', stem = true, leaf = '#7E9670' }: { tone?: FlowerTone; stem?: boolean; leaf?: string }) {
  return (
    <svg viewBox="0 0 200 280" className="bt-svg" aria-hidden="true">
      {stem && (
        <g className="bt-stem">
          <path className="bt-draw" pathLength={1} d="M100 120 C98 170 104 220 96 278" stroke="#6C8660" strokeWidth="4" fill="none" strokeLinecap="round" />
          <Leaf d="M99 200 C66 176 40 182 30 196 C52 208 80 210 99 200Z" fill={leaf} />
          <Leaf d="M101 236 C132 210 160 214 172 228 C148 242 120 244 101 236Z" fill={leaf} />
        </g>
      )}
      <g className="bt-head" transform="translate(100 104)">
        <LilyHead tone={tone} />
      </g>
    </svg>
  );
}

export function LilyBouquet({ tone = 'white', accent = '#FFFDF5' }: { tone?: FlowerTone; accent?: string }) {
  return (
    <svg viewBox="0 0 320 300" className="bt-svg" aria-hidden="true">
      <g className="bt-stem">
        <path d="M160 170 C150 220 140 260 132 298" stroke="#6C8660" strokeWidth="3.5" fill="none" />
        <path d="M110 150 C130 210 136 250 138 298" stroke="#6C8660" strokeWidth="3" fill="none" />
        <path d="M222 140 C190 210 160 260 146 298" stroke="#6C8660" strokeWidth="3" fill="none" />
        <Leaf d="M138 230 C96 198 62 204 48 222 C78 238 114 240 138 230Z" />
        <Leaf d="M150 248 C194 214 232 220 248 238 C214 254 176 258 150 248Z" fill="#8BA17B" />
        <Leaf d="M128 186 C100 150 70 140 52 150 C76 176 104 188 128 186Z" fill="#8BA17B" />
        <Leaf d="M200 196 C238 170 268 176 280 190 C250 206 222 206 200 196Z" />
      </g>
      {/* rajanigandha buds tucked behind */}
      {[[70, 120], [84, 96], [250, 110], [238, 86]].map(([x, y], i) => (
        <g key={i} className="bt-petal" style={petalStyle(i)} transform={`translate(${x} ${y}) rotate(${i < 2 ? -24 : 24})`}>
          <ellipse rx="5" ry="13" fill={accent} stroke="#E3D8C3" strokeWidth=".8" />
        </g>
      ))}
      <g className="bt-head" transform="translate(110 132) scale(.62) rotate(-18)"><LilyHead tone={tone} /></g>
      <g className="bt-head" transform="translate(222 124) scale(.58) rotate(22)"><LilyHead tone={tone} /></g>
      <g className="bt-head" transform="translate(162 108) scale(.82)"><LilyHead tone={tone} /></g>
    </svg>
  );
}

/** Rajanigandha (tuberose) spike: closed buds above, open star blooms below. */
export function Rajanigandha({ flower = '#FFFDF5', bud = '#EEF0D8', stemColor = '#6E8763' }: { flower?: string; bud?: string; stemColor?: string }) {
  const blooms: ReactNode[] = [];
  for (let i = 0; i < 11; i++) {
    const y = 26 + i * 21;
    const side = i % 2 === 0 ? -1 : 1;
    const x = 40 + side * (5 + Math.min(i, 6) * 0.9);
    const open = i >= 5;
    blooms.push(
      <g key={i} transform={`translate(${x} ${y}) rotate(${side * 28})`} className="bt-petal" style={petalStyle(i)}>
        {open ? (
          <g>
            <path d="M0 10 L0 0" stroke={bud} strokeWidth="4" strokeLinecap="round" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse key={a} cx="0" cy="-6" rx="3.4" ry="6.5" fill={flower} stroke="#E4D9C4" strokeWidth=".7" transform={`rotate(${a})`} />
            ))}
            <circle r="2.2" fill="#EADFA8" />
          </g>
        ) : (
          <path d="M0 9 C-4 2 -4 -8 0 -13 C4 -8 4 2 0 9Z" fill={i < 2 ? bud : flower} stroke="#DCD6BC" strokeWidth=".7" />
        )}
      </g>,
    );
  }
  return (
    <svg viewBox="0 0 80 320" className="bt-svg" aria-hidden="true">
      <path className="bt-draw" pathLength={1} d="M40 316 C43 240 37 150 40 14" stroke={stemColor} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M40 300 C30 270 22 250 14 236 M40 290 C50 262 58 246 66 232" stroke={stemColor} strokeWidth="2" fill="none" strokeLinecap="round" opacity=".8" />
      <g className="bt-head">{blooms}</g>
    </svg>
  );
}

/** Beli (Arabian jasmine): small layered double bloom. */
export function Beli({ color = '#FFFEF8', shade = '#E8E1CF' }: { color?: string; shade?: string }) {
  return (
    <svg viewBox="0 0 100 100" className="bt-svg" aria-hidden="true">
      <g transform="translate(50 50)" className="bt-head">
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 45})`}><g className="bt-petal" style={petalStyle(i % 4)}>
            <path d="M0 0 C-14 -10 -14 -34 0 -42 C14 -34 14 -10 0 0Z" fill={color} stroke={shade} strokeWidth="1" />
          </g></g>
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={`in${i}`} transform={`rotate(${i * 60 + 22})`}><g className="bt-petal" style={petalStyle(4 + (i % 3))}>
            <path d="M0 0 C-9 -7 -9 -22 0 -27 C9 -22 9 -7 0 0Z" fill={color} stroke={shade} strokeWidth="1" />
          </g></g>
        ))}
        <circle r="6" fill="#F3EED9" stroke={shade} />
      </g>
    </svg>
  );
}

/** Marigold (গাঁদা): ruffled concentric dome. */
export function Marigold({ outer = '#EE8A1C', mid = '#F5A623', inner = '#F9C04A', core = '#C9640F' }: { outer?: string; mid?: string; inner?: string; core?: string }) {
  const ring = (radius: number, count: number, size: number, fill: string, offset: number, layer: number) =>
    Array.from({ length: count }).map((_, i) => (
      <g key={`${radius}-${i}`} transform={`rotate(${(360 / count) * i + offset})`}><g className="bt-petal" style={petalStyle(layer)}>
        <path d={`M0 ${-radius + size} C${-size} ${-radius + size * 0.4} ${-size * 0.8} ${-radius - size * 0.5} 0 ${-radius - size * 0.2} C${size * 0.8} ${-radius - size * 0.5} ${size} ${-radius + size * 0.4} 0 ${-radius + size}Z`} fill={fill} stroke={core} strokeOpacity=".25" strokeWidth=".8" />
      </g></g>
    ));
  return (
    <svg viewBox="0 0 100 100" className="bt-svg" aria-hidden="true">
      <g transform="translate(50 50)" className="bt-head">
        {ring(40, 18, 9, outer, 0, 0)}
        {ring(31, 14, 8, mid, 10, 1)}
        {ring(21, 10, 7, inner, 4, 2)}
        {ring(12, 7, 5, mid, 18, 3)}
        <circle r="5" fill={core} opacity=".8" />
      </g>
    </svg>
  );
}

export function MarigoldGarland({ a = '#EE8A1C', b = '#F7B731' }: { a?: string; b?: string }) {
  return (
    <svg viewBox="0 0 40 320" className="bt-svg" aria-hidden="true">
      <path d="M20 0 L20 300" stroke="#C7A15A" strokeWidth="1" />
      {Array.from({ length: 13 }).map((_, i) => {
        const fill = i % 2 ? b : a;
        return (
          <g key={i} transform={`translate(20 ${10 + i * 22})`} className="bt-petal" style={petalStyle(i % 5)}>
            {Array.from({ length: 12 }).map((__, j) => (
              <ellipse key={j} cx="0" cy="-8" rx="4" ry="5" fill={fill} stroke="#B8600F" strokeOpacity=".3" strokeWidth=".6" transform={`rotate(${j * 30})`} />
            ))}
            <circle r="5" fill={fill} stroke="#B8600F" strokeOpacity=".35" strokeWidth=".6" />
          </g>
        );
      })}
      <path d="M20 296 L14 318 M20 296 L20 320 M20 296 L26 318" stroke="#C7A15A" strokeWidth="1.2" />
    </svg>
  );
}

/** Rose seen from above: spiral heart, layered petals. Centred at (0,0), r≈46. */
export function RoseHead({ petal = '#E7A3A6', shade = '#C66F7A', heart = '#A94C5C' }: { petal?: string; shade?: string; heart?: string }) {
  return (
    <g>
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 72})`}><g className="bt-petal" style={petalStyle(0)}>
          <path d="M0 -2 C-26 -6 -30 -38 -4 -44 C10 -47 28 -34 20 -14 C16 -6 8 -2 0 -2Z" fill={petal} stroke={shade} strokeWidth="1" />
        </g></g>
      ))}
      {Array.from({ length: 4 }).map((_, i) => (
        <g key={`m${i}`} transform={`rotate(${i * 90 + 40})`}><g className="bt-petal" style={petalStyle(2)}>
          <path d="M0 0 C-16 -4 -18 -26 0 -28 C14 -28 18 -12 10 -4Z" fill={petal} stroke={shade} strokeWidth="1.1" />
        </g></g>
      ))}
      <g className="bt-petal" style={petalStyle(4)}>
        <path d="M0 0 C-10 -2 -10 -14 0 -14 C9 -14 11 -4 4 2 C-2 6 -10 2 -8 -6 C-6 -10 0 -10 2 -6" fill={shade} stroke={heart} strokeWidth="1.3" />
        <path d="M-2 -3 C-1 -8 4 -8 4 -4" fill="none" stroke={heart} strokeWidth="1.2" />
      </g>
    </g>
  );
}

export function Rose(props: { petal?: string; shade?: string; heart?: string }) {
  return (
    <svg viewBox="0 0 100 100" className="bt-svg" aria-hidden="true">
      <g transform="translate(50 50)" className="bt-head"><RoseHead {...props} /></g>
    </svg>
  );
}

export function RoseCluster({ petal = '#E7A3A6', shade = '#C66F7A', heart = '#A94C5C' }: { petal?: string; shade?: string; heart?: string }) {
  return (
    <svg viewBox="0 0 240 160" className="bt-svg" aria-hidden="true">
      <Leaf d="M40 110 C10 100 0 74 8 60 C30 66 44 88 40 110Z" />
      <Leaf d="M200 108 C230 98 240 72 232 58 C210 64 196 86 200 108Z" fill="#8BA17B" />
      <Leaf d="M120 140 C100 158 72 160 60 150 C76 132 104 130 120 140Z" fill="#8BA17B" />
      <Leaf d="M124 140 C144 158 172 160 184 150 C168 132 140 130 124 140Z" />
      <g className="bt-head" transform="translate(74 88) scale(.92)"><RoseHead petal={petal} shade={shade} heart={heart} /></g>
      <g className="bt-head" transform="translate(166 86) scale(.88)"><RoseHead petal={petal} shade={shade} heart={heart} /></g>
      <g className="bt-head" transform="translate(120 64) scale(1.08)"><RoseHead petal={petal} shade={shade} heart={heart} /></g>
    </svg>
  );
}

/** Shiuli (night-flowering jasmine): pinwheel white petals, saffron tube. */
export function Shiuli({ petal = '#FFFEF9', tube = '#F08A24' }: { petal?: string; tube?: string }) {
  return (
    <svg viewBox="0 0 100 100" className="bt-svg" aria-hidden="true">
      <g transform="translate(50 50)" className="bt-head">
        {Array.from({ length: 7 }).map((_, i) => (
          <g key={i} transform={`rotate(${(360 / 7) * i})`}><g className="bt-petal" style={petalStyle(i % 4)}>
            <path d="M0 0 C-4 -10 -16 -26 -8 -38 C0 -46 12 -40 10 -28 C8 -18 4 -8 0 0Z" fill={petal} stroke="#E7DFCB" strokeWidth="1" />
          </g></g>
        ))}
        <circle r="7" fill={tube} />
        <circle r="3.5" fill="#D46A12" />
      </g>
    </svg>
  );
}

export function LeafBranch({ fill = '#7E9670', stem = '#6C8660' }: { fill?: string; stem?: string }) {
  return (
    <svg viewBox="0 0 120 240" className="bt-svg" aria-hidden="true">
      <path className="bt-draw" pathLength={1} d="M60 236 C64 170 52 100 66 8" stroke={stem} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {Array.from({ length: 7 }).map((_, i) => {
        const y = 200 - i * 28;
        const left = i % 2 === 0;
        return (
          <g key={i} className="bt-petal" style={petalStyle(i)} transform={`translate(${61 + (left ? -1 : 1)} ${y}) rotate(${left ? -50 : 50}) scale(${1 - i * 0.07})`}>
            <path d="M0 0 C-12 -10 -12 -34 0 -46 C12 -34 12 -10 0 0Z" fill={fill} opacity={0.85 + (i % 2) * 0.15} />
            <path d="M0 -2 L0 -40" stroke={stem} strokeWidth=".8" opacity=".5" />
          </g>
        );
      })}
    </svg>
  );
}

export function LavenderSprig({ flower = '#9C83C2', deep = '#7B62A6', stem = '#7C9271' }: { flower?: string; deep?: string; stem?: string }) {
  return (
    <svg viewBox="0 0 60 240" className="bt-svg" aria-hidden="true">
      <path d="M30 238 C32 180 28 120 31 40" stroke={stem} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M30 200 C20 186 14 176 10 166 M31 214 C40 200 46 190 50 180" stroke={stem} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {Array.from({ length: 16 }).map((_, i) => {
        const y = 30 + i * 6.5;
        const spread = 3 + Math.sin(i / 3) * 2;
        return (
          <g key={i} className="bt-petal" style={petalStyle(i % 6)}>
            <ellipse cx={30 - spread} cy={y} rx="3.4" ry="4.6" fill={i % 3 ? flower : deep} transform={`rotate(-20 ${30 - spread} ${y})`} />
            <ellipse cx={31 + spread} cy={y + 3} rx="3.4" ry="4.6" fill={i % 3 ? deep : flower} transform={`rotate(20 ${31 + spread} ${y + 3})`} />
          </g>
        );
      })}
    </svg>
  );
}

export function Petal({ color = '#F3C9C6' }: { color?: string }) {
  return (
    <svg viewBox="0 0 20 28" aria-hidden="true">
      <path d="M10 27 C1 20 0 8 10 1 C20 8 19 20 10 27Z" fill={color} />
      <path d="M10 24 C8 16 8 10 10 4" stroke="#fff" strokeWidth=".8" opacity=".5" fill="none" />
    </svg>
  );
}
