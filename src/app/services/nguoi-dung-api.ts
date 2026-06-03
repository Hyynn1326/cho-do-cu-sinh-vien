import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface NguoiDungApi {
  id: number;
  hoTen: string;
  email: string;
  vaiTro: string;
  soDienThoai: string;
  trangThai: string;
  ngayTao: string;
  soTinDang: number;
}

@Injectable({
  providedIn: 'root'
})
export class NguoiDungApiService {
  private apiUrl = 'http://localhost:3000/api/admin/nguoi-dung';

  constructor(private http: HttpClient) {}

  layDanhSachNguoiDung(): Observable<NguoiDungApi[]> {
    return this.http.get<NguoiDungApi[]>(this.apiUrl);
  }

  capNhatTrangThai(id: number, trangThai: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/trang-thai`, { trangThai });
  }
}