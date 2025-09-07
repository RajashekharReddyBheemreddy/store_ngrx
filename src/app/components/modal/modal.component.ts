import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Modal } from 'bootstrap';
import { Iproducts } from '../../../store/items/items.model';
import { shopActions } from '../../../store/shoppingcart/shop.actions';
import { quantitySelector } from '../../../store/shoppingcart/shop.selectors';


@Component({
  selector: 'app-modal',
  imports: [FormsModule, CommonModule],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
})

export class ModalComponent implements AfterViewInit, OnInit {
  // dependency injection
  private store = inject(Store);
  @Input() product?: Iproducts;
  @Output() modalClosed = new EventEmitter<void>();
  @ViewChild('exampleModal') modalElement!: ElementRef;
  modalInstance!: Modal;
  getData: any;
  ngAfterViewInit() {
    // Initialize the modal after the view is ready
    this.modalInstance = new Modal(this.modalElement.nativeElement, {
      backdrop: 'static',
      keyboard: true,
    });
  }
  // getting all data from store
  ngOnInit(): void {
    this.store
      .select(quantitySelector)
      .subscribe((next) => (this.getData = next));
  }
  // function whether to show add cart button or not
  isInCart(product: any): boolean {
    return this.getData?.find((item: any) => item.id === product.id);
  }
  // Open modal programmatically
  open() {
    if (this.modalInstance) {
      this.modalInstance.show();
    }
  }
  // Close modal programmatically
  closeModal() {
    this.modalInstance.hide();
    this.modalClosed.emit();
  }

  // add to cart
  addtocart(product: Iproducts) {
    if (!product) return; 
    this.store.dispatch(
      shopActions.addToCart({
        id: product.id ?? 0,
        title: product.title ?? '',
        price: product.price ?? 0,
        quantity: 1,
        category: product.category,
      })
    );
  }
  // remove from cart
  removeFromCart(product: Iproducts) {
    if (!product) return; 
    this.store.dispatch(
      shopActions.removeFromCart({
        id: product.id ?? 0,
        title: product.title ?? '',
        price: product.price ?? 0,
        quantity: 1,
        category: product.category,
      })
    );
  }
}
