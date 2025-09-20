import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { LoginPage } from './login/login.page';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'splash-screen',
    pathMatch: 'full',
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./login/login.module').then((m) => m.LoginPageModule),
  },
  {
    path: 'signup',
    loadChildren: () =>
      import('./signup/signup.module').then((m) => m.SignupPageModule),
  },
  {
    path: 'tabs',
    loadChildren: () => import('./tab/tab.module').then((m) => m.TabPageModule),
    canActivate: [AuthGuard],
  },
  {
    path: 'my-profile',
    loadChildren: () =>
      import('./my-profile/my-profile.module').then(
        (m) => m.MyProfilePageModule
      ),
  },
  {
    path: 'riwayat',
    loadChildren: () =>
      import('./riwayat/riwayat.module').then((m) => m.RiwayatPageModule),
  },
  {
    path: 'security',
    loadChildren: () =>
      import('./security/security.module').then((m) => m.SecurityPageModule),
  },
  {
    path: 'help-center',
    loadChildren: () =>
      import('./help-center/help-center.module').then(
        (m) => m.HelpCenterPageModule
      ),
  },
  {
    path: 'privacy',
    loadChildren: () =>
      import('./privacy/privacy.module').then((m) => m.PrivacyPageModule),
  },
  {
    path: 'register',
    loadChildren: () =>
      import('./register/register.module').then((m) => m.RegisterPageModule),
  },

  {
    path: 'testhome',
    loadChildren: () =>
      import('./testhome/testhome.module').then((m) => m.TesthomePageModule),
  },
  {
    path: 'list-motor',
    loadChildren: () =>
      import('./list-motor/list-motor.module').then(
        (m) => m.ListMotorPageModule
      ),
  },
  {
    path: 'lupa-password',
    loadChildren: () =>
      import('./lupa-password/lupa-password.module').then(
        (m) => m.LupaPasswordPageModule
      ),
  },
  {
    path: 'ubah-password',
    loadChildren: () =>
      import('./ubah-password/ubah-password.module').then(
        (m) => m.UbahPasswordPageModule
      ),
  },
  {
    path: 'payment',
    loadChildren: () =>
      import('./payment/payment.module').then((m) => m.PaymentPageModule),
  },
  {
    path: 'booking',
    loadChildren: () =>
      import('./booking/booking.module').then((m) => m.BookingPageModule),
  },
  {
    path: 'my-profile2',
    loadChildren: () =>
      import('./my-profile2/my-profile2.module').then(
        (m) => m.MyProfile2PageModule
      ),
  },
  {
    path: 'splash-screen',
    loadChildren: () =>
      import('./splash-screen/splash-screen.module').then(
        (m) => m.SplashScreenPageModule
      ),
  },
  {
    path: 'hapus-akun',
    loadChildren: () =>
      import('./hapus-akun/hapus-akun.module').then(
        (m) => m.HapusAkunPageModule
      ),
  },
  {
    path: 'my-datetime',
    loadChildren: () =>
      import('./my-datetime/my-datetime.module').then(
        (m) => m.MyDatetimePageModule
      ),
  },
  {
    path: 'test-date-time',
    loadChildren: () =>
      import('./test-date-time/test-date-time.module').then(
        (m) => m.TestDateTimePageModule
      ),
  },
  {
    path: 'login2',
    loadChildren: () => import('./login2/login2.module').then( m => m.Login2PageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
