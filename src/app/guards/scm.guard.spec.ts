import { TestBed } from '@angular/core/testing';

import { SCMGuard } from './scm.guard';

describe('SCMGuardGuard', () => {
  let guard: SCMGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(SCMGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
