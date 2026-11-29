import Image from "next/image";
import { PHOTOS, photoSrc, type PhotoKey } from "@/data/photos";

/** A stock photo in a sized box with the site's colour wash. The parent gives it a height or an aspect ratio class. */
export default function Photo({ k, sizes = "(min-width:1024px) 50vw, 100vw", className = "", priority = false, wash = true, alt, position = "center" }: {
  k: PhotoKey; sizes?: string; className?: string; priority?: boolean; wash?: boolean; alt?: string; position?: string;
}) {
  const p = PHOTOS[k];
  return (
    <div className={`photo ${wash ? "" : "no-wash"} ${className}`}>
      <Image src={photoSrc(k)} alt={alt ?? p.alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}
