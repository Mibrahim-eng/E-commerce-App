import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../../core/models/product.interface';
import { ActivatedRoute } from '@angular/router';
import { DetailesService } from './services/detailes.service';

@Component({
  selector: 'app-detailes',
  imports: [],
  templateUrl: './detailes.component.html',
  styleUrl: './detailes.component.css'
})
export class DetailesComponent implements OnInit {

   productDetails:Product={} as Product

  id:string|null=null

  private readonly activatedRoute = inject(ActivatedRoute)
    private readonly detailsService = inject(DetailesService)
  


  ngOnInit(): void {
    this.getProductId()
    this.getProductDetailesData()
  }

  getProductId():void{

    this.activatedRoute.paramMap.subscribe({
      next:(UrlParam)=>{
        this.id = UrlParam.get('id')

      }
    })

  }

  getProductDetailesData():void{
    this.detailsService.getProductDetailes(this.id).subscribe({
      next:(res)=>{
        this.productDetails =res.data
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }


}
