import { reviewMode } from "@/lib/content";

/** Shown only on preview builds so nobody mistakes the preview for the live site. */
export function ReviewBanner() {
  if (!reviewMode) return null;
  return (
    <div className="review-banner" role="note">
      Design preview, not the live website. <span className="fact-pending">Underlined</span> claims and
      labelled photo spaces are waiting for client confirmation.
    </div>
  );
}
