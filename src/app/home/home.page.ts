import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AuthService } from '../auth.service';
import { NavController } from '@ionic/angular';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {
  userData: any;

  constructor(private authService: AuthService, private navCtrl: NavController) {}

  ngOnInit() {
    // Ambil data pengguna saat halaman dimuat
    this.userData = this.authService.getUserData();
  }

  logout() {
    this.authService.logout();
    this.navCtrl.navigateRoot('/login');
  }
}


