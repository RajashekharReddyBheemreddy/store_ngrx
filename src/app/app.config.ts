import {
  ApplicationConfig,
  provideZoneChangeDetection,
  isDevMode,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import { ActionReducer, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideRouterStore, routerReducer } from '@ngrx/router-store';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { isPlatformBrowser } from '@angular/common';
import { localStorageSync } from 'ngrx-store-localstorage';
import { userReducer } from '../store/auth/auth.reducers';
import { authEffects } from '../store/auth/auth.effects';
import { environment } from '../envirnoment/envirnoment';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { itemsReducer } from '../store/items/items.reducers';
import { productReducer } from '../store/items/products.reducers';
import { provideHttpClient } from '@angular/common/http';
import { itemsEffect } from '../store/items/items.effects';
import { shopReducer } from '../store/shoppingcart/shop.reducers';
import { wishListReducer } from '../store/wishlist/wishlist.reducers';
// using localstorage sync to hold user data even after page refresh
export function localStorageSyncReducer(
  reducer: ActionReducer<any>
): ActionReducer<any> {
  const platformId = inject(PLATFORM_ID);
  if (isPlatformBrowser(platformId)) {
    return localStorageSync({
      keys: ['auth'],
      rehydrate: true,
    })(reducer);
  }
  return reducer;
}
const metaReducers = [localStorageSyncReducer];
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideStore(
      {
        router: routerReducer,
        auth: userReducer,
        categories: itemsReducer,
        products: productReducer,
        shop: shopReducer,
        wishlist: wishListReducer,
      },
      { metaReducers }
    ),
    provideEffects([authEffects, itemsEffect]),
    provideStoreDevtools({ maxAge: 25 }),
    provideRouterStore(),
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideHttpClient(),
  ],
};
