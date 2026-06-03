import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, NguoiDung } from '../../services/auth';

@Component({
  selector: 'app-dang-nhap',
  imports: [FormsModule, RouterLink],
  templateUrl: './dang-nhap.html',
  styleUrl: './dang-nhap.css'
})
export class DangNhap {
  email = '';
  matKhau = '';
  dangXuLy = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  dangNhap(): void {
    if (!this.email || !this.matKhau) {
      alert('Vui lòng nhập email và mật khẩu.');
      return;
    }

    this.dangXuLy = true;

    this.authService.dangNhap(this.email, this.matKhau).subscribe({
      next: (res: { token: string; nguoiDung: NguoiDung }) => {
        this.authService.luuDangNhap(res.token, res.nguoiDung);

        if (res.nguoiDung.vaiTro === 'ADMIN') {
          this.router.navigate(['/admin']);
        } else if (res.nguoiDung.vaiTro === 'NGUOI_BAN') {
          this.router.navigate(['/nguoi-ban']);
        } else {
          this.router.navigate(['/nguoi-mua']);
        }

        this.dangXuLy = false;
      },
      error: (error: any) => {
        alert(error.error?.message || 'Đăng nhập thất bại.');
        this.dangXuLy = false;
      }
    });
  }
}