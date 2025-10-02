import { Component, inject } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Category } from '../../../../core/models/product.interface';
import { CategoriesService } from '../../../../core/services/categories/categories.service';

@Component({
  selector: 'app-popular-categories',
  imports: [CarouselModule ],
  templateUrl: './popular-categories.component.html',
  styleUrl: './popular-categories.component.css'
})
export class PopularCategoriesComponent {

  categoriesList:Category[]=[]

  private readonly categoriesService = inject(CategoriesService)

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    autoplay:true,
    autoplayTimeout:3000,
    autoplayHoverPause:true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      500: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 6
      },
      980:{items:6},
      1100:{
        items:9
      }
    },
    nav: true
  }

  ngOnInit(): void {

      this.getAllCategoriesData()
    
  }

  getAllCategoriesData():void{
    this.categoriesService.getAllCategories().subscribe({
      next:(res)=>{
        this.categoriesList = res.data
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

}
