import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuanLyNguoiDung } from './quan-ly-nguoi-dung';

describe('QuanLyNguoiDung', () => {
  let component: QuanLyNguoiDung;
  let fixture: ComponentFixture<QuanLyNguoiDung>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuanLyNguoiDung]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuanLyNguoiDung);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
