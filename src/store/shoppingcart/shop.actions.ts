import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const shopActions = createActionGroup({
  source: 'shop',
  events: {
    // actions to add, remove, deleteall
    'Add To Cart': props<{
      id: number;
      title: string;
      price: number;
      quantity: number;
      category?: { [key: string]: any };
    }>(),
    'Remove From Cart': props<{
      id: number;
      title: string;
      price: number;
      quantity: number;
      category?: { [key: string]: any };
    }>(),
    'Remove Cart': emptyProps(),
    // action to check whether product exists or not
    'Check Cart': props<{ id: number }>(),
  },
});
