import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home'; // Updated import name

describe('HomeComponent', () => {
  let component: HomeComponent; // Updated type
  let fixture: ComponentFixture<HomeComponent>; // Updated type

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent], // Updated import
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent); // Updated component creation
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});