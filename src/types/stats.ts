export interface StatItem {
  value: string;
  label: string;
  description?: string;
}

export interface Stats {
  type: "stats";
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  items: StatItem[];
}
