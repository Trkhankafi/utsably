import Link from 'next/link';
import { LayoutTemplate, PenLine, Send, Share2 } from 'lucide-react';
import { Reveal } from '@/components/animations/reveal';
import { FallingPetals } from '@/components/animations/falling-petals';
import { Lily, LilyBouquet } from '@/components/flowers/botanicals';

const STEPS = [
  { icon: LayoutTemplate, title: 'পছন্দের ডিজাইন নির্বাচন করুন।', body: 'বিয়ে, জন্মদিন বা যেকোনো আয়োজনের জন্য বাছাই করা ডিজাইন থেকে বেছে নিন।' },
  { icon: PenLine, title: 'নিজের তথ্য দিয়ে সাজিয়ে নিন।', body: 'নাম, তারিখ, সময়, স্থান, রং আর ফুল। সবকিছু নিজের মতো বদলে নিন।' },
  { icon: Send, title: 'নিমন্ত্রণপত্র প্রকাশ করুন।', body: 'এক ক্লিকে পেয়ে যান নিজস্ব লিংক, যেখানে অতিথিরা খাম খুলে দেখবেন।' },
  { icon: Share2, title: 'প্রিয়জনদের সঙ্গে শেয়ার করুন।', body: 'মেসেঞ্জার, হোয়াটসঅ্যাপ বা কিউআর কোডে পাঠিয়ে দিন সবার কাছে।' },
];
const BN = ['১', '২', '৩', '৪'];

export function HowItWorks() {
  return (
    <section className="bg-white py-24 md:py-32" aria-labelledby="how-title">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="kicker">যেভাবে কাজ করে</p>
          <h2 id="how-title" className="mt-5 text-[36px] leading-[1.35] text-plum sm:text-[48px]">চারটি সহজ ধাপে আপনার নিমন্ত্রণ।</h2>
        </div>
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="relative h-full rounded-[24px] border border-plum/10 bg-cream p-7">
                  <span className="font-display text-[56px] leading-none text-plum/10">{BN[i]}</span>
                  <s.icon className="absolute right-7 top-8 text-blush" size={24} aria-hidden="true" />
                  <h3 className="mt-6 text-[21px] leading-9 text-plum">{BN[i]}. {s.title}</h3>
                  <p className="mt-3 text-[15px] leading-8 text-ink/70">{s.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-[#2B1220] py-28 text-center text-cream md:py-36" aria-labelledby="cta-title">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_80%_at_50%_100%,#6B2A43_0%,#2B1220_60%)]" />
      <FallingPetals count={8} seed={7} />
      <div className="pointer-events-none absolute -bottom-6 -left-8 w-44 opacity-80 sm:w-64" aria-hidden="true"><div className="flower-sway"><Lily tone="white" /></div></div>
      <div className="pointer-events-none absolute -bottom-10 -right-10 w-56 opacity-80 sm:w-80" aria-hidden="true"><LilyBouquet tone="blush" /></div>
      <div className="shell relative">
        <h2 id="cta-title" className="mx-auto max-w-3xl text-[38px] leading-[1.35] sm:text-[56px]">আপনার গল্পের শুরু হোক একটি সুন্দর নিমন্ত্রণে।</h2>
        <p className="mx-auto mt-6 max-w-xl text-[17px] leading-9 text-cream/70">কয়েক মিনিটেই তৈরি করুন এমন একটি নিমন্ত্রণপত্র, যা অতিথিরা মনে রাখবেন।</p>
        <Link href="/templates/wedding" className="btn btn-blush mt-10 px-9 text-[16px]">এখনই তৈরি করুন</Link>
      </div>
    </section>
  );
}
