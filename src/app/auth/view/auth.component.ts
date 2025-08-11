import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../biz/auth.service';

@Component({
  selector: 'auth',
  standalone: true,
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css'],
  imports: [ReactiveFormsModule],
})
export class AuthComponent {
  public authForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
  });

  constructor(private _authService: AuthService) {}

  public submitHandler() {
    console.log('Submitting', this.authForm.status);
    if (
      !this.authForm.valid ||
      !this.authForm.value.email ||
      !this.authForm.value.password
    ) {
      return;
    }
    this._authService.login(
      this.authForm.value.email,
      this.authForm.value.password
    );
  }
}
