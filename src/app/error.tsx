'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="grid min-h-[70vh] place-items-center px-6 pt-24 text-center">
      <div>
        <h1 className="text-[30px] text-plum">দুঃখিত, কিছু একটা সমস্যা হয়েছে</h1>
        <p className="mt-3 text-ink-muted">পাতাটি আবার লোড করে দেখুন।</p>
        <button type="button" onClick={reset} className="btn btn-primary mt-6">আবার চেষ্টা করুন</button>
      </div>
    </section>
  );
}
