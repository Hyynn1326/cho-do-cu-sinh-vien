import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KhongCoQuyen } from './khong-co-quyen';

describe('KhongCoQuyen', () => {
  let component: KhongCoQuyen;
  let fixture: ComponentFixture<KhongCoQuyen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KhongCoQuyen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KhongCoQuyen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
