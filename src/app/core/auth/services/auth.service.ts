import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly httpClient = inject(HttpClient)
  private readonly cookieService = inject(CookieService)
  private readonly router = inject(Router)

  registerForm(data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl+'auth/signup' , data)
  }

   loginForm(data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl+'auth/signin' , data)
  }

  logOut():void{

    this.cookieService.delete('token')

    this.router.navigate(['/login'])

  }

  submitVerifyEmail(data:object):Observable<any>{
   return this.httpClient.post(environment.baseUrl + `auth/forgotPasswords`, data)
  }
  submitVerifyCode(data:object):Observable<any>{
   return this.httpClient.post(environment.baseUrl + `auth/verifyResetCode`, data)
  }
  submitResetPassword(data:object):Observable<any>{
   return this.httpClient.put(environment.baseUrl + `auth/resetPassword`, data)
  }
  
  
}
