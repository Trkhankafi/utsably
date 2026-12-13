/**
 * Shared invitation renderer. The same component renders template cards,
 * interactive previews, the studio canvas and (later) published pages and
 * exports. It is a pure function of the validated document: no hooks, so it
 * also works as a Server Component.
 *
 * Scaling uses CSS container units: the canvas is an inline-size container and
 * every coordinate is a percentage of it, so Bengali text stays real DOM text
 * (correct shaping of যুক্তাক্ষর) at any size.
 */
import type { CSSProperties } from 'react';
import { formatBnDate, formatBnTime } from '@/lib/localization/bn';
import type { EventData, FontRole, InvitationDocument, InvitationElement } from '@/schemas/invitation';
import { renderDecoration } from './decorations';
import { cn } from '@/lib/cn';

const FONT_VAR: Record<FontRole, string> = {
  display: 'var(--font-display)',
  serif: 'var(--font-serif)',
  sans: 'var(--font-sans)',
  script: 'var(--font-script)',
};

export function resolveFieldText(field: keyof EventData, data: EventData): string {
  switch (field) {
    case 'eventDate': return formatBnDate(data.eventDate);
    case 'eventTime': return formatBnTime(data.eventTime, data.timeFormat);
    default: return String(data[field] ?? '');
  }
}

function elementStyle(el: InvitationElement, doc: InvitationDocument): CSSProperties {
  const { width, height } = doc.canvas;
  return {
    left: `${(el.x / width) * 100}%`,
    top: `${(el.y / height) * 100}%`,
    width: `${(el.w / width) * 100}%`,
    height: `${(el.h / height) * 100}%`,
    transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
    opacity: el.opacity,
    '--delay': `${el.delay}s`,
  } as CSSProperties;
}

function ElementBody({ el, doc }: { el: InvitationElement; doc: InvitationDocument }) {
  if (el.type === 'text') {
    const text = el.field ? resolveFieldText(el.field, doc.data) : el.content;
    const style: CSSProperties = {
      fontFamily: FONT_VAR[el.font],
      // size is in canvas px → container-relative units
      fontSize: `${(el.size / doc.canvas.width) * 100}cqw`,
      fontWeight: el.weight,
      color: el.color,
      textAlign: el.align,
      lineHeight: el.lineHeight,
      letterSpacing: el.letterSpacing ? `${el.letterSpacing}em` : undefined,
    };
    return <div className="inv-text" style={style}>{text}</div>;
  }
  if (el.type === 'shape') {
    const { w, h } = el;
    const sw = el.strokeWidth;
    const common = { fill: el.fill ?? 'none', stroke: el.stroke ?? 'none', strokeWidth: sw };
    let shape;
    switch (el.shape) {
      case 'rect': shape = <rect x={sw / 2} y={sw / 2} width={w - sw} height={h - sw} rx={el.radius} {...common} />; break;
      case 'ellipse': shape = <ellipse cx={w / 2} cy={h / 2} rx={w / 2 - sw / 2} ry={h / 2 - sw / 2} {...common} />; break;
      case 'line': shape = <line x1="0" y1={h / 2} x2={w} y2={h / 2} stroke={el.stroke ?? el.fill} strokeWidth={sw || 1} />; break;
      case 'arch': {
        const r = w / 2;
        shape = <path d={`M0 ${h} V${r} A${r} ${r} 0 0 1 ${w} ${r} V${h} Z`} {...common} />;
        break;
      }
      case 'pocket': shape = <path d={`M0 ${h * 0.22} Q${w / 2} ${-h * 0.18} ${w} ${h * 0.22} V${h} H0 Z`} {...common} />; break;
    }
    return <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="bt-svg" aria-hidden="true">{shape}</svg>;
  }
  if (el.flipX) return <div className="bt-flip">{renderDecoration(el)}</div>;
  return <>{renderDecoration(el)}</>;
}

export type InvitationCanvasProps = {
  doc: InvitationDocument;
  /** When true, reveal animations play (bloom, fade-up, draw). */
  live?: boolean;
  className?: string;
  /** Accessible label; defaults to the couple's names. */
  label?: string;
  /** Element ids to outline (used by the studio). */
  selectedId?: string | null;
};

export function InvitationCanvas({ doc, live = true, className, label, selectedId }: InvitationCanvasProps) {
  const bg = doc.canvas.background;
  const background = bg.type === 'solid' ? bg.color : `linear-gradient(${bg.angle}deg, ${bg.from}, ${bg.to})`;
  const ariaLabel = label ?? `${doc.data.brideName} ও ${doc.data.groomName}-এর নিমন্ত্রণপত্র`;
  return (
    <div
      className={cn('inv-canvas', live && doc.animationsEnabled && 'is-live', !doc.animationsEnabled && 'no-anim', `tex-${doc.canvas.texture}`, className)}
      style={{ aspectRatio: `${doc.canvas.width} / ${doc.canvas.height}`, background }}
      role="img"
      aria-label={ariaLabel}
    >
      {doc.elements.filter((el) => !el.hidden).map((el) => (
        <div
          key={el.id}
          data-el={el.id}
          className={cn('inv-el', `anim-${el.animation}`, el.type === 'decoration' && `asset-${el.asset}`, selectedId === el.id && 'is-selected')}
          style={elementStyle(el, doc)}
        >
          <ElementBody el={el} doc={doc} />
        </div>
      ))}
    </div>
  );
}
