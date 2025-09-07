// category types
export interface categories {
  category: Icategory[];
  isLoading: boolean;
  error: string | null;
}
// individual categories of product
export interface Icategory {
  id: number | null;
  name: string | null;
}

// product types
export interface products {
  products: Iproducts[];
  isLoading: boolean;
  error: string | null;
}
// individual products
export interface Iproducts {
  id: number | null;
  title: string | null;
  price: number | null;
  description: string | null;
  images: string[] | null;
  category?: { [key: string]: any };
}
