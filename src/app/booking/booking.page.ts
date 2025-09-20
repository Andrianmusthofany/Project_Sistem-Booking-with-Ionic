import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage'; // Import Storage untuk menyimpan data lokal jika diperlukan

@Component({
  selector: 'app-booking',
  templateUrl: './booking.page.html',
  styleUrls: ['./booking.page.scss'],
})
export class BookingPage {
  bookingDetails = {
    bike: '',
    pickupDate: new Date().toISOString(),
    returnDate: '',
  };
  invoiceGenerated = false;

  constructor(private navCtrl: NavController, private storage: Storage) {}

  async confirmBooking() {
    if (
      !this.bookingDetails.bike ||
      !this.bookingDetails.pickupDate ||
      !this.bookingDetails.returnDate
    ) {
      // Handle jika ada field yang belum diisi
      return;
    }

    // Simpan detail pesanan ke dalam storage atau array orders
    const order = {
      bike: this.bookingDetails.bike,
      pickupDate: this.bookingDetails.pickupDate,
      returnDate: this.bookingDetails.returnDate,
    };

    // Simpan order ke dalam storage lokal (opsional)
    // await this.storage.set('latestOrder', order);

    // Simpan order ke dalam array orders (opsional)
    // this.orders.push(order);

    // Navigasi ke halaman riwayat pesanan (history page) dengan membawa order sebagai parameter
    this.navCtrl.navigateForward('/riwayat', {
      state: {
        order: order,
      },
    });
  }
}
