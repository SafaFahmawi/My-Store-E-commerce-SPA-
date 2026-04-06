import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  items: any[] = [];
  totalAmount: number = 0;
  fullName: string = '';
  address: string = '';

  constructor(private cartService: CartService, private router: Router) { }

  ngOnInit() {
    this.cartService.cartItems$.subscribe((data) => {
      this.items = data;
      this.totalAmount = this.cartService.getTotalPrice();
    });
  }

  increaseQty(product: any) {
    this.cartService.addToCart(product);
  }

  decreaseQty(productId: number) {
    this.cartService.removeFromCart(productId);
    alert('Item quantity updated');
  }

  clearItem(productId: number) {
    if (confirm('Are you sure you want to remove this item?')) {
      this.cartService.clearItemFromCart(productId);
    }
  }

  clearWholeCart() {
    if (confirm('Are you sure you want to remove all items from your cart?')) {
      this.cartService.clearCart();
      alert('Cart cleared successfully');
    }
  }

  onCheckout() {
    this.router.navigate(['/confirmation'], {
      queryParams: { name: this.fullName, total: this.totalAmount }
    });

    this.cartService.clearCart();
  }
}