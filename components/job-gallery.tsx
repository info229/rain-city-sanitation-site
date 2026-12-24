import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { JobPhoto } from "@/lib/work";

const IMAGE_EXT = /\.(webp|jpe?g|png|avif)$/i;

/**
 * Photos dropped into public/img/jobs/<folder>/ show up here automatically on the next
 * build. The file name becomes the caption and alt text, so name files plainly,
 * e.g. "driveway-before.webp" or "moss-roof-after.webp". Strip EXIF/location data first,
 * and avoid faces, license plates and house numbers.
 */
function folderPhotos(folder: string): JobPhoto[] {
  const dir = path.join(process.cwd(), "public", "img", "jobs", folder);
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir).filter((file) => IMAGE_EXT.test(file)).sort();
  } catch {
    return [];
  }
  return files.map((file) => {
    const words = file.replace(IMAGE_EXT, "").replace(/[-_]+/g, " ").trim();
    const label = words.charAt(0).toUpperCase() + words.slice(1);
    return { src: `/img/jobs/${folder}/${file}`, alt: label, caption: label };
  });
}

type JobGalleryProps = {
  /** Sub-folder of public/img/jobs, e.g. "roof" or "pressure-washing". */
  folder: string;
  /** Real photos to show before any folder photos. */
  photos?: JobPhoto[];
  /** Label for the placeholder shown when there are no photos yet. */
  emptyLabel?: string;
};

export function JobGallery({ folder, photos = [], emptyLabel = "Job photos coming soon" }: JobGalleryProps) {
  const all = [...photos, ...folderPhotos(folder)];

  if (all.length === 0) {
    return (
      <div className="job-empty" role="note">
        <span className="eyebrow">Photo gallery</span>
        <p>{emptyLabel}</p>
      </div>
    );
  }

  return (
    <div className="job-grid">
      {all.map((photo) => (
        <figure key={photo.src}>
          <div className="job-img">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 980px) 280px, 45vw" />
          </div>
          {photo.caption ? <figcaption>{photo.caption}</figcaption> : null}
        </figure>
      ))}
    </div>
  );
}
