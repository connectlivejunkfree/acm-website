type Props = { label: string; tone?: "light" | "dark"; className?: string };

/**
 * Stand-in for a real ACM project photo. It is labelled so nobody mistakes it
 * for a finished image. Replace with next/image once the client supplies photos.
 */
export function PhotoSlot({ label, tone = "light", className = "" }: Props) {
  return (
    <div className={`photo-slot photo-slot--${tone} ${className}`} role="img" aria-label={label}>
      <span className="photo-slot__label">{label}</span>
    </div>
  );
}
