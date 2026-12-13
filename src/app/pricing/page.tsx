import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { PageIntro } from '@/components/shared/page-intro';
import { formatBdt } from '@/lib/localization/bn';
import { cn } from '@/lib/cn';

export const metadata: Metadata = { title: 'মূল্যতালিকা', description: 'UTSABLY ডিজিটাল নিমন্ত্রণপত্রের মূল্য, বাংলাদেশি টাকায়।' };

// TODO(owner): placeholder prices. Confirm final BDT prices before launch; they will move to the admin pricing table.
const PLANS = [
  { name: 'বিনামূল্যে', price: 0, note: 'শুরু করার জন্য', cta: 'বিনামূল্যে শুরু করুন', href: '/templates?filter=free', features: ['বিনামূল্যের ডিজাইনগুলো', 'সব লেখা ও তথ্য সম্পাদনা', 'খাম খোলার অ্যানিমেশন', 'নিজস্ব শেয়ার লিংক'] },
  { name: 'প্রিমিয়াম ডিজাইন', price: 499, note: 'প্রতি নিমন্ত্রণপত্র', cta: 'প্রিমিয়াম ডিজাইন দেখুন', href: '/templates?filter=premium', highlight: true, features: ['যেকোনো একটি প্রিমিয়াম ডিজাইন', 'সব ফুল ও অলংকরণ', 'অতিথিদের উত্তর (RSVP)', 'কিউআর কোড ও PNG/PDF ডাউনলোড'] },
  { name: 'পূর্ণ আয়োজন', price: 1499, note: 'প্রতি অনুষ্ঠান', cta: 'যোগাযোগ করুন', href: '/contact', features: ['প্রিমিয়াম ডিজাইন', 'গায়ে হলুদ, বিয়ে ও বৌভাতের আলাদা পাতা', 'ছবির গ্যালারি ও ম্যাপ', 'পাসওয়ার্ড সুরক্ষা'] },
];

export default function PricingPage() {
  return (
    <>
      <PageIntro kicker="মূল্যতালিকা" title="স্বচ্ছ মূল্য, কোনো লুকানো খরচ নেই।" body="ডিজাইন সাজানো ও প্রিভিউ সবসময় বিনামূল্যে। প্রকাশ করার সময় শুধু পছন্দের প্যাকেজের মূল্য পরিশোধ করুন।" />
      <section className="shell pb-24 pt-12">
        <ul className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <li key={p.name} className={cn('flex flex-col rounded-[26px] border p-8', p.highlight ? 'border-plum bg-plum text-cream shadow-float' : 'border-plum/10 bg-white')}>
              <h2 className={cn('text-[24px]', p.highlight ? 'text-cream' : 'text-plum')}>{p.name}</h2>
              <p className="mt-4 font-display text-[44px] leading-none">{formatBdt(p.price)}</p>
              <p className={cn('mt-2 text-[14px]', p.highlight ? 'text-cream/60' : 'text-ink-muted')}>{p.note}</p>
              <ul className="mt-7 space-y-3">
                {p.features.map((f) => <li key={f} className="flex gap-3 text-[15px]"><Check size={17} className={cn('mt-1 shrink-0', p.highlight ? 'text-gold-300' : 'text-blush')} aria-hidden="true" />{f}</li>)}
              </ul>
              <Link href={p.href} className={cn('btn mt-auto w-full', p.highlight ? 'btn-blush' : 'btn-ghost', 'mt-8')}>{p.cta}</Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 rounded-2xl bg-cream-200 p-5 text-[14.5px] leading-8 text-ink/75">
          <p><strong className="text-plum">পেমেন্ট:</strong> বিকাশ, নগদ ও কার্ডে পেমেন্টের ব্যবস্থা প্রস্তুত করা হচ্ছে। চালু হলে এখানে বিস্তারিত নির্দেশনা দেওয়া হবে।</p>
        </div>
      </section>
    </>
  );
}
