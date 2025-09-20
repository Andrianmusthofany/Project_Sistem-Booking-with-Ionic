import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ListMotorPage } from './list-motor.page';

const routes: Routes = [
  {
    path: '',
    component: ListMotorPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListMotorPageRoutingModule {}
