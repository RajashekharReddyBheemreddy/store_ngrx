import { Component, inject, OnInit } from '@angular/core';
import { ShoppingcartComponent } from '../shoppingcart/shoppingcart.component';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { userActions } from '../../../store/auth/auth.actions';
import { getDataSelector, setLoggedInUser } from '../../../store/auth/auth.selectors';
import { AsyncPipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { getQuantity } from '../../../store/shoppingcart/shop.selectors';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [
    ShoppingcartComponent,
    RouterLink,
    AsyncPipe,
    FormsModule,
    CommonModule,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  // depenedency injection of store
  private store = inject(Store);
  // getting if user exists or not
  getUserId$:Observable<any> = this.store.select(setLoggedInUser);
  // get the cart quantity
  getQuant$:Observable<any> = this.store.select(getQuantity);
  // get user name
  getUser$:Observable<any> = this.store.select(getDataSelector);
  // logout functionality
  logoutClick() {
    this.store.dispatch(userActions.logout());
  }
}
