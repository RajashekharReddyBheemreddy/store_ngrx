import { createActionGroup, props } from '@ngrx/store';
import { IwishList } from './wishlist.model';

export const wishlistActions = createActionGroup({
  source: 'wish-list',
  events: {
    // add or remove wishlist
    'Add to wishlist': props<{ wishList: IwishList }>(),
    'Add to wishlist failure': props<{ error: string }>(),
  },
});
