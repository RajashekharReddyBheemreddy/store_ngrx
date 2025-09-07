import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { Store } from '@ngrx/store';
import { setLoggedInUser } from '../../../store/auth/auth.selectors';
import { map, take } from 'rxjs';

export const unauthenticationGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const store = inject(Store);
  const router = inject(Router);

  return store.select(setLoggedInUser).pipe(
    take(1),
    map((isLoggedIn: boolean) => {
      if (isLoggedIn) {
        return router.createUrlTree(['/dashboard']);
      } else {
        return true;
      }
    })
  );
};
