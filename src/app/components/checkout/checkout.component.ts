import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent {

  name: string = '';
  address: string = '';
  phone: string = '';

  constructor(
    private cartService: CartService,
    private router: Router
  ) { }

  submit(form: NgForm) {

    if (form.invalid) {
      alert('Please fill in all fields correctly (marked in red) before submitting.');
      return;
    }

    const total = this.cartService.getTotalPrice();
    const customerName = this.name;

    this.cartService.clearCart();

    this.router.navigate(['/confirmation'], {
      queryParams: { name: customerName, total: total.toFixed(2) }
    });
  }
}