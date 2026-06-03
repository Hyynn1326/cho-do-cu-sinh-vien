import { TestBed } from '@angular/core/testing';

import { SanPhamApi } from './san-pham-api';

describe('SanPhamApi', () => {
  let service: SanPhamApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SanPhamApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
