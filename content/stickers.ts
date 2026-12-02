import { experience } from './experience';

/**
 * The stickers on the pencil case lid: achievements and teams. Each has a
 * die-cut sticker image in public/desk/stickers/<id>.png (white bubble
 * border) and a mesh named `Sticker_<id>` in the Blender scene. Hovering one
 * on the desk shows its three lines. Jobs take theirs from content/experience.ts.
 */
type Sticker = {
  id: string;
  /** Who or what, e.g. the company or school. */
  title: string;
  /** The role or program. */
  role: string;
  /** When. */
  when: string;
};

/** A sticker for one of the jobs in content/experience.ts. */
function job(id: string, company: string): Sticker {
  const entry = experience.find((e) => e.company === company);
  if (!entry) throw new Error(`No job at "${company}" in content/experience.ts for sticker "${id}".`);
  return { id, title: entry.company, role: entry.role, when: entry.when };
}

export const stickers: Sticker[] = [
  job('qualcomm', 'Qualcomm'),
  job('interninsider', 'Intern Insider'),
  { id: 'western', title: 'Western University', role: 'Software Engineering', when: 'Class of ’29' },
  job('sunstang', 'Western Sunstang'),
];

export const stickerImage = (id: string) => `/desk/stickers/${id}.png`;

export function getSticker(id: string) {
  return stickers.find((s) => s.id === id);
}
