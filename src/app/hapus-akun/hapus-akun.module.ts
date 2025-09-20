import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HapusAkunPageRoutingModule } from './hapus-akun-routing.module';

import { HapusAkunPage } from './hapus-akun.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HapusAkunPageRoutingModule
  ],
  declarations: [HapusAkunPage]
})
export class HapusAkunPageModule {}
