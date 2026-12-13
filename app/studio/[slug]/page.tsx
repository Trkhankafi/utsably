'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState, type CSSProperties } from 'react';
import { ArrowLeft, Check, Eye, Save, Sparkles } from 'lucide-react';
import { getTemplate } from '@/lib/templates';
import { TemplateArt } from '@/components/template-art';
import { useLanguage } from '@/components/language-provider';

export default function StudioPage() {
  const params = useParams<{ slug: string }>();
  const template = getTemplate(params.slug);
  const { t } = useLanguage();
  const [partnerOne, setPartnerOne] = useState('Aarav');
  const [partnerTwo, setPartnerTwo] = useState('Aisha');
  const [eventDate, setEventDate] = useState('20 December 2026');
  const [venue, setVenue] = useState('The Garden Pavilion, Dhaka');
  const [message, setMessage] = useState('Together with their families, invite you to celebrate their wedding.');
  const [accent, setAccent] = useState(template?.palette[0] ?? '#4A172B');
  const [preview, setPreview] = useState(false);
  const [notice, setNotice] = useState('');
  if (!template) return <div className="shell not-found"><h1>Template not found</h1><Link href="/wedding">Return to collection</Link></div>;
  return <div className="studio-shell"><div className="studio-topbar"><Link href={`/templates/${template.slug}`} className="back-link"><ArrowLeft size={15}/>{t('Back to template', 'টেমপ্লেটে ফিরুন')}</Link><div className="studio-title"><span>UTSABLY STUDIO</span><strong>{template.name}</strong></div><div className="studio-top-actions"><button className="button button-outline button-small" onClick={() => setPreview(!preview)}><Eye size={15}/>{preview ? t('Edit details', 'তথ্য সম্পাদনা') : t('Preview', 'প্রিভিউ')}</button><button className="button button-dark button-small" onClick={() => setNotice(t('Persistent draft saving is not connected yet. Your edits remain while this page is open.', 'স্থায়ীভাবে খসড়া সংরক্ষণ এখনো যুক্ত হয়নি। এই পেজ খোলা থাকা পর্যন্ত পরিবর্তন থাকবে।'))}><Save size={15}/>{t('Save draft', 'খসড়া সংরক্ষণ')}</button></div></div>
    <div className="studio-body"><aside className="studio-panel"><div className="section-kicker">PERSONALISE YOUR INVITATION</div><h2>{t('Make it yours.', 'নিজের মতো সাজান।')}</h2><p className="studio-helper">{t('Change the sample details and see your invitation update.', 'নমুনা তথ্য পরিবর্তন করুন, আমন্ত্রণে তা দেখুন।')}</p><label>{t('First name', 'প্রথম নাম')}<input value={partnerOne} onChange={(e) => setPartnerOne(e.target.value)}/></label><label>{t('Second name', 'দ্বিতীয় নাম')}<input value={partnerTwo} onChange={(e) => setPartnerTwo(e.target.value)}/></label><label>{t('Wedding date', 'বিয়ের তারিখ')}<input value={eventDate} onChange={(e) => setEventDate(e.target.value)}/></label><label>{t('Venue', 'স্থান')}<input value={venue} onChange={(e) => setVenue(e.target.value)}/></label><label>{t('Invitation message', 'আমন্ত্রণ বার্তা')}<textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3}/></label><div className="studio-colours"><span>{t('Accent colour', 'প্রধান রং')}</span><div>{template.palette.map((colour) => <button key={colour} className={accent === colour ? 'colour-selected' : ''} style={{ background: colour }} onClick={() => setAccent(colour)} aria-label={`Select ${colour}`}/>)}</div></div><div className="demo-notice"><Sparkles size={15}/><span>{notice || t('Starter editor: changes are local to this page session. Persistent account-based saving will be added in a later backend phase.', 'প্রাথমিক এডিটর: পরিবর্তনগুলো এই পেজ সেশনেই থাকবে। অ্যাকাউন্টে সংরক্ষণের সুবিধা পরের ধাপে যুক্ত হবে।')}</span></div></aside>
      <section className={`studio-canvas-area ${preview ? 'preview-mode' : ''}`}><div className="canvas-toolbar"><span>{preview ? t('LIVE PREVIEW', 'লাইভ প্রিভিউ') : t('CANVAS PREVIEW', 'ক্যানভাস প্রিভিউ')}</span><span>1080 × 1920</span></div><div className="canvas-stage"><div className="editable-invitation" style={{ '--accent': accent } as CSSProperties & { '--accent': string }}><div className="editable-border"><span className="editable-top-mark">✦</span><small>UTSABLY · WEDDING INVITATION</small><h1>{partnerOne || 'Aarav'} <i>&</i><br/>{partnerTwo || 'Aisha'}</h1><span className="editable-divider"/><p>{message}</p><div className="editable-event"><strong>{eventDate}</strong><span>{venue}</span></div><TemplateArt template={template} compact/><div className="editable-bottom">WITH LOVE, THEIR FAMILIES</div></div></div></div><div className="canvas-footer"><span><Check size={14}/> {t('Preview updates as you type', 'লেখার সঙ্গে প্রিভিউ পরিবর্তিত হয়')}</span><span>{template.name}</span></div></section></div></div>;
}
