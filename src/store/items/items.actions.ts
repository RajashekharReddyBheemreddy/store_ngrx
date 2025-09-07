import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Icategory, Iproducts } from './items.model';

export const itemsActions = createActionGroup({
  source: 'Items',
  events: {
    // load categories
    'Load Items': emptyProps(),
    'Items Load Success': props<{ category: Icategory[] }>(),
    'Items Load Failure': props<{ error: string }>(),
    // load products with out any category
    'Load Products': emptyProps(),
    'Products Load Success': props<{ products: Iproducts[] }>(),
    'Products Load Failure': props<{ error: string }>(),
    // load products with a specific category id
    'Load Products with Id': props<{ id: number }>(),
    'Load Products with Id Success': props<{ products: Iproducts[] }>(),
    'Load Products with Id Failure': props<{ error: string }>(),
  },
});
