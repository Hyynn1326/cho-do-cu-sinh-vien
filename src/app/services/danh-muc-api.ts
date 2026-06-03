import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DanhMucApi {
  id: number;
  ten: string;
  trangThai: string;
  soTin?: number;
  ngayTao?: string;
}

@Injectable({
  providedIn: 'root'
})
export class DanhMucApiService {
  private apiUrl = 'http://localhost:3000/api/danh-muc';
  private adminApiUrl = 'http://localhost:3000/api/admin/danh-muc';

  constructor(private http: HttpClient) {}

  layDanhMucDangDung(): Observable<DanhMucApi[]> {
    return this.http.get<DanhMucApi[]>(this.apiUrl);
  }

  layTatCaDanhMuc(): Observable<DanhMucApi[]> {
    return this.http.get<DanhMucApi[]>(this.adminApiUrl);
  }

  themDanhMuc(ten: string): Observable<any> {
    return this.http.post(this.adminApiUrl, { ten });
  }

  capNhatTrangThai(id: number, trangThai: string): Observable<any> {
    return this.http.put(`${this.adminApiUrl}/${id}/trang-thai`, { trangThai });
  }
}