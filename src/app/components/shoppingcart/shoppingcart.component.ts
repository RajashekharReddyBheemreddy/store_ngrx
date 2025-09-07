import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  getTotal,
  quantitySelector,

} from '../../../store/shoppingcart/shop.selectors';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import {
  shoppingCart,
  shoppingCartitems,
} from '../../../store/shoppingcart/shop.models';
import { shopActions } from '../../../store/shoppingcart/shop.actions';

@Component({
  selector: 'app-shoppingcart',
  imports: [FormsModule, CommonModule],
  templateUrl: './shoppingcart.component.html',
  styleUrl: './shoppingcart.component.scss',
})
export class ShoppingcartComponent {
  // injecting dependencies
  private store = inject(Store);
  // getting all cart items
  getAllItems$: Observable<shoppingCart> = this.store.select(quantitySelector);
  // ngOnInit(): void {
  //   this.store.select(sortItems).subscribe((next) => console.log(next));
  // }
  // gettotal
  getTotal$: Observable<number> = this.store.select(getTotal);
  // add items
  addMore(item: shoppingCartitems) {
    this.store.dispatch(
      shopActions.addToCart({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: 1,
        category: item.category,
      })
    );
  }
  // remove
  removeMore(item: shoppingCartitems) {
    this.store.dispatch(
      shopActions.removeFromCart({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: 1,
        category: item.category,
      })
    );
  }
  // clear cart
  clearCart() {
    this.store.dispatch(shopActions.removeCart());
  }
}
