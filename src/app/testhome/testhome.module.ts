import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TesthomePageRoutingModule } from './testhome-routing.module';

import { TesthomePage } from './testhome.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TesthomePageRoutingModule
  ],
  declarations: [TesthomePage]
})
export class TesthomePageModule {}
