import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MyDatetimePage } from './my-datetime.page';

const routes: Routes = [
  {
    path: '',
    component: MyDatetimePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MyDatetimePageRoutingModule {}
