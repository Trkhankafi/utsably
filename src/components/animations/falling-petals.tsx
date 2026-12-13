import type { CSSProperties } from 'react';
import { Petal } from '@/components/flowers/botanicals';

/**
 * Lightweight drifting petals. Positions come from a deterministic sequence
 * (identical on server and client). Low density, slow, pointer-events: none,
 * hidden for prefers-reduced-motion.
 */
export function FallingPetals({ count = 9, colors = ['#F3C9C6', '#FFF6EE', '#EBC7A0'], seed = 1, className }: { count?: number; colors?: string[]; seed?: number; className?: string }) {
  let s = seed * 9301 + 49297;
  const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  return (
    <div className={`petal-field ${className ?? ''}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => {
        const style = {
          left: `${Math.round(rand() * 96)}%`,
          '--s': `${10 + Math.round(rand() * 10)}px`,
          '--dur': `${14 + Math.round(rand() * 12)}s`,
          '--delay': `${-Math.round(rand() * 20)}s`,
          '--dx': `${Math.round(rand() * 160 - 60)}px`,
          '--rot': `${Math.round(rand() * 500 + 120)}deg`,
          '--o': (0.45 + rand() * 0.4).toFixed(2),
        } as CSSProperties;
        return <span key={i} className="petal-drop" style={style}><Petal color={colors[i % colors.length]} /></span>;
      })}
    </div>
  );
}
