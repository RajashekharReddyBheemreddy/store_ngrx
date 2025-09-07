import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { CategoriesComponent } from '../categories/categories.component';
import { ProductsComponent } from '../products/products.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('ParentComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        DashboardComponent,
        CategoriesComponent,
        ProductsComponent
      ],
      schemas: [NO_ERRORS_SCHEMA] // Ignore unknown elements if you don’t want to import modules
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the parent component', () => {
    expect(component).toBeTruthy();
  });

  it('should render <app-categories> component', () => {
    const categoriesEl = fixture.nativeElement.querySelector('app-categories');
    expect(categoriesEl).toBeTruthy();
  });

  it('should render <app-products> component', () => {
    const productsEl = fixture.nativeElement.querySelector('app-products');
    expect(productsEl).toBeTruthy();
  });

  it('should have correct CSS classes for categories-wrapper', () => {
    const categoriesWrapper = fixture.nativeElement.querySelector('.categories-wrapper');
    expect(categoriesWrapper.classList).toContain('d-flex');
    expect(categoriesWrapper.classList).toContain('justify-content-center');
    expect(categoriesWrapper.classList).toContain('py-3');
  });
});
