import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { BookingPageRoutingModule } from './booking-routing.module';
import { BookingPage } from './booking.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, BookingPageRoutingModule],
  declarations: [BookingPage], // Pastikan ini sesuai dengan nama kelas Anda
})
export class BookingPageModule {}
