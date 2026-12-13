import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/shared/page-intro';

export const metadata: Metadata = { title: 'আমার অ্যাকাউন্ট', robots: { index: false } };

const SECTIONS = ['সারসংক্ষেপ', 'আমার ডিজাইন', 'আমার নিমন্ত্রণপত্র', 'পছন্দের ডিজাইন', 'আমার কেনাকাটা', 'অতিথিদের উত্তর', 'অ্যাকাউন্ট সেটিংস'];

/** Placeholder until Supabase Auth (Phase 7): no user data is shown without an authenticated session. */
export default function DashboardPage() {
  return (
    <>
      <PageIntro kicker="আমার অ্যাকাউন্ট" title="আপনার সব আয়োজন, এক জায়গায়।" body="অ্যাকাউন্ট চালু হলে এখানে দেখবেন আপনার ডিজাইন, প্রকাশিত নিমন্ত্রণপত্র, কেনাকাটা আর অতিথিদের উত্তর।" />
      <section className="shell pb-24 pt-10">
        <div className="rounded-[24px] border border-plum/10 bg-white p-8">
          <h2 className="text-[24px] text-plum">অ্যাকাউন্টে প্রবেশ প্রয়োজন</h2>
          <p className="mt-3 max-w-xl text-[15.5px] leading-8 text-ink-muted">অ্যাকাউন্ট ব্যবস্থা এখনো চালু হয়নি। আপাতত আপনার খসড়াগুলো স্টুডিওতে এই ব্রাউজারেই পাবেন।</p>
          <div className="mt-6 flex flex-wrap gap-3"><Link href="/studio" className="btn btn-primary">আমার খসড়া দেখুন</Link><Link href="/login" className="btn btn-ghost">প্রবেশ করুন</Link></div>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="শীঘ্রই আসছে">
            {SECTIONS.map((s) => <li key={s} className="rounded-full bg-cream-200 px-4 py-1.5 text-[13.5px] text-ink/60">{s}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
