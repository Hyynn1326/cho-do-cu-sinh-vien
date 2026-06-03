import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TheTinDang } from './the-tin-dang';

describe('TheTinDang', () => {
  let component: TheTinDang;
  let fixture: ComponentFixture<TheTinDang>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TheTinDang],
    }).compileComponents();

    fixture = TestBed.createComponent(TheTinDang);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
