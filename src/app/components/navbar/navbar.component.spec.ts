import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavbarComponent } from './navbar.component';
import { StoreModule, Store } from '@ngrx/store';
import { of } from 'rxjs';
import { By } from '@angular/platform-browser';
import { RouterTestingModule } from '@angular/router/testing';
import { DebugElement } from '@angular/core';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;
  let store: Store;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        StoreModule.forRoot({}, {}), // or your actual reducers
      ],
      declarations: [NavbarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(Store);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show Home link when user is not logged in', () => {
    // Mock the observable for no user
    component.getUserId$ = of(null);
    fixture.detectChanges();

    const homeLink = fixture.debugElement.query(By.css('a[routerLink="/"]'));
    expect(homeLink).toBeTruthy();

    const dashboardLink = fixture.debugElement.query(By.css('a[routerLink="/dashboard"]'));
    expect(dashboardLink).toBeNull();
  });

  it('should show dashboard, products, welcome, and logout when user is logged in', () => {
    // Mock logged-in user
    component.getUserId$ = of(1);
    component.getUser$ = of({ name: 'Test User', email: 'test@example.com' });
    component.getQuant$ = of(5);
    fixture.detectChanges();

    const dashboardLink = fixture.debugElement.query(By.css('a[routerLink="/dashboard"]'));
    expect(dashboardLink).toBeTruthy();

    const productsLink = fixture.debugElement.query(By.css('a[routerLink="/products"]'));
    expect(productsLink).toBeTruthy();

    const welcomeText = fixture.debugElement.query(By.css('li:nth-child(3)')).nativeElement.textContent;
    expect(welcomeText).toContain('Welcome - Test User');

    const logoutButton = fixture.debugElement.query(By.css('button.btn.btn-primary'));
    expect(logoutButton).toBeTruthy();

    const cartButton = fixture.debugElement.query(By.css('button[data-bs-target="#rightOffcanvas"]'));
    expect(cartButton).toBeTruthy();
  });

  it('should call logoutClick when logout button is clicked', () => {
    spyOn(component, 'logoutClick');

    component.getUserId$ = of(1);
    fixture.detectChanges();

    const logoutButton = fixture.debugElement.query(By.css('button.btn.btn-primary'));
    logoutButton.triggerEventHandler('click', null);

    expect(component.logoutClick).toHaveBeenCalled();
  });
});
