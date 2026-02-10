import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentDataService {
  private data: any = {};

  setData(newData: any) {
    this.data = { ...this.data, ...newData };
    console.log('Données mises à jour:', this.data);
  }

  getData() {
    return this.data;
  }

  clearData() {
    this.data = {};
  }
}
