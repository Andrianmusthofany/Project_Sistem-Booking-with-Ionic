import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-help-center',
  templateUrl: './help-center.page.html',
  styleUrls: ['./help-center.page.scss'],
})
export class HelpCenterPage {
  constructor() {}

  public email: string = 'help@motoran.co.id';

  openWhatsApp() {
    const phoneNumber = '6285156826806';
    const message = 'Halo admin saya ingin bertanya';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank');
  }
  sendEmail() {
    const emailAddress = 'if22.andrianakhyar@mhs.ubpkarawang.ac.id';
    const subject = 'Subject of Email';
    const body = 'Body of Email';
    const url = `mailto:${emailAddress}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.open(url, '_blank');
  }
}
