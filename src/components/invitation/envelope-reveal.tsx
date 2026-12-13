'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { RotateCcw } from 'lucide-react';
import type { TemplateMeta } from '@/features/templates/types';
import type { InvitationDocument } from '@/schemas/invitation';
import { WaxSeal } from '@/components/flowers/ornaments';
import { InvitationCanvas } from './invitation-canvas';
import { cn } from '@/lib/cn';

export type EnvelopeStage = 'closed' | 'opening' | 'rising' | 'revealed';

type Props = {
  template: Pick<TemplateMeta, 'envelope' | 'name'>;
  doc: InvitationDocument;
  /** Open automatically after this many ms (hero). Omit for click-to-open. */
  autoOpenAfter?: number;
  /** Show the replay button once revealed. */
  showReplay?: boolean;
  className?: string;
  onStageChange?: (stage: EnvelopeStage) => void;
  /** Background the component sits on, for replay button contrast. */
  tone?: 'light' | 'dark';
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function EnvelopeReveal({ template, doc, autoOpenAfter, showReplay = true, className, onStageChange, tone = 'light' }: Props) {
  const [stage, setStage] = useState<EnvelopeStage>('closed');
  const [playKey, setPlayKey] = useState(0);
  const timers = useRef<number[]>([]);

  const clear = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = []; };
  const go = useCallback((s: EnvelopeStage) => { setStage(s); onStageChange?.(s); }, [onStageChange]);

  const open = useCallback(() => {
    if (stage !== 'closed') return;
    clear();
    if (prefersReducedMotion()) { go('revealed'); return; }
    go('opening');
    timers.current.push(window.setTimeout(() => go('rising'), 650));
    timers.current.push(window.setTimeout(() => { setPlayKey((k) => k + 1); go('revealed'); }, 1700));
  }, [stage, go]);

  const replay = () => { clear(); go('closed'); };

  // Auto-open only once the envelope is actually visible (mobile users scroll to it).
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (autoOpenAfter === undefined || !rootRef.current) return;
    let t: number | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { t = window.setTimeout(open, autoOpenAfter); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(rootRef.current);
    return () => { io.disconnect(); if (t) window.clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, [autoOpenAfter]);

  useEffect(() => clear, []);

  const vars = {
    '--env-body': template.envelope.body,
    '--env-flap': template.envelope.flap,
    '--env-liner': template.envelope.liner,
    '--seal-text': template.envelope.sealText,
  } as CSSProperties;

  const closed = stage === 'closed';

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <div className="env-stage" data-stage={stage} style={vars}>
        <div className="env-layer env-back"><div className="env-liner" /></div>
        <div className="env-card">
          {/* Remount on each reveal so bloom/draw animations replay */}
          <InvitationCanvas key={playKey} doc={doc} live={stage === 'revealed'} className="shadow-float" />
        </div>
        <div className="env-layer env-front" />
        <div className="env-layer env-flap">
          <div className="env-seal">
            <WaxSeal color={template.envelope.seal} ring={template.envelope.sealRing} />
            <span className="env-seal-letter">উ</span>
          </div>
        </div>
        {closed && (
          <button
            type="button"
            onClick={open}
            className="absolute inset-0 z-10 cursor-pointer rounded-lg"
            aria-label={`${template.name} নিমন্ত্রণপত্রের খাম খুলুন`}
          >
            <span className="env-hint absolute bottom-[1%] left-1/2 whitespace-nowrap rounded-full bg-white/90 px-4 py-1.5 text-[13px] font-semibold text-plum shadow-card">
              খামটি খুলতে ছুঁয়ে দিন
            </span>
          </button>
        )}
      </div>
      {showReplay && stage === 'revealed' && (
        <div className="mt-4 flex justify-center">
          <button type="button" onClick={replay} className={cn('btn !min-h-0 !py-2 text-sm', tone === 'dark' ? 'btn-outline-light' : 'btn-ghost')}>
            <RotateCcw size={15} aria-hidden="true" /> আবার দেখুন
          </button>
        </div>
      )}
    </div>
  );
}
