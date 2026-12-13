import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Marketplace } from '@/components/marketplace/marketplace';
import { ALL_TEMPLATES } from '@/features/templates/catalog';
import { PageIntro } from '@/components/shared/page-intro';

export const metadata: Metadata = { title: 'নিমন্ত্রণপত্র', description: 'বিয়ে, বাগদান, জন্মদিনসহ সব আয়োজনের ডিজিটাল নিমন্ত্রণপত্রের ডিজাইন।' };

export default function TemplatesPage() {
  return (
    <>
      <PageIntro kicker="ডিজাইন মার্কেটপ্লেস" title="প্রতিটি আয়োজনের জন্য একটি সুন্দর নিমন্ত্রণ।" body="ক্যাটাগরি, রং আর ধরন অনুযায়ী খুঁজে নিন আপনার পছন্দের ডিজাইন। প্রতিটি ডিজাইন সম্পূর্ণ সম্পাদনযোগ্য।" />
      <section className="shell pb-24 pt-10">
        <Suspense fallback={<p className="text-ink-muted">ডিজাইন লোড হচ্ছে…</p>}>
          <Marketplace templates={ALL_TEMPLATES} />
        </Suspense>
      </section>
    </>
  );
}
