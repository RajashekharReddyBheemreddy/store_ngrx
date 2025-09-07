import { createReducer, on } from '@ngrx/store';
import { wishlistActions } from './wishlist.actions';
import { IwishList } from './wishlist.model';

export const initialState: IwishList[] = [];

export const wishListReducer = createReducer(
  initialState,
  //   add to wishlist or remove wishlist
  on(wishlistActions.addToWishlist, (state, { wishList }) => {
    const updatedState = updateWishList(state, wishList);
    return updatedState;
  }),
  on(wishlistActions.addToWishlistFailure, (state, { error }) => ({
    ...state,
    error,
  }))
);

export function updateWishList(a: IwishList[], b: IwishList) {
  return a.some((item) => item.id === b.id)
    ? a.filter((item) => item.id !== b.id)
    : [...a, b];
}
