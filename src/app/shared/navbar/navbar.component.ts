import { FlowbiteService } from './../../core/services/flowbite.service';
import { Component, computed, inject, Input, PLATFORM_ID, Signal } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../core/auth/services/auth.service';
import { CartService } from '../../features/cart/services/cart.service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MytranslateService } from '../../core/services/myTranslate/mytranslate.service';


@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive,TranslatePipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  constructor(private FlowbiteService:FlowbiteService){}

  private readonly authService = inject(AuthService)
  private readonly cartService = inject(CartService)
  private readonly id = inject(PLATFORM_ID)
  private readonly mytranslateService =inject(MytranslateService)
  readonly translateService = inject(TranslateService)

  @Input({required:true}) islogin!:boolean  

  count:Signal<number> =computed(()=>this.cartService.countNumber())

  

  ngOnInit(): void {
    this.FlowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
    
    if(isPlatformBrowser(this.id)){
      this.getAllCartData()
    }
  }

  

  getAllCartData():void{
    this.cartService.GetLoggedUserCart().subscribe({
      next:(res)=>{
        this.cartService.countNumber.set(res.numOfCartItems)
      }
    })
  }

  signOut():void{
    this.authService.logOut()
  }

  change(lang:string):void{

    this.mytranslateService.changmylanguage(lang)

  }
  checkCurrentLang(lang:string):boolean{
    return this.translateService.currentLang === lang

  }


}
