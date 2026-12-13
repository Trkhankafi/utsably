'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowUp, Check, Copy, Eye, EyeOff, Layers, Loader2, Lock, Plus, Redo2, Sparkles, Trash2, Type, Undo2, Unlock, X,
} from 'lucide-react';
import { InvitationCanvas } from '@/components/invitation/invitation-canvas';
import { EnvelopeReveal } from '@/components/invitation/envelope-reveal';
import { DECORATION_LABELS } from '@/components/invitation/decorations';
import { FIELD_LABEL, getWeddingTemplate } from '@/features/templates/wedding-templates';
import { useHistory } from '@/hooks/use-history';
import { saveProject, type LocalProject } from '@/lib/storage/local-projects';
import type { DecorationAsset, EventData, InvitationDocument, InvitationElement } from '@/schemas/invitation';
import { cn } from '@/lib/cn';

type Tab = 'info' | 'add' | 'layers';
const TABS: { value: Tab; label: string }[] = [
  { value: 'info', label: 'তথ্য' },
  { value: 'add', label: 'উপাদান' },
  { value: 'layers', label: 'স্তর' },
];

const ADDABLE: { asset: DecorationAsset; w: number; h: number }[] = [
  { asset: 'lily', w: 120, h: 168 }, { asset: 'lily-bouquet', w: 240, h: 170 }, { asset: 'rajanigandha', w: 44, h: 220 },
  { asset: 'beli', w: 70, h: 70 }, { asset: 'marigold', w: 70, h: 70 }, { asset: 'rose', w: 80, h: 80 },
  { asset: 'rose-cluster', w: 200, h: 134 }, { asset: 'shiuli', w: 64, h: 64 }, { asset: 'leaf-branch', w: 80, h: 160 },
  { asset: 'lavender-sprig', w: 50, h: 200 }, { asset: 'corner-flourish', w: 90, h: 90 }, { asset: 'divider', w: 200, h: 20 },
  { asset: 'satin-bow', w: 150, h: 106 }, { asset: 'tassel', w: 30, h: 130 }, { asset: 'petal-scatter', w: 600, h: 840 },
];

const ANIMATION_LABELS: Record<InvitationElement['animation'], string> = {
  none: 'কোনোটি নয়', bloom: 'ফুটে ওঠা', sway: 'দোলা', float: 'ভেসে চলা', shimmer: 'ঝিলিক', 'fade-up': 'ধীরে ভেসে ওঠা', draw: 'রেখা আঁকা', swing: 'দুলুনি',
};

const INFO_FIELDS: { key: keyof EventData; type: 'text' | 'textarea' | 'date' | 'time' }[] = [
  { key: 'brideName', type: 'text' }, { key: 'groomName', type: 'text' }, { key: 'eventLabel', type: 'text' },
  { key: 'invitationText', type: 'textarea' }, { key: 'eventDate', type: 'date' }, { key: 'eventTime', type: 'time' },
  { key: 'venueName', type: 'text' }, { key: 'venueAddress', type: 'text' }, { key: 'brideFamily', type: 'text' },
  { key: 'groomFamily', type: 'text' }, { key: 'closingLine', type: 'text' }, { key: 'monogram', type: 'text' },
];

const LILY_TONES = [
  { hex: '#FFFDF7', label: 'সাদা' }, { hex: '#FBF3E4', label: 'আইভরি' }, { hex: '#F8DCD6', label: 'ব্লাশ' },
  { hex: '#EEE5F6', label: 'ল্যাভেন্ডার' }, { hex: '#F4E3BE', label: 'সোনালি' },
];

type SaveState = 'saved' | 'saving' | 'error';

function elementLabel(el: InvitationElement) {
  if (el.name) return el.name;
  if (el.type === 'text') return el.field ? FIELD_LABEL[el.field] : el.content.slice(0, 18) || 'লেখা';
  if (el.type === 'decoration') return DECORATION_LABELS[el.asset];
  return 'আকৃতি';
}

