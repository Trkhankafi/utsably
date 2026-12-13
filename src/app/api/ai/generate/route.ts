import { NextResponse } from 'next/server';
import { z } from 'zod';

/**
 * AI invitation generation endpoint — integration boundary (Phase 9).
 *
 * The provider-independent service (structured output validated with Zod,
 * usage tracking, rate limiting) is not implemented yet. Until a provider key
 * is configured AND the service exists, this endpoint truthfully reports that
 * AI generation is unavailable instead of returning fake results.
 */
const bodySchema = z.object({ prompt: z.string().trim().min(10).max(1000) });

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { body = null; }
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: 'বর্ণনাটি ১০ থেকে ১০০০ অক্ষরের মধ্যে লিখুন।' }, { status: 400 });
  }

  const configured = Boolean(process.env.AI_PROVIDER_API_KEY);
  return NextResponse.json(
    {
      code: configured ? 'AI_NOT_IMPLEMENTED' : 'AI_NOT_CONFIGURED',
      message: configured
        ? 'AI সেবার সংযোগ প্রস্তুত হচ্ছে। এই মুহূর্তে আমাদের ডিজাইনগুলো থেকে বেছে নিয়ে নিজের মতো সাজিয়ে নিন।'
        : 'AI সেবাটি এখনো চালু হয়নি। এই মুহূর্তে আমাদের ডিজাইনগুলো থেকে বেছে নিয়ে নিজের মতো সাজিয়ে নিন।',
    },
    { status: 503 },
  );
}
