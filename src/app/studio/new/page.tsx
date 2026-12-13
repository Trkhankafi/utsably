'use client';

import Link from 'next/link';
import { Suspense, useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { getWeddingTemplate } from '@/features/templates/wedding-templates';
import { createProject } from '@/lib/storage/local-projects';

function CreateProject() {
  const router = useRouter();
  const params = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const slug = params.get('template') ?? '';
    const template = getWeddingTemplate(slug);
    if (!template) { setError('ডিজাইনটি খুঁজে পাওয়া যায়নি।'); return; }
    const project = createProject(template.slug, `${template.name}: আমার নিমন্ত্রণ`, template.document);
    if (!project) { setError('আপনার ব্রাউজারে খসড়া সংরক্ষণ করা যাচ্ছে না। প্রাইভেট মোড বন্ধ করে আবার চেষ্টা করুন।'); return; }
    router.replace(`/studio/${project.id}`);
  }, [params, router]);

  return (
    <div className="grid min-h-[70vh] place-items-center px-6 pt-24 text-center">
      {error ? (
        <div>
          <p className="text-[18px] text-plum">{error}</p>
          <Link href="/templates" className="btn btn-primary mt-6">ডিজাইন বেছে নিন</Link>
        </div>
      ) : (
        <p className="flex items-center gap-3 text-[17px] text-plum"><Loader2 className="animate-spin" size={20} aria-hidden="true" /> আপনার নিমন্ত্রণপত্র প্রস্তুত হচ্ছে…</p>
      )}
    </div>
  );
}

export default function NewProjectPage() {
  return <Suspense fallback={null}><CreateProject /></Suspense>;
}