export function StudioEditor({ project }: { project: LocalProject }) {
  const history = useHistory<InvitationDocument>(project.doc);
  const doc = history.value;
  const template = getWeddingTemplate(project.templateSlug);
  const [tab, setTab] = useState<Tab>('info');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<SaveState>('saved');
  const [preview, setPreview] = useState(false);
  const [sheet, setSheet] = useState<null | 'tab' | 'props'>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: string; startX: number; startY: number; elX: number; elY: number; scale: number; snapshot: InvitationDocument; moved: boolean } | null>(null);

  const selected = useMemo(() => doc.elements.find((e) => e.id === selectedId) ?? null, [doc, selectedId]);

  // ── Autosave (debounced) ─────────────────────────────────────
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setSaveState('saving');
    const t = window.setTimeout(() => setSaveState(saveProject(project.id, doc) ? 'saved' : 'error'), 700);
    return () => window.clearTimeout(t);
  }, [doc, project.id]);

  // ── Mutations ────────────────────────────────────────────────
  const updateData = (key: keyof EventData, value: string) => history.set({ ...doc, data: { ...doc.data, [key]: value } });
  const updateEl = useCallback((id: string, patch: Partial<InvitationElement>, commit = true) => {
    history.set({ ...doc, elements: doc.elements.map((e) => (e.id === id ? ({ ...e, ...patch } as InvitationElement) : e)) }, commit);
  }, [doc, history]);
  const removeEl = (id: string) => { history.set({ ...doc, elements: doc.elements.filter((e) => e.id !== id) }); setSelectedId(null); };
  const duplicateEl = (id: string) => {
    const el = doc.elements.find((e) => e.id === id);
    if (!el) return;
    const copy = { ...structuredClone(el), id: `${el.id.split('~')[0]}~${Date.now().toString(36)}`, x: el.x + 20, y: el.y + 20, locked: false };
    const idx = doc.elements.findIndex((e) => e.id === id);
    const elements = [...doc.elements];
    elements.splice(idx + 1, 0, copy);
    history.set({ ...doc, elements });
    setSelectedId(copy.id);
  };
  const moveLayer = (id: string, dir: 1 | -1) => {
    const idx = doc.elements.findIndex((e) => e.id === id);
    const to = idx + dir;
    if (idx < 0 || to < 0 || to >= doc.elements.length) return;
    const elements = [...doc.elements];
    [elements[idx], elements[to]] = [elements[to]!, elements[idx]!];
    history.set({ ...doc, elements });
  };
  const addDecoration = (asset: DecorationAsset, w: number, h: number) => {
    const el: InvitationElement = {
      id: `u-${Date.now().toString(36)}`, type: 'decoration', asset, x: (doc.canvas.width - w) / 2, y: (doc.canvas.height - h) / 2, w, h,
      rotation: 0, opacity: 1, locked: false, hidden: false, animation: asset === 'petal-scatter' ? 'float' : 'bloom', delay: 0, flipX: false,
    };
    history.set({ ...doc, elements: [...doc.elements, el] });
    setSelectedId(el.id);
    setSheet(null);
  };
  const addText = () => {
    const el: InvitationElement = {
      id: `u-${Date.now().toString(36)}`, type: 'text', content: 'নতুন লেখা', x: 150, y: 400, w: 300, h: 50, rotation: 0, opacity: 1,
      locked: false, hidden: false, animation: 'fade-up', delay: 0, font: 'serif', size: 22, weight: 400, color: '#35213D', align: 'center', lineHeight: 1.5, letterSpacing: 0,
    };
    history.set({ ...doc, elements: [...doc.elements, el] });
    setSelectedId(el.id);
  };

  // ── Keyboard shortcuts ───────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) history.redo(); else history.undo(); }
      else if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); history.redo(); }
      else if ((e.key === 'Delete' || e.key === 'Backspace') && selected && !selected.locked) { e.preventDefault(); removeEl(selected.id); }
      else if (e.key === 'Escape') setSelectedId(null);
      else if (selected && !selected.locked && e.key.startsWith('Arrow')) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 2;
        const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
        const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
        updateEl(selected.id, { x: selected.x + dx, y: selected.y + dy });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // ── Drag to move ─────────────────────────────────────────────
  const onPointerDown = (e: RPointerEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-el]');
    if (!target) { setSelectedId(null); return; }
    const id = target.dataset.el!;
    setSelectedId(id);
    const el = doc.elements.find((x) => x.id === id);
    if (!el || el.locked || !canvasRef.current) return;
    const scale = doc.canvas.width / canvasRef.current.getBoundingClientRect().width;
    drag.current = { id, startX: e.clientX, startY: e.clientY, elX: el.x, elY: el.y, scale, snapshot: doc, moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = (e.clientX - d.startX) * d.scale;
    const dy = (e.clientY - d.startY) * d.scale;
    if (!d.moved && Math.hypot(dx, dy) < 3) return;
    d.moved = true;
    updateEl(d.id, { x: Math.round(d.elX + dx), y: Math.round(d.elY + dy) }, false);
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (d?.moved) history.commit(d.snapshot);
  };

  const saveLabel = saveState === 'saving' ? <><Loader2 size={14} className="animate-spin" aria-hidden="true" /> সংরক্ষণ হচ্ছে…</>
    : saveState === 'error' ? <span className="text-blush-600">সংরক্ষণ ব্যর্থ</span>
      : <><Check size={14} aria-hidden="true" /> এই ডিভাইসে সংরক্ষিত</>;

  // ── Panels ───────────────────────────────────────────────────
  const infoPanel = (
    <div className="space-y-4">
      {INFO_FIELDS.map(({ key, type }) => (
        <label key={key} className="block">
          <span className="text-[13.5px] font-semibold text-plum">{FIELD_LABEL[key as keyof typeof FIELD_LABEL]}</span>
          {type === 'textarea' ? (
            <textarea rows={3} value={doc.data[key] as string} onChange={(e) => updateData(key, e.target.value)} className="field-input mt-1.5 resize-none !py-2.5 leading-7" maxLength={400} />
          ) : (
            <input type={type} value={doc.data[key] as string} onChange={(e) => e.target.value && updateData(key, e.target.value)} className="field-input mt-1.5 !py-2.5" maxLength={160} />
          )}
        </label>
      ))}
      <fieldset>
        <legend className="text-[13.5px] font-semibold text-plum">সময়ের ধরন</legend>
        <div className="mt-2 flex gap-2">
          {(['12h', '24h'] as const).map((f) => (
            <button key={f} type="button" className="chip" data-active={doc.data.timeFormat === f} onClick={() => history.set({ ...doc, data: { ...doc.data, timeFormat: f } })}>
              {f === '12h' ? '১২ ঘণ্টা' : '২৪ ঘণ্টা'}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );

  const addPanel = (
    <div>
      <button type="button" onClick={addText} className="btn btn-ghost w-full !min-h-[44px]"><Type size={16} aria-hidden="true" /> লেখা যোগ করুন</button>
      <p className="mt-6 text-[13.5px] font-semibold text-plum">ফুল ও অলংকরণ</p>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {ADDABLE.map((a) => (
          <li key={a.asset}>
            <button type="button" onClick={() => addDecoration(a.asset, a.w, a.h)} className="flex w-full flex-col items-center gap-1 rounded-xl border border-plum/10 bg-cream p-2 text-[12.5px] text-plum transition hover:border-blush">
              <Plus size={14} aria-hidden="true" />{DECORATION_LABELS[a.asset]}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  const layersPanel = (
    <ul className="space-y-1">
      {[...doc.elements].reverse().map((el) => (
        <li key={el.id}>
          <div className={cn('flex items-center gap-1 rounded-xl px-2 py-1.5', selectedId === el.id ? 'bg-blush-100' : 'hover:bg-plum/5')}>
            <button type="button" onClick={() => setSelectedId(el.id)} className={cn('flex-1 truncate text-left text-[14px]', el.hidden ? 'text-ink-soft line-through' : 'text-ink')}>{elementLabel(el)}</button>
            <button type="button" onClick={() => updateEl(el.id, { hidden: !el.hidden })} className="grid h-8 w-8 place-items-center rounded-lg text-ink-muted hover:bg-white" aria-label={el.hidden ? 'দেখান' : 'লুকান'} title={el.hidden ? 'দেখান' : 'লুকান'}>{el.hidden ? <EyeOff size={15} /> : <Eye size={15} />}</button>
            <button type="button" onClick={() => updateEl(el.id, { locked: !el.locked })} className="grid h-8 w-8 place-items-center rounded-lg text-ink-muted hover:bg-white" aria-label={el.locked ? 'আনলক করুন' : 'লক করুন'} title={el.locked ? 'আনলক' : 'লক'}>{el.locked ? <Lock size={15} /> : <Unlock size={15} />}</button>
          </div>
        </li>
      ))}
    </ul>
  );

  const num = (label: string, value: number, onChange: (v: number) => void, step = 1) => (
    <label className="block">
      <span className="text-[12.5px] text-ink-muted">{label}</span>
      <input type="number" step={step} value={Math.round(value * 100) / 100} onChange={(e) => { const v = Number(e.target.value); if (Number.isFinite(v)) onChange(v); }} className="field-input mt-1 !px-3 !py-2 text-[14px]" />
    </label>
  );

  const propsPanel = selected ? (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="truncate font-sans text-[15px] font-semibold text-plum">{elementLabel(selected)}</h3>
        <button type="button" onClick={() => setSelectedId(null)} className="grid h-8 w-8 place-items-center rounded-lg text-ink-muted hover:bg-plum/5" aria-label="নির্বাচন বাতিল"><X size={16} /></button>
      </div>
      {selected.type === 'text' && !selected.field && (
        <label className="block"><span className="text-[12.5px] text-ink-muted">লেখা</span>
          <textarea rows={3} value={selected.content} onChange={(e) => updateEl(selected.id, { content: e.target.value })} className="field-input mt-1 resize-none !py-2 leading-7" />
        </label>
      )}
      {selected.type === 'text' && selected.field && <p className="rounded-xl bg-cream-200 p-3 text-[13px] leading-6 text-ink/70">এই লেখাটি “তথ্য” ট্যাব থেকে বদলান।</p>}
      <div className="grid grid-cols-2 gap-3">
        {num('বাম থেকে (X)', selected.x, (v) => updateEl(selected.id, { x: v }))}
        {num('উপর থেকে (Y)', selected.y, (v) => updateEl(selected.id, { y: v }))}
        {num('প্রস্থ', selected.w, (v) => v > 0 && updateEl(selected.id, { w: v }))}
        {num('উচ্চতা', selected.h, (v) => v > 0 && updateEl(selected.id, { h: v }))}
        {num('ঘোরানো (°)', selected.rotation, (v) => updateEl(selected.id, { rotation: Math.max(-360, Math.min(360, v)) }))}
        {num('স্বচ্ছতা', selected.opacity, (v) => updateEl(selected.id, { opacity: Math.max(0, Math.min(1, v)) }), 0.05)}
      </div>
      {selected.type === 'text' && (
        <div className="grid grid-cols-2 gap-3">
          {num('অক্ষরের আকার', selected.size, (v) => v >= 6 && v <= 160 && updateEl(selected.id, { size: v }))}
          <label className="block"><span className="text-[12.5px] text-ink-muted">রং</span>
            <input type="color" value={selected.color.slice(0, 7)} onChange={(e) => updateEl(selected.id, { color: e.target.value })} className="mt-1 h-[42px] w-full cursor-pointer rounded-xl border border-plum/10 bg-white p-1" />
          </label>
          <label className="col-span-2 block"><span className="text-[12.5px] text-ink-muted">ফন্ট</span>
            <select value={selected.font} onChange={(e) => updateEl(selected.id, { font: e.target.value as typeof selected.font })} className="field-input mt-1 !py-2 text-[14px]">
              <option value="display">তিরো বাংলা (শিরোনাম)</option>
              <option value="serif">নোটো সেরিফ বাংলা</option>
              <option value="sans">হিন্দ শিলিগুড়ি</option>
              <option value="script">গালাদা (নকশাদার)</option>
            </select>
          </label>
        </div>
      )}
      {selected.type === 'decoration' && (selected.asset === 'lily' || selected.asset === 'lily-bouquet') && (
        <fieldset><legend className="text-[12.5px] text-ink-muted">লিলির রং</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {LILY_TONES.map((t) => (
              <button key={t.hex} type="button" onClick={() => updateEl(selected.id, { primary: t.hex })} aria-pressed={(selected.primary ?? '#FFFDF7').toUpperCase() === t.hex} className="flex items-center gap-1.5 rounded-full border border-plum/10 px-2.5 py-1 text-[12.5px] aria-pressed:border-plum">
                <span className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: t.hex }} />{t.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      {selected.type === 'decoration' && selected.asset !== 'lily' && selected.asset !== 'lily-bouquet' && (
        <label className="block"><span className="text-[12.5px] text-ink-muted">মূল রং</span>
          <input type="color" value={(selected.primary ?? '#ffffff').slice(0, 7)} onChange={(e) => updateEl(selected.id, { primary: e.target.value })} className="mt-1 h-[42px] w-full cursor-pointer rounded-xl border border-plum/10 bg-white p-1" />
        </label>
      )}
      <label className="block"><span className="text-[12.5px] text-ink-muted">অ্যানিমেশন</span>
        <select value={selected.animation} onChange={(e) => updateEl(selected.id, { animation: e.target.value as InvitationElement['animation'] })} className="field-input mt-1 !py-2 text-[14px]">
          {Object.entries(ANIMATION_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => moveLayer(selected.id, 1)} className="btn btn-ghost !min-h-[40px] !px-2 !py-1.5 text-[13px]"><ArrowUp size={14} aria-hidden="true" /> সামনে আনুন</button>
        <button type="button" onClick={() => moveLayer(selected.id, -1)} className="btn btn-ghost !min-h-[40px] !px-2 !py-1.5 text-[13px]"><ArrowDown size={14} aria-hidden="true" /> পেছনে নিন</button>
        <button type="button" onClick={() => duplicateEl(selected.id)} className="btn btn-ghost !min-h-[40px] !px-2 !py-1.5 text-[13px]"><Copy size={14} aria-hidden="true" /> কপি করুন</button>
        <button type="button" onClick={() => updateEl(selected.id, { locked: !selected.locked })} className="btn btn-ghost !min-h-[40px] !px-2 !py-1.5 text-[13px]">{selected.locked ? <><Unlock size={14} aria-hidden="true" /> আনলক</> : <><Lock size={14} aria-hidden="true" /> লক</>}</button>
        <button type="button" onClick={() => removeEl(selected.id)} disabled={selected.locked} className="btn col-span-2 !min-h-[40px] !py-1.5 text-[13px] text-blush-600 hover:bg-blush-100 disabled:opacity-40"><Trash2 size={14} aria-hidden="true" /> মুছে ফেলুন</button>
      </div>
    </div>
  ) : (
    <p className="text-[14px] leading-7 text-ink-muted">ক্যানভাসে কোনো লেখা বা ফুলে ক্লিক করে নির্বাচন করুন। টেনে সরানো যাবে, এখানে আকার, রং ও অ্যানিমেশন বদলানো যাবে।</p>
  );

  const tabPanel = tab === 'info' ? infoPanel : tab === 'add' ? addPanel : layersPanel;

  return (
    <div className="flex h-[100dvh] flex-col bg-[#EFE8DF]">
      {/* Top toolbar */}
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-plum/10 bg-white px-3 sm:h-16 sm:px-5">
        <Link href="/studio" className="grid h-10 w-10 place-items-center rounded-full text-plum hover:bg-plum/5" aria-label="স্টুডিওতে ফিরুন"><ArrowLeft size={19} /></Link>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-[16px] text-plum sm:text-[18px]">{project.title}</p>
          <p className="flex items-center gap-1 text-[12px] text-ink-muted" aria-live="polite">{saveLabel}</p>
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={history.undo} disabled={!history.canUndo} className="grid h-10 w-10 place-items-center rounded-full text-plum hover:bg-plum/5 disabled:opacity-30" aria-label="আগের অবস্থায় ফিরুন" title="আগের অবস্থা (Ctrl+Z)"><Undo2 size={18} /></button>
          <button type="button" onClick={history.redo} disabled={!history.canRedo} className="grid h-10 w-10 place-items-center rounded-full text-plum hover:bg-plum/5 disabled:opacity-30" aria-label="পরের অবস্থায় যান" title="পরের অবস্থা (Ctrl+Shift+Z)"><Redo2 size={18} /></button>
          <button
            type="button"
            onClick={() => history.set({ ...doc, animationsEnabled: !doc.animationsEnabled })}
            className={cn('hidden h-10 items-center gap-1.5 rounded-full px-3 text-[13.5px] sm:inline-flex', doc.animationsEnabled ? 'bg-gold-100 text-plum' : 'text-ink-muted hover:bg-plum/5')}
            aria-pressed={doc.animationsEnabled}
          >
            <Sparkles size={15} aria-hidden="true" /> অ্যানিমেশন {doc.animationsEnabled ? 'চালু' : 'বন্ধ'}
          </button>
          <button type="button" onClick={() => { setSelectedId(null); setPreview(true); }} className="btn btn-primary !min-h-[40px] !px-4 !py-2 text-[14px]"><Eye size={16} aria-hidden="true" /> প্রিভিউ</button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* Left panel (desktop) */}
        <aside className="hidden w-[300px] shrink-0 flex-col border-r border-plum/10 bg-white lg:flex" aria-label="সম্পাদনা প্যানেল">
          <div className="flex gap-1 border-b border-plum/10 p-2" role="tablist">
            {TABS.map((t) => (
              <button key={t.value} type="button" role="tab" aria-selected={tab === t.value} onClick={() => setTab(t.value)} className={cn('flex-1 rounded-lg py-2 text-[14px] font-medium', tab === t.value ? 'bg-plum text-cream' : 'text-ink/70 hover:bg-plum/5')}>{t.label}</button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto p-4">{tabPanel}</div>
        </aside>

        {/* Canvas */}
        <section className="relative flex min-w-0 flex-1 items-center justify-center overflow-auto p-4 sm:p-8" aria-label="ক্যানভাস">
          <div
            ref={canvasRef}
            className="relative w-full max-w-[min(440px,calc((100dvh-180px)*0.714))] touch-none select-none"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <InvitationCanvas doc={doc} live={false} selectedId={selectedId} className="cursor-pointer shadow-float [&_[data-el]]:cursor-move" />
          </div>
        </section>

        {/* Right properties (desktop) */}
        <aside className="hidden w-[280px] shrink-0 overflow-y-auto border-l border-plum/10 bg-white p-4 xl:block" aria-label="বৈশিষ্ট্য">
          <h2 className="mb-4 font-sans text-[13px] font-semibold tracking-[.06em] text-ink-muted">বৈশিষ্ট্য</h2>
          {propsPanel}
        </aside>
      </div>

      {/* Mobile / tablet bottom bar + sheet */}
      <nav className="flex shrink-0 border-t border-plum/10 bg-white lg:hidden" aria-label="সম্পাদনা টুল">
        {TABS.map((t) => (
          <button key={t.value} type="button" onClick={() => { setTab(t.value); setSheet('tab'); }} className="flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[12.5px] text-plum">
            {t.value === 'info' ? <Type size={18} aria-hidden="true" /> : t.value === 'add' ? <Plus size={18} aria-hidden="true" /> : <Layers size={18} aria-hidden="true" />}{t.label}
          </button>
        ))}
        <button type="button" disabled={!selected} onClick={() => setSheet('props')} className="flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[12.5px] text-plum disabled:opacity-35 xl:hidden">
          <Sparkles size={18} aria-hidden="true" />বৈশিষ্ট্য
        </button>
      </nav>
      {sheet && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="সম্পাদনা">
          <button type="button" className="absolute inset-0 bg-black/30" aria-label="বন্ধ করুন" onClick={() => setSheet(null)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[72dvh] overflow-y-auto rounded-t-[24px] bg-white p-5 pb-8 shadow-float">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-plum/15" />
            {sheet === 'props' ? propsPanel : tabPanel}
          </div>
        </div>
      )}
      {/* Tablet: properties under canvas when lg but < xl */}
      {selected && <div className="hidden border-t border-plum/10 bg-white p-4 lg:block xl:hidden">{propsPanel}</div>}

      {preview && template && (
        <div className="fixed inset-0 z-[70] flex flex-col overflow-y-auto" style={{ background: `linear-gradient(165deg, ${template.stage.from}, ${template.stage.to})` }} role="dialog" aria-modal="true" aria-label="প্রিভিউ">
          <div className="flex justify-end p-4"><button type="button" onClick={() => setPreview(false)} className="btn btn-outline-light !min-h-[40px] !py-2 text-[14px]"><X size={16} aria-hidden="true" /> সম্পাদনায় ফিরুন</button></div>
          <div className="flex flex-1 items-center justify-center px-5 pb-10">
            <div className="w-full max-w-[min(420px,56vh)]"><EnvelopeReveal template={template} doc={doc} tone="dark" /></div>
          </div>
        </div>
      )}
    </div>
  );
}
