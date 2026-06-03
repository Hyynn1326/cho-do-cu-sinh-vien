import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TheSanPham } from './the-san-pham';

describe('TheSanPham', () => {
  let component: TheSanPham;
  let fixture: ComponentFixture<TheSanPham>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TheSanPham],
    }).compileComponents();

    fixture = TestBed.createComponent(TheSanPham);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
