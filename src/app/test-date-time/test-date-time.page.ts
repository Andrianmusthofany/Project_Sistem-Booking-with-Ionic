import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-test-datetime',
  templateUrl: './test-date-time.page.html',
  styleUrls: ['./test-date-time.page.scss'],
})
export class TestDatetimePage {
  pickupDate: string = new Date().toISOString();
  returnDate: string = new Date().toISOString();
  invoiceGenerated = false;

  minDate: string;
  maxDate: string;

  constructor(private alertController: AlertController) {
    this.minDate = new Date().toISOString();
    this.maxDate = new Date(new Date().getFullYear() + 1, 11, 31).toISOString();
  }

  async confirmBooking() {
    if (!this.pickupDate || !this.returnDate) {
      const alert = await this.alertController.create({
        header: 'Incomplete Details',
        message: 'Please select both pickup and return dates.',
        buttons: ['OK'],
      });

      await alert.present();
    } else {
      const alert = await this.alertController.create({
        header: 'Booking Confirmation',
        message: `You have selected pickup date: ${this.pickupDate} and return date: ${this.returnDate}.`,
        buttons: [
          {
            text: 'Cancel',
            role: 'cancel',
            cssClass: 'secondary',
          },
          {
            text: 'Confirm',
            handler: () => {
              this.generateInvoice();
            },
          },
        ],
      });

      await alert.present();
    }
  }

  generateInvoice() {
    this.invoiceGenerated = true;
  }

  resetDates() {
    this.pickupDate = new Date().toISOString();
    this.returnDate = new Date().toISOString();
    this.invoiceGenerated = false;
  }

  formatDateTime(datetime: string): string {
    return new Date(datetime).toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
}
