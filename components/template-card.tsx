'use client';

import Link from 'next/link';
import { ArrowUpRight, Crown } from 'lucide-react';
import type { WeddingTemplate } from '@/lib/templates';
import { TemplateArt } from './template-art';
import { useLanguage } from './language-provider';

export function TemplateCard({ template }: { template: WeddingTemplate }) {
  const { locale, t } = useLanguage();
  return (
    <article className="template-card">
      <Link href={`/templates/${template.slug}`} className="template-card-art-link" aria-label={`Preview ${template.name}`}>
        <TemplateArt template={template} compact/>
        <span className={`template-badge ${template.premium ? 'is-premium' : 'is-free'}`}>{template.premium ? <><Crown size={12}/> {t('Premium', 'প্রিমিয়াম')}</> : t('Free', 'ফ্রি')}</span>
        <span className="card-open"><ArrowUpRight size={18}/></span>
      </Link>
      <div className="template-card-copy">
        <div><span className="template-number">{template.number} / WEDDING EDIT</span><h3>{locale === 'bn' ? template.bengaliName : template.name}</h3><p>{template.subtitle}</p></div>
        <Link href={`/templates/${template.slug}`} className="text-link">{t('Preview design', 'ডিজাইন দেখুন')} <ArrowUpRight size={15}/></Link>
      </div>
    </article>
  );
}
