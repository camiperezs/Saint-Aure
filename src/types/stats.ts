export interface StatItem {
  value: string;
  label: string;
  description?: string;
}

export interface Stats {
  type: "stats";
  eyebrow?: string;
  title: string;
  /** Tramo del título que se muestra en itálica dorada. */
  titleAccent?: string;
  items: StatItem[];
}
