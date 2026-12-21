import { site } from "@/content/site";
import { publicPath } from "@/lib/publicPath";

const PORTRAIT_SRC = "/media/profile/portrait.jpg";

export function ProfilePhoto() {
  return (
    <figure className="w-full max-w-xs justify-self-center lg:max-w-sm lg:justify-self-end">
      <div className="overflow-hidden rounded-2xl border border-white/25 shadow-[var(--shadow-lg)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={publicPath(PORTRAIT_SRC)}
          alt={`${site.name} at McNeese State University commencement`}
          className="aspect-[4/3] w-full object-cover object-[center_bottom]"
        />
      </div>
      <figcaption className="mt-3 text-sm text-white/75">
        {site.university}
        <span className="mx-2 text-white/35">/</span>
        Graduated {site.graduation}
      </figcaption>
    </figure>
  );
}
