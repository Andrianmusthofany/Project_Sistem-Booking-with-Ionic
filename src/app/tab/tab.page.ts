import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { NavController } from '@ionic/angular';


@Component({
  selector: 'app-tab',
  templateUrl: './tab.page.html',
  styleUrls: ['./tab.page.scss'],
})
export class TabPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }
}

export class HomePage {
  constructor(private authService: AuthService, private navCtrl: NavController) {}

  logout() {
    this.authService.logout();
    this.navCtrl.navigateRoot('/login');
  }
}
