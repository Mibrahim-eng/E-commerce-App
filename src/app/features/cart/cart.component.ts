import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from './models/cart.interface';
import { CartService } from './services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  private readonly cartService = inject(CartService)
  private readonly toastrService =inject(ToastrService)

  cartDetailes:Cart={} as Cart

  ngOnInit(): void {
    this.GetLoggedUserData()
    
  }

  GetLoggedUserData():void{
    this.cartService.GetLoggedUserCart().subscribe({
      next:(res)=>{
        console.log(res.data);
        this.cartDetailes=res.data
  
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

  removeItem(id:string):void{
    this.cartService.removeSpecificCartItem(id).subscribe({
      next:(res)=>{
        console.log(res);
        this.cartDetailes=res.data
        this.cartService.countNumber.set(res.numOfCartItems)
        if(res.status === 'success'){
          this.toastrService.info('Item Deleted succesfully From Your Cart', 'FreshCart')
        }
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })

  }

  updateCount(id:string , count:number):void{
    this.cartService.updateCartCount(id,count).subscribe({
      next:(res)=>{
        console.log(res);
        this.cartDetailes=res.data
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })

  }


}
