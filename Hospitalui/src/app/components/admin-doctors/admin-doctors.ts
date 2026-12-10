import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorService } from '../../services/doctor.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-admin-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-doctors.html',
  styleUrls: ['./admin-doctors.css']
})
export class AdminDoctorsComponent implements OnInit {
  doctors: any[] = [];
  showModal = false;
  isEditing = false;
  currentDoctor: any = {
    doctorId: 0,
    firstName: '',
    lastName: '',
    specialization: '',
    department: '',
    experience: 0,
    availableTiming: '',
    isAvailable: true
  };

  constructor(
    private doctorService: DoctorService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.loadDoctors();
  }

  loadDoctors() {
    this.doctorService.getAllDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
      },
      error: (err) => console.error('Failed to load doctors', err)
    });
  }

  openAddDoctor() {
    this.isEditing = false;
    this.currentDoctor = {
      doctorId: 0,
      firstName: '',
      lastName: '',
      specialization: '',
      department: '',
      experience: 0,
      availableTiming: '',
      isAvailable: true
    };
    this.showModal = true;
  }

  openEditDoctor(doctor: any) {
    this.isEditing = true;
    this.currentDoctor = {
      doctorId: doctor.doctorId || doctor.id || doctor.doctorID || 0,
      firstName: doctor.firstName,
      lastName: doctor.lastName,
      specialization: doctor.specialization,
      department: doctor.department,
      experience: doctor.experience,
      availableTiming: doctor.availableTiming,
      isAvailable: doctor.isAvailable ?? true
    };
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  saveDoctor() {
    if (!this.currentDoctor.firstName || !this.currentDoctor.lastName || !this.currentDoctor.specialization) {
      this.notificationService.warning('Please fill in all required doctor fields.');
      return;
    }

    const payload = {
      ...this.currentDoctor,
      experience: Number(this.currentDoctor.experience) || 0
    };

    if (this.isEditing) {
      const doctorId = this.currentDoctor.doctorId || this.currentDoctor.id || this.currentDoctor.doctorID;
      console.log('Updating doctor', { doctorId, payload });
      this.doctorService.updateDoctor(doctorId, payload).subscribe({
        next: () => {
          this.notificationService.success('Doctor updated successfully.');
          this.closeModal();
          this.loadDoctors();
        },
        error: (err) => {
          console.error('Update failed', err);
          this.notificationService.error('Failed to update doctor.');
        }
      });
    } else {
      this.doctorService.addDoctor(payload).subscribe({
        next: () => {
          this.notificationService.success('Doctor added successfully.');
          this.closeModal();
          this.loadDoctors();
        },
        error: (err) => {
          console.error('Create failed', err);
          this.notificationService.error('Failed to add doctor.');
        }
      });
    }
  }

  deleteDoctor(id: number) {
    const doctorId = id || this.currentDoctor.doctorId || this.currentDoctor.id || this.currentDoctor.doctorID;
    if (!confirm('Delete this doctor?')) {
      return;
    }

    console.log('Deleting doctor', doctorId);
    this.doctorService.deleteDoctor(doctorId).subscribe({
      next: () => {
        this.notificationService.success('Doctor deleted.');
        this.loadDoctors();
      },
      error: (err) => {
        console.error('Delete failed', err);
        this.notificationService.error('Failed to delete doctor.');
      }
    });
  }
}
