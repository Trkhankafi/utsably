'use client';

import { useEffect, useState } from 'react';
import { Mail, Maximize2, Monitor, RotateCcw, Smartphone, X } from 'lucide-react';
import type { TemplateMeta } from '@/features/templates/types';
import { EnvelopeReveal } from './envelope-reveal';
import { InvitationCanvas } from './invitation-canvas';
import { cn } from '@/lib/cn';

type Mode = 'envelope' | 'card' | 'mobile';
const MODES: { value: Mode; label: string; icon: typeof Mail }[] = [
  { value: 'envelope', label: 'খামসহ', icon: Mail },
  { value: 'card', label: 'কার্ড', icon: Monitor },
  { value: 'mobile', label: 'মোবাইলে', icon: Smartphone },
];

export function PreviewExperience({ template }: { template: TemplateMeta }) {
  const [mode, setMode] = useState<Mode>('envelope');
  const [replayKey, setReplayKey] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const doc = template.document;

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setFullscreen(false); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [fullscreen]);

  const stageBg = { background: `radial-gradient(90% 70% at 50% 20%, ${template.stage.glow}45, transparent 60%), linear-gradient(165deg, ${template.stage.from}, ${template.stage.to})` };

  const body = (big: boolean) => {
    if (mode === 'envelope') {
      return <div className={cn('mx-auto w-full', big ? 'max-w-[min(440px,58vh)]' : 'max-w-[360px]')}><EnvelopeReveal key={`e${replayKey}`} template={template} doc={doc} tone="dark" /></div>;
    }
    if (mode === 'mobile') {
      return (
        <div className={cn('mx-auto rounded-[44px] border-[10px] border-[#111] bg-[#111] shadow-float', big ? 'w-[min(340px,44vh)]' : 'w-[260px]')}>
          <div className="relative overflow-hidden rounded-[34px]" style={{ aspectRatio: '9 / 19.5', ...stageBg }}>
            <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
            <div className="flex h-full items-center px-4"><div className="w-full"><InvitationCanvas key={`m${replayKey}`} doc={doc} /></div></div>
          </div>
        </div>
      );
    }
    return <div className={cn('mx-auto', big ? 'w-[min(520px,62vh)]' : 'max-w-[380px]')}><InvitationCanvas key={`c${replayKey}`} doc={doc} className="shadow-float" /></div>;
  };

  const controls = (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <div className="flex rounded-full bg-black/25 p-1 backdrop-blur" role="tablist" aria-label="প্রিভিউয়ের ধরন">
        {MODES.map((m) => (
          <button
            key={m.value}
            type="button"
            role="tab"
            aria-selected={mode === m.value}
            onClick={() => { setMode(m.value); setReplayKey((k) => k + 1); }}
            className={cn('inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[14px] transition', mode === m.value ? 'bg-cream text-plum' : 'text-cream/80 hover:text-cream')}
          >
            <m.icon size={15} aria-hidden="true" />{m.label}
          </button>
        ))}
      </div>
      <button type="button" onClick={() => setReplayKey((k) => k + 1)} className="grid h-11 w-11 place-items-center rounded-full bg-black/25 text-cream backdrop-blur hover:bg-black/40" aria-label="অ্যানিমেশন আবার চালান" title="আবার চালান">
        <RotateCcw size={17} />
      </button>
      <button type="button" onClick={() => setFullscreen((v) => !v)} className="grid h-11 w-11 place-items-center rounded-full bg-black/25 text-cream backdrop-blur hover:bg-black/40" aria-label={fullscreen ? 'পূর্ণ পর্দা বন্ধ করুন' : 'পূর্ণ পর্দায় দেখুন'} title="পূর্ণ পর্দা">
        {fullscreen ? <X size={18} /> : <Maximize2 size={17} />}
      </button>
    </div>
  );

  return (
    <>
      <div className="relative overflow-hidden rounded-[30px] px-5 pb-8 pt-6 sm:px-10" style={stageBg}>
        {controls}
        <div className="mt-8 min-h-[440px]">{!fullscreen && body(false)}</div>
      </div>
      {fullscreen && (
        <div className="fixed inset-0 z-[80] flex flex-col overflow-y-auto px-5 py-6" style={stageBg} role="dialog" aria-modal="true" aria-label={`${template.name} পূর্ণ পর্দা প্রিভিউ`}>
          {controls}
          <div className="flex flex-1 items-center justify-center py-8">{body(true)}</div>
        </div>
      )}
    </>
  );
}
