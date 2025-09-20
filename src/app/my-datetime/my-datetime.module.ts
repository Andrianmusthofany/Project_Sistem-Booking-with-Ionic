import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MyDatetimePageRoutingModule } from './my-datetime-routing.module';

import { MyDatetimePage } from './my-datetime.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MyDatetimePageRoutingModule
  ],
  declarations: [MyDatetimePage]
})
export class MyDatetimePageModule {}
