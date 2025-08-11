import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { authGuard } from './auth/biz/auth.guard';
import { AuthComponent } from './auth/view/auth.component';
import { logoutGuard } from './auth/biz/logout.guard';
import { NONE_TYPE } from '@angular/compiler';

export const routes: Routes = [
  { path: '', component: LayoutComponent, pathMatch: 'full' },
  { path: 'login', component: AuthComponent },
  { path: 'draft', canActivate: [authGuard], component: LayoutComponent },
  { path: 'logout', canActivate: [logoutGuard], component: AuthComponent },
];
