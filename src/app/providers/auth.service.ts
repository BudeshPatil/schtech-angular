import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  endpointURL = "https://ed1s46cvgf.execute-api.us-east-1.amazonaws.com";
  constructor(public http: HttpClient) { }

  login(data: any): Observable<any> {
    let endpoint = this.endpointURL + "/api/user/login";
    return this.http.post(endpoint, data).pipe(
      catchError(this.handError)
    );
  }

  register(data: any): Observable<any> {
    let endpoint = this.endpointURL + "/api/user/createUser";
    return this.http.post(endpoint, data).pipe(
      catchError(this.handError)
    );
  }

  sendOtp(data: any): Observable<any> {
    let endpoint = this.endpointURL + "/api/user/send-otp";
    return this.http.post(endpoint, data).pipe(
      catchError(this.handError)
    );
  }

  verifyOtp(data: any): Observable<any> {
    let endpoint = this.endpointURL + "/api/user/verify-otp";
    return this.http.post(endpoint, data).pipe(
      catchError(this.handError)
    );
  }

  private handError(err: any): Observable<any> {
    console.log(err);
    return throwError(() => err);
  }
}
