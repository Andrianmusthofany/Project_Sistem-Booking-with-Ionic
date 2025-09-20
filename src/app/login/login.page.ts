import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NavController } from '@ionic/angular';


@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  email: string='';
  password: string='';

  constructor(private http: HttpClient, private navCtrl: NavController) {}

  login() {
    const loginData = {
      email: this.email,
      password: this.password
    };

    this.http.post('http://127.0.0.1:8000/api/login', loginData).subscribe(
      (response: any) => {
        // Handle successful response
        console.log('Login successful:', response);
        // Store token (optional)
        localStorage.setItem('token', response.data);

        // Redirect to home page
        this.navCtrl.navigateRoot('/tabs');
      },
      (error) => {
        // Handle error response
        console.error('Login failed:', error);
      }
    );
  }
}

