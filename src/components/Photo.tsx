import Image from "next/image";
import images from "../../content/images.json";
import { reviewMode } from "@/lib/content";
import { PhotoSlot } from "./PhotoSlot";

export type ImageKey = keyof typeof images.items;

type Props = { k?: ImageKey | string; className?: string; priority?: boolean; sizes?: string; fallback?: string };

/**
 * A photo from content/images.json. Stock photos carry a small "Sample photo"
 * tag in preview builds so nobody mistakes them for ACM's own work.
 */
export function Photo({ k, className = "", priority, sizes = "(max-width: 760px) 100vw, 50vw", fallback = "Photo needed" }: Props) {
  const img = k ? images.items[k as ImageKey] : undefined;
  if (!img) return <PhotoSlot label={fallback} className={className} />;
  return (
    <div className={`photo ${className}`}>
      <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} className="photo__img" />
      {reviewMode && img.status === "sample" && <span className="photo__tag">Sample photo</span>}
    </div>
  );
}
