'use client';

import Link from 'next/link';
import { Menu, Sparkles } from 'lucide-react';
import { useLanguage } from './language-provider';
import { useState } from 'react';

export function SiteHeader() {
  const { locale, setLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Link href="/" className="brand" aria-label="Utsably home">
          <span className="brand-mark">U</span>
          <span className="brand-word">UTSABLY<span className="brand-dot">.</span><small>MAKE EVERY MOMENT MEMORABLE</small></span>
        </Link>
        <button className="mobile-menu-button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}><Menu size={21}/></button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
          <Link href="/wedding" onClick={() => setMenuOpen(false)}>{t('Weddings', 'বিয়ে')}</Link>
          <a href="/wedding#collection" onClick={() => setMenuOpen(false)}>{t('Collections', 'কালেকশন')}</a>
          <a href="/wedding#how-it-works" onClick={() => setMenuOpen(false)}>{t('How it works', 'যেভাবে কাজ করে')}</a>
        </nav>
        <div className="header-actions">
          <button className="locale-toggle" onClick={() => setLocale(locale === 'en' ? 'bn' : 'en')} aria-label="Switch language">{locale === 'en' ? 'বাংলা' : 'EN'}</button>
          <Link href="/wedding" className="button button-dark button-small"><Sparkles size={15}/>{t('Explore designs', 'ডিজাইন দেখুন')}</Link>
        </div>
      </div>
    </header>
  );
}
