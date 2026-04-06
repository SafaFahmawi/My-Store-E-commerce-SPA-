import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, map, switchMap } from 'rxjs';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product$!: Observable<any>;
  selectedQuantity: number = 1;
  showToast: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.product$ = this.route.paramMap.pipe(
      map(params => Number(params.get('id'))),
      switchMap(id => this.productService.getProducts().pipe(
        map(products => products.find(p => p.id === id))
      ))
    );
  }

  onQuantityChange(event: any) {
    const value = event.target.value;
    this.selectedQuantity = Number(value);
    console.log("New Quantity:", this.selectedQuantity);
  }

  addToCart(product: any): void {
    if (product) {
      this.cartService.addToCart(product, this.selectedQuantity);

      console.log('إرسال لتفاصيل المنتج:', product.name, 'الكمية:', this.selectedQuantity);

      this.showToast = true;
      setTimeout(() => {
        this.showToast = false;
        this.cdr.detectChanges();
      }, 3000);
    }
  }
}