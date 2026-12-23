import Image from "next/image";
import type { MediaItem } from "@/content/media";
import { publicPath } from "@/lib/publicPath";

export function MediaGallery({
  images,
  videos,
}: {
  images: MediaItem[];
  videos: MediaItem[];
  note?: string | null;
}) {
  if (!images.length && !videos.length) {
    return null;
  }

  return (
    <div className="space-y-6">
      {images.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {images.map((item) => (
            <figure
              key={item.src}
              className="overflow-hidden rounded-lg border border-border bg-surface"
            >
              <div className="relative aspect-[4/3] bg-panel">
                <Image
                  src={publicPath(item.src)}
                  alt={item.alt}
                  fill
                  className="object-contain p-1"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {item.caption ? (
                <figcaption className="border-t border-border px-4 py-3 text-sm text-ink-soft">
                  {item.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      ) : null}

      {videos.length > 0 ? (
        <div className="grid gap-4">
          {videos.map((item) => (
            <figure
              key={item.src}
              className="overflow-hidden rounded-lg border border-border bg-surface"
            >
              <video
                controls
                preload="metadata"
                className="aspect-video w-full bg-navy"
                aria-label={item.alt}
              >
                <source src={publicPath(item.src)} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {item.caption ? (
                <figcaption className="border-t border-border px-4 py-3 text-sm text-ink-soft">
                  {item.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function hasProjectMedia(images: MediaItem[], videos: MediaItem[]) {
  return images.length > 0 || videos.length > 0;
}
