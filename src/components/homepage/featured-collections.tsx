import Link from 'next/link';
import { ArrowUpLeft } from 'lucide-react';
import { InvitationCanvas } from '@/components/invitation/invitation-canvas';
import { Reveal } from '@/components/animations/reveal';
import { WEDDING_TEMPLATES } from '@/features/templates/wedding-templates';

export function FeaturedCollections() {
  return (
    <section className="relative overflow-hidden bg-plum-950 py-24 text-cream md:py-32" aria-labelledby="featured-title">
      <div className="noise-bg absolute inset-0 opacity-50" />
      <div className="shell relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="kicker !text-gold-300">বিয়ের কালেকশন</p>
            <h2 id="featured-title" className="mt-5 max-w-2xl text-[36px] leading-[1.35] sm:text-[50px]">ছয়টি ডিজাইন, ছয় রকম অনুভূতি।</h2>
          </div>
          <p className="max-w-sm text-[16px] leading-8 text-cream/65">প্রতিটি ডিজাইনের নিজস্ব রং, নিজস্ব ফুল আর নিজস্ব অ্যানিমেশন। আপনার গল্পের সঙ্গে যেটি মেলে, সেটি বেছে নিন।</p>
        </div>

        <ul className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {WEDDING_TEMPLATES.map((t, i) => (
            <li key={t.slug} className="w-[82%] shrink-0 snap-center sm:w-[60%] md:w-auto">
              <Reveal delay={(i % 3) * 0.08}>
                <Link
                  href={`/templates/wedding/${t.slug}`}
                  className="group relative block overflow-hidden rounded-[28px] ring-1 ring-white/10 transition duration-500 hover:ring-white/30"
                  style={{ background: `radial-gradient(90% 70% at 50% 18%, ${t.stage.glow}55, transparent 62%), linear-gradient(165deg, ${t.stage.from}, ${t.stage.to})` }}
                >
                  <div className="px-12 pb-4 pt-12 sm:px-16">
                    <div className="mx-auto max-w-[250px] transition duration-700 ease-silk group-hover:-translate-y-2 group-hover:rotate-[-1.5deg]">
                      <InvitationCanvas doc={t.document} live={false} className="shadow-float" />
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-4 p-6 pt-4">
                    <div>
                      <span className="font-display text-[13px] text-cream/50">ডিজাইন {t.number}</span>
                      <h3 className="mt-1 text-[24px] text-cream">{t.name}</h3>
                      <p className="mt-1 text-[13.5px] text-cream/60">{t.tagline}</p>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream/10 text-cream transition group-hover:bg-cream group-hover:text-plum">
                      <ArrowUpLeft size={18} className="rotate-90" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-8 text-center">
          <Link href="/templates/wedding" className="btn btn-light">পুরো বিয়ের কালেকশন দেখুন</Link>
        </div>
      </div>
    </section>
  );
}
