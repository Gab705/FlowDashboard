import { TestBed } from '@angular/core/testing';

import { Adminconnecte } from './adminconnecte';

describe('Adminconnecte', () => {
  let service: Adminconnecte;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Adminconnecte);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
