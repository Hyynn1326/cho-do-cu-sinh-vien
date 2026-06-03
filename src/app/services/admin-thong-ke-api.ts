import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AdminThongKe {
  tinChoDuyet: number;
  tongTinDang: number;
  tongDanhMuc: number;
  baoCaoMoi: number;
  tongNguoiMua: number;
  tongNguoiBan: number;
}

@Injectable({
  providedIn: 'root'
})
export class AdminThongKeApiService {
  private apiUrl = 'http://localhost:3000/api/admin/thong-ke';

  constructor(private http: HttpClient) {}

  layThongKe(): Observable<AdminThongKe> {
    return this.http.get<AdminThongKe>(this.apiUrl);
  }
}