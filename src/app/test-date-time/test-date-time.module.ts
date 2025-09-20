import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TestDateTimePageRoutingModule } from './test-date-time-routing.module';

import { TestDatetimePage } from './test-date-time.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TestDateTimePageRoutingModule,
  ],
  declarations: [TestDatetimePage],
})
export class TestDateTimePageModule {}
