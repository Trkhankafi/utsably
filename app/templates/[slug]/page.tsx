'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Crown, Flower2 } from 'lucide-react';
import { getTemplate } from '@/lib/templates';
import { EnvelopePreview } from '@/components/envelope-preview';
import { useLanguage } from '@/components/language-provider';
import { TemplateArt } from '@/components/template-art';

export default function TemplateDetailPage() {
  const params = useParams<{ slug: string }>();
  const template = getTemplate(params.slug);
  const { locale, t } = useLanguage();
  if (!template) return <div className="shell not-found"><h1>Template not found</h1><Link href="/wedding" className="underlined-link">Back to wedding collection <ArrowRight size={16}/></Link></div>;
  return <div className="detail-page shell section-space"><Link href="/wedding" className="back-link"><ArrowLeft size={15}/>{t('Back to wedding collection', 'বিয়ের কালেকশনে ফিরুন')}</Link><div className="detail-grid"><div className="detail-preview-column"><EnvelopePreview template={template}/><div className="detail-thumbnail"><TemplateArt template={template} compact/><div><span className="section-kicker">DESIGN NO. {template.number}</span><p>{template.subtitle}</p></div></div></div><div className="detail-copy"><div className="section-kicker">THE WEDDING EDIT / {template.number}</div><div className="detail-title-row"><h1>{locale === 'bn' ? template.bengaliName : template.name}</h1>{template.premium ? <span className="premium-pill"><Crown size={13}/> Premium</span> : <span className="free-pill">Free</span>}</div><p className="detail-description">{template.description}</p><div className="palette-row"><span>{t('Colour story', 'রঙের ভাবনা')}</span>{template.palette.map((colour) => <i key={colour} style={{ background: colour }} title={colour}/>)}</div><div className="detail-includes"><h3>{t('Thoughtful details', 'যত্নে সাজানো খুঁটিনাটি')}</h3>{[t('Editable names and event information', 'নাম ও অনুষ্ঠানের তথ্য পরিবর্তনযোগ্য'), t('Bengali and English invitation text', 'বাংলা ও ইংরেজি আমন্ত্রণ'), t('Botanical floral details', 'ফুলেল অলংকরণ'), t('Interactive digital preview', 'ইন্টারঅ্যাকটিভ ডিজিটাল প্রিভিউ')].map((item) => <div key={item}><Check size={15}/>{item}</div>)}</div><Link href={`/studio/${template.slug}`} className="button button-dark button-wide">{t('Personalise this invitation', 'আমন্ত্রণটি নিজের মতো সাজান')} <ArrowRight size={17}/></Link><p className="detail-footnote"><Flower2 size={14}/>{t('Your details stay editable in the studio.', 'স্টুডিওতে আপনার তথ্য পরিবর্তন করতে পারবেন।')}</p></div></div></div>;
}
