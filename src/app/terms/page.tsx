import type { Metadata } from 'next';
import { SimplePage } from '@/components/shared/simple-page';

export const metadata: Metadata = { title: 'ব্যবহারের শর্তাবলি' };

// TODO(owner): legal text must be written/reviewed by a qualified person before launch.
export default function TermsPage() {
  return (
    <SimplePage kicker="ব্যবহারের শর্তাবলি" title="ব্যবহারের শর্তাবলি" body="এই শর্তাবলি খসড়া পর্যায়ে আছে।">
      <p>UTSABLY-র পূর্ণাঙ্গ ব্যবহারের শর্তাবলি প্রস্তুত করা হচ্ছে। সেবা আনুষ্ঠানিকভাবে চালুর আগে এখানে প্রকাশ করা হবে।</p>
    </SimplePage>
  );
}
