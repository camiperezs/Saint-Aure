export interface NavigationLink {
  label: string;
  href: string;
}

export interface HeaderConfig {
  variant: "minimal" | "standard";
}

export interface FooterConfig {
  location?: string;
  legal?: NavigationLink[];
}
