import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenStorage } from '../../iam/infrastructure/token.storage';
export const authGuard: CanActivateFn = () => {
  const storage = inject(TokenStorage);
  const router = inject(Router);
  return storage.hasToken() ? true : router.createUrlTree(['/login']);
};
