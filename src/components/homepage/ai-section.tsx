import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { AiPromptForm } from '@/components/shared/ai-prompt-form';

export function AiSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream to-blush-100/60 py-24 md:py-32" aria-labelledby="ai-title">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="kicker"><Sparkles size={14} aria-hidden="true" /> AI সহায়ক</p>
          <h2 id="ai-title" className="mt-5 text-[36px] leading-[1.35] text-plum sm:text-[48px]">আপনার ভাবনা থেকেই তৈরি হোক অনন্য নিমন্ত্রণ।</h2>
          <p className="mt-5 max-w-lg text-[17px] leading-9 text-ink-muted">নিজের ভাষায় লিখুন কেমন নিমন্ত্রণ চান। কোন অনুষ্ঠান, কোন ফুল, কোন রং। AI আপনার জন্য উপযুক্ত ডিজাইন বেছে দেবে আর বাংলায় নিমন্ত্রণের লেখা সাজিয়ে দেবে।</p>
          <Link href="/create-with-ai" className="mt-8 inline-flex text-[15px] font-semibold text-plum underline decoration-blush underline-offset-8">AI স্টুডিওতে যান</Link>
        </div>
        <div className="rounded-[28px] border border-plum/10 bg-white p-6 shadow-card sm:p-8">
          <AiPromptForm compact />
        </div>
      </div>
    </section>
  );
}
