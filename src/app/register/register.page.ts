import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage {
  namaLengkap: string = '';
  nik: string = '';
  alamat: string = '';
  password: string = '';
  tanggalLahir: string = '';
  nomorWhatsApp: string = '';
  email: string = '';
  fotoKTP: File | null = null;

  constructor(private http: HttpClient, private router: Router) {}

  onFileChange(event: any) {
    this.fotoKTP = event.target.files[0];
  }

  register() {
    const formData = new FormData();
    formData.append('Nama_Lengkap', this.namaLengkap);
    formData.append('NIK', this.nik);
    formData.append('Alamat', this.alamat);
    formData.append('Password', this.password);
    formData.append('Tanggal_Lahir', this.tanggalLahir);
    formData.append('No_wa', this.nomorWhatsApp);
    formData.append('Email', this.email);
    if (this.fotoKTP) {
      formData.append('KTP', this.fotoKTP);
    }

    this.http.post('http://127.0.0.1:8000/api/login', formData).subscribe(
      response => {
        console.log(response);
        this.router.navigate(['/login']);
      },
      error => {
        console.error(error);
      }
    );
  }
}
