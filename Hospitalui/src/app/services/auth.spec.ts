import { TestBed } from '@angular/core/testing';

// 1. Change Auth to AuthService here
import { AuthService } from './auth'; 

// 2. Change the description name
describe('AuthService', () => {
  // 3. Change the variable type here
  let service: AuthService; 

  beforeEach(() => {
    TestBed.configureTestingModule({});
    // 4. Change what is injected here
    service = TestBed.inject(AuthService); 
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
