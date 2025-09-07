import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalComponent } from './modal.component';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { Iproducts } from '../../../store/items/items.model';

describe('ModalComponent', () => {
  let component: ModalComponent;
  let fixture: ComponentFixture<ModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModalComponent],
    }).compileComponents();

    beforeEach(() => {
  fixture = TestBed.createComponent(ModalComponent);
  component = fixture.componentInstance;

  // Provide a defined product
  component.product = {
    id: 1,
    title: 'Test Product',
    price: 100,
    description: 'Test Description',
    images: ['test.jpg']
  } as Iproducts;

  fixture.detectChanges();
});


    // Sample cart data
    component.getData = [
      { id: 1, title: 'Test Product', price: 100, quantity: 2 },
    ];

    fixture.detectChanges(); // Trigger initial data binding
  });

  it('should display product details', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.modal-body')?.textContent).toContain(
      'Test Product'
    );
    expect(compiled.querySelector('.modal-body')?.textContent).toContain('100');
    expect(compiled.querySelector('.modal-body')?.textContent).toContain(
      'Test Description'
    );
  });

  it('should show "+" and "-" buttons when product is in cart', () => {
    const addBtn = fixture.debugElement.query(By.css('.btn-success'));
    const removeBtn = fixture.debugElement.query(By.css('.btn-danger'));

    expect(addBtn).toBeTruthy();
    expect(removeBtn).toBeTruthy();
  });

  it('should call addtocart when "+" is clicked', () => {
    spyOn(component, 'addtocart');

    const addBtn = fixture.debugElement.query(By.css('.btn-success'));
    addBtn.triggerEventHandler('click', null);

    expect(component.addtocart).toHaveBeenCalledWith(component.product!);
  });

  it('should call removeFromCart when "-" is clicked', () => {
    spyOn(component, 'removeFromCart');

    const removeBtn = fixture.debugElement.query(By.css('.btn-danger'));
    removeBtn.triggerEventHandler('click', null);

    expect(component.addtocart).toHaveBeenCalledWith(component.product!);

  });

  it('should call closeModal when Close button is clicked', () => {
    spyOn(component, 'closeModal');

    const closeBtn = fixture.debugElement.queryAll(By.css('.btn-secondary'))[0];
    closeBtn.triggerEventHandler('click', null);

    expect(component.closeModal).toHaveBeenCalled();
  });
});
