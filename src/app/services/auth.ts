import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export type VaiTro = 'ADMIN' | 'NGUOI_MUA' | 'NGUOI_BAN';

export interface NguoiDung {
  id: number;
  hoTen: string;
  email: string;
  vaiTro: VaiTro;
  soDienThoai?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth';

  constructor(private http: HttpClient) {}

  dangNhap(email: string, matKhau: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/dang-nhap`, {
      email,
      matKhau
    });
  }

  dangKy(data: {
    hoTen: string;
    email: string;
    matKhau: string;
    vaiTro: 'NGUOI_MUA' | 'NGUOI_BAN';
    soDienThoai: string;
  }): Observable<any> {
    return this.http.post(`${this.apiUrl}/dang-ky`, data);
  }

  luuDangNhap(token: string, nguoiDung: NguoiDung): void {
    localStorage.setItem('token', token);
    localStorage.setItem('nguoiDung', JSON.stringify(nguoiDung));
  }

  layToken(): string | null {
    return localStorage.getItem('token');
  }

  layNguoiDung(): NguoiDung | null {
    const data = localStorage.getItem('nguoiDung');
    return data ? JSON.parse(data) : null;
  }

  layVaiTro(): VaiTro | null {
    return this.layNguoiDung()?.vaiTro || null;
  }

  daDangNhap(): boolean {
    return !!this.layToken();
  }

  dangXuat(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('nguoiDung');
  }
}