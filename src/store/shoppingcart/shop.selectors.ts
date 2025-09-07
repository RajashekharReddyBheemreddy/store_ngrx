import { createFeatureSelector, createSelector } from '@ngrx/store';
import { shoppingCart } from './shop.models';

// to select all and display in cart
export const quantitySelector = createFeatureSelector<shoppingCart>('shop');

// get total value
export const getTotal = createSelector(quantitySelector, (state) =>
  state.reduce((acc: number, cur: any) => acc + cur.quantity * cur.price, 0)
);

// get total items quantity
export const getQuantity = createSelector(quantitySelector, (state) =>
  state.reduce((acc: number, cur: any) => acc + cur.quantity, 0)
);

// sort according to categories
export const sortItems = createSelector(quantitySelector, (state) =>
  [...state].sort((a, b) =>
    a.category['name']
      .localeCompare(b.category['name'])
      .reduce((acc: any, product: any) => {
        const categoryName = product.category['name'];
        let categoryGroup = acc.find(
          (group: any) => group.category === categoryName
        );
        if (!categoryGroup) {
          categoryGroup = { category: categoryName, items: [] };
          acc.push(categoryGroup);
        }
        categoryGroup.items.push(product);
        return acc;
      }, [] as { category: string; items: any[] }[])
  )
);
