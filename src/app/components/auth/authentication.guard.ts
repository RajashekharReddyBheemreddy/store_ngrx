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

export const authenticationGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  // dependency injection
  const store = inject(Store);
  const router = inject(Router);
  // checking whether user available or not
  return store.select(setLoggedInUser).pipe(
    take(1), //takes the current value after page refresh or change
    map((isLoggedIn) => {
      if (isLoggedIn) {
        return true;
      } else {
        return router.createUrlTree(['/login']);
      }
    })
  );
};
