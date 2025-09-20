import { Component } from '@angular/core';
import { Storage } from '@ionic/storage';

@Component({
  selector: 'app-riwayat',
  templateUrl: './riwayat.page.html',
  styleUrls: ['./riwayat.page.scss'],
})
export class RiwayatPage {
  invoiceDetails: {
    bike: string;
    pickupDate: string;
    returnDate: string;
  } = {
    bike: '',
    pickupDate: '',
    returnDate: '',
  };

  constructor(private storage: Storage) {}

  async ionViewWillEnter() {
    try {
      const data = await this.storage.get('invoice');
      if (data) {
        this.invoiceDetails = data;
      }
    } catch (error) {
      console.error('Error retrieving invoice details', error);
    }
  }
}
