import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaoCaoViPham } from './bao-cao-vi-pham';

describe('BaoCaoViPham', () => {
  let component: BaoCaoViPham;
  let fixture: ComponentFixture<BaoCaoViPham>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BaoCaoViPham],
    }).compileComponents();

    fixture = TestBed.createComponent(BaoCaoViPham);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
