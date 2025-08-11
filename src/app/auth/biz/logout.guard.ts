import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenService } from './token.service';

export const logoutGuard: CanActivateFn = () => {
  const router = inject(Router);
  const tokenService = inject(TokenService);

  tokenService.removeToken();
  return router.navigate(['/']);
};
