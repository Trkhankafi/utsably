import { describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useHistory } from '@/hooks/use-history';
import { invitationDocumentSchema } from '@/schemas/invitation';
import { WEDDING_TEMPLATES } from '@/features/templates/wedding-templates';

describe('useHistory', () => {
  it('supports undo and redo', () => {
    const { result } = renderHook(() => useHistory(1));
    act(() => result.current.set(2));
    act(() => result.current.set(3));
    expect(result.current.value).toBe(3);
    act(() => result.current.undo());
    expect(result.current.value).toBe(2);
    act(() => result.current.redo());
    expect(result.current.value).toBe(3);
  });

  it('collapses a live gesture into one undo step', () => {
    const { result } = renderHook(() => useHistory(0));
    act(() => { result.current.set(1, false); result.current.set(2, false); result.current.set(3, false); });
    act(() => result.current.commit(0));
    expect(result.current.value).toBe(3);
    act(() => result.current.undo());
    expect(result.current.value).toBe(0);
  });
});

describe('wedding templates', () => {
  it('has six templates with unique slugs and valid documents', () => {
    expect(WEDDING_TEMPLATES).toHaveLength(6);
    expect(new Set(WEDDING_TEMPLATES.map((t) => t.slug)).size).toBe(6);
    for (const t of WEDDING_TEMPLATES) {
      expect(invitationDocumentSchema.safeParse(t.document).success).toBe(true);
      expect(new Set(t.document.elements.map((e) => e.id)).size).toBe(t.document.elements.length);
    }
  });

  it('rejects CSS injection through colours', () => {
    const doc = structuredClone(WEDDING_TEMPLATES[0]!.document);
    (doc.canvas.background as { type: string; color?: string }) = { type: 'solid', color: 'red;background:url(//evil)' };
    expect(invitationDocumentSchema.safeParse(doc).success).toBe(false);
  });
});
