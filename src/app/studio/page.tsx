'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { PenLine, Trash2 } from 'lucide-react';
import { PageIntro } from '@/components/shared/page-intro';
import { InvitationCanvas } from '@/components/invitation/invitation-canvas';
import { WEDDING_TEMPLATES } from '@/features/templates/wedding-templates';
import { deleteProject, listProjects, type LocalProject } from '@/lib/storage/local-projects';
import { formatBnDateTime } from '@/lib/localization/bn';

export default function StudioHomePage() {
  const [projects, setProjects] = useState<LocalProject[] | null>(null);
  useEffect(() => { setProjects(listProjects()); }, []);

  return (
    <>
      <PageIntro kicker="UTSABLY স্টুডিও" title="আপনার নিমন্ত্রণ, আপনার মতো করে।" body="নাম, তারিখ, স্থান, ফুল, রং আর অ্যানিমেশন। প্রতিটি উপাদান আলাদাভাবে বদলান, টেনে সরান, লুকান বা মুছে ফেলুন।" />
      <div className="shell pb-24">
        <p className="mt-8 rounded-2xl border border-gold/40 bg-gold-100 p-4 text-[14.5px] leading-7 text-plum">
          খসড়াগুলো এখন শুধু এই ব্রাউজারে সংরক্ষিত হয়। অ্যাকাউন্ট চালু হলে সব ডিভাইস থেকে দেখা যাবে।
        </p>

        {projects && projects.length > 0 && (
          <section className="mt-12" aria-labelledby="drafts-title">
            <h2 id="drafts-title" className="text-[28px] text-plum">আপনার খসড়া</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {projects.map((p) => (
                <li key={p.id} className="overflow-hidden rounded-[20px] border border-plum/10 bg-white">
                  <Link href={`/studio/${p.id}`} className="block bg-cream-200 p-6"><div className="mx-auto max-w-[160px]"><InvitationCanvas doc={p.doc} live={false} className="shadow-card" /></div></Link>
                  <div className="p-4">
                    <p className="truncate font-display text-[17px] text-plum">{p.title}</p>
                    <p className="mt-1 text-[12.5px] text-ink-muted">শেষ পরিবর্তন: {formatBnDateTime(p.updatedAt)}</p>
                    <div className="mt-3 flex gap-2">
                      <Link href={`/studio/${p.id}`} className="btn btn-primary !min-h-[38px] flex-1 !px-3 !py-1.5 text-[13.5px]"><PenLine size={14} aria-hidden="true" /> খুলুন</Link>
                      <button
                        type="button"
                        onClick={() => { if (window.confirm('এই খসড়াটি স্থায়ীভাবে মুছে ফেলতে চান?')) { deleteProject(p.id); setProjects(listProjects()); } }}
                        className="grid h-[38px] w-[38px] place-items-center rounded-full text-blush-600 hover:bg-blush-100"
                        aria-label={`${p.title} মুছে ফেলুন`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-14" aria-labelledby="start-title">
          <h2 id="start-title" className="text-[28px] text-plum">নতুন করে শুরু করুন</h2>
          <ul className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
            {WEDDING_TEMPLATES.map((t) => (
              <li key={t.slug}>
                <Link href={`/studio/new?template=${t.slug}`} className="group block">
                  <div className="rounded-[18px] p-4 transition group-hover:-translate-y-1" style={{ background: `linear-gradient(165deg, ${t.stage.from}, ${t.stage.to})` }}>
                    <InvitationCanvas doc={t.document} live={false} className="shadow-float" />
                  </div>
                  <p className="mt-3 text-center font-display text-[17px] text-plum">{t.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
