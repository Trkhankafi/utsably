import type { ReactNode } from 'react';
import { Rajanigandha } from '@/components/flowers/botanicals';

export function PageIntro({ kicker, title, body, children }: { kicker: string; title: string; body?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-plum/10 bg-gradient-to-b from-[#F7EDE3] to-cream pb-14 pt-32 md:pb-16 md:pt-40">
      <div className="pointer-events-none absolute -right-2 top-20 hidden h-[300px] w-14 opacity-70 md:block" aria-hidden="true"><div className="flower-sway h-full"><Rajanigandha /></div></div>
      <div className="shell relative">
        <p className="kicker">{kicker}</p>
        <h1 className="mt-5 max-w-3xl text-[36px] leading-[1.35] text-plum sm:text-[50px]">{title}</h1>
        {body && <p className="mt-5 max-w-2xl text-[17px] leading-9 text-ink-muted">{body}</p>}
        {children}
      </div>
    </section>
  );
}
