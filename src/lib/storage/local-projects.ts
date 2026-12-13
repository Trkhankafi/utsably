/**
 * Browser-local project storage. Temporary persistence until Supabase
 * projects + project_versions land (Phase 7). Every load is re-validated with
 * the invitation schema so corrupted or tampered data never reaches the renderer.
 */
import { z } from 'zod';
import { invitationDocumentSchema, type InvitationDocument } from '@/schemas/invitation';

const KEY = 'utsably:projects:v1';

const projectSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]{6,40}$/),
  templateSlug: z.string(),
  title: z.string().max(120),
  doc: invitationDocumentSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type LocalProject = z.infer<typeof projectSchema>;

function readAll(): LocalProject[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = z.array(z.unknown()).parse(JSON.parse(raw));
    return parsed.flatMap((p) => { const r = projectSchema.safeParse(p); return r.success ? [r.data] : []; });
  } catch {
    return [];
  }
}

function writeAll(list: LocalProject[]): boolean {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
    return true;
  } catch {
    return false; // storage full or blocked (private mode)
  }
}

export function listProjects() {
  return readAll().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getProject(id: string) {
  return readAll().find((p) => p.id === id) ?? null;
}

export function createProject(templateSlug: string, title: string, doc: InvitationDocument): LocalProject | null {
  const now = new Date().toISOString();
  const id = `p-${crypto.randomUUID().slice(0, 13)}`;
  const project: LocalProject = { id, templateSlug, title, doc: structuredClone(doc), createdAt: now, updatedAt: now };
  return writeAll([project, ...readAll()]) ? project : null;
}

export function saveProject(id: string, doc: InvitationDocument): boolean {
  const list = readAll();
  const idx = list.findIndex((p) => p.id === id);
  if (idx === -1) return false;
  const valid = invitationDocumentSchema.safeParse(doc);
  if (!valid.success) return false;
  list[idx] = { ...list[idx]!, doc: valid.data, updatedAt: new Date().toISOString() };
  return writeAll(list);
}

export function deleteProject(id: string) {
  return writeAll(readAll().filter((p) => p.id !== id));
}
