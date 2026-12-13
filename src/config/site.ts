export const SITE = {
  name: 'UTSABLY',
  tagline: 'প্রতিটি উৎসব হোক স্মরণীয়।',
  description: 'বিয়ে, জন্মদিন ও সব উৎসবের জন্য অনন্য ডিজিটাল নিমন্ত্রণপত্র। পছন্দের ডিজাইন বেছে নিন, নিজের মতো সাজান, প্রিয়জনদের সঙ্গে শেয়ার করুন।',
  // TODO(owner): replace with the real support address before launch.
  contactEmail: 'hello@utsably.com',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
};

export const MAIN_NAV = [
  { href: '/', label: 'হোম' },
  { href: '/templates', label: 'নিমন্ত্রণপত্র' },
  { href: '/templates/wedding', label: 'বিয়ের আয়োজন' },
  { href: '/templates?category=birthday', label: 'জন্মদিন' },
  { href: '/studio', label: 'আমাদের ডিজাইন স্টুডিও' },
  { href: '/create-with-ai', label: 'AI দিয়ে তৈরি করুন' },
  { href: '/pricing', label: 'মূল্যতালিকা' },
] as const;
