import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  studentId = '';
  password = '';
  captcha = '';
  captchaInput = '';
  backgroundImage = '';
  loading = false;
  errorMessage = '';

  constructor(
    private router: Router,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.generateCaptcha();
    this.backgroundImage = 'url(assets/cinn.JPG)';
  }

  generateCaptcha() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    this.captcha = '';
    for (let i = 0; i < 5; i++) {
      this.captcha += chars[Math.floor(Math.random() * chars.length)];
    }
  }

  login() {
    this.errorMessage = '';

    
    if (this.captchaInput.toUpperCase() !== this.captcha) {
      this.errorMessage = 'رمز التحقق غير صحيح';
      this.generateCaptcha();
      this.captchaInput = '';
      return;
    }

    
    if (!this.studentId || !this.password) {
      this.errorMessage = 'يرجى إدخال معرف التلميذ وكلمة العبور';
      return;
    }

    this.loading = true;

    
    this.apiService.login(this.studentId, this.password).subscribe({
      next: (response) => {
        console.log('Réponse:', response);
        
        if (response.success) {
          
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('userId', response.data.userId);
          localStorage.setItem('studentId', response.data.studentId);
          localStorage.setItem('token', response.data.token);

         
          this.router.navigate(['/dashboard']);
        } else {
          this.errorMessage = response.message || 'خطأ في تسجيل الدخول';
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.errorMessage = 'معرف التلميذ أو كلمة المرور غير صحيحة';
        this.loading = false;
        this.generateCaptcha();
        this.captchaInput = '';
      }
    });
  }
}