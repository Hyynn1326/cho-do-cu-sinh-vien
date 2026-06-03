import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrangAdmin } from './trang-admin';

describe('TrangAdmin', () => {
  let component: TrangAdmin;
  let fixture: ComponentFixture<TrangAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrangAdmin],
    }).compileComponents();

    fixture = TestBed.createComponent(TrangAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
