'use client';

import { useState } from 'react';
import { AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/cn';

const EXAMPLES = [
  'আমার বোনের বিয়ের জন্য একটি মার্জিত নিমন্ত্রণপত্র তৈরি করো। সাদা লিলি ও গোলাপি ফুল থাকবে। রং হবে হালকা গোলাপি ও সোনালি।',
  'ঐতিহ্যবাহী গায়ে হলুদের নিমন্ত্রণ, গাঁদা ফুল আর হলুদ-কমলা রঙে।',
  'মেয়ের প্রথম জন্মদিনের জন্য ল্যাভেন্ডার রঙের মিষ্টি একটি কার্ড।',
];

type Result = { ok: true; data: unknown } | { ok: false; message: string };

export function AiPromptForm({ compact = false }: { compact?: boolean }) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (prompt.trim().length < 10) {
      setResult({ ok: false, message: 'অনুগ্রহ করে অন্তত একটি পূর্ণ বাক্যে আপনার অনুষ্ঠানের কথা লিখুন।' });
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/ai/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
      const json = (await res.json()) as { message?: string; data?: unknown };
      setResult(res.ok ? { ok: true, data: json.data } : { ok: false, message: json.message ?? 'কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।' });
    } catch {
      setResult({ ok: false, message: 'সংযোগে সমস্যা হয়েছে। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="ai-prompt" className="text-[15px] font-semibold text-plum">আপনার নিমন্ত্রণের বর্ণনা লিখুন</label>
      <textarea
        id="ai-prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={compact ? 4 : 6}
        maxLength={1000}
        placeholder="যেমন: আমার বোনের বিয়ের জন্য একটি মার্জিত নিমন্ত্রণপত্র..."
        className="field-input mt-3 resize-none leading-8"
      />
      <div className="mt-3">
        <p className="text-[13px] text-ink-muted">উদাহরণ থেকে বেছে নিন:</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {EXAMPLES.map((ex, i) => (
            <button key={i} type="button" onClick={() => setPrompt(ex)} className="rounded-full bg-cream-200 px-3 py-1.5 text-left text-[13px] text-plum transition hover:bg-blush-100">
              {ex.length > 34 ? `${ex.slice(0, 34)}…` : ex}
            </button>
          ))}
        </div>
      </div>
      <button type="submit" disabled={loading} className="btn btn-primary mt-6 w-full disabled:opacity-70">
        {loading ? <><Loader2 size={17} className="animate-spin" aria-hidden="true" /> তৈরি হচ্ছে…</> : <><Sparkles size={17} aria-hidden="true" /> AI দিয়ে তৈরি করুন</>}
      </button>
      <div aria-live="polite">
        {result && !result.ok && (
          <p className={cn('mt-4 flex gap-2 rounded-xl bg-blush-100 p-4 text-[14.5px] leading-7 text-plum')}>
            <AlertCircle size={18} className="mt-1 shrink-0 text-blush-600" aria-hidden="true" />{result.message}
          </p>
        )}
        {result?.ok && <p className="mt-4 rounded-xl bg-gold-100 p-4 text-[14.5px] text-plum">ডিজাইন প্রস্তাব তৈরি হয়েছে।</p>}
      </div>
    </form>
  );
}
