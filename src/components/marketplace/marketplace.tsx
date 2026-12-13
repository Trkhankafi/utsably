'use client';

import { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, SORT_OPTIONS, STYLE_FILTERS, filterTemplates, type SortValue } from '@/features/templates/catalog';
import type { CategorySlug, TemplateMeta } from '@/features/templates/types';
import { TemplateCard } from './template-card';
import { toBnDigits } from '@/lib/localization/bn';
import { cn } from '@/lib/cn';

type Props = { templates: TemplateMeta[]; lockedCategory?: CategorySlug };

export function Marketplace({ templates, lockedCategory }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const category = (lockedCategory ?? (params.get('category') as CategorySlug | null) ?? 'all') as CategorySlug | 'all';
  const filters = useMemo(() => params.getAll('filter'), [params]);
  const sort = (params.get('sort') as SortValue | null) ?? 'popular';
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [showFilters, setShowFilters] = useState(false);

  const update = (mutate: (p: URLSearchParams) => void) => {
    const next = new URLSearchParams(params.toString());
    mutate(next);
    router.replace(`${pathname}${next.toString() ? `?${next}` : ''}`, { scroll: false });
  };

  const toggleFilter = (value: string) => update((p) => {
    const current = p.getAll('filter');
    p.delete('filter');
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
    // free and premium are mutually exclusive
    const cleaned = value === 'free' ? next.filter((v) => v !== 'premium') : value === 'premium' ? next.filter((v) => v !== 'free') : next;
    cleaned.forEach((v) => p.append('filter', v));
  });

  const results = useMemo(() => filterTemplates(templates, { category, filters, query, sort }), [templates, category, filters, query, sort]);
  const categoryCounts = useMemo(() => {
    const m = new Map<string, number>();
    templates.forEach((t) => m.set(t.category, (m.get(t.category) ?? 0) + 1));
    return m;
  }, [templates]);
  const activeCategoryName = CATEGORIES.find((c) => c.slug === category)?.name;

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      {/* Categories */}
      {!lockedCategory && (
        <aside aria-label="ক্যাটাগরি">
          <h2 className="font-sans text-[13px] font-semibold tracking-[.06em] text-ink-muted">ক্যাটাগরি</h2>
          <ul className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
            {[{ slug: 'all' as const, name: 'সব আয়োজন' }, ...CATEGORIES].map((c) => {
              const count = c.slug === 'all' ? templates.length : categoryCounts.get(c.slug) ?? 0;
              const active = category === c.slug;
              return (
                <li key={c.slug} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => update((p) => { if (c.slug === 'all') p.delete('category'); else p.set('category', c.slug); })}
                    aria-pressed={active}
                    className={cn('flex w-full items-center justify-between gap-3 whitespace-nowrap rounded-full px-4 py-2 text-left text-[15px] transition lg:rounded-xl', active ? 'bg-plum text-cream' : 'bg-white text-ink/80 hover:bg-plum/5 lg:bg-transparent')}
                  >
                    {c.name}
                    <span className={cn('text-[12.5px]', active ? 'text-cream/70' : 'text-ink-soft')}>{count ? toBnDigits(count) : 'শীঘ্রই'}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      )}

      <div className={cn(lockedCategory && 'lg:col-span-2')}>
        {/* Toolbar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">ডিজাইন খুঁজুন</span>
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onBlur={() => update((p) => { if (query) p.set('q', query); else p.delete('q'); })}
              placeholder="নাম, রং বা ফুল দিয়ে খুঁজুন…"
              className="field-input !rounded-full !pl-11"
              type="search"
            />
          </label>
          <div className="flex gap-2">
            <label className="relative">
              <span className="sr-only">সাজানোর ধরন</span>
              <select
                value={sort}
                onChange={(e) => update((p) => p.set('sort', e.target.value))}
                className="field-input !w-auto !rounded-full !py-3 !pr-10"
              >
                {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
            <button type="button" onClick={() => setShowFilters((v) => !v)} aria-expanded={showFilters} className="btn btn-ghost !min-h-[50px] !px-4 sm:hidden">
              <SlidersHorizontal size={17} aria-hidden="true" /> ফিল্টার
            </button>
          </div>
        </div>

        <div className={cn('mt-4 flex-wrap gap-2', showFilters ? 'flex' : 'hidden sm:flex')} role="group" aria-label="ফিল্টার">
          {STYLE_FILTERS.map((f) => (
            <button key={f.value} type="button" className="chip" data-active={filters.includes(f.value)} aria-pressed={filters.includes(f.value)} onClick={() => toggleFilter(f.value)}>
              {f.label}
            </button>
          ))}
          {filters.length > 0 && (
            <button type="button" className="chip !border-transparent text-blush-600" onClick={() => update((p) => p.delete('filter'))}>
              <X size={14} aria-hidden="true" /> সব মুছুন
            </button>
          )}
        </div>

        <p className="mt-6 text-[14.5px] text-ink-muted" aria-live="polite">
          {activeCategoryName ? `${activeCategoryName}: ` : ''}{toBnDigits(results.length)}টি ডিজাইন পাওয়া গেছে
        </p>

        {results.length ? (
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((t, i) => <li key={t.slug}><TemplateCard template={t} priority={i < 3} /></li>)}
          </ul>
        ) : (
          <div className="mt-6 rounded-[24px] border border-dashed border-plum/20 bg-white p-10 text-center">
            {category !== 'all' && !categoryCounts.get(category) ? (
              <>
                <h3 className="text-[24px] text-plum">{activeCategoryName}-এর ডিজাইন শীঘ্রই আসছে</h3>
                <p className="mx-auto mt-3 max-w-md text-[15px] leading-8 text-ink-muted">এই ক্যাটাগরির জন্য আমাদের ডিজাইনাররা কাজ করছেন। ততক্ষণ বিয়ের কালেকশন দেখে নিতে পারেন।</p>
                <button type="button" className="btn btn-primary mt-6" onClick={() => update((p) => { p.set('category', 'wedding'); p.delete('filter'); })}>বিয়ের ডিজাইন দেখুন</button>
              </>
            ) : (
              <>
                <h3 className="text-[24px] text-plum">কোনো ডিজাইন মেলেনি</h3>
                <p className="mt-3 text-[15px] text-ink-muted">ফিল্টার কমিয়ে বা অন্য শব্দে খুঁজে দেখুন।</p>
                <button type="button" className="btn btn-ghost mt-6" onClick={() => { setQuery(''); update((p) => { p.delete('filter'); p.delete('q'); }); }}>ফিল্টার মুছুন</button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
