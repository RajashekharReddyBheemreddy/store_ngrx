import { TestBed } from '@angular/core/testing';
import {
  Router,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
} from '@angular/router';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { unauthenticationGuard } from './unauthentication.guard';
import { setLoggedInUser } from '../../../store/auth/auth.selectors';
import { of, isObservable } from 'rxjs';

describe('unauthenticationGuard', () => {
  let store: MockStore;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideMockStore(),
        {
          provide: Router,
          useValue: { createUrlTree: jasmine.createSpy('createUrlTree') },
        },
      ],
    });

    store = TestBed.inject(MockStore);
    router = TestBed.inject(Router);
  });

  it('should not allow access if user is not logged in', (done) => {
    store.overrideSelector(setLoggedInUser, false);

    const fakeRoute = {} as ActivatedRouteSnapshot;
    const fakeState = {} as RouterStateSnapshot;

    const result = unauthenticationGuard(fakeRoute, fakeState);
    const guard$ = isObservable(result) ? result : of(result);

    guard$.subscribe((value) => {
      expect(value).toBe(true);
      done();
    });
  });

  it('should redirect to /dashboard if user is logged in', (done) => {
    const fakeUrlTree = {} as any;
    (router.createUrlTree as jasmine.Spy).and.returnValue(fakeUrlTree);

    store.overrideSelector(setLoggedInUser, true);

    const fakeRoute = {} as ActivatedRouteSnapshot;
    const fakeState = {} as RouterStateSnapshot;

    const result = unauthenticationGuard(fakeRoute, fakeState);
    const guard$ = isObservable(result) ? result : of(result);

    guard$.subscribe((value) => {
      expect(router.createUrlTree).toHaveBeenCalledWith(['/dashboard']);
      expect(value).toBe(fakeUrlTree);
      done();
    });
  });
});
