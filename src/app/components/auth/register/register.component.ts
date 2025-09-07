import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { userActions } from '../../../../store/auth/auth.actions';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  // dependency injection of store
  private store = inject(Store);
  // variable declaration
  name = '';
  email = '';
  password = '';
  // onclick of register button sending dispatching variables
  onSubmit() {
    this.store.dispatch(
      userActions.register({
        name: this.name,
        email: this.email,
        password: this.password,
      })
    );
    this.name = '';
    this.email = '';
    this.password = '';
  }
}
