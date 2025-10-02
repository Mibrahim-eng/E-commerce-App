import { Component, inject, signal, WritableSignal } from '@angular/core';
import { CardComponent } from '../../shared/card/card.component';
import { FormsModule } from '@angular/forms';
import { Product } from '../../core/models/product.interface';
import { ProductsService } from '../../core/services/products/products.service';
import {NgxPaginationModule} from 'ngx-pagination';
import { SearchPipe } from '../../shared/pipes/search-pipe';

@Component({
  selector: 'app-products',
  imports: [CardComponent, FormsModule,NgxPaginationModule,SearchPipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {

  productList:WritableSignal<Product[]> = signal([])
    text:string=''
    pageSize!:number
    p!:number
    total!:number

  private readonly productsService =inject(ProductsService)
  

  ngOnInit(): void {

    this.getAllProductsData();
    
  }

  getAllProductsData(pageNumber:number=1):void{
    
    this.productsService.getAllProducts(pageNumber).subscribe({
      next:(res)=>{
        this.productList.set(res.data)

        this.pageSize = res.metadata.limit
        this.p = res.metadata.currentPage
        this.total = res.results
        
      },
      error:(err)=>{console.log(err);
        
      }
    })
  }


}
