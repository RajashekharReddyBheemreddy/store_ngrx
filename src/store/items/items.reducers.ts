import { createReducer, on } from '@ngrx/store';
import { categories } from './items.model';
import { itemsActions } from './items.actions';

// initialstate
export const initialState: categories = {
  category: [],
  isLoading: false,
  error: null,
};

export const itemsReducer = createReducer(
  initialState,
  // load action is dispatched to loadItems on intial render and updated corresponding states
  on(itemsActions.loadItems, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),
  // load action success is dispatched if the load action is success and updated corresponding states
  on(itemsActions.itemsLoadSuccess, (state, { category }) => ({
    ...state,
    category,
    isLoading: false,
    error: null,
  })),
  // load action failure is dispatched if the load action throws an error
  on(itemsActions.itemsLoadFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error,
  })),
);
