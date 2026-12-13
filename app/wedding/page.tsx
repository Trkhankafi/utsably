'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, Search, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';
import { TemplateCard } from '@/components/template-card';
import { FloatingPetals, LilyArt } from '@/components/floral-art';
import { weddingTemplates } from '@/lib/templates';

export default function WeddingPage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const filtered = useMemo(() => weddingTemplates.filter((item) => {
    const matchesQuery = `${item.name} ${item.bengaliName} ${item.subtitle} ${item.category}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === 'All' || (filter === 'Premium' ? item.premium : !item.premium);
    return matchesQuery && matchesFilter;
  }), [query, filter]);
  return <>
    <section className="wedding-hero"><FloatingPetals count={9}/><div className="shell wedding-hero-inner"><div className="wedding-hero-copy"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Wedding collection</span></div><div className="section-kicker">THE WEDDING EDIT · COLLECTION NO. 01</div><h1>{t('Celebrate love,', 'ভালোবাসার মুহূর্ত') }<br/><em>{t('beautifully.', 'হোক আরও সুন্দর।')}</em></h1><p>{t('Discover beautifully crafted wedding invitations, inspired by timeless elegance and the flowers we hold close.', 'চিরন্তন আভিজাত্য আর আমাদের প্রিয় ফুলের অনুপ্রেরণায় তৈরি সুন্দর বিয়ের আমন্ত্রণ আবিষ্কার করুন।')}</p><div className="hero-actions"><a href="#collection" className="button button-dark">{t('Explore wedding invitations', 'বিয়ের আমন্ত্রণ দেখুন')} <ArrowDown size={16}/></a><Link href="/studio/royal-elegance" className="button button-light">{t('Create your invitation', 'আমন্ত্রণ তৈরি করুন')} <ArrowRight size={16}/></Link></div></div><div className="wedding-hero-visual"><div className="wedding-visual-frame"><div className="visual-card visual-card-back"><span>UTSABLY</span><small>THE WEDDING EDIT</small></div><div className="visual-card visual-card-front"><span className="visual-star">✦</span><small>UTSABLY INVITES YOU TO</small><h2>The<br/>Wedding</h2><span className="visual-divider"/><p>A BEAUTIFUL BEGINNING<br/>A TIMELESS PROMISE</p><LilyArt className="visual-lily"/></div><span className="visual-side-note">A STORY IN BLOOM — 2026</span></div><div className="visual-flower-orbit"><LilyArt tone="blush"/></div></div></div></section>

    <section className="collection-section shell section-space" id="collection"><div className="section-heading collection-heading"><div><div className="section-kicker">SIX DESIGNS, ENDLESS WAYS TO MAKE THEM YOURS</div><h2>{t('Find the one that feels like you.', 'আপনার অনুভূতির সঙ্গে মেলে যে ডিজাইন।')}</h2><p>{t('A considered collection of original wedding invitation styles.', 'বিয়ের আমন্ত্রণের জন্য যত্নে তৈরি ছয়টি অনন্য ডিজাইন।')}</p></div><span className="collection-count">06 <small>DESIGNS</small></span></div><div className="collection-toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('Search styles, colours or names...', 'স্টাইল, রং বা নাম দিয়ে খুঁজুন...')}/></div><div className="filter-controls"><SlidersHorizontal size={16}/>{['All', 'Premium', 'Free'].map((option) => <button key={option} onClick={() => setFilter(option)} className={filter === option ? 'filter-active' : ''}>{option === 'All' ? t('All designs', 'সব ডিজাইন') : option === 'Premium' ? t('Premium', 'প্রিমিয়াম') : t('Free', 'ফ্রি')}</button>)}</div></div>{filtered.length ? <div className="template-grid">{filtered.map((template) => <TemplateCard key={template.slug} template={template}/>)}</div> : <div className="empty-results">{t('No designs match your search. Try another style or colour.', 'আপনার খোঁজের সঙ্গে মেলে এমন ডিজাইন পাওয়া যায়নি। অন্যভাবে খুঁজুন।')}</div>}</section>

    <section className="wedding-note-section"><div className="shell wedding-note-inner"><div className="note-flower-art"><LilyArt tone="blush"/></div><div><div className="section-kicker">FLOWERS THAT FEEL LIKE HOME</div><h2>{t('Rooted in our celebrations.', 'আমাদের উদযাপনের চেনা সৌন্দর্য।')}</h2><p>{t('White lilies, fragrant rajanigandha and little touches of marigold bring a familiar warmth to a modern invitation.', 'সাদা লিলি, সুবাসিত রজনীগন্ধা আর গাঁদার ছোট্ট ছোঁয়া—আধুনিক আমন্ত্রণে নিয়ে আসে চেনা এক উষ্ণতা।')}</p></div></div></section>

    <section className="shell how-section section-space"><div className="section-heading"><div><div className="section-kicker">A THOUGHTFUL LITTLE PROCESS</div><h2>{t('From a design to your day.', 'ডিজাইন থেকে আপনার বিশেষ দিনে।')}</h2></div></div><div className="steps-grid"><article><span>01</span><h3>{t('Choose a design', 'ডিজাইন বেছে নিন')}</h3><p>{t('Find a style that reflects your celebration.', 'আপনার উদযাপনের সঙ্গে মানানসই স্টাইল খুঁজুন।')}</p></article><article><span>02</span><h3>{t('Personalise every detail', 'প্রতিটি খুঁটিনাটি সাজান')}</h3><p>{t('Add names, event information and personal touches.', 'নাম, অনুষ্ঠানের তথ্য ও নিজের পছন্দ যোগ করুন।')}</p></article><article><span>03</span><h3>{t('Share your invitation', 'আমন্ত্রণটি ভাগ করে নিন')}</h3><p>{t('A beautiful invitation, ready for your favourite people.', 'প্রিয় মানুষদের কাছে পাঠানোর জন্য প্রস্তুত আপনার আমন্ত্রণ।')}</p></article></div></section>
  </>;
}
