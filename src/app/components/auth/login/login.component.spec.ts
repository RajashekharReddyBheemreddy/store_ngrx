import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { LoginComponent } from './login.component';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        LoginComponent, // standalone component
        FormsModule
      ],
      providers: [
        provideMockStore({
          initialState: { auth: { user: null } }
        }),
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({}) // or any mock params you need
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
    fixture.detectChanges();
  });

  it('should create the login component', () => {
    expect(component).toBeTruthy();
  });

  it('should render email and password inputs', () => {
    const emailInput = fixture.debugElement.query(By.css('input[type="email"]'));
    const passwordInput = fixture.debugElement.query(By.css('input[type="password"]'));
    expect(emailInput).toBeTruthy();
    expect(passwordInput).toBeTruthy();
  });

  it('should bind input values to component properties', () => {
    const emailInput = fixture.debugElement.query(By.css('input[type="email"]')).nativeElement;
    const passwordInput = fixture.debugElement.query(By.css('input[type="password"]')).nativeElement;

    emailInput.value = 'test@example.com';
    passwordInput.value = 'mypassword';
    emailInput.dispatchEvent(new Event('input'));
    passwordInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.email).toBe('test@example.com');
    expect(component.password).toBe('mypassword');
  });

  it('should call onSubmit when the button is clicked', () => {
    spyOn(component, 'onSubmit');

    const button = fixture.debugElement.query(By.css('button')).nativeElement;
    button.click();

    expect(component.onSubmit).toHaveBeenCalled();
  });
});
