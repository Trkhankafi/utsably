'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, MapPin } from 'lucide-react';
import { Logo } from '@/components/shared/logo';
import { SITE } from '@/config/site';
import { toBnDigits } from '@/lib/localization/bn';

const COLUMNS = [
  {
    title: 'নিমন্ত্রণপত্র',
    links: [
      { href: '/templates/wedding', label: 'বিয়ের আয়োজন' },
      { href: '/templates?category=engagement', label: 'বাগদান' },
      { href: '/templates?category=birthday', label: 'জন্মদিন' },
      { href: '/templates', label: 'সব ডিজাইন' },
    ],
  },
  {
    title: 'প্রয়োজনীয় লিংক',
    links: [
      { href: '/studio', label: 'ডিজাইন স্টুডিও' },
      { href: '/create-with-ai', label: 'AI দিয়ে তৈরি করুন' },
      { href: '/pricing', label: 'মূল্যতালিকা' },
      { href: '/about', label: 'আমাদের সম্পর্কে' },
    ],
  },
  {
    title: 'সহায়তা',
    links: [
      { href: '/contact', label: 'যোগাযোগ' },
      { href: '/privacy', label: 'গোপনীয়তা নীতি' },
      { href: '/terms', label: 'ব্যবহারের শর্তাবলি' },
    ],
  },
];

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith('/studio/')) return null;
  return (
    <footer className="relative overflow-hidden bg-plum-950 text-cream">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blush/10 blur-3xl" />
      <div className="shell relative grid gap-12 py-16 md:grid-cols-[1.3fr_2fr] md:py-20">
        <div>
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-[15px] leading-8 text-cream/65">{SITE.description}</p>
          <ul className="mt-6 space-y-2 text-[14.5px] text-cream/70">
            <li className="flex items-center gap-2"><Mail size={15} aria-hidden="true" /><a href={`mailto:${SITE.contactEmail}`} className="hover:text-cream">{SITE.contactEmail}</a></li>
            <li className="flex items-center gap-2"><MapPin size={15} aria-hidden="true" />ঢাকা, বাংলাদেশ</li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-sans text-[13px] font-semibold tracking-[.06em] text-gold-300">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="text-[15px] text-cream/70 transition hover:text-cream">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="font-sans text-[13px] font-semibold tracking-[.06em] text-gold-300">সামাজিক যোগাযোগমাধ্যম</h3>
            {/* TODO(owner): add real social profile URLs; links are hidden until configured. */}
            <p className="mt-4 text-[14px] leading-7 text-cream/50">শীঘ্রই আমাদের ফেসবুক ও ইনস্টাগ্রাম পেজ যুক্ত হবে।</p>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="shell flex flex-col gap-2 py-6 text-[13.5px] text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <span>কপিরাইট © {toBnDigits(new Date().getFullYear())} UTSABLY। সর্বস্বত্ব সংরক্ষিত।</span>
          <span>বাংলাদেশে ভালোবাসা দিয়ে তৈরি</span>
        </div>
      </div>
    </footer>
  );
}
