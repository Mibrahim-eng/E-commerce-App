import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { subscribeOn, Subscription } from 'rxjs';
import { BrandsService } from '../../core/services/brandds/brands.service';
import { Brands } from '../../core/models/brands.interface';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css'
})
export class BrandsComponent implements OnInit, OnDestroy {
  private readonly brandsService = inject(BrandsService)

  brandData: Brands[] = []
  cancelSubscrip!: Subscription

  ngOnInit(): void {
    this.getBrands()
  }

  getBrands() {
    this.cancelSubscrip = this.brandsService.getAllbrands().subscribe({
      next: (res) => {
        console.log(res);
        this.brandData = res.data
      }
    })
  }

  ngOnDestroy(): void {
      this.cancelSubscrip.unsubscribe()
  }

}
