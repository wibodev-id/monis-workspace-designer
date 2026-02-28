export type SelectionMode = "radio" | "additive" | "toggle";

export type CategoryId =
  | "desk"
  | "chair"
  | "monitor"
  | "computer"
  | "keyboard"
  | "mouse"
  | "accessories";

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  mode: SelectionMode;
  maxQty: number;
  icon: string;
  image: string;
  description: string;
  specs?: string[];
}

export interface SelectedItem {
  product: Product;
  quantity: number;
}

export type Workspace = Map<string, SelectedItem>;

export interface CategoryTab {
  id: CategoryId;
  label: string;
  icon: string;
}
