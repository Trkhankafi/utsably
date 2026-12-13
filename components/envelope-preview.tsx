'use client';

import { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import type { WeddingTemplate } from '@/lib/templates';
import { TemplateArt } from './template-art';
import { FloatingPetals } from './floral-art';
import { useLanguage } from './language-provider';

export function EnvelopePreview({ template, coupleNames = 'Aarav & Aisha' }: { template: WeddingTemplate; coupleNames?: string }) {
  const [opened, setOpened] = useState(false);
  const [showPetals, setShowPetals] = useState(true);
  const { t } = useLanguage();
  return (
    <section className={`envelope-stage ${opened ? 'is-open' : ''} style-${template.style}`}>
      {showPetals && <FloatingPetals count={7}/>}
      <div className="preview-caption"><Sparkles size={14}/>{t('A little moment, made memorable', 'একটি ছোট মুহূর্ত, স্মরণীয় করে')}</div>
      <button className="envelope-interaction" onClick={() => setOpened(!opened)} aria-label={opened ? 'Close invitation envelope' : 'Open invitation envelope'}>
        <div className="preview-envelope">
          <div className="preview-envelope-back"/>
          <div className="preview-insert">
            <TemplateArt template={template} compact/>
          </div>
          <div className="preview-envelope-front"/>
          <div className="preview-envelope-flap"/>
          <div className="preview-wax">U</div>
        </div>
      </button>
      <div className="preview-instruction">{opened ? t('Your invitation is revealed', 'আপনার আমন্ত্রণটি উন্মুক্ত হয়েছে') : t('Tap the envelope to open your invitation', 'আমন্ত্রণটি দেখতে খামটি স্পর্শ করুন')}</div>
      <div className="preview-actions"><button className="button button-outline button-small" onClick={() => setOpened(false)}><RotateCcw size={14}/>{t('Replay', 'আবার দেখুন')}</button><button className="text-button" onClick={() => setShowPetals(!showPetals)}>{showPetals ? t('Pause petals', 'পাপড়ি থামান') : t('Show petals', 'পাপড়ি দেখান')}</button></div>
      <span className="sr-only">Invitation for {coupleNames}</span>
    </section>
  );
}
