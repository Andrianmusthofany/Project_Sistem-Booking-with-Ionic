import { Component } from '@angular/core';

@Component({
  selector: 'app-hapus-akun',
  templateUrl: './hapus-akun.page.html',
  styleUrls: ['./hapus-akun.page.scss'],
})
export class HapusAkunPage {
  isChecked: boolean = false;
  constructor() {}
  submitAgreement() {
    if (this.isChecked) {
      console.log('Agreement accepted!');
      // Tambahkan logika tambahan di sini, misalnya mengarahkan ke halaman lain atau mengirim data ke server
    } else {
      console.log('Please accept the agreement');
    }
  }
}
