import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center px-6 pt-24 text-center">
      <div>
        <p className="font-display text-[72px] leading-none text-plum/15">৪০৪</p>
        <h1 className="mt-4 text-[32px] text-plum">পাতাটি খুঁজে পাওয়া যায়নি</h1>
        <p className="mt-3 text-[16px] text-ink-muted">লিংকটি হয়তো ভুল, অথবা পাতাটি সরিয়ে নেওয়া হয়েছে।</p>
        <div className="mt-8 flex justify-center gap-3"><Link href="/" className="btn btn-primary">হোমে ফিরুন</Link><Link href="/templates" className="btn btn-ghost">ডিজাইন দেখুন</Link></div>
      </div>
    </section>
  );
}
