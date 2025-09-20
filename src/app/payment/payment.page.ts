import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.page.html',
  styleUrls: ['./payment.page.scss'],
})
export class PaymentPage {
  showTutorialDana: boolean = false;
  showTutorialGopay: boolean = false;
  showTutorialShopeePay: boolean = false;

  constructor() {}

  toggleTutorial(tutorial: string) {
    if (tutorial === 'tutorialDana') {
      this.showTutorialDana = !this.showTutorialDana;
    } else if (tutorial === 'tutorialGopay') {
      this.showTutorialGopay = !this.showTutorialGopay;
    } else if (tutorial === 'tutorialShopeePay') {
      this.showTutorialShopeePay = !this.showTutorialShopeePay;
    }
  }
}
