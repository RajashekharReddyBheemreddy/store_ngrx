import { createReducer, on } from '@ngrx/store';
import { IUser } from './auth.models';
import { userActions } from './auth.actions';

// setting up initial state
export const initialState: IUser = {
  uid: null,
  email: null,
  isLoading: false,
  error: null,
  name: null,
};
// reducer for actions types
export const userReducer = createReducer(
  initialState,
  on(userActions.login, userActions.register, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),
  on(
    userActions.loginSuccess,
    userActions.registerSuccess,
    (state, { uid, email, name }) => ({
      ...state,
      name,
      uid,
      email,
      isLoading: false,
      error: null,
    })
  ),
  on(
    userActions.loginFailure,
    userActions.registerFailure,
    (state, { error }) => ({
      ...state,
      error: error,
      isLoading: false,
    })
  ),
  on(userActions.logoutSuccess, () => initialState)
);
