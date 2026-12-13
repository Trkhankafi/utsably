import type { Metadata } from 'next';
import { SimplePage } from '@/components/shared/simple-page';
import { SITE } from '@/config/site';

export const metadata: Metadata = { title: 'যোগাযোগ' };

export default function ContactPage() {
  return (
    <SimplePage kicker="যোগাযোগ" title="আমরা আপনার কথা শুনতে চাই।" body="ডিজাইন, পেমেন্ট বা যেকোনো প্রশ্নে আমাদের লিখুন।">
      <h2>ইমেইল</h2>
      <p><a className="text-blush-600 underline underline-offset-4" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a></p>
      <h2>ঠিকানা</h2>
      <p>ঢাকা, বাংলাদেশ</p>
    </SimplePage>
  );
}
