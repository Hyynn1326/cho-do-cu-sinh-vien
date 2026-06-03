import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrangNguoiBan } from './trang-nguoi-ban';

describe('TrangNguoiBan', () => {
  let component: TrangNguoiBan;
  let fixture: ComponentFixture<TrangNguoiBan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrangNguoiBan],
    }).compileComponents();

    fixture = TestBed.createComponent(TrangNguoiBan);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
