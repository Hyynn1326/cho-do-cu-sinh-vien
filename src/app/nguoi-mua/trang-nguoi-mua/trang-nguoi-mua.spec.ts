import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrangNguoiMua } from './trang-nguoi-mua';

describe('TrangNguoiMua', () => {
  let component: TrangNguoiMua;
  let fixture: ComponentFixture<TrangNguoiMua>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrangNguoiMua],
    }).compileComponents();

    fixture = TestBed.createComponent(TrangNguoiMua);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
