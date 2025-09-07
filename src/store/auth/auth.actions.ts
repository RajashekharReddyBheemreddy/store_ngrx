import { createActionGroup, emptyProps, props } from '@ngrx/store';

// creating actions

export const userActions = createActionGroup({
  source: 'auth',
  events: {
    // login actions
    Login: props<{ email: string; password: string }>(),
    'Login Success': props<{ uid: string; email: string; name: string }>(),
    'Login Failure': props<{ error: string }>(),
    // register actions
    Register: props<{ name: string; email: string; password: string }>(),
    'Register Success': props<{ uid: string; email: string; name: string }>(),
    'Register Failure': props<{ error: string }>(),
    // logout actions
    Logout: emptyProps(),
    'Logout Success': emptyProps(),
  },
});
