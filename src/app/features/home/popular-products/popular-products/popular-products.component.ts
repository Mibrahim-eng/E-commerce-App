import { Component, inject } from '@angular/core';
import { Product } from '../../../../core/models/product.interface';
import { ProductsService } from '../../../../core/services/products/products.service';
import { CardComponent } from "../../../../shared/card/card.component";

@Component({
  selector: 'app-popular-products',
  imports: [CardComponent],
  templateUrl: './popular-products.component.html',
  styleUrl: './popular-products.component.css'
})
export class PopularProductsComponent {

  productList:Product[]=[] 
  

  private readonly productsService =inject(ProductsService)

  ngOnInit(): void {

    this.getAllProductsData();
    
  }

  getAllProductsData():void{
    this.productsService.getAllProducts().subscribe({
      next:(res)=>{
        this.productList =res.data
      },
      error:(err)=>{console.log(err);
      }
    })
  }


}
