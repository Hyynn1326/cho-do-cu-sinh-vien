import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export function roleGuard(vaiTroChoPhep: string[]): CanActivateFn {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.daDangNhap()) {
      router.navigate(['/dang-nhap']);
      return false;
    }

    const vaiTro = authService.layVaiTro();

    if (!vaiTro || !vaiTroChoPhep.includes(vaiTro)) {
      router.navigate(['/khong-co-quyen']);
      return false;
    }

    return true;
  };
}