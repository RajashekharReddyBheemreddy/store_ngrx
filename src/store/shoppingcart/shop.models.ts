export interface shoppingCartitems {
  id: number;
  title: string;
  price: number;
  quantity: number;
  checkId?: boolean;
  category: { [key: string]: any };
}

export type shoppingCart = shoppingCartitems[];
