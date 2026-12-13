import type { Metadata } from 'next';
import Link from 'next/link';
import { Lily } from '@/components/flowers/botanicals';
import { Logo } from '@/components/shared/logo';

export const metadata: Metadata = { title: 'প্রবেশ করুন', robots: { index: false } };

/**
 * Integration boundary for Supabase Auth (Phase 7). The form is rendered but
 * disabled until NEXT_PUBLIC_SUPABASE_URL / ANON_KEY are configured, so no
 * button pretends to work.
 */
export default function LoginPage() {
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  return (
    <section className="grid min-h-[100svh] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-plum-950 lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_40%_60%,#5A3563,#160C1A)]" />
        <div className="absolute bottom-0 left-1/2 w-[340px] -translate-x-1/2"><div className="hero-lily flower-sway"><Lily /></div></div>
        <p className="absolute left-12 top-36 max-w-sm font-display text-[34px] leading-[1.4] text-cream">প্রতিটি উৎসব হোক স্মরণীয়।</p>
      </div>
      <div className="flex items-center justify-center px-6 pb-16 pt-28">
        <div className="w-full max-w-[400px]">
          <Logo />
          <h1 className="mt-10 text-[34px] text-plum">আবার স্বাগতম</h1>
          <p className="mt-2 text-[15.5px] text-ink-muted">আপনার খসড়া ও প্রকাশিত নিমন্ত্রণপত্র দেখতে প্রবেশ করুন।</p>

          {!configured && (
            <p role="status" className="mt-6 rounded-2xl border border-gold/40 bg-gold-100 p-4 text-[14.5px] leading-7 text-plum">
              অ্যাকাউন্ট ব্যবস্থা এখনো চালু হয়নি। ততক্ষণ অ্যাকাউন্ট ছাড়াই স্টুডিওতে নিমন্ত্রণপত্র সাজাতে পারেন। খসড়া এই ব্রাউজারে সংরক্ষিত থাকবে।
            </p>
          )}

          <form className="mt-8 space-y-4">
            <fieldset disabled={!configured} className="space-y-4 disabled:opacity-60">
              <label className="block"><span className="text-[14px] font-semibold text-plum">ইমেইল</span><input type="email" autoComplete="email" required className="field-input mt-1.5" /></label>
              <label className="block"><span className="text-[14px] font-semibold text-plum">পাসওয়ার্ড</span><input type="password" autoComplete="current-password" required className="field-input mt-1.5" /></label>
              <button type="submit" className="btn btn-primary w-full">প্রবেশ করুন</button>
            </fieldset>
          </form>
          <Link href="/studio" className="btn btn-ghost mt-3 w-full">অ্যাকাউন্ট ছাড়া স্টুডিওতে যান</Link>
        </div>
      </div>
    </section>
  );
}
