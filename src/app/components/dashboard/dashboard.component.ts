import { Component, inject, OnInit } from '@angular/core';
import { CategoriesComponent } from '../categories/categories.component';
import { ProductsComponent } from '../products/products.component';
import { Store } from '@ngrx/store';
import { itemsActions } from '../../../store/items/items.actions';

@Component({
  selector: 'app-dashboard',
  imports: [CategoriesComponent, ProductsComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  // dependency injection
  private store = inject(Store);
  // dispacting the actions whenever the page loads
  ngOnInit(): void {
    this.store.dispatch(itemsActions.loadItems());
    this.store.dispatch(itemsActions.loadProducts());
  }
}
