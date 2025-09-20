import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MyProfile2Page } from './my-profile2.page';

const routes: Routes = [
  {
    path: '',
    component: MyProfile2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MyProfile2PageRoutingModule {}
