import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

    private userData: any;

  constructor() { }

  setUserData(data: any) {
    this.userData = data;
  }

  getUserData() {
    return this.userData;
  }

  isLoggedIn(): boolean {
    // Check if the token exists in local storage
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
  }


}