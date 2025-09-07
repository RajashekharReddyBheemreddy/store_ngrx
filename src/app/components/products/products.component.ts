import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  getAllProducts,
  productsSelector,
} from '../../../store/items/items.selectors';
import { map, Observable } from 'rxjs';
import { Iproducts } from '../../../store/items/items.model';
import { AsyncPipe, CommonModule } from '@angular/common';
import { ModalComponent } from '../modal/modal.component';
import { wishlistActions } from '../../../store/wishlist/wishlist.actions';
import { IwishList } from '../../../store/wishlist/wishlist.model';
import { wishlistSelector } from '../../../store/wishlist/wishlist.selector';

@Component({
  selector: 'app-products',
  imports: [AsyncPipe, CommonModule, ModalComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit {
  // dependency injection
  private store = inject(Store);
  // wishlist color
  wishlistColor: any;
  // getting is loading state
  isLoading$: Observable<any> = this.store
    .select(productsSelector)
    .pipe(map((state) => state.isLoading));
  // using select to get required info from itemsSelector
  allProducts$: Observable<any> = this.store.select(getAllProducts);
  selectedProduct!: Iproducts;

  ngOnInit(): void {
    this.store
      .select(wishlistSelector)
      .subscribe((next) => (this.wishlistColor = next));
  }
  //
  isInvalid(product: any) {
    return this.wishlistColor?.find((item: any) => item.id === product.id);
  }
  @ViewChild('modal') modalComponent!: ModalComponent;

  openProductModal(product: Iproducts) {
    this.selectedProduct = { ...product };
    this.modalComponent.open();
  }
  // wishlist button
  whilistClicked(product: Iproducts) {
    const wishList: IwishList = {
      id: product.id,
      title: product.title!,
    };
    this.store.dispatch(wishlistActions.addToWishlist({ wishList }));
  }
}
