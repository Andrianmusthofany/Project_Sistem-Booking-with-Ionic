import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ListMotorPageRoutingModule } from './list-motor-routing.module';

import { ListMotorPage } from './list-motor.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ListMotorPageRoutingModule
  ],
  declarations: [ListMotorPage]
})
export class ListMotorPageModule {}
