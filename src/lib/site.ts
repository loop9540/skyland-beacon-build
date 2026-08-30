// Single source of truth for site-wide content and navigation.
// No database, no CMS — edit values here and rebuild.

export const SITE = {
  name: "Skyland Ranch",
  tagline: "There is hope.",
  phone: "360-793-2611",
  phoneHref: "tel:+13607932611",
  location: "Gold Bar, Washington · 45 minutes from Seattle",
  email: "Skylandranch2611@gmail.com",
  instagram: "https://www.instagram.com/skylandranch/",
  instagramHandle: "@skylandranch",
  facebook: "https://www.facebook.com/recoveryatskylandranch",
  facebookHandle: "Recovery at Skyland Ranch",
  brochurePath: "/Skyland-Ranch-Brochure-2026.pdf",
  established: 1986,
  acres: 140,
  youtubeId: "13ERTGWCvH4",
  get yearsOfService() {
    return new Date().getFullYear() - this.established;
  },
  get filmEmbed() {
    return `https://www.youtube-nocookie.com/embed/${this.youtubeId}?autoplay=1&rel=0`;
  },
} as const;

export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "connect-src 'self'",
  "font-src 'self'",
  "form-action 'self'",
  "frame-src https://www.youtube-nocookie.com",
  "img-src 'self' data: blob: https://img.youtube.com",
  "media-src 'self'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "upgrade-insecure-requests",
].join("; ");

// Brand icon-nodes for LucideIcon (lucide@1.x no longer ships brand icons).
export const INSTAGRAM_ICON: [string, Record<string, string | number>][] = [
  ["rect", { width: 20, height: 20, x: 2, y: 2, rx: 5, ry: 5 }],
  ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" }],
  ["line", { x1: 17.5, x2: 17.51, y1: 6.5, y2: 6.5 }],
];

export const FACEBOOK_ICON: [string, Record<string, string | number>][] = [
  ["path", { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" }],
];

export type NavItem =
  | { id: string; label: string }
  | { href: string; label: string };

// Items with `id` scroll to an on-page section; items with `href` are real pages.
export const NAV: NavItem[] = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "program", label: "Daily Life" },
  { id: "residence", label: "Residence" },
  { id: "admissions", label: "Admissions" },
  { id: "referrals", label: "Inquiries" },
  { id: "contact", label: "Contact" },
];

/** Prefix an internal path with the configured base so links work under /<repo>/ on GitHub Pages. */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (!path.startsWith("/")) path = "/" + path;
  return base + path;
}

/** Href for an in-page section anchor (works from any page — falls back to home + hash). */
export function sectionHref(id: string): string {
  return id === "top" ? url("/") : `${url("/")}#${id}`;
}
