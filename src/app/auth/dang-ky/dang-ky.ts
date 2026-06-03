import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-dang-ky',
  imports: [FormsModule, RouterLink],
  templateUrl: './dang-ky.html',
  styleUrl: './dang-ky.css'
})
export class DangKy {
  hoTen = '';
  email = '';
  matKhau = '';
  nhapLaiMatKhau = '';
  vaiTro: 'NGUOI_MUA' | 'NGUOI_BAN' = 'NGUOI_MUA';
  soDienThoai = '';
  dangXuLy = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  dangKy(): void {
    if (!this.hoTen || !this.email || !this.matKhau || !this.nhapLaiMatKhau) {
      alert('Vui lòng nhập đầy đủ thông tin.');
      return;
    }

    if (this.matKhau !== this.nhapLaiMatKhau) {
      alert('Mật khẩu nhập lại không khớp.');
      return;
    }

    this.dangXuLy = true;

    this.authService.dangKy({
      hoTen: this.hoTen,
      email: this.email,
      matKhau: this.matKhau,
      vaiTro: this.vaiTro,
      soDienThoai: this.soDienThoai
    }).subscribe({
      next: (res: any) => {
        alert(res.message || 'Đăng ký thành công.');
        this.dangXuLy = false;
        this.router.navigate(['/dang-nhap']);
      },
      error: (error: any) => {
        alert(error.error?.message || 'Đăng ký thất bại.');
        this.dangXuLy = false;
      }
    });
  }
}