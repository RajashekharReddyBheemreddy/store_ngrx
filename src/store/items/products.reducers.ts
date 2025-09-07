import { createReducer, on } from '@ngrx/store';
import { products } from './items.model';
import { itemsActions } from './items.actions';
// initial state
export const initialState: products = {
  products: [],
  isLoading: false,
  error: null,
};

export const productReducer = createReducer(
  initialState,
  // dispatching load products and updating the state
  on(itemsActions.loadProducts, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),
  // dispatching load products success if the loadproducts action is success and updating the state
  on(itemsActions.productsLoadSuccess, (state, { products }) => ({
    ...state,
    products,
    isLoading: false,
    error: null,
  })),
  // dispatching load products error if the loadproducts action is failed and updating the error state
  on(itemsActions.productsLoadFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error,
  })),
  //reducer to load products with specific id
  on(itemsActions.loadProductsWithId, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),
  // dispatching load products with id success if the loadproducts action is success and updating the state
  on(itemsActions.loadProductsWithIdSuccess, (state, {products}) => ({
    products,
    isLoading: false,
    error: null,
  })),
  // if there is an error 
  on(itemsActions.loadProductsWithIdFailure, (state, {error}) => ({
    ...state,
    isLoading: false,
    error,
  }))
);
