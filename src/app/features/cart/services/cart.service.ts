import { CookieService } from 'ngx-cookie-service';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private readonly httpClient = inject(HttpClient)
  private readonly cookieService = inject(CookieService)

  countNumber:WritableSignal<number> =signal(0)



  addProductToCart(id:string):Observable<any>{
    return this.httpClient.post(environment.baseUrl + 'cart', 
      {
        productId: id
      }
      
    )
  }

  GetLoggedUserCart():Observable<any>{
     return this.httpClient.get(environment.baseUrl + 'cart'
    )
  }

  removeSpecificCartItem(id:string):Observable<any>{
    return this.httpClient.delete(environment.baseUrl + `cart/${id}`
    )
  }

  updateCartCount(id:string, count:number):Observable<any>{
    return this.httpClient.put(environment.baseUrl + `cart/${id}`,
      {
       count: count
      }
    )
  }

  checlOutSession(id:string |null , data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl + `orders/checkout-session/${id}?url=http://localhost:4200`,
      data

    )
  }



  
}
