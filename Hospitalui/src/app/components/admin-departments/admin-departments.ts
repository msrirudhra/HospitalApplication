import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DepartmentService } from '../../services/department.service';
import { NotificationService } from '../../services/notification.service';
// DOUBLE CHECK THIS PATH:


@Component({
  selector: 'app-admin-departments',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin-departments.html',
styleUrls: ['./admin-departments.css']

})
export class AdminDepartmentsComponent implements OnInit {
  departments: any[] = [];
  
  newDepartmentName: string = '';
  newDepartmentDescription: string = '';
  
  isEditing: boolean = false;
  editingDepartmentId: number | null = null;

  constructor(
    private departmentService: DepartmentService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.loadDepartments();
  }

  loadDepartments() {
    this.departmentService.getAllDepartments().subscribe({
      // FIX: Added ': any' to data and err
      next: (data: any) => this.departments = data,
      error: (err: any) => console.error('Error loading departments', err)
    });
  }

  saveDepartment() {
    if (!this.newDepartmentName) {
      this.notificationService.warning('Department name is required!');
      return;
    }

    const deptData = {
      DepartmentId: this.editingDepartmentId || 0, 
      Name: this.newDepartmentName,
      Description: this.newDepartmentDescription
    };

    if (this.isEditing && this.editingDepartmentId) {
      this.departmentService.updateDepartment(this.editingDepartmentId, deptData).subscribe({
        // FIX: Added ': any' to err
        next: () => {
          this.notificationService.success('Department updated successfully!');
          this.resetForm();
          this.loadDepartments();
        },
        error: (err: any) => this.notificationService.error('Failed to update.')
      });
    } else {
      this.departmentService.addDepartment(deptData).subscribe({
        // FIX: Added ': any' to err
        next: () => {
          this.notificationService.success('Department added successfully!');
          this.resetForm();
          this.loadDepartments();
        },
        error: (err: any) => this.notificationService.error('Failed to add. Make sure your API is running!')
      });
    }
  }

  editDepartment(dept: any) {
    this.isEditing = true;
    this.editingDepartmentId = dept.departmentId || dept.id;
    this.newDepartmentName = dept.name || dept.Name;
    this.newDepartmentDescription = dept.description || dept.Description;
  }

  deleteDepartment(id: number, name: string) {
    if (confirm(`Are you sure you want to delete the ${name} department? This cannot be undone.`)) {
      this.departmentService.deleteDepartment(id).subscribe({
        // FIX: Added ': any' to err
        next: () => {
          this.notificationService.success('Department deleted.');
          this.loadDepartments();
        },
        error: (err: any) => this.notificationService.error('Failed to delete. Make sure there are no doctors assigned to it first!')
      });
    }
  }

  resetForm() {
    this.isEditing = false;
    this.editingDepartmentId = null;
    this.newDepartmentName = '';
    this.newDepartmentDescription = '';
  }
}