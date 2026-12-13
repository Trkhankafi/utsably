import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { PageIntro } from '@/components/shared/page-intro';
import { AiPromptForm } from '@/components/shared/ai-prompt-form';

export const metadata: Metadata = { title: 'AI দিয়ে তৈরি করুন', description: 'বাংলায় লিখুন কেমন নিমন্ত্রণ চান, AI সাজিয়ে দেবে ডিজাইন ও লেখা।' };

const STEPS = ['আপনার বাংলা বর্ণনা বুঝে নেওয়া', 'অনুষ্ঠানের ধরন ও তথ্য খুঁজে বের করা', 'পছন্দের রং ও ফুল চিনে নেওয়া', 'মানানসই ডিজাইন প্রস্তাব করা', 'বাংলায় নিমন্ত্রণের লেখা তৈরি করা', 'পছন্দের ডিজাইন স্টুডিওতে খোলা'];

export default function CreateWithAiPage() {
  return (
    <>
      <PageIntro kicker="AI সহায়ক" title="আপনার ভাবনা থেকেই তৈরি হোক অনন্য নিমন্ত্রণ।" body="যেভাবে বন্ধুকে বলতেন, ঠিক সেভাবেই লিখুন। কার অনুষ্ঠান, কোন ফুল, কোন রং।" />
      <section className="shell grid gap-10 pb-24 pt-12 lg:grid-cols-[1.2fr_.8fr]">
        <div className="rounded-[28px] border border-plum/10 bg-white p-6 shadow-card sm:p-8"><AiPromptForm /></div>
        <div>
          <h2 className="text-[26px] text-plum">AI যা করবে</h2>
          <ol className="mt-5 space-y-3">
            {STEPS.map((s) => <li key={s} className="flex gap-3 text-[15.5px] leading-8 text-ink/80"><Check size={18} className="mt-1.5 shrink-0 text-blush" aria-hidden="true" />{s}</li>)}
          </ol>
          <p className="mt-6 rounded-2xl bg-cream-200 p-4 text-[14px] leading-7 text-ink/70">AI শুধু ডিজাইনের প্রস্তাব ও লেখা তৈরি করে। চূড়ান্ত নিমন্ত্রণপত্র প্রকাশের আগে সবকিছু আপনি নিজে দেখে নিতে পারবেন।</p>
        </div>
      </section>
    </>
  );
}
