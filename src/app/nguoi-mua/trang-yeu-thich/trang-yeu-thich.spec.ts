import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrangYeuThich } from './trang-yeu-thich';

describe('TrangYeuThich', () => {
  let component: TrangYeuThich;
  let fixture: ComponentFixture<TrangYeuThich>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrangYeuThich]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrangYeuThich);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
