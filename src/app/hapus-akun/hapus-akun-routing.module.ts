import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HapusAkunPage } from './hapus-akun.page';

const routes: Routes = [
  {
    path: '',
    component: HapusAkunPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HapusAkunPageRoutingModule {}
