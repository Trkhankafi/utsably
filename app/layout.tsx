import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { LanguageProvider } from '@/components/language-provider';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export const metadata: Metadata = {
  title: 'UTSABLY — Make Every Moment Memorable',
  description: 'Discover and create beautiful digital invitations for weddings and celebrations in Bangladesh.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body><LanguageProvider><SiteHeader/><main>{children}</main><SiteFooter/></LanguageProvider></body></html>;
}
