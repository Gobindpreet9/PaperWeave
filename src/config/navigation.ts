export interface NavLink {
  title: string
  href: string
  description?: string
  badge?: string
}

export interface NavSection {
  label: string
  links: NavLink[]
}

// Core workflow links that appear in main header
export const mainNavLinks: NavLink[] = [
  {
    title: "Upload",
    href: "/upload",
    description: "Add new source material",
  },
  {
    title: "Generate", 
    href: "/generate",
    description: "Craft AI-narrated audio",
  },
  {
    title: "Library",
    href: "/library", 
    description: "Browse and organize episodes",
  },
]

// Secondary links that appear in dropdown
export const secondaryNavSections: NavSection[] = [
  {
    label: "Account",
    links: [
      {
        title: "Profile",
        href: "/profile",
        description: "Personalize your creator identity",
      },
      {
        title: "Settings",
        href: "/settings",
        description: "Preferences, voices, automations",
      },
      {
        title: "Billing",
        href: "/billing",
        description: "Manage plans and invoices",
      },
    ],
  },
  {
    label: "Support",
    links: [
      {
        title: "Help Center",
        href: "/help",
        description: "Guides, FAQs, and support",
      },
      {
        title: "Contact",
        href: "/contact",
        description: "Reach the team directly",
      },
    ],
  },
  {
    label: "Company",
    links: [
      {
        title: "Pricing",
        href: "/pricing",
        description: "Compare plans and credits",
      },
      {
        title: "About",
        href: "/about",
        description: "Discover the PodPoiesis mission",
      },
    ],
  },
]

// Keep the old structure for command palette
export const navSections: NavSection[] = [
  {
    label: "Create",
    links: [
      {
        title: "Upload",
        href: "/upload",
        description: "Add new source material",
      },
      {
        title: "Generate",
        href: "/generate",
        description: "Craft AI-narrated audio",
      },
    ],
  },
  {
    label: "Manage",
    links: [
      {
        title: "Library",
        href: "/library",
        description: "Browse and organize episodes",
      },
      {
        title: "Profile",
        href: "/profile",
        description: "Personalize your creator identity",
      },
      {
        title: "Billing",
        href: "/billing",
        description: "Manage plans and invoices",
      },
    ],
  },
  {
    label: "Configure",
    links: [
      {
        title: "Settings",
        href: "/settings",
        description: "Preferences, voices, automations",
      },
      {
        title: "Help Center",
        href: "/help",
        description: "Guides, FAQs, and support",
      },
    ],
  },
  {
    label: "Company",
    links: [
      {
        title: "Pricing",
        href: "/pricing",
        description: "Compare plans and credits",
      },
      {
        title: "About",
        href: "/about",
        description: "Discover the PodPoiesis mission",
      },
      {
        title: "Contact",
        href: "/contact",
        description: "Reach the team directly",
      },
    ],
  },
]

export const footerSections: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { title: "Upload", href: "/upload" },
      { title: "Generate", href: "/generate" },
      { title: "Library", href: "/library" },
      { title: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Account",
    links: [
      { title: "Settings", href: "/settings" },
      { title: "Profile", href: "/profile" },
      { title: "Billing", href: "/billing" },
      { title: "Sign In", href: "/auth/signin" },
    ],
  },
  {
    title: "Support",
    links: [
      { title: "Help Center", href: "/help" },
      { title: "Contact", href: "/contact" },
      { title: "System Status", href: "/500" },
      { title: "Page Not Found", href: "/404" },
    ],
  },
  {
    title: "Company",
    links: [
      { title: "About", href: "/about" },
      { title: "Privacy", href: "/privacy" },
      { title: "Terms", href: "/terms" },
    ],
  },
]

export const authLinks: NavLink[] = [
  { title: "Sign In", href: "/auth/signin" },
  { title: "Create Account", href: "/auth/signup" },
]

const additionalRoutes: string[] = [
  "/privacy",
  "/terms",
  "/contact",
  "/auth/signin",
  "/auth/signup",
  "/profile",
  "/billing",
  "/help",
  "/about",
  "/pricing",
  "/404",
  "/500",
]

export const sitemapRoutes = [
  "/",
  ...new Set([
    ...navSections.flatMap((section) => section.links.map((link) => link.href)),
    ...additionalRoutes,
  ]),
]

