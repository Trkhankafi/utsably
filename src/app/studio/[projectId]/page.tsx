'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { StudioEditor } from '@/components/studio/studio-editor';
import { getProject, type LocalProject } from '@/lib/storage/local-projects';

export default function StudioProjectPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const [project, setProject] = useState<LocalProject | null | undefined>(undefined);

  useEffect(() => { setProject(getProject(projectId)); }, [projectId]);

  if (project === undefined) {
    return <div className="grid h-[100dvh] place-items-center"><p className="flex items-center gap-3 text-plum"><Loader2 className="animate-spin" size={20} aria-hidden="true" /> স্টুডিও খুলছে…</p></div>;
  }
  if (project === null) {
    return (
      <div className="grid h-[100dvh] place-items-center px-6 text-center">
        <div>
          <h1 className="text-[28px] text-plum">খসড়াটি খুঁজে পাওয়া যায়নি</h1>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-8 text-ink-muted">খসড়াগুলো এখন শুধু এই ব্রাউজারে সংরক্ষিত থাকে। অন্য ডিভাইস বা ব্রাউজারে খুললে এটি দেখা যাবে না।</p>
          <Link href="/studio" className="btn btn-primary mt-6">স্টুডিওতে ফিরুন</Link>
        </div>
      </div>
    );
  }
  return <StudioEditor project={project} />;
}
