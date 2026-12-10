import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing'; // Needed for the service!
import { AppointmentComponent } from './appointment'; // Fixed import name

describe('AppointmentComponent', () => { // Fixed description
  let component: AppointmentComponent; // Fixed type
  let fixture: ComponentFixture<AppointmentComponent>; // Fixed type

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // We must import HttpClientTestingModule because your AppointmentService uses HttpClient
      imports: [AppointmentComponent, HttpClientTestingModule], 
    }).compileComponents();

    fixture = TestBed.createComponent(AppointmentComponent); // Fixed component name
    component = fixture.componentInstance;
    fixture.detectChanges(); // detectChanges is standard for Angular 17+ 
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});