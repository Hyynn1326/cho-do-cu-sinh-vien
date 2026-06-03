import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { DangTin } from '../dang-tin/dang-tin';
import { TinCuaToi } from '../tin-cua-toi/tin-cua-toi';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-trang-nguoi-ban',
  imports: [RouterLink, DangTin, TinCuaToi],
  templateUrl: './trang-nguoi-ban.html',
  styleUrl: './trang-nguoi-ban.css'
})
export class TrangNguoiBan {
  mucDangChon: string = 'dang-tin';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  chonMuc(muc: string): void {
    this.mucDangChon = muc;
  }

  dangXuat(): void {
    this.authService.dangXuat();
    this.router.navigate(['/dang-nhap']);
  }
}