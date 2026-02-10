import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentDataService } from '../student-data.service';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {
  data: any;
  paymentType: string = '';
  taxCode: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private studentService: StudentDataService,
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.data = this.studentService.getData();
    
    if (this.data.paymentType) {
      this.paymentType = this.data.paymentType;
    }
    if (this.data.taxCode) {
      this.taxCode = this.data.taxCode;
    }
  }

  confirmPayment(): void {
    this.errorMessage = '';

    if (!this.paymentType) {
      this.errorMessage = 'الرجاء اختيار طريقة الخلاص';
      return;
    }

    if (this.paymentType === 'code' && !this.taxCode) {
      this.errorMessage = 'رجاءً أدخل رمز الطابع الجبائي';
      return;
    }

    
    const userId = localStorage.getItem('userId');
    if (!userId) {
      this.errorMessage = 'الرجاء تسجيل الدخول أولاً';
      this.router.navigate(['/login']);
      return;
    }

    
    const requestData = {
      userId: parseInt(userId),
      firstName: this.data.firstName,
      lastName: this.data.lastName,
      birthDate: this.data.birthDate,
      gender: this.data.gender,
      fatherName: this.data.fatherName,
      motherName: this.data.motherName,
      job: this.data.job || '',
      phone: this.data.phone,
      email: this.data.email || '',
      address: this.data.address || '',
      governorate: this.data.governorate || '',
      maritalStatus: this.data.maritalStatus || '',
      spouseName: this.data.spouseName || '',
      bloodType: this.data.bloodType || '',
      oldId: this.data.oldId || '',
      paymentType: this.paymentType,
      taxCode: this.taxCode || ''
    };

    this.loading = true;

   
    this.apiService.submitRequest(requestData).subscribe({
      next: (response) => {
        this.loading = false;
        
        if (response.success) {
          alert(`✅ تم تقديم طلبك بنجاح!
          
رقم الطلب: ${response.data.requestNumber}

شكراً لاستخدامك منصة طلب بطاقة التعريف الوطنية`);
          
          
          this.studentService.clearData();
          
          
          this.router.navigate(['/dashboard/conditions']);
        } else {
          this.errorMessage = response.message || 'حدث خطأ';
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('Erreur:', error);
        this.errorMessage = 'حدث خطأ أثناء تقديم الطلب';
      }
    });
  }

  onPrevious(): void {
    this.studentService.setData({
      paymentType: this.paymentType,
      taxCode: this.taxCode
    });
    
    this.router.navigate(['/dashboard/confirm']);
  }
}