import type { CategorySlug, TemplateMeta, TemplateStyle } from './types';
import { WEDDING_TEMPLATES } from './wedding-templates';

export const CATEGORIES: { slug: CategorySlug; name: string }[] = [
  { slug: 'wedding', name: 'বিয়ে' },
  { slug: 'engagement', name: 'বাগদান' },
  { slug: 'birthday', name: 'জন্মদিন' },
  { slug: 'anniversary', name: 'বিবাহবার্ষিকী' },
  { slug: 'aqiqah', name: 'আকিকা' },
  { slug: 'annaprashan', name: 'অন্নপ্রাশন' },
  { slug: 'graduation', name: 'গ্র্যাজুয়েশন' },
  { slug: 'family', name: 'পারিবারিক আয়োজন' },
  { slug: 'eid', name: 'ঈদ শুভেচ্ছা' },
  { slug: 'new-year', name: 'নববর্ষ' },
  { slug: 'greetings', name: 'বিশেষ শুভেচ্ছা' },
  { slug: 'digital-letter', name: 'ডিজিটাল চিঠি' },
  { slug: 'digital-magazine', name: 'ডিজিটাল ম্যাগাজিন' },
  { slug: 'other', name: 'অন্যান্য আয়োজন' },
];

export const STYLE_FILTERS: { value: TemplateStyle | 'free' | 'premium'; label: string }[] = [
  { value: 'free', label: 'বিনামূল্যে' },
  { value: 'premium', label: 'প্রিমিয়াম' },
  { value: 'floral', label: 'ফুলেল' },
  { value: 'modern', label: 'আধুনিক' },
  { value: 'traditional', label: 'ঐতিহ্যবাহী' },
  { value: 'elegant', label: 'মার্জিত' },
  { value: 'minimal', label: 'মিনিমাল' },
  { value: 'animated', label: 'অ্যানিমেটেড' },
  { value: 'interactive', label: 'ইন্টারঅ্যাকটিভ' },
];

export const SORT_OPTIONS = [
  { value: 'popular', label: 'জনপ্রিয়' },
  { value: 'new', label: 'নতুন' },
  { value: 'recommended', label: 'প্রস্তাবিত' },
  { value: 'price-asc', label: 'কম দাম' },
  { value: 'price-desc', label: 'বেশি দাম' },
] as const;
export type SortValue = (typeof SORT_OPTIONS)[number]['value'];

/** Static catalogue until the Supabase-backed catalogue lands (Phase 5/7). */
export const ALL_TEMPLATES: TemplateMeta[] = [...WEDDING_TEMPLATES];

export function categoryName(slug: CategorySlug) {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export function getTemplate(category: string, slug: string) {
  return ALL_TEMPLATES.find((t) => t.category === category && t.slug === slug);
}

export function filterTemplates(
  list: TemplateMeta[],
  { category, filters, query, sort }: { category?: CategorySlug | 'all'; filters: string[]; query: string; sort: SortValue },
) {
  const q = query.trim().toLowerCase();
  const out = list.filter((t) => {
    if (category && category !== 'all' && t.category !== category) return false;
    for (const f of filters) {
      if (f === 'free' && t.premium) return false;
      if (f === 'premium' && !t.premium) return false;
      if (f !== 'free' && f !== 'premium' && !t.styles.includes(f as TemplateStyle)) return false;
    }
    if (q && !`${t.name} ${t.tagline} ${t.description} ${categoryName(t.category)}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const sorters: Record<SortValue, (a: TemplateMeta, b: TemplateMeta) => number> = {
    popular: (a, b) => b.popularity - a.popularity,
    new: (a, b) => b.addedAt.localeCompare(a.addedAt),
    recommended: (a, b) => Number(b.styles.includes('animated')) - Number(a.styles.includes('animated')) || b.popularity - a.popularity,
    'price-asc': (a, b) => a.priceBdt - b.priceBdt,
    'price-desc': (a, b) => b.priceBdt - a.priceBdt,
  };
  return out.sort(sorters[sort]);
}
