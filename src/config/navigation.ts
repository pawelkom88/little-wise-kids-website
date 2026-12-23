export interface NavChildItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: "person" | "book" | "users" | "clock" | "image" | "mail" | "chat";
  tone: "blue" | "green" | "purple";
  children?: readonly NavChildItem[];
}

export const navItems: readonly NavItem[] = [
  { label: "About Us", href: "/about-us", icon: "person", tone: "blue" },
  {
    label: "Multilingual Learning",
    href: "/multilingual-learning",
    icon: "book",
    tone: "green",
  },
  {
    label: "Parents\u2019 Information",
    href: "/parents-information",
    icon: "users",
    tone: "purple",
    children: [
      {
        label: "Fees & Funding",
        href: "/fees-funding",
        description: "Rates, funded hours & Tax-Free Childcare",
      },
      {
        label: "Welcome Pack",
        href: "/welcome-pack",
        description: "Download forms & starter guides",
      },
      {
        label: "Policies & Procedures",
        href: "/policies-procedures",
        description: "Searchable nursery policies",
      },
    ],
  },
  {
    label: "Hours & Nutrition",
    href: "/hours-nutrition",
    icon: "clock",
    tone: "green",
  },
  { label: "Our Gallery", href: "/our-gallery", icon: "image", tone: "green" },
  { label: "Contact Us", href: "/contact", icon: "mail", tone: "green" },
  { label: "Blog / News", href: "/blog", icon: "chat", tone: "green" },
];
