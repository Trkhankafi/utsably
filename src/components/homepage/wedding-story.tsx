'use client';

import { useEffect, useRef, useState } from 'react';
import { InvitationCanvas } from '@/components/invitation/invitation-canvas';
import { LilyBouquet, Rajanigandha } from '@/components/flowers/botanicals';
import { WEDDING_TEMPLATES } from '@/features/templates/wedding-templates';
import { cn } from '@/lib/cn';

const CHAPTERS = [
  {
    n: '১',
    title: 'প্রথম দেখাতেই মুগ্ধতা',
    body: 'অতিথি লিংকে ঢুকতেই খাম খুলে বেরিয়ে আসে আপনার নিমন্ত্রণপত্র। প্রথম মুহূর্ত থেকেই তৈরি হয় উৎসবের আমেজ।',
    template: 4, // emerald
  },
  {
    n: '২',
    title: 'ফুলের ভাষায় ভালোবাসা',
    body: 'সাদা লিলি, রজনীগন্ধা, গাঁদা আর গোলাপ। আমাদের চেনা ফুলগুলো ধীরে ফুটে ওঠে, পাপড়ি ভেসে বেড়ায় আলতো করে।',
    template: 0, // royal
  },
  {
    n: '৩',
    title: 'প্রতিটি শব্দ আপনার গল্প',
    body: 'নাম, তারিখ, সময়, অনুষ্ঠানস্থল আর দুই পরিবারের পরিচয়। সবকিছু সুন্দর বাংলা হরফে সাজানো, যুক্তাক্ষরও নিখুঁত।',
    template: 3, // heritage
  },
];

export function WeddingStory() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.idx)); }),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative bg-cream" aria-labelledby="story-title">
      <div className="shell pt-24 text-center md:pt-32">
        <p className="kicker justify-center">বিয়ের গল্প</p>
        <h2 id="story-title" className="mx-auto mt-5 max-w-3xl text-[36px] leading-[1.35] text-plum sm:text-[52px]">শুরু হোক ভালোবাসার নতুন অধ্যায়।</h2>
        <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-9 text-ink-muted">একটি নিমন্ত্রণপত্র শুধু তথ্য নয়, এটি আপনার গল্পের প্রথম পাতা। তাই প্রতিটি ডিজাইন আমরা সাজিয়েছি বিলাসবহুল কাগজের নিমন্ত্রণের যত্ন নিয়ে।</p>
      </div>

      <div className="shell grid gap-10 pb-24 pt-14 md:pb-32 lg:grid-cols-2 lg:gap-20">
        {/* Sticky visual */}
        <div className="relative lg:order-2">
          <div className="sticky top-24 mx-auto flex h-[min(78vh,720px)] max-w-[460px] items-center justify-center">
            <div className="absolute inset-x-6 bottom-6 top-10 rounded-[40px] bg-gradient-to-b from-blush-100 to-gold-100" />
            <div className="pointer-events-none absolute -left-4 bottom-0 h-[70%] w-14 opacity-90 sm:-left-8" aria-hidden="true"><div className="flower-sway h-full"><Rajanigandha /></div></div>
            <div className="pointer-events-none absolute -right-6 -top-2 w-40 rotate-12 sm:w-48" aria-hidden="true"><LilyBouquet /></div>
            <div className="relative w-[68%] max-w-[300px]">
              {CHAPTERS.map((c, i) => {
                const tpl = WEDDING_TEMPLATES[c.template]!;
                return (
                  <div
                    key={c.n}
                    className={cn('transition-all duration-700 ease-silk', i === 0 ? 'relative' : 'absolute inset-0', active === i ? 'opacity-100 [transform:none]' : 'pointer-events-none opacity-0 [transform:translateY(24px)_rotate(-2deg)_scale(.96)]')}
                    aria-hidden={active !== i}
                  >
                    <InvitationCanvas doc={tpl.document} live={active === i} className="shadow-float" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Chapters */}
        <div className="lg:order-1">
          {CHAPTERS.map((c, i) => (
            <div
              key={c.n}
              ref={(el) => { refs.current[i] = el; }}
              data-idx={i}
              className="flex min-h-[46vh] flex-col justify-center py-8 lg:min-h-[70vh]"
            >
              <span className={cn('font-display text-[64px] leading-none transition-colors duration-500', active === i ? 'text-blush' : 'text-plum/15')}>{c.n}</span>
              <h3 className={cn('mt-4 text-[30px] transition-colors duration-500 sm:text-[38px]', active === i ? 'text-plum' : 'text-plum/40')}>{c.title}</h3>
              <p className={cn('mt-4 max-w-md text-[17px] leading-9 transition-colors duration-500', active === i ? 'text-ink/80' : 'text-ink/35')}>{c.body}</p>
              <p className="mt-3 text-[14px] text-ink-muted">ডিজাইন: {WEDDING_TEMPLATES[c.template]!.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
