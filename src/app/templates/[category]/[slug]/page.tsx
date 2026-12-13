import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, ChevronLeft, Crown, PenLine } from 'lucide-react';
import { ALL_TEMPLATES, categoryName, getTemplate } from '@/features/templates/catalog';
import { PreviewExperience } from '@/components/invitation/preview-experience';
import { TemplateCard } from '@/components/marketplace/template-card';
import { formatBdt, formatBnDate, formatBnTime } from '@/lib/localization/bn';

type Params = { category: string; slug: string };

export function generateStaticParams(): Params[] {
  return ALL_TEMPLATES.map((t) => ({ category: t.category, slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category, slug } = await params;
  const t = getTemplate(category, slug);
  return t ? { title: `${t.name} · ${categoryName(t.category)}`, description: t.description } : {};
}

const FEATURES = ['সব লেখা ও তথ্য সম্পাদনযোগ্য', 'ফুল ও অলংকরণ যোগ বা সরানো যায়', 'খাম খোলার ইন্টারঅ্যাকটিভ অভিজ্ঞতা', 'অ্যানিমেশন চালু বা বন্ধ রাখার সুবিধা', 'মোবাইলে সুন্দরভাবে দেখা যায়'];

export default async function TemplateDetailPage({ params }: { params: Promise<Params> }) {
  const { category, slug } = await params;
  const t = getTemplate(category, slug);
  if (!t) notFound();
  const d = t.document.data;
  const related = ALL_TEMPLATES.filter((x) => x.category === t.category && x.slug !== t.slug).slice(0, 3);

  return (
    <>
      <div className="shell pt-28 md:pt-32">
        <nav aria-label="অবস্থান" className="flex flex-wrap items-center gap-1 text-[14px] text-ink-muted">
          <Link href="/templates" className="hover:text-plum">নিমন্ত্রণপত্র</Link>
          <ChevronLeft size={14} className="rotate-180" aria-hidden="true" />
          <Link href={`/templates/${t.category}`} className="hover:text-plum">{categoryName(t.category)}</Link>
          <ChevronLeft size={14} className="rotate-180" aria-hidden="true" />
          <span className="text-plum">{t.name}</span>
        </nav>
      </div>

      <section className="shell grid gap-10 pb-20 pt-6 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
        <PreviewExperience template={t} />

        <div className="lg:pt-4">
          <p className="font-display text-[15px] text-blush">ডিজাইন {t.number}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="text-[38px] leading-[1.3] text-plum sm:text-[46px]">{t.name}</h1>
            <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[13px] font-semibold ${t.premium ? 'bg-gold text-plum-950' : 'bg-plum/10 text-plum'}`}>
              {t.premium ? <><Crown size={13} aria-hidden="true" /> প্রিমিয়াম</> : 'বিনামূল্যে'}
            </span>
          </div>
          <p className="mt-2 text-[15px] text-ink-muted">{t.tagline}</p>
          <p className="mt-6 text-[17px] leading-9 text-ink/80">{t.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <span className="text-[14px] text-ink-muted">রঙের ভাবনা</span>
            {t.palette.map((c) => <span key={c} className="h-7 w-7 rounded-full ring-1 ring-black/10" style={{ background: c }} title={c} />)}
          </div>

          <div className="mt-8 rounded-[22px] border border-plum/10 bg-white p-6">
            <h2 className="font-sans text-[14px] font-semibold text-plum">নমুনা অনুষ্ঠানের তথ্য</h2>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2.5 text-[15px]">
              <dt className="text-ink-muted">কনে ও বর</dt><dd className="text-ink">{d.brideName} ও {d.groomName}</dd>
              <dt className="text-ink-muted">তারিখ</dt><dd className="text-ink">{formatBnDate(d.eventDate)}</dd>
              <dt className="text-ink-muted">সময়</dt><dd className="text-ink">{formatBnTime(d.eventTime, d.timeFormat)}</dd>
              <dt className="text-ink-muted">স্থান</dt><dd className="text-ink">{d.venueName}, {d.venueAddress}</dd>
            </dl>
            <p className="mt-4 text-[13px] text-ink-soft">নামগুলো কাল্পনিক। স্টুডিওতে আপনার নিজের তথ্য বসিয়ে নিন।</p>
          </div>

          <ul className="mt-8 space-y-3">
            {FEATURES.map((f) => <li key={f} className="flex items-center gap-3 text-[15.5px] text-ink/80"><Check size={17} className="text-blush" aria-hidden="true" />{f}</li>)}
          </ul>

          <div className="mt-10 flex flex-col gap-3 rounded-[22px] bg-plum p-6 text-cream sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[13.5px] text-cream/60">মূল্য</p>
              <p className="font-display text-[30px]">{formatBdt(t.priceBdt)}</p>
            </div>
            <Link href={`/studio/new?template=${t.slug}`} className="btn btn-blush"><PenLine size={17} aria-hidden="true" /> এই ডিজাইনটি সাজিয়ে নিন</Link>
          </div>
          {t.premium && <p className="mt-3 text-[13.5px] leading-7 text-ink-muted">সাজানো ও প্রিভিউ বিনামূল্যে। প্রকাশ করার সময় মূল্য পরিশোধ করতে হবে।</p>}
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-plum/10 bg-white py-20">
          <div className="shell">
            <h2 className="text-[30px] text-plum sm:text-[38px]">আরও কিছু ডিজাইন</h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <li key={r.slug}><TemplateCard template={r} /></li>)}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
