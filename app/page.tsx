'use client';

import Link from 'next/link';
import { ArrowRight, Flower2, Heart, Sparkles, WandSparkles } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';
import { TemplateCard } from '@/components/template-card';
import { weddingTemplates } from '@/lib/templates';
import { LilyArt, FloatingPetals, RajanigandhaSprig } from '@/components/floral-art';

export default function HomePage() {
  const { t } = useLanguage();
  return <>
    <section className="home-hero">
      <div className="hero-texture"/><FloatingPetals count={10}/>
      <div className="shell hero-grid">
        <div className="hero-copy">
          <span className="eyebrow"><span/> {t('DIGITAL INVITATIONS, MADE PERSONAL', 'ডিজিটাল আমন্ত্রণ, একান্ত আপনার')}</span>
          <h1>{t('Make your moments', 'আপনার মুহূর্তগুলো') }<br/><em>{t('feel extraordinary.', 'হয়ে উঠুক অসাধারণ।')}</em></h1>
          <p>{t('Thoughtfully designed digital invitations for the moments you will remember forever. Made for your story, your people, your celebration.', 'জীবনের স্মরণীয় মুহূর্তগুলোর জন্য যত্নে তৈরি ডিজিটাল আমন্ত্রণ। আপনার গল্প, আপনার প্রিয়জন, আপনার উদযাপন।')}</p>
          <div className="hero-actions"><Link href="/wedding" className="button button-dark">{t('Explore invitations', 'আমন্ত্রণ দেখুন')} <ArrowRight size={17}/></Link><Link href="/wedding#collection" className="button button-light">{t('Discover the collection', 'কালেকশন দেখুন')}</Link></div>
          <div className="hero-note"><span className="note-flower">✿</span><span>{t('Designed with love in Bangladesh', 'বাংলাদেশে ভালোবাসা দিয়ে তৈরি')}</span></div>
        </div>
        <div className="hero-art-wrap">
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="hero-paper hero-paper-back"><span>UTSABLY</span><small>THE WEDDING EDIT</small></div>
          <div className="hero-paper hero-paper-front"><div className="hero-card-top">✦</div><span className="hero-card-brand">UTSABLY</span><small>REQUEST THE PLEASURE OF YOUR COMPANY</small><h2>The<br/>Wedding</h2><div className="hero-card-rule"/><p>A CELEBRATION<br/>OF LOVE & TOGETHERNESS</p><LilyArt className="hero-lily"/></div>
          <RajanigandhaSprig className="hero-sprig"/><div className="hero-stamp">U</div>
          <div className="hero-art-caption"><span>01 / 06</span><span>THE WEDDING EDIT</span></div>
        </div>
      </div>
      <div className="hero-bottom-line shell"><span>INVITATIONS WITH A LITTLE MORE FEELING</span><span>SCROLL TO DISCOVER ↓</span></div>
    </section>

    <section className="intro-section shell section-space">
      <div className="section-kicker">A NEW WAY TO INVITE</div>
      <div className="intro-grid"><h2>{t('Some moments deserve more than a message.', 'কিছু মুহূর্তের জন্য সাধারণ বার্তার চেয়েও বেশি কিছু প্রাপ্য।')}</h2><div><p>{t('From the first bloom to the final detail, create an invitation that feels like a keepsake. Explore thoughtful designs, make them yours, and share your moment beautifully.', 'প্রথম ফুলের ছোঁয়া থেকে শেষ অলংকরণ—তৈরি করুন এমন আমন্ত্রণ, যা স্মৃতি হয়ে থাকে। পছন্দের ডিজাইন বেছে নিন, নিজের মতো সাজান, আর সুন্দরভাবে ভাগ করে নিন আপনার আনন্দ।')}</p><Link href="/wedding" className="underlined-link">{t('Discover Utsably', 'UTSABLY আবিষ্কার করুন')} <ArrowRight size={16}/></Link></div></div>
    </section>

    <section className="featured-section section-space" id="collection"><div className="shell"><div className="section-heading"><div><div className="section-kicker">CURATED FOR YOUR BIG DAY</div><h2>{t('The Wedding Edit', 'বিয়ের বিশেষ আয়োজন')}</h2><p>{t('Six original design directions. One unforgettable beginning.', 'ছয়টি অনন্য ডিজাইন, এক অবিস্মরণীয় শুরু।')}</p></div><Link href="/wedding" className="underlined-link">{t('View all designs', 'সব ডিজাইন দেখুন')} <ArrowRight size={16}/></Link></div><div className="template-grid home-template-grid">{weddingTemplates.slice(0, 3).map((template) => <TemplateCard key={template.slug} template={template}/>)}</div></div></section>

    <section className="floral-story-section"><div className="shell floral-story-grid"><div className="floral-story-art"><div className="story-circle"/><LilyArt className="story-lily" tone="white"/><RajanigandhaSprig className="story-sprig"/><span className="story-label">A LITTLE BOTANICAL MAGIC</span></div><div className="floral-story-copy"><div className="section-kicker">INSPIRED BY OUR ROOTS</div><h2>{t('A little flower. A lot of feeling.', 'একটু ফুল, অনেকখানি অনুভূতি।')}</h2><p>{t('Inspired by the flowers we cherish — lilies, rajanigandha, beli and marigold. We bring familiar beauty into a fresh, personal invitation experience.', 'আমাদের প্রিয় ফুল—লিলি, রজনীগন্ধা, বেলি আর গাঁদার অনুপ্রেরণায়। চেনা সৌন্দর্যকে নিয়ে আসি নতুন, ব্যক্তিগত আমন্ত্রণের অভিজ্ঞতায়।')}</p><div className="flower-tags"><span>Lily / লিলি</span><span>Rajanigandha / রজনীগন্ধা</span><span>Beli / বেলি</span><span>Marigold / গাঁদা</span></div></div></div></section>

    <section className="how-section shell section-space" id="how-it-works"><div className="section-heading"><div><div className="section-kicker">MADE SIMPLE, MADE SPECIAL</div><h2>{t('Your invitation, in three little steps.', 'তিনটি সহজ ধাপে আপনার আমন্ত্রণ।')}</h2></div><div className="how-heart"><Heart size={20}/></div></div><div className="steps-grid"><article><span>01</span><Flower2/><h3>{t('Find your feeling', 'পছন্দের ডিজাইন খুঁজুন')}</h3><p>{t('Explore original designs made for weddings and celebrations.', 'বিয়ে ও উদযাপনের জন্য তৈরি অনন্য ডিজাইন থেকে বেছে নিন।')}</p></article><article><span>02</span><WandSparkles/><h3>{t('Make it yours', 'নিজের মতো সাজান')}</h3><p>{t('Add your names, details, words and favourite finishing touches.', 'নাম, তারিখ, বার্তা এবং পছন্দের সব খুঁটিনাটি যোগ করুন।')}</p></article><article><span>03</span><Heart/><h3>{t('Share the joy', 'আনন্দ ভাগ করে নিন')}</h3><p>{t('Create a beautiful invitation to share with the people you love.', 'প্রিয় মানুষদের সঙ্গে ভাগ করে নিন আপনার সুন্দর আমন্ত্রণ।')}</p></article></div></section>

    <section className="ai-teaser"><div className="shell ai-teaser-inner"><div><div className="section-kicker">A LITTLE HELP FROM AI</div><h2>{t('Have a feeling in mind? Let’s make it a design.', 'মনে একটি ভাবনা আছে? চলুন, সেটিকে ডিজাইনে রূপ দিই।')}</h2><p>{t('Describe your celebration in your own words. Your personal invitation studio is coming soon.', 'নিজের ভাষায় আপনার উদযাপনের কথা বলুন। আপনার ব্যক্তিগত AI invitation studio আসছে শিগগিরই।')}</p></div><Link href="/wedding" className="button button-light">{t('Explore designs', 'ডিজাইন দেখুন')} <Sparkles size={16}/></Link></div></section>
  </>;
}
