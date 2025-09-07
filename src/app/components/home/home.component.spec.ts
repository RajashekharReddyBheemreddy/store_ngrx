import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home.component';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { DebugElement } from '@angular/core';
import { SlicePipe } from '@angular/common';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let debugElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeComponent, SlicePipe],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;

    // Mock data for slides
    component.slides = [
      { image: 'slide1.jpg', title: 'Slide 1', description: 'Desc 1' },
      { image: 'slide2.jpg', title: 'Slide 2', description: 'Desc 2' },
    ];

    // Mock observable for products
    component.getsomeProd$ = of([
      {
        id: 1,
        images: ['prod1.jpg'],
        title: 'Product 1',
        price: 10,
        description:  'string',
      },
      {
        id: 2,
        images: ['prod2.jpg'],
        title: 'Product 2',
        price: 20,
        description: 'string',
      },
    ]);

    fixture.detectChanges();
    debugElement = fixture.debugElement;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the carousel with correct number of slides', () => {
    const slides = debugElement.queryAll(By.css('.carousel-item'));
    expect(slides.length).toBe(component.slides.length);

    // First slide should be active
    expect(slides[0].classes['active']).toBeTrue();
  });

  it('should render carousel indicators', () => {
    const indicators = debugElement.queryAll(
      By.css('.carousel-indicators button')
    );
    expect(indicators.length).toBe(component.slides.length);

    // First indicator should have "active" class
    expect(indicators[0].classes['active']).toBeTrue();
  });

  it('should render product cards', () => {
    const productCards = debugElement.queryAll(By.css('.card'));
    expect(productCards.length).toBe(2);

    // Check if product title is sliced correctly
    const titleEl = productCards[0].query(By.css('.card-title'));
    expect(titleEl.nativeElement.textContent.trim()).toBe(
      'Product 1'.slice(0, 10)
    );
  });
  it('should get first product price', (done) => {
  component.getsomeProd$.subscribe(products => {
    expect(products[0].price).toBe(100); // or whatever you expect
    done();
  });
});

  // it('should display price correctly', () => {
  //   const priceEl = debugElement.queryAll(By.css('.card-text'))[0];
  //   expect(priceEl.nativeElement.textContent.trim()).toBe(
  //     `$${component.getsomeProd$['source']['_value'][0].price}`
  //   );
  // });
});
