import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MyProfile2PageRoutingModule } from './my-profile2-routing.module';

import { MyProfile2Page } from './my-profile2.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MyProfile2PageRoutingModule
  ],
  declarations: [MyProfile2Page]
})
export class MyProfile2PageModule {}
