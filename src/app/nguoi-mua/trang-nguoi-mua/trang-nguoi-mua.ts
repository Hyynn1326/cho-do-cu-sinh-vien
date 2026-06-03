import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { DanhSachSanPham } from '../danh-sach-san-pham/danh-sach-san-pham';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-trang-nguoi-mua',
  imports: [RouterLink, DanhSachSanPham],
  templateUrl: './trang-nguoi-mua.html',
  styleUrl: './trang-nguoi-mua.css'
})
export class TrangNguoiMua {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  dangXuat(): void {
    this.authService.dangXuat();
    this.router.navigate(['/dang-nhap']);
  }
}