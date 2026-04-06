import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly CART_STORAGE_KEY = 'my_store_cart';

  private getInitialCart(): any[] {
    const savedCart = localStorage.getItem(this.CART_STORAGE_KEY);
    return savedCart ? JSON.parse(savedCart) : [];
  }

  private cartItems = new BehaviorSubject<any[]>(this.getInitialCart());
  cartItems$ = this.cartItems.asObservable();

  constructor() { }

  private syncStorage(items: any[]) {
    localStorage.setItem(this.CART_STORAGE_KEY, JSON.stringify(items));
    this.cartItems.next([...items]);
  }

  addToCart(product: any, quantity: number = 1) {
    const currentItems = [...this.cartItems.value];
    const itemIndex = currentItems.findIndex(item => item.id === product.id);

    if (itemIndex > -1) {
      currentItems[itemIndex] = {
        ...currentItems[itemIndex],
        quantity: currentItems[itemIndex].quantity + Number(quantity)
      };
    } else {
      currentItems.push({ ...product, quantity: Number(quantity) });
    }

    this.syncStorage(currentItems);
  }

  removeFromCart(productId: number) {
    const currentItems = [...this.cartItems.value];
    const itemIndex = currentItems.findIndex(item => item.id === productId);

    if (itemIndex > -1) {
      const itemName = currentItems[itemIndex].name;

      if (currentItems[itemIndex].quantity > 1) {
        currentItems[itemIndex].quantity -= 1;
        alert(`Quantity of ${itemName} decreased.`);
      } else {
        currentItems.splice(itemIndex, 1);
        alert(`${itemName} removed from cart.`);
      }
      this.syncStorage(currentItems);
    }
  }

  clearItemFromCart(productId: number) {
    const currentItems = this.cartItems.value;
    const itemToRemove = currentItems.find(item => item.id === productId);

    if (itemToRemove) {
      const updatedItems = currentItems.filter(item => item.id !== productId);
      this.syncStorage(updatedItems);
      alert(`${itemToRemove.name} removed from cart.`);
    }
  }

  getTotalPrice(): number {
    return this.cartItems.value.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  clearCart() {
    this.syncStorage([]);
  }
}