import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShoppingcartComponent } from './shoppingcart.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { DebugElement } from '@angular/core';
import { Iproducts } from '../../../store/items/items.model';
import { shoppingCart } from '../../../store/shoppingcart/shop.models';

describe('ShoppingcartComponent', () => {
  let component: ShoppingcartComponent;
  let fixture: ComponentFixture<ShoppingcartComponent>;
  let store: MockStore;
  const mockCartItems: shoppingCart = [
    { id: 1, title: 'Product 1', price: 100,  category: { name: 'Cat1' },  quantity: 2 },
    { id: 2, title: 'Product 2', price: 200, category: { name: 'Cat2' }, quantity:2 }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShoppingcartComponent],
      providers: [
        provideMockStore({
          initialState: {
            cart: { items: mockCartItems, total: 300 }
          }
        })
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    fixture = TestBed.createComponent(ShoppingcartComponent);
    component = fixture.componentInstance;

    // Mock observables
    component.getAllItems$ = of(mockCartItems);
    component.getTotal$ = of(300);

    fixture.detectChanges();
  });

  it('should render all cart items', () => {
    const itemTitles = fixture.debugElement.queryAll(By.css('.offcanvas-body h5'));
    expect(itemTitles.length).toBe(mockCartItems.length);
    expect(itemTitles[0].nativeElement.textContent).toContain('Cat1');
    expect(itemTitles[1].nativeElement.textContent).toContain('Cat2');
  });

  it('should display total price', () => {
    const totalEl: HTMLElement = fixture.debugElement.query(By.css('.offcanvas-footer h4')).nativeElement;
    expect(totalEl.textContent).toContain('$300');
  });

  it('should call addMore when "+" button is clicked', () => {
    spyOn(component, 'addMore');
    const plusButtons = fixture.debugElement.queryAll(By.css('.btn-success'));
    plusButtons[0].triggerEventHandler('click', null);
    expect(component.addMore).toHaveBeenCalledWith(mockCartItems[0]);
  });

  it('should call removeMore when "-" button is clicked', () => {
    spyOn(component, 'removeMore');
    const minusButtons = fixture.debugElement.queryAll(By.css('.btn-danger'));
    minusButtons[0].triggerEventHandler('click', null);
    expect(component.removeMore).toHaveBeenCalledWith(mockCartItems[0]);
  });

  it('should call clearCart when "Clear Cart" is clicked', () => {
    spyOn(component, 'clearCart');
    const clearButton = fixture.debugElement.query(By.css('.btn-danger.my-2'));
    clearButton.triggerEventHandler('click', null);
    expect(component.clearCart).toHaveBeenCalled();
  });
});
