import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TesthomePage } from './testhome.page';

const routes: Routes = [
  {
    path: '',
    component: TesthomePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TesthomePageRoutingModule {}
