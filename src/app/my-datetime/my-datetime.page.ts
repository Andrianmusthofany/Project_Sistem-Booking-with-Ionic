import { Component } from '@angular/core';

@Component({
  selector: 'app-my-datetime',
  templateUrl: './my-datetime.page.html',
  styleUrls: ['./my-datetime.page.scss'],
})
export class MyDatetimePage {
  pickupDate: string = '';
  returnDate: string = '';

  constructor() {}

  logDates() {
    console.log('Pickup Date:', this.pickupDate);
    console.log('Return Date:', this.returnDate);
  }
}
