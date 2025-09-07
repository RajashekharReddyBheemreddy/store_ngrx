import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { getAllItems } from '../../../store/items/items.selectors';
import { Observable } from 'rxjs';
import { Icategory } from '../../../store/items/items.model';
import { CommonModule } from '@angular/common';
import { itemsActions } from '../../../store/items/items.actions';

@Component({
  selector: 'app-categories',
  imports: [CommonModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
})
export class CategoriesComponent {
  activeId: number | null = null;
  // dependency injection
  private store = inject(Store);
  // getting all categories with the help of selector
  categories$: Observable<Icategory[]> = this.store.select(getAllItems);

  // getting the id of button click
  onClickGetId(id: any) {
    this.activeId = id.id;
    this.store.dispatch(itemsActions.loadProductsWithId({ id: id.id }));
  }
  // getalldata
  getAllData() {
    this.activeId = null;
    this.store.dispatch(itemsActions.loadProducts());
  }
  // styling button
  toggleStyle(c: any): boolean {
    console.log(this.activeId === c.id);
    return this.activeId === c.id;
  }
}
