// src/app/models/patient.model.ts

export interface Patient {
  patientId?: number; // The '?' means it's optional (because new patients don't have an ID yet)
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phoneNumber: string;
  email: string;
  bloodType: string;
}