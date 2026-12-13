import type { ReactNode } from 'react';
import { PageIntro } from './page-intro';

export function SimplePage({ kicker, title, body, children }: { kicker: string; title: string; body?: string; children: ReactNode }) {
  return (
    <>
      <PageIntro kicker={kicker} title={title} body={body} />
      <section className="shell max-w-3xl pb-24 pt-12 text-[16.5px] leading-9 text-ink/80 [&_h2]:mt-10 [&_h2]:text-[26px] [&_h2]:text-plum [&_p]:mt-4">{children}</section>
    </>
  );
}
