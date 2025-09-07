import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthServices } from './auth.service';
import { userActions } from './auth.actions';
import { catchError, map, mergeMap, of, switchMap, tap } from 'rxjs';

@Injectable()
export class authEffects {
  //dependency injection
  private actions$ = inject(Actions);
  private router = inject(Router);
  private authServices = inject(AuthServices);

  //login
  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(userActions.login),
      switchMap(({ email, password }) =>
        this.authServices.login(email, password).pipe(
          map((userCred) =>
            userActions.loginSuccess({
              uid: userCred.user.uid,
              email: userCred.user.email!,
              name: userCred.user.displayName!,
            })
          ),
          catchError((error) =>
            of(userActions.loginFailure({ error: error.message }))
          )
        )
      )
    )
  );
  //   register
  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(userActions.register),
      switchMap(({ name, email, password }) =>
        this.authServices.register(email, password).pipe(
          mergeMap((userCred) =>
            this.authServices
              .createUserDocument(userCred.user.uid, userCred.user.email!, name)
              .pipe(
                map(() =>
                  userActions.registerSuccess({
                    uid: userCred.user.uid,
                    email: userCred.user.email!,
                    name: userCred.user.displayName!,
                  })
                ),
                catchError((error) =>
                  of(userActions.registerFailure({ error: error.message }))
                )
              )
          )
        )
      )
    )
  );

  //   logout
  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(userActions.logout),
      switchMap(() =>
        this.authServices.logout().pipe(
          tap(() => this.router.navigate(['/login'])),
          map(() => userActions.logoutSuccess())
        )
      )
    )
  );

  //   authentication success redirect
  authSucess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(userActions.loginSuccess, userActions.registerSuccess),
        tap(() => this.router.navigate(['/dashboard']))
      ),
    { dispatch: false }
  );
}
