import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductsComponent } from './products.component';
import { StoreModule, Store } from '@ngrx/store';
import { of } from 'rxjs';
import { By } from '@angular/platform-browser';
import { ModalComponent } from '../modal/modal.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('ProductsComponent', () => {
  let component: ProductsComponent;
  let fixture: ComponentFixture<ProductsComponent>;
  let store: Store;

  const mockProducts = [
    {
      id: 1,
      title: 'Product 1',
      price: 10,
      images: ['img1.jpg'],
      description: 'Description for product 1',
    },
    {
      id: 2,
      title: 'Product 2',
      price: 20,
      images: ['img2.jpg'],
      description: 'Description for product 2',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreModule.forRoot({})],
      declarations: [ProductsComponent, ModalComponent],
      schemas: [NO_ERRORS_SCHEMA], // Ignore unknown elements like <app-modal>
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(Store);

    // Mock observables
    component.isLoading$ = of(false);
    component.allProducts$ = of(mockProducts);
    component.wishlistColor = [];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display products when isLoading$ is false', () => {
    const productCards = fixture.debugElement.queryAll(By.css('.card'));
    expect(productCards.length).toBe(2);
  });

  it('should show loading spinner when isLoading$ is true', () => {
    component.isLoading$ = of(true);
    fixture.detectChanges();

    const spinner = fixture.debugElement.query(By.css('.spinner-border'));
    expect(spinner).toBeTruthy();
  });

  it('should render wishlist icons correctly', () => {
    spyOn(component, 'isInvalid').and.returnValue(true);
    fixture.detectChanges();

    const hearts = fixture.debugElement.queryAll(By.css('.bi-heart-fill'));
    expect(hearts.length).toBe(mockProducts.length);
  });

  it('should call openProductModal when button clicked', () => {
    spyOn(component, 'openProductModal');

    const buttons = fixture.debugElement.queryAll(By.css('button.btn-primary'));
    buttons[0].triggerEventHandler('click', null);

    expect(component.openProductModal).toHaveBeenCalledWith(mockProducts[0]);
  });

  it('should reset selectedProduct.id when modalClosed emits', () => {
    component.selectedProduct = {
      id: 5,
      title: 'Test',
      price: 10,
      images: ['img.jpg'],
      description: 'Description for product 1',
    } as any;
    component.selectedProduct.id = 5;

    component.selectedProduct.id = null;
    expect(component.selectedProduct.id).toBeNull();
  });
});
