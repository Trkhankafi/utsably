import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { FallingPetals } from '@/components/animations/falling-petals';
import { Lily, Rajanigandha } from '@/components/flowers/botanicals';
import { EnvelopeReveal } from '@/components/invitation/envelope-reveal';
import { WEDDING_TEMPLATES } from '@/features/templates/wedding-templates';

export function Hero() {
  const t = WEDDING_TEMPLATES[0]!;
  return (
    <section className="relative isolate overflow-hidden bg-plum-950 text-cream">
      {/* Cinematic light: warm key light top-right, blush rim bottom-left */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_75%_30%,#5A3563_0%,#2A1931_45%,#160C1A_100%)]" />
      <div className="absolute -left-40 bottom-[-20%] -z-10 h-[520px] w-[520px] rounded-full bg-blush/20 blur-[120px]" />
      <div className="absolute right-[8%] top-[12%] -z-10 h-[380px] w-[380px] rounded-full bg-gold/15 blur-[110px]" />
      <div className="noise-bg absolute inset-0 -z-10 opacity-60" />
      <FallingPetals count={10} seed={3} colors={['#F3C9C6', '#FFF6EE', '#E9B0A6']} />

      {/* Lilies framing the scene */}
      <div className="pointer-events-none absolute -left-20 bottom-[-60px] hidden w-[200px] opacity-80 md:block lg:w-[230px]" aria-hidden="true">
        <div className="hero-lily flower-sway"><Lily tone="white" /></div>
      </div>
      <div className="pointer-events-none absolute bottom-[-70px] left-[90px] hidden w-[130px] opacity-60 lg:block" aria-hidden="true">
        <div className="hero-lily flower-sway" style={{ animationDelay: '-3s' }}><Lily tone="blush" /></div>
      </div>
      <div className="pointer-events-none absolute right-[3%] top-[18%] hidden h-[420px] w-[70px] opacity-80 lg:block" aria-hidden="true">
        <div className="flower-sway h-full"><Rajanigandha /></div>
      </div>

      <div className="shell grid min-h-[100svh] items-center gap-8 pb-16 pt-24 sm:pt-28 lg:grid-cols-[1.05fr_.95fr] lg:gap-6 lg:pb-10 lg:pt-24">
        <div className="relative z-10 max-w-2xl">
          <p className="kicker !text-gold-300"><Sparkles size={14} aria-hidden="true" /> বাংলাদেশের প্রিমিয়াম ডিজিটাল নিমন্ত্রণ</p>
          <h1 className="mt-5 text-[34px] leading-[1.35] text-cream sm:mt-6 sm:text-[54px] sm:leading-[1.3] lg:text-[64px]">
            আপনার বিশেষ মুহূর্তের জন্য,{' '}
            <span className="bg-gradient-to-r from-gold-300 via-[#F6DDB2] to-blush-200 bg-clip-text text-transparent">এক অনন্য নিমন্ত্রণ।</span>
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-9 text-cream/75 sm:text-lg">
            ভালোবাসা, আনন্দ আর উৎসবের প্রতিটি গল্পকে সাজিয়ে তুলুন নিজের পছন্দের ডিজিটাল নিমন্ত্রণপত্রে।
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/templates/wedding" className="btn btn-blush shadow-[0_12px_40px_-12px_rgba(228,119,97,.8)]">নিমন্ত্রণপত্র তৈরি করুন <ArrowLeft size={18} className="rotate-180" aria-hidden="true" /></Link>
            <Link href="/templates" className="btn btn-outline-light">ডিজাইনগুলো দেখুন</Link>
          </div>
          <dl className="mt-12 hidden max-w-md grid-cols-3 gap-6 border-t border-cream/10 pt-6 sm:grid">
            <div><dt className="text-[13px] text-cream/50">ডিজাইন</dt><dd className="font-display text-2xl text-cream">৬টি বিয়ের</dd></div>
            <div><dt className="text-[13px] text-cream/50">ভাষা</dt><dd className="font-display text-2xl text-cream">সম্পূর্ণ বাংলা</dd></div>
            <div><dt className="text-[13px] text-cream/50">শেয়ার</dt><dd className="font-display text-2xl text-cream">এক লিংকে</dd></div>
          </dl>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[400px]">
          <div className="absolute inset-[8%] -z-10 rounded-full bg-blush/25 blur-[70px]" />
          <EnvelopeReveal template={t} doc={t.document} autoOpenAfter={1100} tone="dark" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-plum-950/60" />
    </section>
  );
}
