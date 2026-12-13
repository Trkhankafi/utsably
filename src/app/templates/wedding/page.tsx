import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { FallingPetals } from '@/components/animations/falling-petals';
import { InvitationCanvas } from '@/components/invitation/invitation-canvas';
import { LilyBouquet } from '@/components/flowers/botanicals';
import { Marketplace } from '@/components/marketplace/marketplace';
import { WEDDING_TEMPLATES } from '@/features/templates/wedding-templates';

export const metadata: Metadata = { title: 'বিয়ের নিমন্ত্রণপত্র', description: 'UTSABLY-র ছয়টি মৌলিক বিয়ের নিমন্ত্রণপত্র: লিলি, রজনীগন্ধা, গাঁদা আর গোলাপে সাজানো।' };

export default function WeddingCollectionPage() {
  const [a, b, c] = [WEDDING_TEMPLATES[1]!, WEDDING_TEMPLATES[0]!, WEDDING_TEMPLATES[4]!];
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#2B1220] pb-20 pt-32 text-cream md:pb-28 md:pt-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_70%_at_70%_40%,#5B2740_0%,#2B1220_65%)]" />
        <FallingPetals count={8} seed={11} />
        <div className="shell grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="kicker !text-gold-300">বিয়ের আয়োজন · কালেকশন ০১</p>
            <h1 className="mt-5 text-[40px] leading-[1.3] sm:text-[58px]">ভালোবাসার দিনের জন্য, ছয়টি অনন্য নিমন্ত্রণ।</h1>
            <p className="mt-6 max-w-xl text-[17px] leading-9 text-cream/70">রাজকীয় বারগান্ডি থেকে স্নিগ্ধ ল্যাভেন্ডার। প্রতিটি ডিজাইনে আলাদা রং, আলাদা ফুল আর খাম খোলার নিজস্ব অ্যানিমেশন।</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#collection" className="btn btn-blush">ডিজাইনগুলো দেখুন</a>
              <Link href="/studio/new?template=phulel-prem" className="btn btn-outline-light">বিনামূল্যে শুরু করুন</Link>
            </div>
          </div>
          <div className="relative mx-auto h-[420px] w-full max-w-[520px] sm:h-[500px]" aria-hidden="true">
            <div className="absolute left-[2%] top-[14%] w-[38%] -rotate-[9deg] opacity-90"><InvitationCanvas doc={a.document} live={false} className="shadow-float" /></div>
            <div className="absolute right-[2%] top-[14%] w-[38%] rotate-[9deg] opacity-90"><InvitationCanvas doc={c.document} live={false} className="shadow-float" /></div>
            <div className="absolute left-1/2 top-0 w-[46%] -translate-x-1/2"><InvitationCanvas doc={b.document} className="shadow-float" /></div>
            <div className="absolute -bottom-4 left-1/2 w-[60%] -translate-x-1/2"><LilyBouquet /></div>
          </div>
        </div>
      </section>
      <section id="collection" className="shell scroll-mt-24 py-16 md:py-24">
        <div className="mb-10 max-w-2xl">
          <p className="kicker">পুরো কালেকশন</p>
          <h2 className="mt-4 text-[32px] text-plum sm:text-[42px]">আপনার অনুভূতির সঙ্গে মেলে যে ডিজাইন।</h2>
        </div>
        <Suspense fallback={<p className="text-ink-muted">ডিজাইন লোড হচ্ছে…</p>}>
          <Marketplace templates={WEDDING_TEMPLATES} lockedCategory="wedding" />
        </Suspense>
      </section>
    </>
  );
}
