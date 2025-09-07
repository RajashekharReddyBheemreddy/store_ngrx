import { createReducer, on } from '@ngrx/store';
import { shoppingCart } from './shop.models';
import { shopActions } from './shop.actions';
// initial state
export const initialState: shoppingCart = [];
// create reducer
export const shopReducer = createReducer(
  initialState,
  //   dispatching for an action of addtocart
  on(shopActions.addToCart, (state, payload) => {
    const addItem: any = addItems(state, payload);
    return addItem;
  }),
  //   dispatching for an action of removecart
  on(shopActions.removeFromCart, (state, payload) => {
    const removeItem: any = removeItems(state, payload);
    return removeItem;
  }),
  //   dispatching an to remove complete from cart
  on(shopActions.removeCart, () => initialState),
  //   checking whether already the item added or not
  on(shopActions.checkCart, (state, { id }) => {
    const check = checkId(state, id);
    return {
      ...state,
      checkId: check,
    };
  })
);
// add function
function addItems(state: any[], newItems: any): shoppingCart[] {
  return state.some((item) => item.id === newItems.id)
    ? state.map((element) =>
        element.id === newItems.id
          ? { ...element, quantity: element.quantity + newItems.quantity }
          : element
      )
    : [...state, { ...newItems, quantity: 1 }];
}
// remove function
function removeItems(state: any[], newItems: any): shoppingCart[] {
  return state.some((item) => item.id === newItems.id && item.quantity > 1)
    ? state.map((element) =>
        element.id === newItems.id
          ? { ...element, quantity: element.quantity - newItems.quantity }
          : element
      )
    : state.filter((item) => item.id !== newItems.id);
}
// check for id
function checkId(state: any[], id: any) {
  return state.some((element) => element.id === id);
}
