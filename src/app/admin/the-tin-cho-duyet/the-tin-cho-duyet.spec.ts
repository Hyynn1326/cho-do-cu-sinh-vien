import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TheTinChoDuyet } from './the-tin-cho-duyet';

describe('TheTinChoDuyet', () => {
  let component: TheTinChoDuyet;
  let fixture: ComponentFixture<TheTinChoDuyet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TheTinChoDuyet],
    }).compileComponents();

    fixture = TestBed.createComponent(TheTinChoDuyet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
