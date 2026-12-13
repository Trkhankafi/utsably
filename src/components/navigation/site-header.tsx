'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, UserRound, X } from 'lucide-react';
import { Logo } from '@/components/shared/logo';
import { MAIN_NAV } from '@/config/site';
import { cn } from '@/lib/cn';

/** Routes whose first section is dark, so the header starts transparent/light. */
const DARK_HERO_ROUTES = new Set(['/', '/templates/wedding']);
const HIDDEN_ON = ['/studio/'];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  const overDark = DARK_HERO_ROUTES.has(pathname) && !scrolled && !open;
  const isActive = (href: string) => !href.includes('?') && pathname === href;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-silk',
        overDark ? 'bg-transparent' : 'border-b border-plum/10 bg-cream/85 shadow-[0_8px_30px_-20px_rgba(53,33,61,.35)] backdrop-blur-xl',
      )}
    >
      <div className={cn('shell flex items-center justify-between gap-4 transition-all duration-500', scrolled ? 'h-16' : 'h-[76px]')}>
        <Link href="/" aria-label="UTSABLY হোম" className="shrink-0">
          <Logo tone={overDark ? 'light' : 'dark'} />
        </Link>

        <nav aria-label="প্রধান মেনু" className="hidden min-[1360px]:block">
          <ul className="flex items-center gap-1">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'relative whitespace-nowrap rounded-full px-2.5 py-2 text-[14.5px] font-medium transition',
                    overDark ? 'text-cream/80 hover:text-cream' : 'text-ink/75 hover:text-plum',
                    isActive(item.href) && (overDark ? 'text-cream' : 'text-plum'),
                  )}
                >
                  {item.label}
                  {isActive(item.href) && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-blush" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-1 min-[1360px]:flex">
          <Link href="/dashboard" title="আমার অ্যাকাউন্ট" aria-label="আমার অ্যাকাউন্ট" className={cn('grid h-10 w-10 place-items-center rounded-full transition', overDark ? 'text-cream hover:bg-cream/10' : 'text-plum hover:bg-plum/5')}>
            <UserRound size={19} aria-hidden="true" />
          </Link>
          <Link href="/login" className={cn('btn !min-h-0 whitespace-nowrap !px-5 !py-2.5 text-[14.5px]', overDark ? 'btn-light' : 'btn-primary')}>প্রবেশ করুন</Link>
        </div>

        <button
          type="button"
          className={cn('grid h-11 w-11 place-items-center rounded-full min-[1360px]:hidden', overDark ? 'text-cream' : 'text-plum')}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-64px)] overflow-y-auto border-t border-plum/10 bg-cream min-[1360px]:hidden">
          <nav aria-label="মোবাইল মেনু" className="shell py-6">
            <ul className="divide-y divide-plum/10">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={cn('flex items-center justify-between py-4 font-display text-xl', isActive(item.href) ? 'text-blush' : 'text-plum')}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <Link href="/dashboard" className="btn btn-primary"><UserRound size={16} aria-hidden="true" /> আমার অ্যাকাউন্ট</Link>
              <Link href="/login" className="btn btn-ghost">প্রবেশ করুন</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
