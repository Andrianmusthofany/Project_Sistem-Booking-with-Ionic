import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-login2',
  templateUrl: './login2.page.html',
  styleUrls: ['./login2.page.scss'],
})
export class Login2Page {
  phoneNumber: string = '';

  validateNumber(event: any): void {
    const input = event.target.value;
    this.phoneNumber = input.replace(/[^0-9]/g, ''); // Hanya izinkan angka
    event.target.value = this.phoneNumber;
  }

  isValidNumber(): boolean {
    // Validasi sederhana: panjang nomor minimal 10 angka dan maksimal 15 angka
    return this.phoneNumber.length >= 10 && this.phoneNumber.length <= 15;
  }
}
