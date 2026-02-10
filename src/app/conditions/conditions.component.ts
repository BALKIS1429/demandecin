import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StudentDataService } from '../student-data.service';

@Component({
  selector: 'app-conditions',
  templateUrl: './conditions.component.html',
  styleUrls: ['./conditions.component.css'],
  standalone: true,
  imports: [FormsModule]
})
export class ConditionsComponent {
  isAgreed = false;

  constructor(
    private router: Router,
    private studentService: StudentDataService
  ) {
   
    const savedData = this.studentService.getData();
    this.isAgreed = savedData.hasAgreedToTerms || false;
  }

  goNext() {
    if (this.isAgreed) {
     
      this.studentService.setData({ hasAgreedToTerms: true });
      
      
      this.router.navigate(['/dashboard/student']);
    }
  }
}