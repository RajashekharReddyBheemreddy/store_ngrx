import { TestBed } from '@angular/core/testing';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { authenticationGuard } from './authentication.guard';
import { Router, UrlTree, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { isObservable, of } from 'rxjs';
import { runInInjectionContext } from '@angular/core';

describe('authenticationGuard', () => {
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

  it('should allow access if user is logged in', (done) => {
    store.overrideSelector('setLoggedInUser', true);

    const fakeRoute = {} as ActivatedRouteSnapshot;
    const fakeState = {} as RouterStateSnapshot;

    runInInjectionContext(TestBed, () => {
      const result = authenticationGuard(fakeRoute, fakeState);
      const guard$ = isObservable(result) ? result : of(result);
      guard$.subscribe((value: boolean | UrlTree) => {
        expect(value).toBe(true);
        done();
      });
    });
  });

  it('should redirect to /login if user is not logged in', (done) => {
    const fakeUrlTree = {} as UrlTree;
    (router.createUrlTree as jasmine.Spy).and.returnValue(fakeUrlTree);
    store.overrideSelector('setLoggedInUser', false);

    const fakeRoute = {} as ActivatedRouteSnapshot;
    const fakeState = {} as RouterStateSnapshot;

    runInInjectionContext(TestBed, () => {
      const result = authenticationGuard(fakeRoute, fakeState);
      const guard$ = isObservable(result) ? result : of(result);
      guard$.subscribe((value: boolean | UrlTree) => {
        expect(router.createUrlTree).toHaveBeenCalledWith(['/login']);
        expect(value).toBe(fakeUrlTree);
        done();
      });
    });
  });
});
