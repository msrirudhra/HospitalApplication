import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register'; // Updated the name!
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      // We must provide these tools so the test doesn't crash!
      providers: [
        provideRouter([]),
        provideHttpClient() 
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the registration component', () => {
    expect(component).toBeTruthy();
  });
});