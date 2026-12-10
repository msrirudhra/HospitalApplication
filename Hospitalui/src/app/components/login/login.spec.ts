import { ComponentFixture, TestBed } from '@angular/core/testing';

// 1. Change Login to LoginComponent here
import { LoginComponent } from './login';

// 2. Update the description
describe('LoginComponent', () => {
  // 3. Change the variable type
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // 4. Change the import array
      imports: [LoginComponent],
    }).compileComponents();

    // 5. Change the component creation
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});