import Link from 'next/link';
import { Crown, Eye, PenLine } from 'lucide-react';
import type { TemplateMeta } from '@/features/templates/types';
import { categoryName } from '@/features/templates/catalog';
import { InvitationCanvas } from '@/components/invitation/invitation-canvas';
import { formatBdt } from '@/lib/localization/bn';

export function TemplateCard({ template, priority = false }: { template: TemplateMeta; priority?: boolean }) {
  const href = `/templates/${template.category}/${template.slug}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-[22px] border border-plum/10 bg-white shadow-card transition duration-500 ease-silk hover:-translate-y-1 hover:shadow-float">
      <Link
        href={href}
        className="relative block overflow-hidden px-10 pb-8 pt-10"
        style={{ background: `radial-gradient(120% 90% at 50% 10%, ${template.stage.glow}40, transparent 60%), linear-gradient(160deg, ${template.stage.from}, ${template.stage.to})` }}
        aria-label={`${template.name} ডিজাইনের প্রিভিউ দেখুন`}
        data-priority={priority || undefined}
      >
        <div className="mx-auto w-full max-w-[240px] transition duration-700 ease-silk group-hover:scale-[1.03] group-hover:-rotate-1">
          <InvitationCanvas doc={template.document} live={false} className="shadow-float" />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-black/25 px-3 py-1 font-display text-[13px] text-cream backdrop-blur">{template.number}</span>
        <span className={`absolute right-4 top-4 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[12.5px] font-semibold ${template.premium ? 'bg-gold text-plum-950' : 'bg-cream text-plum'}`}>
          {template.premium ? <><Crown size={13} aria-hidden="true" /> প্রিমিয়াম</> : 'বিনামূল্যে'}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[13px] font-medium text-blush">{categoryName(template.category)}</p>
            <h3 className="mt-1 text-[22px] text-plum">{template.name}</h3>
          </div>
          <p className="shrink-0 font-display text-[19px] text-plum">{formatBdt(template.priceBdt)}</p>
        </div>
        <p className="mt-1 text-[13.5px] text-ink-muted">{template.tagline}</p>
        <p className="mt-3 line-clamp-2 text-[14.5px] leading-7 text-ink/75">{template.description}</p>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          <Link href={href} className="btn btn-ghost !min-h-[44px] !px-3 !py-2 text-[14px]"><Eye size={16} aria-hidden="true" /> প্রিভিউ</Link>
          <Link href={`/studio/new?template=${template.slug}`} className="btn btn-primary !min-h-[44px] !px-3 !py-2 text-[14px]"><PenLine size={16} aria-hidden="true" /> সাজিয়ে নিন</Link>
        </div>
      </div>
    </article>
  );
}
