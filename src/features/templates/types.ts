import type { InvitationDocument } from '@/schemas/invitation';

export type TemplateStyle = 'floral' | 'modern' | 'traditional' | 'elegant' | 'minimal' | 'animated' | 'interactive';

export type CategorySlug =
  | 'wedding' | 'engagement' | 'birthday' | 'anniversary' | 'aqiqah' | 'annaprashan' | 'graduation'
  | 'family' | 'eid' | 'new-year' | 'greetings' | 'digital-letter' | 'digital-magazine' | 'other';

export type EnvelopeTheme = { body: string; flap: string; liner: string; seal: string; sealRing: string; sealText: string };

export type TemplateMeta = {
  slug: string;
  /** Display number in Bengali digits, e.g. "০১". */
  number: string;
  name: string;
  category: CategorySlug;
  tagline: string;
  description: string;
  palette: string[];
  styles: TemplateStyle[];
  premium: boolean;
  /** Placeholder BDT price — set real prices in admin before launch. */
  priceBdt: number;
  popularity: number;
  addedAt: string;
  envelope: EnvelopeTheme;
  /** Dark stage colours used behind this template in showcases. */
  stage: { from: string; to: string; glow: string };
  document: InvitationDocument;
};
