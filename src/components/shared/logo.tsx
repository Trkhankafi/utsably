import { cn } from '@/lib/cn';

/** UTSABLY mark: a single lily inside a fine ring. Original artwork. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth="1" />
      <g fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 27 C15 22 15 14 20 8 C25 14 25 22 20 27Z" />
        <path d="M20 27 C13 26 9 21 9 15 C14 16 18 20 20 27Z" />
        <path d="M20 27 C27 26 31 21 31 15 C26 16 22 20 20 27Z" />
        <path d="M20 27 L20 33" />
      </g>
      <circle cx="20" cy="18" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', tone === 'light' ? 'text-cream' : 'text-plum', className)}>
      <LogoMark className={cn('h-9 w-9', tone === 'light' ? 'text-gold-300' : 'text-gold-700')} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[22px] tracking-[.22em]">UTSABLY</span>
        <span className={cn('mt-1 text-[10.5px] font-medium tracking-[.02em]', tone === 'light' ? 'text-cream/60' : 'text-ink-muted')}>প্রতিটি উৎসব হোক স্মরণীয়</span>
      </span>
    </span>
  );
}
