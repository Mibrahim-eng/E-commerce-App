import { Component, inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AbstractControl, FormControl, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { InputComponent } from "../../../shared/input/input.component";

@Component({
  selector: 'app-register',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule, InputComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

   private readonly authService = inject(AuthService)
  private readonly router = inject(Router)

  subscribtion:Subscription=new Subscription()

  msgError:string="";
  isLoding:boolean=false;

  registerForm! :FormGroup 

  ngOnInit(): void {
    this.initForm()
  }

  initForm():void{
    this.registerForm=new FormGroup({
    name:new FormControl(null,[Validators.required,Validators.minLength(3),Validators.maxLength(20)]),
    email : new FormControl(null,[Validators.required,Validators.email]),
    password:new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/)]),
    rePassword:new FormControl(null,[Validators.required]),
    phone:new FormControl(null,[Validators.required,Validators.pattern(/^(01[0125][0-9]{8})$/)])
  },{validators:this.confirmPassword})

  }

  confirmPassword(group:AbstractControl){
    if(group.get('password')?.value === group.get('rePassword')?.value){
      return null
    }
    else{

      group.get('rePassword')?.setErrors({mismatch:true})
      return {mismatch:true}
    }
  }

  submitForm():void{
    if(this.registerForm.valid){

      this.subscribtion.unsubscribe()

      this.isLoding=true

      this.subscribtion=this.authService.registerForm(this.registerForm.value).subscribe({
        next:(res)=>{
          console.log(res);

          if(res.message === "success"){

            this.msgError="";

            setTimeout(() => {
              this.router.navigate(['/login'])
            }, 2000);


            this.isLoding=false

          }
          
        },
        error:(err)=>{
          console.log(err);

          this.msgError=err.error.message
          this.isLoding=false
          
        }
      })
      
    }
    else{
      this.registerForm.setErrors({mismatch:true})
      this.registerForm.markAllAsTouched()
    }
  }


}
