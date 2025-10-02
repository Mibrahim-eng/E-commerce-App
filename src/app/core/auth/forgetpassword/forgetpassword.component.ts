import { CookieService } from 'ngx-cookie-service';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent } from '../../../shared/input/input.component';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgetpassword',
  imports: [ReactiveFormsModule,InputComponent],
  templateUrl: './forgetpassword.component.html',
  styleUrl: './forgetpassword.component.css'
})
export class ForgetpasswordComponent {
   private readonly fb =inject(FormBuilder)
  private readonly authService =inject(AuthService)
  private readonly cookieService = inject(CookieService)
  private readonly router = inject(Router)

  step:number=1

  verifyEmail!:FormGroup
  verifyCode!:FormGroup
  verifyPassword!:FormGroup

  ngOnInit(): void {
    this.initForm()
  }

  initForm():void{
    this.verifyEmail =this.fb.group({
      email:[null , [Validators.required , Validators.email]]
    })


    this.verifyCode =this.fb.group({
      resetCode:[null , [Validators.required]]
    })


     this.verifyPassword =this.fb.group({
      email:[null , [Validators.required ,Validators.email]],
      newPasswoed:[null, [Validators.required ,Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/) ]]
    })
  }

  formStep1():void{
    if(this.verifyEmail.valid){
      this.authService.submitVerifyEmail(this.verifyEmail.value).subscribe({
      next:(res)=>{
        console.log(res);
        this.step=2
        
      }
    })
    }
  }

  formStep2():void{
    if(this.verifyCode.valid){
      this.authService.submitVerifyCode(this.verifyCode.value).subscribe({
      next:(res)=>{
        console.log(res);
        this.step=3
        
      }
    })
    }
  }

  formStep3():void{
    if(this.verifyPassword.valid){
      this.authService.submitResetPassword(this.verifyPassword.value).subscribe({
      next:(res)=>{
        console.log(res);

        this.cookieService.set('token', res.token);
        this.router.navigate(['/home']);
        
        
      },
    });
    }
  }


}
