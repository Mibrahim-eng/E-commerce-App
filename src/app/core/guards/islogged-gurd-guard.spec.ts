import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { isloggedGurdGuard } from './islogged-gurd-guard';

describe('isloggedGurdGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => isloggedGurdGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
