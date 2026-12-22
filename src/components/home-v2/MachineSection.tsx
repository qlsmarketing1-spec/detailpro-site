import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import MachineStage from './MachineStage';
import { CLIP_FILES, type ClipId, type ClipSizes } from './clips';

const DIR = path.join(process.cwd(), 'public', 'videos', 'software');

async function sizeOf(file: string) {
  const meta = await sharp(path.join(DIR, file)).metadata();
  return { w: meta.width ?? 16, h: meta.height ?? 9 };
}

/**
 * Section 4 wrapper (server, runs at build): reads each clip's real size off its end still, so re-cut clips
 * keep their native aspect, and wires the 1:1 phone cut (<base>-m.*) only when it exists on disk.
 */
export default async function MachineSection() {
  const entries = await Promise.all(
    (Object.keys(CLIP_FILES) as ClipId[]).map(async (id) => {
      const base = CLIP_FILES[id];
      const d = await sizeOf(`${base}-end.webp`);
      const hasM = ['-m.mp4', '-m.webm', '-m-end.webp'].every((s) => fs.existsSync(path.join(DIR, `${base}${s}`)));
      const m = hasM ? await sizeOf(`${base}-m-end.webp`) : null;
      return [id, { ...d, m }] as const;
    }),
  );
  return <MachineStage sizes={Object.fromEntries(entries) as ClipSizes} />;
}
