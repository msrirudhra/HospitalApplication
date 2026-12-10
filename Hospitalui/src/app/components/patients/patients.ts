import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { ActivatedRoute } from '@angular/router';
import { PatientService } from '../../services/patient';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './patients.html',
  styleUrls: ['./patients.css']
})
export class PatientsComponent implements OnInit {
  patients: any[] = [];
  filteredPatients: any[] = [];
  totalPatients: number = 0;
  searchQuery: string = '';

  // Modal Variables
  showAddModal = false;
  isEditing = false; 
  
  // Matches your .NET backend perfectly
  currentPatient: any = {
    patientId: 0, 
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    phoneNumber: '',
    email: '',
    bloodType: ''
  };

  constructor(
    private patientService: PatientService,
    private route: ActivatedRoute,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.loadPatients();
    const action = this.route.snapshot.queryParamMap.get('action');
    if (action === 'add') {
      this.openAddModal();
    }
  }

  loadPatients() {
    this.patientService.getAllPatients().subscribe({
      next: (data) => {
        let patientList: any[] = [];

        if (Array.isArray(data)) {
          patientList = data;
        } else if (data && typeof data === 'object') {
          if (Array.isArray(data.items)) {
            patientList = data.items;
          } else if (Array.isArray(data.data)) {
            patientList = data.data;
          } else if (Array.isArray(data.patients)) {
            patientList = data.patients;
          } else if (Array.isArray(data.value)) {
            patientList = data.value;
          } else {
            const arrayKey = Object.keys(data).find((key) => Array.isArray((data as any)[key]));
            if (arrayKey) {
              patientList = (data as any)[arrayKey];
            }
          }
        }

        console.log('Patients loaded', { raw: data, resolvedList: patientList });

        this.patients = patientList || [];
        this.totalPatients = this.patients.length;
        this.searchQuery = '';
        this.filteredPatients = [...this.patients];
      },
      error: (err) => {
        console.error('Error loading patients:', err);
      }
    });
  }

  updateLocalPatientList(updatedPatient: any) {
    const index = this.patients.findIndex((p) => p.patientId === updatedPatient.patientId || p.id === updatedPatient.patientId || p.patientID === updatedPatient.patientId);
    if (index !== -1) {
      this.patients[index] = { ...this.patients[index], ...updatedPatient };
    }

    const filteredIndex = this.filteredPatients.findIndex((p) => p.patientId === updatedPatient.patientId || p.id === updatedPatient.patientId || p.patientID === updatedPatient.patientId);
    if (filteredIndex !== -1) {
      this.filteredPatients[filteredIndex] = { ...this.filteredPatients[filteredIndex], ...updatedPatient };
    }
  }

  removeLocalPatientFromList(id: number) {
    this.patients = this.patients.filter((p) => p.patientId !== id && p.id !== id && p.patientID !== id);
    this.filteredPatients = this.filteredPatients.filter((p) => p.patientId !== id && p.id !== id && p.patientID !== id);
    this.totalPatients = this.patients.length;
  }

  openAddModal() {
    this.isEditing = false;
    this.currentPatient = { patientId: 0, firstName: '', lastName: '', dateOfBirth: '', gender: '', phoneNumber: '', email: '', bloodType: '' };
    this.showAddModal = true;
  }

  openEditModal(patient: any) {
    this.isEditing = true;
    
    // Format date for the HTML input
    let formattedDate = '';
    if (patient.dateOfBirth) {
      formattedDate = new Date(patient.dateOfBirth).toISOString().split('T')[0];
    }

    this.currentPatient = {
      patientId: patient.patientId || patient.id,
      firstName: patient.firstName,
      lastName: patient.lastName,
      dateOfBirth: formattedDate,
      gender: patient.gender,
      phoneNumber: patient.phoneNumber,
      email: patient.email,
      bloodType: patient.bloodType
    };
    
    this.showAddModal = true;
  }

  closeModal() {
    this.showAddModal = false;
    this.isEditing = false;
    this.currentPatient = {
      patientId: 0,
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: '',
      phoneNumber: '',
      email: '',
      bloodType: ''
    };
  }

  savePatient(event?: Event) {
    event?.preventDefault();
    if (!this.currentPatient.firstName || !this.currentPatient.lastName) {
      this.notificationService.warning("Please enter the patient's name.");
      return;
    }

    const patientPayload = {
      ...this.currentPatient,
      dateOfBirth: this.currentPatient.dateOfBirth ? this.currentPatient.dateOfBirth : null
    };

    if (this.isEditing) {
      const patientId = this.currentPatient.patientId;
      this.patientService.updatePatient(patientId, patientPayload).subscribe({
        next: () => {
          this.notificationService.success('Patient Updated Successfully!');
          this.closeModal();
          this.updateLocalPatientList({ ...patientPayload, patientId });
          this.loadPatients();
        },
        error: (err) => {
          console.error("Error updating:", err);
          this.notificationService.error('Failed to update patient.');
        }
      });
    } else {
      this.patientService.addPatient(patientPayload).subscribe({
        next: (createdPatient: any) => {
          this.notificationService.success('New Patient Added!');
          this.closeModal();
          if (createdPatient && (createdPatient.patientId || createdPatient.id || createdPatient.patientID)) {
            this.patients = [...this.patients, createdPatient];
            this.filteredPatients = [...this.filteredPatients, createdPatient];
            this.totalPatients = this.patients.length;
          } else {
            this.loadPatients();
          }
        },
        error: (err) => {
          console.error("Error adding:", err);
          this.notificationService.error('Failed to add patient.');
        }
      });
    }
  }

  deletePatient(id: number) {
    if(confirm("Are you sure you want to delete this patient?")) {
      this.patientService.deletePatient(id).subscribe({
        next: () => {
          this.notificationService.success('Patient deleted.');
          this.removeLocalPatientFromList(id);
          this.loadPatients();
        },
        error: (err) => {
          console.error("Delete failed", err);
          this.notificationService.error('Failed to delete patient.');
        }
      });
    }
  }

  filterPatients() {
    const query = this.searchQuery.trim().toLowerCase();
    if (!query) {
      this.filteredPatients = [...this.patients];
      return;
    }

    this.filteredPatients = this.patients.filter((p) => {
      const firstName = (p.firstName || '').toString().toLowerCase();
      const lastName = (p.lastName || '').toString().toLowerCase();
      const email = (p.email || '').toString().toLowerCase();
      const phone = (p.phoneNumber || '').toString().toLowerCase();

      return (
        firstName.includes(query) ||
        lastName.includes(query) ||
        email.includes(query) ||
        phone.includes(query)
      );
    });
  }
}
