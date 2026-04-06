import { Component, Input, Output, EventEmitter } from '@angular/core'; // أضفنا Output و EventEmitter
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  styleUrls: ['./product-item.component.scss']
})
export class ProductItemComponent {
  @Input() product!: any;
  selectedQuantity: number = 1;

  @Output() addToCartEvent = new EventEmitter<any>();

  constructor() { }

  onQuantityChange(event: any) {
    const value = event.target.value;
    this.selectedQuantity = Number(value);
    console.log("New Quantity:", this.selectedQuantity);
  }

  addToCart(): void {
    const cartData = {
      product: this.product,
      quantity: this.selectedQuantity
    };

    this.addToCartEvent.emit(cartData);
    alert(`Added ${this.selectedQuantity} items of ${this.product.name} to cart!`);
  }
}