import Link from 'next/link';
import type { ReactNode } from 'react';
import { Beli, Lily, Marigold, Rajanigandha, Rose, Shiuli } from '@/components/flowers/botanicals';
import { Reveal } from '@/components/animations/reveal';

const FLOWERS: { name: string; mood: string; line: string; bg: string; art: ReactNode; tall?: boolean }[] = [
  { name: 'লিলি', mood: 'শুদ্ধতা ও আভিজাত্য', line: 'UTSABLY-র প্রতীক। ধীরে খুলে যাওয়া পাপড়িতে নতুন শুরুর গল্প।', bg: 'from-[#F7EFE6] to-[#EFE1D2]', art: <Lily tone="white" /> },
  { name: 'রজনীগন্ধা', mood: 'সুবাস ও স্মৃতি', line: 'বিয়ের মঞ্চের চিরচেনা সুবাস, লম্বা ডাঁটায় সারি সারি সাদা কুঁড়ি।', bg: 'from-[#EEF1E6] to-[#DDE5D2]', art: <Rajanigandha />, tall: true },
  { name: 'বেলি', mood: 'কোমলতা ও মায়া', line: 'খোঁপায় গাঁথা ছোট্ট সাদা ফুল। নরম, স্নিগ্ধ, আপন।', bg: 'from-[#F5F2EC] to-[#E9E3D6]', art: <Beli /> },
  { name: 'গাঁদা', mood: 'উৎসব ও আনন্দ', line: 'গায়ে হলুদের রং। উজ্জ্বল কমলা আর হলুদে ভরা আনন্দ।', bg: 'from-[#FCEBD3] to-[#F7D9AE]', art: <Marigold /> },
  { name: 'গোলাপ', mood: 'প্রেম ও রোমান্স', line: 'স্তরে স্তরে সাজানো পাপড়ি, ভালোবাসার সবচেয়ে পরিচিত ভাষা।', bg: 'from-[#FAE5E4] to-[#F2CDCD]', art: <Rose /> },
  { name: 'শিউলি', mood: 'শরৎ ও স্নিগ্ধতা', line: 'কমলা বোঁটার সাদা ফুল, ভোরের শিশিরে ঝরে পড়া শুভেচ্ছা।', bg: 'from-[#FBF1E7] to-[#F4DEC8]', art: <Shiuli /> },
];

export function FloralCollection() {
  return (
    <section className="bg-cream py-24 md:py-32" aria-labelledby="floral-title">
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="kicker justify-center">বাংলার ফুল</p>
          <h2 id="floral-title" className="mt-5 text-[36px] leading-[1.35] text-plum sm:text-[50px]">ফুলের ছোঁয়ায় সাজানো নিমন্ত্রণ</h2>
          <p className="mt-5 text-[17px] leading-9 text-ink-muted">আমাদের প্রতিটি ফুল হাতে আঁকা মৌলিক ইলাস্ট্রেশন। নিমন্ত্রণপত্রে এগুলো আলাদাভাবে যোগ, সরানো বা অ্যানিমেট করা যায়।</p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {FLOWERS.map((f, i) => (
            <li key={f.name}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <Link href="/templates?filter=floral" className={`flower-card group flex h-full flex-col overflow-hidden rounded-[26px] bg-gradient-to-br ${f.bg} p-5 transition hover:shadow-card sm:p-7`}>
                  <div className="flex h-36 items-center justify-center sm:h-52">
                    <div className={`flower-art flower-live ${f.tall ? 'h-full w-12 sm:w-16' : 'w-28 sm:w-40'}`}>{f.art}</div>
                  </div>
                  <div className="mt-4">
                    <p className="text-[12.5px] font-semibold text-blush sm:text-[13px]">{f.mood}</p>
                    <h3 className="mt-1 text-[24px] text-plum sm:text-[28px]">{f.name}</h3>
                    <p className="mt-2 hidden text-[14.5px] leading-7 text-ink/70 sm:block">{f.line}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
