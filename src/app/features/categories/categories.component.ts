import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { CategoriesService } from '../../core/services/categories/categories.service';
import { Category } from '../../core/models/product.interface';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent implements OnInit ,OnDestroy {

  categoryData:Category[] = []
  cancelCategory!:Subscription

  private readonly categoryService=inject(CategoriesService)

  ngOnInit(): void {
    this.getAllCategories()
  }

  getAllCategories(){
    this.cancelCategory= this.categoryService.getAllCategories().subscribe({
      next:(res)=>{
        console.log(res);
        this.categoryData = res.data
        
      }
    })
  }

  ngOnDestroy(): void {
    this.cancelCategory.unsubscribe()
  }
}
