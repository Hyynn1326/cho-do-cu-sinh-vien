import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TinCuaToi } from './tin-cua-toi';

describe('TinCuaToi', () => {
  let component: TinCuaToi;
  let fixture: ComponentFixture<TinCuaToi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TinCuaToi],
    }).compileComponents();

    fixture = TestBed.createComponent(TinCuaToi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
