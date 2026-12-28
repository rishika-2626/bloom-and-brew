export type MenuCategory =
  | "coffee"
  | "refreshers"
  | "brunch"
  | "bakery";

export type MenuFilter = "all" | MenuCategory;

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  vegetarian: boolean;
  signature?: boolean;
}

export interface MenuCategoryOption {
  id: MenuFilter;
  label: string;
}