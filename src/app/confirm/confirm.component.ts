import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { StudentDataService } from '../student-data.service';

@Component({
  selector: 'app-confirm',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './confirm.component.html',
  styleUrls: ['./confirm.component.css']
})
export class ConfirmComponent implements OnInit {

  data: any = {
    firstName: '',
    lastName: '',
    birthDate: '',
    gender: 'ذكر',
    fatherName: '',
    motherName: '',
    job: '',
    phone: '',
    email: '',
    address: '',
    governorate: '',
    maritalStatus: '',
    spouseName: '',
    bloodType: '',
    oldId: ''
  };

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
    this.router.navigate(['/dashboard/student']);
  }

  onSubmit() {
    if (this.validateForm()) {
      this.studentService.setData(this.data);
      this.router.navigate(['/dashboard/payment']);
    } else {
      alert('الرجاء ملء جميع الحقول الإلزامية');
    }
  }

  validateForm(): boolean {
    const requiredFields = [
      'firstName',
      'lastName',
      'birthDate',
      'gender',
      'fatherName',
      'motherName',
      'phone'
    ];

    for (const field of requiredFields) {
      if (!this.data[field] || this.data[field].trim() === '') {
        return false;
      }
    }

    if (this.data.phone && !/^\d{8}$/.test(this.data.phone)) {
      alert('رقم الهاتف يجب أن يحتوي على 8 أرقام');
      return false;
    }

    if (this.data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.data.email)) {
      alert('البريد الإلكتروني غير صحيح');
      return false;
    }

    return true;
  }
}
