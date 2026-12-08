export interface Category {
  label: string;
  tag?: string;
  icon: string;
  subcategories?: SubCategory[];
}

export interface SubCategory {
  label: string;
  tag: string;
}
