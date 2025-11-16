import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(true);
  isLoggedIn$: Observable<boolean> = this.isLoggedInSubject.asObservable();
  constructor() {
   
  }
  login(): void {
    this.isLoggedInSubject.next(true);
  }
  logout(): void {
    this.isLoggedInSubject.next(false);
  }
}
