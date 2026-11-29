import Photo from "@/components/ui/Photo";
import { photoFor } from "@/data/photos";

/** Course/post image: the admin's own https image if given, else a fitting stock photo. */
export default function Thumb({ url, hints, className = "", sizes = "(min-width:1024px) 33vw, 100vw" }: { url?: string | null; hints: string[]; className?: string; sizes?: string }) {
  if (url) {
    return (
      <div className={`photo ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
      </div>
    );
  }
  return <Photo k={photoFor(...hints)} className={className} sizes={sizes} />;
}
