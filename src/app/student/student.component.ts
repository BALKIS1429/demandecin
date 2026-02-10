import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentDataService } from '../student-data.service';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent implements OnInit {

 
  data: any = {
    phone: '',
    email: '',
    address: '',
    governorate: '',
    maritalStatus: '',
    spouseName: '',
    bloodType: '',
    oldId: '',
    isDonor: false
  };

  errorMessage = '';

  constructor(
    private studentService: StudentDataService,
    private router: Router
  ) {}

  ngOnInit() {
 
    const savedData = this.studentService.getData();
    if (savedData && Object.keys(savedData).length > 0) {
      this.data = { ...this.data, ...savedData };
    }
  }

 
  onPrevious() {
    this.studentService.setData(this.data);
    this.router.navigate(['/dashboard/conditions']); 
  }

  
  onNext() {
    this.errorMessage = '';

    if (!this.validateForm()) {
      return;
    }

    this.studentService.setData(this.data);
    this.router.navigate(['/dashboard/confirm']); 
  }

  
  validateForm(): boolean {
    const requiredFields = [
      { key: 'phone', label: 'رقم الهاتف' },
      { key: 'address', label: 'عنوان السكنى' },
      { key: 'governorate', label: 'الولاية' }
    ];

    for (const field of requiredFields) {
      if (!this.data[field.key] || this.data[field.key].toString().trim() === '') {
        this.errorMessage = `الرجاء إدخال ${field.label}`;
        return false;
      }
    }

   
    if (!/^\d{8}$/.test(this.data.phone)) {
      this.errorMessage = 'رقم الهاتف يجب أن يحتوي على 8 أرقام';
      return false;
    }

   
    if (this.data.email && this.data.email.trim() !== '') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.data.email)) {
        this.errorMessage = 'البريد الإلكتروني غير صحيح';
        return false;
      }
    }

    return true;
  }

}
