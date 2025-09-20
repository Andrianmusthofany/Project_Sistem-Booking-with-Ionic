// my-profile2.page.ts
import { Component, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-my-profile2',
  templateUrl: './my-profile2.page.html',
  styleUrls: ['./my-profile2.page.scss'],
})
export class MyProfile2Page {
  selectedImage: string | ArrayBuffer;
  @ViewChild('fileInput', { static: false })
  fileInput?: ElementRef<HTMLInputElement>;

  constructor() {
    this.selectedImage =
      'https://ionicframework.com/docs/img/demos/thumbnail.svg';
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        this.selectedImage = reader.result as string | ArrayBuffer;
      };
    }
  }

  openFileInput() {
    if (this.fileInput) {
      this.fileInput.nativeElement.click();
    }
  }
}
