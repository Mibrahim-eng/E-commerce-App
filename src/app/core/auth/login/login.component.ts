import { CookieService } from 'ngx-cookie-service';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent } from '../../../shared/input/input.component';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-login', 
  imports: [ReactiveFormsModule,InputComponent,TranslatePipe],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

   private readonly authService = inject(AuthService)
  private readonly router = inject(Router)
  private readonly fb =inject(FormBuilder)
  private readonly cookieService =inject(CookieService)

  subscribtion:Subscription=new Subscription()

  msgError:string="";
  isLoding:boolean=false;

  

  loginForm!:FormGroup

  ngOnInit(): void {
    this.initForm()
  }
  
  initForm():void{
    this.loginForm= this.fb.group({
    email:[null,[Validators.required,Validators.email]],
    password:[null,[Validators.required,Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/)]]
  })
  }

  

  submitForm():void{
    if(this.loginForm.valid){

      this.subscribtion.unsubscribe

      this.isLoding=true

      this.subscribtion=this.authService.loginForm(this.loginForm.value).subscribe({
        next:(res)=>{
          

          if(res.message === "success"){

            this.cookieService.set('token', res.token)

            setTimeout(() => {
              this.router.navigate(['/home'])
            }, 1000);


            this.isLoding=false

          }
          
        },
        error:(err)=>{
          

          this.msgError=err.error.message
          this.isLoding=false
          
        }
      })
      
    }
  }

}
