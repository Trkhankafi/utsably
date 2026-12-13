import type { Metadata } from 'next';
import { SimplePage } from '@/components/shared/simple-page';

export const metadata: Metadata = { title: 'গোপনীয়তা নীতি' };

// TODO(owner): legal text must be written/reviewed by a qualified person before launch.
export default function PrivacyPage() {
  return (
    <SimplePage kicker="গোপনীয়তা নীতি" title="গোপনীয়তা নীতি" body="এই নীতিটি খসড়া পর্যায়ে আছে।">
      <p>UTSABLY-র পূর্ণাঙ্গ গোপনীয়তা নীতি প্রস্তুত করা হচ্ছে। সেবা আনুষ্ঠানিকভাবে চালুর আগে এখানে বিস্তারিত প্রকাশ করা হবে, কোন তথ্য সংগ্রহ করা হয়, কীভাবে ব্যবহার ও সংরক্ষণ করা হয়।</p>
      <p>বর্তমানে স্টুডিওতে তৈরি খসড়াগুলো শুধু আপনার নিজের ব্রাউজারে সংরক্ষিত থাকে, আমাদের সার্ভারে পাঠানো হয় না।</p>
    </SimplePage>
  );
}
