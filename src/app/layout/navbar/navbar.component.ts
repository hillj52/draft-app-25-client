import { Component } from '@angular/core';
import { AuthService } from '../../auth/biz/auth.service';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavbarItem {
  name: string;
  link: string;
  active: boolean;
}

const authLinks = ['Draft', 'Teams', 'Players', 'Sign Out'];
const nonAuthLinks = ['Sign In'];

@Component({
  selector: 'navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  imports: [RouterLink, RouterLinkActive],
})
export class NavbarComponent {
  constructor(private _authService: AuthService) {}

  public isAuth(): boolean {
    return this._authService.isAuthenticated();
  }
}
