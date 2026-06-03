import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SanPhamApi {
  id: number;
  ten: string;
  gia: number;
  danhMuc: string;
  tinhTrang: string;
  diaDiem: string;
  thoiGianDang: string;
  moTa: string;
  hinhAnh: string;
  nguoiBan: string;
  soDienThoai: string;
  trangThai: string;
  nguoiBanId?: number;
}

@Injectable({
  providedIn: 'root'
})
export class SanPhamApiService {
  private apiUrl = 'http://localhost:3000/api/san-pham';
  private adminApiUrl = 'http://localhost:3000/api/admin/san-pham';
  private nguoiBanApiUrl = 'http://localhost:3000/api/nguoi-ban/san-pham-cua-toi';

  constructor(private http: HttpClient) {}

  laySanPhamDaDuyet(): Observable<SanPhamApi[]> {
    return this.http.get<SanPhamApi[]>(this.apiUrl);
  }

  layChiTietSanPham(id: number): Observable<SanPhamApi> {
    return this.http.get<SanPhamApi>(`${this.apiUrl}/${id}`);
  }

  layTatCaSanPham(): Observable<SanPhamApi[]> {
    return this.http.get<SanPhamApi[]>(this.adminApiUrl);
  }

  laySanPhamCuaToi(): Observable<SanPhamApi[]> {
    return this.http.get<SanPhamApi[]>(this.nguoiBanApiUrl);
  }

  themSanPham(formData: FormData): Observable<any> {
    return this.http.post(this.apiUrl, formData);
  }

  suaSanPham(id: number, formData: FormData): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, formData);
  }

  xoaSanPham(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  capNhatTrangThai(id: number, trangThai: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/trang-thai`, { trangThai });
  }

  duyetTin(id: number): Observable<any> {
    return this.http.put(`${this.adminApiUrl}/${id}/duyet`, {});
  }

  tuChoiTin(id: number): Observable<any> {
    return this.http.put(`${this.adminApiUrl}/${id}/tu-choi`, {});
  }

  layDuongDanAnh(hinhAnh: string): string {
    if (!hinhAnh) {
      return 'https://picsum.photos/400/300?random=99';
    }

    if (hinhAnh.startsWith('http')) {
      return hinhAnh;
    }

    return `http://localhost:3000${hinhAnh}`;
  }
}