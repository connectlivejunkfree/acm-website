import { reviewMode } from "@/lib/content";

/**
 * A reserved space for content we may add once the client confirms it
 * (financing, warranty terms, awards). Visible only in preview builds.
 */
export function ReviewSlot({ title, children }: { title: string; children: React.ReactNode }) {
  if (!reviewMode) return null;
  return (
    <div className="review-slot" role="note">
      <p className="review-slot__title">{title}</p>
      <p className="review-slot__body">{children}</p>
    </div>
  );
}
