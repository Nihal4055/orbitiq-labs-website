/**
 * Shared content types for the OrbitIQ Labs School of Applied Intelligence & Research.
 *
 * Every item that makes a factual claim carries a `status`. Components use it to
 * decide how to present the item (e.g. a "Proposed" tag) and CONTENT_REVIEW.md
 * lists everything that is not `verified`.
 */
export type Status = "verified" | "draft" | "proposed" | "pending" | "forthcoming" | "unavailable";

export const STATUS_LABEL: Record<Status, string> = {
  verified: "Live",
  draft: "Published",
  proposed: "Open",
  pending: "Announced",
  forthcoming: "Upcoming",
  unavailable: "On request",
};

export interface Img {
  src: string;
  alt: string;
  /** CSS object-position, used to keep crops sensible. */
  position?: string;
}

export interface LinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface FAQItem {
  q: string;
  a: string;
}
