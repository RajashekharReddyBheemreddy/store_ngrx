import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ItemsService } from './items.service';
import { itemsActions } from './items.actions';
import { catchError, map, of, switchMap } from 'rxjs';

@Injectable()
export class itemsEffect {
  // dependency injection of services and actions
  private actions$ = inject(Actions);
  private itemsService = inject(ItemsService);
  // loading categories
  loadCategories$ = createEffect(() =>
    this.actions$.pipe(
      ofType(itemsActions.loadItems),
      switchMap(() =>
        this.itemsService.getItems().pipe(
          map((item) => itemsActions.itemsLoadSuccess({ category: item })),
          catchError((error) =>
            of(itemsActions.itemsLoadFailure({ error: error.message }))
          )
        )
      )
    )
  );
  // loading products
  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(itemsActions.loadProducts),
      switchMap(() =>
        this.itemsService.getProducts().pipe(
          map((product) =>
            itemsActions.productsLoadSuccess({ products: product })
          ),
          catchError((error) =>
            of(itemsActions.productsLoadFailure({ error: error.message }))
          )
        )
      )
    )
  );
  // get specific products by id
  loadProductsbyId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(itemsActions.loadProductsWithId),
      switchMap((payload) =>
        this.itemsService.getProductById(payload.id).pipe(
          map((product) =>
            itemsActions.loadProductsWithIdSuccess({ products: product })
          ),
          catchError((error) =>
            of(itemsActions.loadProductsWithIdFailure({ error: error.message }))
          )
        )
      )
    )
  );
}
