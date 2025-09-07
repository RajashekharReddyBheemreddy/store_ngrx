import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { getAllProducts } from '../../../store/items/items.selectors';
import { Iproducts } from '../../../store/items/items.model';
import { map, Observable } from 'rxjs';
import { itemsActions } from '../../../store/items/items.actions';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  private store = inject(Store);

  getsomeProd$: Observable<Iproducts[]> = this.store
    .select(getAllProducts)
    .pipe(
      map((products) =>
        [...(products || [])].sort(() => 0.5 - Math.random()).slice(0, 4)
      )
    );
  ngOnInit(): void {
    this.store.dispatch(itemsActions.loadProducts());
  }

  slides = [
    {
      image:
        'https://d35ghwdno3nak3.cloudfront.net/user/2089352/2025-09-06/3f7f34ff.jpg',
      title: 'Get the exclusive deals',
      description:
        'Unlock special deals and discounts available only to our valued customers! Take advantage of limited-time promotions, seasonal sales, and members-only perks to enjoy premium products at unbeatable prices. Don’t miss out—these exclusive offers are designed to make your shopping experience even more rewarding.',
    },
    {
      image:
        'https://d35ghwdno3nak3.cloudfront.net/user/2089352/2025-09-06/f0293a9f.jpg',
      title: 'Wonderful deals',
      description:
        'Discover our wonderful offers crafted just for you! Enjoy amazing discounts, limited-time deals, and special perks that make shopping even more delightful. Grab your favorites before they’re gone and make the most of these incredible opportunities!',
    },
    {
      image:
        'https://d35ghwdno3nak3.cloudfront.net/user/2089352/2025-09-06/fda02841.jpg',
      title: 'Flat 40% off store wide',
      description:
        'Enjoy a massive 40% discount on all your favorite products across the store! For a limited time only, grab amazing deals and save big on every purchase. Don’t miss out on this opportunity to shop more and spend less!',
    },
  ];
}
