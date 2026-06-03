import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BaoCaoViPhamApi {
  id: number;
  sanPhamId: number;
  tieuDeTin: string;
  hinhAnh: string;
  nguoiBan: string;
  nguoiBaoCao: string;
  emailNguoiBaoCao: string;
  lyDo: string;
  mucDo: string;
  trangThai: string;
  ngayBaoCao: string;
}

@Injectable({
  providedIn: 'root'
})
export class BaoCaoViPhamApiService {
  private apiUrl = 'http://localhost:3000/api/bao-cao-vi-pham';
  private adminApiUrl = 'http://localhost:3000/api/admin/bao-cao-vi-pham';

  constructor(private http: HttpClient) {}

  guiBaoCao(data: {
    sanPhamId: number;
    lyDo: string;
    mucDo: string;
  }): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  layTatCaBaoCao(): Observable<BaoCaoViPhamApi[]> {
    return this.http.get<BaoCaoViPhamApi[]>(this.adminApiUrl);
  }

  capNhatTrangThai(id: number, trangThai: string): Observable<any> {
    return this.http.put(`${this.adminApiUrl}/${id}/trang-thai`, { trangThai });
  }
}