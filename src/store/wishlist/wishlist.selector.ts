import { createFeatureSelector } from '@ngrx/store';
import { IwishList } from './wishlist.model';

export const wishlistSelector = createFeatureSelector<IwishList[]>('wishlist');
