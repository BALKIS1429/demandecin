import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { StudentDataService } from '../student-data.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUser: any = null;

  constructor(
    private router: Router,
    private studentService: StudentDataService
  ) {}

  ngOnInit() {
    this.loadUserData();
  }

  loadUserData() {
  
    const userData = this.studentService.getData();
    
    if (userData.firstName || userData.lastName) {
      this.currentUser = {
        firstName: userData.firstName || '',
        lastName: userData.lastName || ''
      };
    }
  }

  logout() {
    
    localStorage.removeItem('isLoggedIn');
    this.studentService.clearData();
    
  
    this.router.navigate(['/login']);
  }
}