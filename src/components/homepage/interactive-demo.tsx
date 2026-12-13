'use client';

import Link from 'next/link';
import { useState } from 'react';
import { EnvelopeReveal, type EnvelopeStage } from '@/components/invitation/envelope-reveal';
import { WEDDING_TEMPLATES } from '@/features/templates/wedding-templates';
import { cn } from '@/lib/cn';

const STEPS: { key: EnvelopeStage | 'read'; label: string }[] = [
  { key: 'closed', label: 'বন্ধ খামে ছুঁয়ে দিন' },
  { key: 'opening', label: 'খুলে যাচ্ছে খামের ঢাকনা' },
  { key: 'rising', label: 'বেরিয়ে আসছে নিমন্ত্রণপত্র' },
  { key: 'revealed', label: 'ফুটে উঠছে ফুল, পড়ুন নিমন্ত্রণ' },
];
const ORDER: EnvelopeStage[] = ['closed', 'opening', 'rising', 'revealed'];

export function InteractiveDemo() {
  const [index, setIndex] = useState(2);
  const [stage, setStage] = useState<EnvelopeStage>('closed');
  const tpl = WEDDING_TEMPLATES[index]!;
  const current = ORDER.indexOf(stage);

  return (
    <section className="relative overflow-hidden py-24 text-cream md:py-32" style={{ background: `linear-gradient(170deg, ${tpl.stage.from}, ${tpl.stage.to})`, transition: 'background 1s ease' }} aria-labelledby="demo-title">
      <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full blur-[130px]" style={{ background: `${tpl.stage.glow}30` }} />
      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1fr_420px] lg:gap-20">
        <div>
          <p className="kicker !text-gold-300">নিজে চেষ্টা করুন</p>
          <h2 id="demo-title" className="mt-5 text-[36px] leading-[1.35] sm:text-[48px]">অতিথিরা ঠিক যেভাবে দেখবেন।</h2>
          <p className="mt-5 max-w-lg text-[17px] leading-9 text-cream/70">একটি ডিজাইন বেছে নিন, তারপর খামটি খুলুন। এটিই আপনার অতিথিদের প্রথম অভিজ্ঞতা।</p>

          <div className="mt-8 flex flex-wrap gap-2" role="radiogroup" aria-label="ডিজাইন বেছে নিন">
            {WEDDING_TEMPLATES.map((t, i) => (
              <button
                key={t.slug}
                type="button"
                role="radio"
                aria-checked={i === index}
                onClick={() => { setIndex(i); setStage('closed'); }}
                className={cn('inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] transition', i === index ? 'border-cream bg-cream text-plum' : 'border-cream/20 text-cream/80 hover:border-cream/50')}
              >
                <span className="h-3 w-3 rounded-full ring-1 ring-black/10" style={{ background: t.palette[0] }} aria-hidden="true" />
                {t.name}
              </button>
            ))}
          </div>

          <ol className="mt-10 space-y-4">
            {STEPS.map((s, i) => (
              <li key={s.key} className="flex items-center gap-4">
                <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-[15px] transition', i <= current ? 'bg-gold text-plum-950' : 'border border-cream/20 text-cream/40')}>
                  {['১', '২', '৩', '৪'][i]}
                </span>
                <span className={cn('text-[16px] transition', i <= current ? 'text-cream' : 'text-cream/40')}>{s.label}</span>
              </li>
            ))}
          </ol>
          <Link href={`/templates/wedding/${tpl.slug}`} className="mt-10 inline-flex text-[15px] font-semibold text-gold-300 underline-offset-8 hover:underline">এই ডিজাইনের বিস্তারিত দেখুন</Link>
        </div>

        <div className="mx-auto w-full max-w-[340px] sm:max-w-[400px]">
          <EnvelopeReveal key={tpl.slug} template={tpl} doc={tpl.document} onStageChange={setStage} tone="dark" />
        </div>
      </div>
    </section>
  );
}
