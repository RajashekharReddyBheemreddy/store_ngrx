import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, inject, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { userActions } from '../../../../store/auth/auth.actions';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  // dependency injection of store
  private store = inject(Store);
  // variables
  email = '';
  password = '';
  // onclick accepting the login details and dispatching them
  onSubmit() {
    this.store.dispatch(
      userActions.login({ email: this.email, password: this.password })
    );
    this.email = '';
    this.password = '';
  }
}
