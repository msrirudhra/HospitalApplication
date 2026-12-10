import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing'; // Needed for the API service
import { AdminAppointmentsComponent } from './admin-appointments'; // Fixed import name

describe('AdminAppointmentsComponent', () => { // Fixed description
  let component: AdminAppointmentsComponent; // Fixed type
  let fixture: ComponentFixture<AdminAppointmentsComponent>; // Fixed type

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Added HttpClientTestingModule to prevent injection errors
      imports: [AdminAppointmentsComponent, HttpClientTestingModule] 
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AdminAppointmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});