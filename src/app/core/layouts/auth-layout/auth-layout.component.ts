import { Component, inject } from '@angular/core';
import { NavbarComponent } from "../../../shared/navbar/navbar.component";
import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-auth-layout',
  imports: [NavbarComponent,RouterOutlet],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.css'
})
export class AuthLayoutComponent {

  private readonly authService = inject(AuthService)
  private readonly router = inject(Router)

  msgError:string="";
  isLoding:boolean=false;

  loginForm = new FormGroup({
    
    email : new FormControl(null,[Validators.required,Validators.email]),
    password:new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/)]),
    
  })

  

  submitForm():void{
    if(this.loginForm.valid){

      this.isLoding=true

      this.authService.loginForm(this.loginForm.value).subscribe({
        next:(res)=>{
          console.log(res);

          if(res.message === "success"){

            this.msgError="";

            setTimeout(() => {
              this.router.navigate(['/home'])
            }, 1000);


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
  }


}
