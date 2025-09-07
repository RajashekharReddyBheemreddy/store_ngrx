import { createFeatureSelector, createSelector } from '@ngrx/store';
import { categories, products } from './items.model';

// feature selector for grabbing the state slice of products
export const itemsSelector = createFeatureSelector<categories>('categories');
// feature selector for grabbing the state slice of products
export const productsSelector = createFeatureSelector<products>('products');

// create selector for getting all categories
export const getAllItems = createSelector(itemsSelector, (state:categories) => state.category);
// create selector for getting all products
export const getAllProducts = createSelector(
  productsSelector,
  (state: products) => state.products
);
