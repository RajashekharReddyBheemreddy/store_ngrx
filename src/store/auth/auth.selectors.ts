import { createFeatureSelector, createSelector } from '@ngrx/store';
import { IUser } from './auth.models';

// getting userinfo from store with auth key
export const userSelector = createFeatureSelector<IUser>('auth');

// checking whether uid is true or false
export const setLoggedInUser = createSelector(
  userSelector,
  (state) => !!state && !!state.uid
);
// retriving information of uid and email
export const getDataSelector = createSelector(userSelector, (state) => ({
  uid: state.uid,
  email: state.email,
  name: state.name,
}));
// getting id
export const currentUserIdSelector = createSelector(
  userSelector,
  (state) => state
);
