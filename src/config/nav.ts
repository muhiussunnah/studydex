export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

/** A menu row from the admin (table menu_items), or its seed. */
export type MenuLink = {
  id: string;
  label: string;
  url: string;
  target?: string;
  description?: string;
};

/** Primary header navigation. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/", description: "StudyDex home" },
  { label: "Features", href: "/features", description: "Every study mode" },
  { label: "Study Guides", href: "/study-guides", description: "Answers that teach" },
  { label: "Pricing", href: "/pricing", description: "Free and Pro" },
  { label: "Gallery", href: "/gallery", description: "Product surfaces" },
  { label: "Blog", href: "/blog", description: "Study science & guides" },
  { label: "About", href: "/about", description: "Why we built this" },
];

/** Footer link groups — real routes only. */
export const footerNav: Array<{ title: string; items: NavItem[] }> = [
  {
    title: "Product",
    items: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Gallery", href: "/gallery" },
      { label: "Start free", href: "/app" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Study Guides", href: "/study-guides" },
      { label: "FAQ", href: "/faq" },
      { label: "System status", href: "/api/health" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
    ],
  },
];
